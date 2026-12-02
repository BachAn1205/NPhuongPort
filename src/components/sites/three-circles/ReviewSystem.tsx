"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  MessageSquarePlus,
  MessageSquare,
  CheckCircle2,
  Clock,
  Trash2,
  X,
  RefreshCw,
  Send,
  Quote,
  Sparkles,
  Copy,
  Check,
  MapPin,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import {
  getReviews,
  createReview,
  updateReviewStatus,
  deleteReview,
  generateSmartPromptAction,
} from "@/app/actions/reviews";
import {
  generateReviewPrompt,
  generateBatchReviewPrompt,
  locateTextInTranslations,
  SECTION_ID_TO_META,
} from "@/lib/review-prompt";
import { findDomRangeForText } from "@/lib/dom-text-locator";

interface ReviewItem {
  id: string;
  content: string;
  sender: string;
  status: string;
  selectedText: string | null;
  pagePath: string;
  createdAt: Date | string;
}

interface CachedReviewMeta {
  prompt?: string;
  sectionId?: string | null;
  projectTab?: "hshk" | "advisor" | null;
  language?: Language;
}

interface HighlightOverlayState {
  rects: Array<{ left: number; top: number; width: number; height: number }>;
  isFixed: boolean;
  sender: string;
  sectionLabel?: string;
}

const META_CACHE_STORAGE_KEY = "three_circles_review_meta_v1";
const PENDING_JUMP_STORAGE_KEY = "three_circles_pending_review_jump";

function readMetaCache(): Record<string, CachedReviewMeta> {
  try {
    const raw = localStorage.getItem(META_CACHE_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CachedReviewMeta>;
  } catch {
    return {};
  }
}

function writeMetaCache(reviewId: string, meta: CachedReviewMeta) {
  try {
    const current = readMetaCache();
    current[reviewId] = { ...current[reviewId], ...meta };
    localStorage.setItem(META_CACHE_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota/access errors
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

function waitMs(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export function ReviewSystem() {
  const { language, setLanguage } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const isDevRoute = pathname === "/dev" || pathname?.startsWith("/dev/");

  // Floating selection state
  const [selectionText, setSelectionText] = useState<string>("");
  const [selectionDomHint, setSelectionDomHint] = useState<{
    sectionId: string | null;
    projectTab: "hshk" | "advisor" | null;
  }>({ sectionId: null, projectTab: null });
  const [tooltipPos, setTooltipPos] = useState<{
    x: number;
    y: number;
    placement: "top" | "bottom";
  } | null>(null);
  const [isAddingModalOpen, setIsAddingModalOpen] = useState<boolean>(false);

  // New review form
  const [senderName, setSenderName] = useState<string>("reviewer");
  const [reviewContent, setReviewContent] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [showModalPromptPreview, setShowModalPromptPreview] = useState<boolean>(false);
  const [modalPromptCopied, setModalPromptCopied] = useState<boolean>(false);

  // Toast state (supports optional quick-copy prompt action right after creating a review)
  const [toastState, setToastState] = useState<{
    message: string;
    promptToCopy?: string;
    copied?: boolean;
  } | null>(null);

  // Drawer / Management state
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loadingReviews, setLoadingReviews] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<"all" | "Chưa sửa" | "Đã sửa">("all");
  const [selectedPage, setSelectedPage] = useState<string>("all");
  const [availablePages, setAvailablePages] = useState<string[]>([]);
  const [counts, setCounts] = useState<{ total: number; pending: number; resolved: number }>({
    total: 0,
    pending: 0,
    resolved: 0,
  });

  // Prompt cache & UI states per review card
  const [metaCache, setMetaCache] = useState<Record<string, CachedReviewMeta>>({});
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>(null);
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  // Batch prompt selection & copy states
  const [selectedReviewIds, setSelectedReviewIds] = useState<string[]>([]);
  const [batchCopied, setBatchCopied] = useState<boolean>(false);
  const [showBatchPreview, setShowBatchPreview] = useState<boolean>(false);

  // Active DOM highlight overlay when jumping to a comment's text
  const [highlightOverlay, setHighlightOverlay] = useState<HighlightOverlayState | null>(null);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string, promptToCopy?: string) => {
    setToastState({ message, promptToCopy, copied: false });
  }, []);

  // Load cached prompt/locator metadata on mount (async callback avoids cascading sync setState in effect)
  useEffect(() => {
    const timer = setTimeout(() => {
      setMetaCache(readMetaCache());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Auto-generate live prompt preview while typing in the Add Comment modal
  const livePromptPreview = useMemo(() => {
    if (!isAddingModalOpen || !reviewContent.trim()) return null;
    return generateReviewPrompt({
      content: reviewContent,
      selectedText: selectionText || undefined,
      pagePath: typeof window !== "undefined" ? window.location.pathname || "/" : "/",
      sender: senderName.trim() || "reviewer",
      sectionId: selectionDomHint.sectionId,
      projectTab: selectionDomHint.projectTab,
      language,
    });
  }, [
    isAddingModalOpen,
    reviewContent,
    selectionText,
    senderName,
    selectionDomHint.sectionId,
    selectionDomHint.projectTab,
    language,
  ]);

  // 1. Listen for text selection across the document
  useEffect(() => {
    const updateTooltipFromSelection = () => {
      if (isAddingModalOpen) return;

      const selection = window.getSelection();
      if (!selection || selection.isCollapsed) {
        setTooltipPos(null);
        setSelectionText("");
        return;
      }

      const text = selection.toString().trim();
      if (text.length < 2) {
        setTooltipPos(null);
        setSelectionText("");
        return;
      }

      // Avoid triggering if selection is inside inputs, drawer, or modal
      const activeEl = document.activeElement;
      const anchorNode = selection.anchorNode;
      const anchorEl =
        anchorNode?.nodeType === Node.TEXT_NODE
          ? anchorNode.parentElement
          : (anchorNode as HTMLElement | null);

      if (
        activeEl?.tagName === "INPUT" ||
        activeEl?.tagName === "TEXTAREA" ||
        activeEl?.closest(".review-ignore") ||
        anchorEl?.closest(".review-ignore")
      ) {
        setTooltipPos(null);
        return;
      }

      try {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          if (rect.bottom < 0 || rect.top > window.innerHeight) {
            setTooltipPos(null);
            return;
          }

          const commonEl =
            range.commonAncestorContainer.nodeType === Node.TEXT_NODE
              ? range.commonAncestorContainer.parentElement
              : (range.commonAncestorContainer as HTMLElement | null);

          const sectionEl = commonEl?.closest("section[id]");
          const projectTabEl = commonEl?.closest("[data-project-tab]");
          const rawTab = projectTabEl?.getAttribute("data-project-tab");

          setSelectionDomHint({
            sectionId: sectionEl?.id || null,
            projectTab: rawTab === "hshk" || rawTab === "advisor" ? rawTab : null,
          });

          setSelectionText(text);
          const clampedX = Math.min(
            Math.max(rect.left + rect.width / 2, 80),
            window.innerWidth - 80
          );
          const showBelow = rect.top < 56;

          setTooltipPos({
            x: clampedX,
            y: showBelow ? rect.bottom + 10 : rect.top - 10,
            placement: showBelow ? "bottom" : "top",
          });
        }
      } catch {
        // Ignore range errors
      }
    };

    const handleDelayedCheck = () => {
      setTimeout(updateTooltipFromSelection, 20);
    };

    document.addEventListener("mouseup", handleDelayedCheck);
    document.addEventListener("keyup", handleDelayedCheck);
    document.addEventListener("touchend", handleDelayedCheck);
    window.addEventListener("scroll", updateTooltipFromSelection, { passive: true });

    return () => {
      document.removeEventListener("mouseup", handleDelayedCheck);
      document.removeEventListener("keyup", handleDelayedCheck);
      document.removeEventListener("touchend", handleDelayedCheck);
      window.removeEventListener("scroll", updateTooltipFromSelection);
    };
  }, [isAddingModalOpen]);

  // 2. Fetch reviews data (silent by default so existing comments stay visible without loading flash)
  const fetchReviewsData = useCallback(
    async (options?: { showSpinner?: boolean }) => {
      if (options?.showSpinner) {
        setLoadingReviews(true);
      }
      try {
        const res = await getReviews(selectedPage);
        if (res.success && res.reviews) {
          setReviews(res.reviews as ReviewItem[]);
          setAvailablePages(res.pages || []);
          if (res.counts) setCounts(res.counts);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (options?.showSpinner) {
          setLoadingReviews(false);
        }
      }
    },
    [selectedPage]
  );

  useEffect(() => {
    let active = true;
    getReviews(selectedPage)
      .then((res) => {
        if (!active) return;
        if (res.success && res.reviews) {
          setReviews(res.reviews as ReviewItem[]);
          setAvailablePages(res.pages || []);
          if (res.counts) setCounts(res.counts);
        }
      })
      .catch((err) => {
        console.error(err);
      });
    return () => {
      active = false;
    };
  }, [selectedPage]);

  // Toast auto-hide
  useEffect(() => {
    if (!toastState) return;
    const duration = toastState.promptToCopy ? 6500 : 3500;
    const timer = setTimeout(() => setToastState(null), duration);
    return () => clearTimeout(timer);
  }, [toastState]);

  // Cleanup highlight timer
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  // Dismiss highlight overlay on user click outside review-ignore
  useEffect(() => {
    if (!highlightOverlay) return;
    const handleClear = () => setHighlightOverlay(null);
    const timer = setTimeout(() => {
      window.addEventListener("mousedown", handleClear, { once: true });
    }, 150);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousedown", handleClear);
    };
  }, [highlightOverlay]);

  // Navigate to & highlight a specific review's selected text in the DOM
  const locateAndHighlightReview = useCallback(
    async (item: ReviewItem) => {
      const targetPath = item.pagePath || "/";
      const rawPath = window.location.pathname || "/";
    const currentPath = rawPath === "/dev" ? "/" : rawPath;
      const cached = metaCache[item.id];
      setActiveReviewId(item.id);

      // Cross-page redirect if the comment belongs to a different route
      // Treat `/` and `/dev` as the same portfolio view so `/dev` stays in developer mode
      const isSamePortfolioView =
        (targetPath === "/" || targetPath === "/dev") &&
        (currentPath === "/" || currentPath === "/dev");

      if (targetPath !== currentPath && !isSamePortfolioView) {
        try {
          sessionStorage.setItem(
            PENDING_JUMP_STORAGE_KEY,
            JSON.stringify({ item, cached })
          );
        } catch {
          // Ignore sessionStorage issues
        }
        if (window.innerWidth < 768) {
          setIsDrawerOpen(false);
        }
        router.push(targetPath);
        return;
      }

      // Keep parallel sidebar open on tablet/desktop so user can compare side-by-side;
      // only close on small mobile screens where it covers the page.
      if (window.innerWidth < 768) {
        setIsDrawerOpen(false);
      }

      if (!item.selectedText?.trim()) {
        showToast(
          language === "vi"
            ? "Nhận xét này không gắn với đoạn văn bản cụ thể."
            : "This comment is not linked to a specific highlighted text."
        );
        return;
      }

      const translationMatch = locateTextInTranslations(item.selectedText, language);
      const preferredSectionId =
        cached?.sectionId || translationMatch?.sectionId || null;

      // Attempt 1: search in currently rendered DOM
      let located = findDomRangeForText(item.selectedText, preferredSectionId);

      // Attempt 2: switch project tab or language if needed
      if (!located) {
        let switchedSomething = false;

        const targetTab = cached?.projectTab || translationMatch?.projectTab || null;
        if (targetTab) {
          window.dispatchEvent(
            new CustomEvent("three-circles:select-project-tab", {
              detail: { tab: targetTab },
            })
          );
          switchedSomething = true;
        }

        const targetLang = translationMatch?.language || cached?.language || null;
        if (targetLang && targetLang !== language) {
          setLanguage(targetLang);
          switchedSomething = true;
          showToast(
            targetLang === "en"
              ? "Đã chuyển sang tiếng Anh để trỏ đúng đoạn văn bản."
              : "Switched to Vietnamese to locate the exact text."
          );
        }

        if (switchedSomething) {
          await waitMs(100);
          located = findDomRangeForText(item.selectedText, preferredSectionId);
        }
      }

      // Attempt 3: if still not found and it might be in the other ProjectsSection tab, try both tabs
      if (!located) {
        const projectsSec = document.getElementById("education-impact-section");
        const currentTab = projectsSec?.getAttribute("data-project-tab");
        if (currentTab === "hshk" || currentTab === "advisor") {
          const otherTab = currentTab === "hshk" ? "advisor" : "hshk";
          window.dispatchEvent(
            new CustomEvent("three-circles:select-project-tab", {
              detail: { tab: otherTab },
            })
          );
          await waitMs(100);
          located = findDomRangeForText(item.selectedText, "education-impact-section");
          if (!located) {
            // Restore original tab if not found there
            window.dispatchEvent(
              new CustomEvent("three-circles:select-project-tab", {
                detail: { tab: currentTab },
              })
            );
          }
        }
      }

      if (located) {
        const firstRect = located.rects[0];
        if (located.isFixed) {
          located.anchorElement?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        } else {
          const targetTop = Math.max(
            0,
            firstRect.top + window.scrollY - window.innerHeight / 2 + firstRect.height / 2
          );
          window.scrollTo({ top: targetTop, behavior: "smooth" });
        }

        const computeOverlayRects = (
          rects: DOMRect[],
          isFixed: boolean
        ): Array<{ left: number; top: number; width: number; height: number }> =>
          rects.map((r) => ({
            left: isFixed ? r.left : r.left + window.scrollX,
            top: isFixed ? r.top : r.top + window.scrollY,
            width: r.width,
            height: r.height,
          }));

        const sectionMeta = preferredSectionId
          ? SECTION_ID_TO_META[preferredSectionId]
          : null;

        setHighlightOverlay({
          rects: computeOverlayRects(located.rects, located.isFixed),
          isFixed: located.isFixed,
          sender: item.sender,
          sectionLabel:
            language === "vi" ? sectionMeta?.labelVi : sectionMeta?.labelEn,
        });

        // Re-measure after smooth scroll settles (important for fixed containers or layout shifts)
        setTimeout(() => {
          const refreshed = findDomRangeForText(
            item.selectedText || "",
            preferredSectionId
          );
          if (refreshed && refreshed.rects.length > 0) {
            setHighlightOverlay((prev) =>
              prev
                ? {
                    ...prev,
                    rects: computeOverlayRects(refreshed.rects, refreshed.isFixed),
                    isFixed: refreshed.isFixed,
                  }
                : null
            );
          }
        }, 480);

        if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = setTimeout(() => {
          setHighlightOverlay(null);
        }, 4800);
        return;
      }

      // Fallback: scroll to the matching section if the exact text was edited
      if (preferredSectionId) {
        const sectionEl = document.getElementById(preferredSectionId);
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
          showToast(
            language === "vi"
              ? "Đã cuộn tới khu vực chứa nhận xét (đoạn text gốc có thể đã được chỉnh sửa)."
              : "Scrolled to the related section (original text may have been edited)."
          );
          return;
        }
      }

      showToast(
        language === "vi"
          ? "Không tìm thấy đoạn văn bản này trên trang (nội dung có thể đã thay đổi)."
          : "Could not locate this exact text on the page (it may have been updated)."
      );
    },
    [language, metaCache, router, setLanguage, showToast]
  );

  // Execute pending cross-page jump after navigation
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_JUMP_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        item: ReviewItem;
        cached?: CachedReviewMeta;
      };
      if (parsed?.item && (parsed.item.pagePath || "/") === (pathname || "/")) {
        sessionStorage.removeItem(PENDING_JUMP_STORAGE_KEY);
        if (parsed.cached) {
          writeMetaCache(parsed.item.id, parsed.cached);
        }
        const timer = setTimeout(() => {
          setMetaCache(readMetaCache());
          void locateAndHighlightReview(parsed.item);
        }, 180);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore parse errors
    }
  }, [pathname, locateAndHighlightReview]);

  // Handle open add modal from selection
  const handleOpenAddModal = () => {
    setTooltipPos(null);
    setShowModalPromptPreview(false);
    setModalPromptCopied(false);
    setIsAddingModalOpen(true);
  };

  // Get or generate prompt for any review card
  const getPromptForReview = useCallback(
    (item: ReviewItem): { prompt: string; intentLabels: string[] } => {
      const cached = metaCache[item.id];
      const generated = generateReviewPrompt({
        content: item.content,
        selectedText: item.selectedText,
        pagePath: item.pagePath,
        sender: item.sender,
        sectionId: cached?.sectionId,
        projectTab: cached?.projectTab,
        language: cached?.language || language,
      });

      return {
        prompt: cached?.prompt || generated.prompt,
        intentLabels:
          language === "vi"
            ? generated.analysis.intentLabelsVi
            : generated.analysis.intentLabelsEn,
      };
    },
    [language, metaCache]
  );

  // Submit new review & automatically read natural language to generate AI prompt
  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSender = senderName.trim() || "reviewer";
    if (!reviewContent.trim()) return;

    const rawPath = window.location.pathname || "/";
    const currentPath = rawPath === "/dev" ? "/" : rawPath;
    const currentText = selectionText;
    const currentHint = { ...selectionDomHint };

    setSubmitting(true);
    try {
      const res = await createReview({
        content: reviewContent,
        sender: finalSender,
        selectedText: currentText || undefined,
        pagePath: currentPath,
      });

      if (res.success && res.review) {
        // Auto-read natural language and generate AI prompt (server LLM if configured, else built-in NLP)
        let finalPrompt =
          livePromptPreview?.prompt ||
          generateReviewPrompt({
            content: reviewContent,
            selectedText: currentText || undefined,
            pagePath: currentPath,
            sender: finalSender,
            sectionId: currentHint.sectionId,
            projectTab: currentHint.projectTab,
            language,
          }).prompt;

        try {
          const promptRes = await generateSmartPromptAction({
            content: reviewContent,
            selectedText: currentText || undefined,
            pagePath: currentPath,
            sender: finalSender,
            sectionId: currentHint.sectionId,
            projectTab: currentHint.projectTab,
            language,
          });
          if (promptRes.success && promptRes.prompt) {
            finalPrompt = promptRes.prompt;
          }
        } catch {
          // Keep built-in prompt fallback
        }

        writeMetaCache(res.review.id, {
          prompt: finalPrompt,
          sectionId: currentHint.sectionId,
          projectTab: currentHint.projectTab,
          language,
        });
        setMetaCache(readMetaCache());

        const createdReview = res.review as ReviewItem;
        setReviews((prev) => {
          const matchesPageFilter =
            selectedPage === "all" || createdReview.pagePath === selectedPage;
          const next = matchesPageFilter ? [createdReview, ...prev] : prev;
          setCounts({
            total: next.length,
            pending: next.filter((r) => r.status === "Chưa sửa").length,
            resolved: next.filter((r) => r.status === "Đã sửa").length,
          });
          return next;
        });
        setAvailablePages((prev) =>
          prev.includes(createdReview.pagePath)
            ? prev
            : [...prev, createdReview.pagePath]
        );

        setIsAddingModalOpen(false);
        setReviewContent("");
        setSelectionText("");
        setSelectionDomHint({ sectionId: null, projectTab: null });
        showToast(
          isDevRoute
            ? language === "vi"
              ? "Đã lưu nhận xét & tạo sẵn Prompt AI!"
              : "Review saved & AI Prompt generated!"
            : language === "vi"
            ? "Đã gửi nhận xét thành công! Cảm ơn bạn."
            : "Review submitted successfully! Thank you.",
          isDevRoute ? finalPrompt : undefined
        );
      } else {
        alert(res.error || "Có lỗi xảy ra");
      }
    } catch {
      alert("Lỗi kết nối");
    } finally {
      setSubmitting(false);
    }
  };

  // Copy prompt for a review card
  const handleCopyCardPrompt = async (
    e: React.MouseEvent,
    item: ReviewItem
  ) => {
    e.stopPropagation();
    const { prompt } = getPromptForReview(item);
    const ok = await copyTextToClipboard(prompt);
    if (ok) {
      setCopiedCardId(item.id);
      setTimeout(() => {
        setCopiedCardId((prev) => (prev === item.id ? null : prev));
      }, 2000);
      showToast(
        language === "vi"
          ? "Đã copy Prompt AI vào clipboard!"
          : "AI Prompt copied to clipboard!"
      );
    }
  };

  // Toggle status (only operation that reloads from server)
  const handleToggleStatus = async (
    e: React.MouseEvent,
    review: ReviewItem
  ) => {
    e.stopPropagation();
    if (updatingStatusId === review.id) return;
    const nextStatus = review.status === "Chưa sửa" ? "Đã sửa" : "Chưa sửa";
    setUpdatingStatusId(review.id);
    try {
      const res = await updateReviewStatus(
        review.id,
        nextStatus as "Chưa sửa" | "Đã sửa"
      );
      if (res.success) {
        setReviews((prev) => {
          const next = prev.map((r) =>
            r.id === review.id ? { ...r, status: nextStatus } : r
          );
          setCounts({
            total: next.length,
            pending: next.filter((r) => r.status === "Chưa sửa").length,
            resolved: next.filter((r) => r.status === "Đã sửa").length,
          });
          return next;
        });
        await fetchReviewsData({ showSpinner: false });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingStatusId((prev) => (prev === review.id ? null : prev));
    }
  };

  // Delete review
  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const confirmText =
      language === "vi"
        ? "Bạn có chắc chắn muốn xóa nhận xét này không?"
        : "Are you sure you want to delete this review?";
    if (!window.confirm(confirmText)) return;

    try {
      const res = await deleteReview(id);
      if (res.success) {
        setReviews((prev) => {
          const next = prev.filter((r) => r.id !== id);
          setCounts({
            total: next.length,
            pending: next.filter((r) => r.status === "Chưa sửa").length,
            resolved: next.filter((r) => r.status === "Đã sửa").length,
          });
          return next;
        });
        setSelectedReviewIds((prev) => prev.filter((rid) => rid !== id));
        setActiveReviewId((prev) => (prev === id ? null : prev));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filter reviews
  const filteredReviews = useMemo(
    () =>
      reviews.filter((r) => {
        if (statusFilter === "all") return true;
        return r.status === statusFilter;
      }),
    [reviews, statusFilter]
  );

  const selectedInView = useMemo(
    () => filteredReviews.filter((r) => selectedReviewIds.includes(r.id)),
    [filteredReviews, selectedReviewIds]
  );

  const batchTargetReviews = useMemo(
    () => (selectedInView.length > 0 ? selectedInView : filteredReviews),
    [selectedInView, filteredReviews]
  );

  const batchPromptText = useMemo(
    () =>
      generateBatchReviewPrompt(
        batchTargetReviews.map((item) => {
          const cached = metaCache[item.id];
          return {
            id: item.id,
            content: item.content,
            selectedText: item.selectedText,
            pagePath: item.pagePath,
            sender: item.sender,
            status: item.status,
            sectionId: cached?.sectionId,
            projectTab: cached?.projectTab,
            language: cached?.language || language,
          };
        })
      ),
    [batchTargetReviews, metaCache, language]
  );

  const toggleSelectReview = (e: React.SyntheticEvent, id: string) => {
    e.stopPropagation();
    setSelectedReviewIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllInView = () => {
    if (selectedInView.length === filteredReviews.length) {
      const viewIds = new Set(filteredReviews.map((r) => r.id));
      setSelectedReviewIds((prev) => prev.filter((id) => !viewIds.has(id)));
    } else {
      const merged = new Set([
        ...selectedReviewIds,
        ...filteredReviews.map((r) => r.id),
      ]);
      setSelectedReviewIds(Array.from(merged));
    }
  };

  const handleCopyBatchPrompt = async () => {
    if (!batchPromptText) return;
    const ok = await copyTextToClipboard(batchPromptText);
    if (ok) {
      setBatchCopied(true);
      setTimeout(() => setBatchCopied(false), 2000);
      showToast(
        language === "vi"
          ? `Đã copy Batch Prompt gồm ${batchTargetReviews.length} nhận xét!`
          : `Copied Batch Prompt for ${batchTargetReviews.length} comment(s)!`
      );
    }
  };

  const formatDate = (dateVal: Date | string) => {
    try {
      const d = new Date(dateVal);
      return d.toLocaleString(language === "vi" ? "vi-VN" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(dateVal);
    }
  };

  return (
    <>
      {/* ======================================================== */}
      {/* 0. TARGET TEXT JUMP HIGHLIGHT OVERLAY                    */}
      {/* ======================================================== */}
      {highlightOverlay && highlightOverlay.rects.length > 0 && (
        <div
          className={`${
            highlightOverlay.isFixed ? "fixed" : "absolute"
          } inset-0 pointer-events-none z-40 review-ignore`}
          aria-hidden="true"
        >
          {highlightOverlay.rects.map((rect, idx) => (
            <div
              key={idx}
              style={{
                left: `${rect.left - 3}px`,
                top: `${rect.top - 2}px`,
                width: `${rect.width + 6}px`,
                height: `${rect.height + 4}px`,
              }}
              className="absolute rounded-md bg-[#FEE79A]/60 ring-2 ring-[#EF6F8E] shadow-[0_0_0_4px_rgba(239,111,142,0.2)] animate-pulse"
            />
          ))}

          {/* Floating indicator pill pointing to first matched rect */}
          <div
            style={{
              left: `${Math.max(12, highlightOverlay.rects[0].left)}px`,
              top: `${Math.max(12, highlightOverlay.rects[0].top - 34)}px`,
            }}
            className="absolute inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#21151A] text-white text-[11px] font-bold shadow-xl border border-[#FEE79A]/60 animate-in fade-in zoom-in-95 duration-200 whitespace-nowrap"
          >
            <MapPin className="w-3 h-3 text-[#FEE79A]" />
            <span>
              {language === "vi"
                ? `Vị trí nhận xét (${highlightOverlay.sender})`
                : `Review target (${highlightOverlay.sender})`}
            </span>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. FLOATING TOOLTIP ON TEXT SELECTION                    */}
      {/* ======================================================== */}
      {tooltipPos && !isAddingModalOpen && (
        <div
          className={`fixed z-50 -translate-x-1/2 transition-all duration-150 animate-in fade-in zoom-in-95 review-ignore ${
            tooltipPos.placement === "top" ? "-translate-y-full" : "translate-y-0"
          }`}
          style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
        >
          {tooltipPos.placement === "bottom" && (
            <div className="w-2 h-2 bg-[#21151A] rotate-45 mx-auto -mb-1 pointer-events-none"></div>
          )}
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#21151A] text-white rounded-full shadow-2xl hover:bg-[#EF6F8E] transition-colors text-xs font-semibold cursor-pointer border border-white/20 hover:scale-105 active:scale-95"
            title={
              language === "vi"
                ? "Thêm nhận xét cho đoạn này"
                : "Add review for this selection"
            }
          >
            <MessageSquarePlus className="w-3.5 h-3.5 text-[#FEE79A]" />
            <span>{language === "vi" ? "Thêm nhận xét" : "Add Comment"}</span>
          </button>
          {tooltipPos.placement === "top" && (
            <div className="w-2 h-2 bg-[#21151A] rotate-45 mx-auto -mt-1 pointer-events-none"></div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. MODAL: ADD COMMENT POPUP + LIVE AI PROMPT GENERATOR   */}
      {/* ======================================================== */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 review-ignore">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#21151A]/10 flex flex-col gap-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#21151A]/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#EF6F8E]/20 text-[#D93863] flex items-center justify-center">
                  <MessageSquarePlus className="w-4 h-4" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#21151A]">
                  {language === "vi"
                    ? "Thêm nhận xét & góp ý"
                    : "Add Feedback & Review"}
                </h3>
              </div>
              <button
                onClick={() => setIsAddingModalOpen(false)}
                className="p-1.5 text-[#756369] hover:text-[#21151A] hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Selected Text Preview */}
            {selectionText && (
              <div className="p-3.5 bg-[#FFF6F8] rounded-2xl border border-dashed border-[#EF6F8E]/30 text-xs text-[#21151A] flex items-start gap-2">
                <Quote className="w-4 h-4 text-[#EF6F8E] flex-shrink-0 mt-0.5" />
                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="font-bold text-[#D93863]">
                      {language === "vi"
                        ? "Đoạn văn bản được chọn:"
                        : "Selected text:"}
                    </span>
                    {selectionDomHint.sectionId &&
                      SECTION_ID_TO_META[selectionDomHint.sectionId] && (
                        <span className="px-2 py-0.5 bg-white rounded-md border border-[#EF6F8E]/25 text-[10px] font-semibold text-[#21151A] truncate max-w-[180px]">
                          {language === "vi"
                            ? SECTION_ID_TO_META[selectionDomHint.sectionId].labelVi
                            : SECTION_ID_TO_META[selectionDomHint.sectionId].labelEn}
                        </span>
                      )}
                  </div>
                  <p className="italic text-[#756369] line-clamp-3">
                    &ldquo;{selectionText}&rdquo;
                  </p>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleCreateReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#21151A] mb-1">
                  {language === "vi"
                    ? "Người gửi (Tên hoặc Email):"
                    : "Sender (Name or Email):"}
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="reviewer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#21151A]/20 bg-[#FFF6F8]/60 text-sm focus:border-[#EF6F8E] outline-none text-[#21151A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#21151A] mb-1">
                  {language === "vi"
                    ? "Nội dung nhận xét (ngôn ngữ tự nhiên):"
                    : "Review / Feedback (natural language):"}
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewContent}
                  onChange={(e) => setReviewContent(e.target.value)}
                  placeholder={
                    language === "vi"
                      ? "Ví dụ: đoạn này viết lại cho tự nhiên hơn, hoặc sửa thành '...', hoặc đổi màu nền..."
                      : "Example: rewrite this to sound more natural, replace with '...', or adjust spacing..."
                  }
                  className="w-full p-3.5 rounded-xl border border-[#21151A]/20 bg-[#FFF6F8]/60 text-sm focus:border-[#EF6F8E] outline-none text-[#21151A] resize-none"
                />
              </div>

              {/* Live Auto-Generated AI Prompt Preview (only on /dev) */}
              {isDevRoute && livePromptPreview && (
                <div className="p-3.5 rounded-2xl bg-[#21151A]/[0.03] border border-[#21151A]/15 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#21151A]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D93863]" />
                      <span>
                        {language === "vi"
                          ? "Prompt AI tự động phân tích"
                          : "Auto-generated AI Prompt"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setShowModalPromptPreview((prev) => !prev)
                        }
                        className="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#756369] hover:text-[#21151A] hover:bg-black/5 flex items-center gap-1"
                      >
                        <span>
                          {showModalPromptPreview
                            ? language === "vi"
                              ? "Thu gọn"
                              : "Hide"
                            : language === "vi"
                            ? "Xem chi tiết"
                            : "Preview"}
                        </span>
                        {showModalPromptPreview ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await copyTextToClipboard(
                            livePromptPreview.prompt
                          );
                          if (ok) {
                            setModalPromptCopied(true);
                            setTimeout(() => setModalPromptCopied(false), 2000);
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#21151A] hover:bg-[#150D10] text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                      >
                        {modalPromptCopied ? (
                          <>
                            <Check className="w-3 h-3 text-[#FEE79A]" />
                            <span>
                              {language === "vi" ? "Đã copy!" : "Copied!"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-[#FEE79A]" />
                            <span>
                              {language === "vi"
                                ? "Copy Prompt"
                                : "Copy Prompt"}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Detected Intents */}
                  <div className="flex flex-wrap gap-1.5">
                    {(language === "vi"
                      ? livePromptPreview.analysis.intentLabelsVi
                      : livePromptPreview.analysis.intentLabelsEn
                    ).map((label, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full bg-[#FFF0F3] border border-[#EF6F8E]/30 text-[10px] font-bold text-[#D93863]"
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  {showModalPromptPreview && (
                    <pre className="p-3 rounded-xl bg-white border border-[#21151A]/10 text-[11px] font-mono text-[#21151A] whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                      {livePromptPreview.prompt}
                    </pre>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#756369] hover:bg-black/5 transition-colors"
                >
                  {language === "vi" ? "Hủy" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-[#EF6F8E] hover:bg-[#D93863] text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isDevRoute
                      ? language === "vi"
                        ? "Gửi & tạo Prompt"
                        : "Submit & Generate"
                      : language === "vi"
                      ? "Gửi nhận xét"
                      : "Submit Review"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. FLOATING ACTION BUTTON (BOTTOM-RIGHT)                 */}
      {/* ======================================================== */}
      {!isDrawerOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 review-ignore">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 bg-[#21151A] hover:bg-[#150D10] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-white/20 group"
            aria-label="Quản lý nhận xét"
          >
            <div className="relative">
              <MessageSquare className="w-5 h-5 text-[#FEE79A] group-hover:scale-110 transition-transform" />
              {counts.pending > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#EF6F8E] text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                  {counts.pending}
                </span>
              )}
            </div>
            <span className="font-heading font-bold text-xs sm:text-sm hidden sm:inline">
              {language === "vi" ? "Quản lý nhận xét" : "Reviews"}
            </span>
            {counts.pending > 0 && (
              <span className="bg-[#EF6F8E]/30 text-[#FEE79A] px-2 py-0.5 rounded-full text-[10px] font-mono hidden md:inline">
                {counts.pending} {language === "vi" ? "chưa sửa" : "pending"}
              </span>
            )}
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. FLOATING PARALLEL COMMENT SIDEBAR (NON-BLOCKING)      */}
      {/* ======================================================== */}
      {isDrawerOpen && (
        <aside
          ref={drawerRef}
          aria-label={
            language === "vi"
              ? "Thanh nhận xét nổi song song"
              : "Floating review sidebar"
          }
          className="fixed top-3 right-3 bottom-3 sm:top-5 sm:right-5 sm:bottom-5 z-40 w-[calc(100vw-24px)] sm:w-[375px] lg:w-[400px] bg-[#FFF6F8] rounded-3xl shadow-2xl flex flex-col justify-between border border-[#21151A]/15 overflow-hidden animate-in slide-in-from-right duration-200 review-ignore"
        >
          {/* Sidebar Top Header */}
          <div className="p-4 sm:p-5 bg-white border-b border-[#21151A]/10 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#21151A] flex items-center gap-2 truncate">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#EF6F8E] flex-shrink-0" />
                  <span className="truncate">
                    {language === "vi"
                      ? "Nhận xét trang web"
                      : "Page Reviews"}
                  </span>
                </h3>
                <p className="font-sans text-[11px] text-[#756369] mt-0.5 leading-snug">
                  {language === "vi"
                    ? "Nổi song song • Bấm để nhảy tới đúng đoạn chữ"
                    : "Side-by-side • Click a comment to jump to text"}
                </p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => void fetchReviewsData({ showSpinner: true })}
                  disabled={loadingReviews}
                  title={language === "vi" ? "Tải lại dữ liệu" : "Refresh"}
                  className="p-2 text-[#756369] hover:text-[#21151A] hover:bg-black/5 rounded-xl transition-colors"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${loadingReviews ? "animate-spin" : ""}`}
                  />
                </button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  title={language === "vi" ? "Thu gọn" : "Close"}
                  className="p-2 text-[#756369] hover:text-[#21151A] hover:bg-black/5 rounded-xl transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

              {/* Status & Page Filters */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                {/* Status Segmented Buttons */}
                <div className="flex items-center p-1 bg-[#FFF6F8] rounded-2xl border border-[#21151A]/10 text-xs font-semibold">
                  <button
                    onClick={() => setStatusFilter("all")}
                    className={`px-3 py-1.5 rounded-xl transition-all ${
                      statusFilter === "all"
                        ? "bg-[#21151A] text-white shadow-sm"
                        : "text-[#756369] hover:text-[#21151A]"
                    }`}
                  >
                    {language === "vi" ? "Tất cả" : "All"} ({counts.total})
                  </button>
                  <button
                    onClick={() => setStatusFilter("Chưa sửa")}
                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                      statusFilter === "Chưa sửa"
                        ? "bg-[#D93863] text-white shadow-sm"
                        : "text-[#756369] hover:text-[#21151A]"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    <span>{language === "vi" ? "Chưa sửa" : "Pending"}</span>
                    <span>({counts.pending})</span>
                  </button>
                  <button
                    onClick={() => setStatusFilter("Đã sửa")}
                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                      statusFilter === "Đã sửa"
                        ? "bg-[#1E7E34] text-white shadow-sm"
                        : "text-[#756369] hover:text-[#21151A]"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{language === "vi" ? "Đã sửa" : "Resolved"}</span>
                    <span>({counts.resolved})</span>
                  </button>
                </div>

                {/* Page Selector */}
                <div className="flex items-center gap-1.5 text-xs text-[#756369]">
                  <span className="font-medium">
                    {language === "vi" ? "Trang:" : "Page:"}
                  </span>
                  <select
                    value={selectedPage}
                    onChange={(e) => setSelectedPage(e.target.value)}
                    className="bg-white border border-[#21151A]/15 rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#21151A] outline-none cursor-pointer focus:border-[#EF6F8E]"
                  >
                    <option value="all">
                      {language === "vi" ? "Tất cả các trang" : "All Pages"}
                    </option>
                    {availablePages.map((pg, idx) => (
                      <option key={idx} value={pg}>
                        {pg === "/"
                          ? language === "vi"
                            ? "Trang chủ (/)"
                            : "Home (/)"
                          : pg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Batch Copy Prompt Toolbar (only on /dev) */}
              {isDevRoute && filteredReviews.length > 0 && (
                <div className="pt-3 border-t border-[#21151A]/10 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#21151A] hover:text-[#D93863] transition-colors cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={
                          filteredReviews.length > 0 &&
                          selectedInView.length === filteredReviews.length
                        }
                        onChange={toggleSelectAllInView}
                        className="w-3.5 h-3.5 rounded accent-[#D93863] cursor-pointer"
                        aria-label={
                          language === "vi" ? "Chọn tất cả" : "Select all"
                        }
                      />
                      <span>
                        {selectedInView.length > 0
                          ? language === "vi"
                            ? `Đã chọn ${selectedInView.length}/${filteredReviews.length}`
                            : `${selectedInView.length}/${filteredReviews.length} selected`
                          : language === "vi"
                          ? `Chọn nhận xét (mặc định copy cả ${filteredReviews.length})`
                          : `Select items (defaults to all ${filteredReviews.length})`}
                      </span>
                    </label>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setShowBatchPreview((prev) => !prev)}
                        className="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold text-[#756369] hover:text-[#21151A] hover:bg-black/5 transition-colors flex items-center gap-1"
                      >
                        <span>
                          {showBatchPreview
                            ? language === "vi"
                              ? "Ẩn xem trước"
                              : "Hide preview"
                            : language === "vi"
                            ? "Xem Batch"
                            : "Preview"}
                        </span>
                        {showBatchPreview ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleCopyBatchPrompt()}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
                          batchCopied
                            ? "bg-[#1E7E34] text-white"
                            : "bg-[#21151A] hover:bg-[#150D10] text-white"
                        }`}
                      >
                        {batchCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#FEE79A]" />
                            <span>
                              {language === "vi"
                                ? `Đã copy (${batchTargetReviews.length})`
                                : `Copied (${batchTargetReviews.length})`}
                            </span>
                          </>
                        ) : (
                          <>
                            <Layers className="w-3.5 h-3.5 text-[#FEE79A]" />
                            <span>
                              {selectedInView.length > 0
                                ? language === "vi"
                                  ? `Copy đã chọn (${selectedInView.length})`
                                  : `Copy Selected (${selectedInView.length})`
                                : language === "vi"
                                ? `Copy Batch Prompt (${filteredReviews.length})`
                                : `Copy Batch Prompt (${filteredReviews.length})`}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {showBatchPreview && (
                    <pre className="p-3 rounded-2xl bg-[#FFF6F8] border border-[#21151A]/10 text-[11px] font-mono text-[#21151A] whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                      {batchPromptText}
                    </pre>
                  )}
                </div>
              )}
            </div>

            {/* Drawer Body: Review Cards List */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3.5">
              {loadingReviews && reviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-[#756369] gap-3">
                  <span className="w-6 h-6 border-2 border-[#EF6F8E]/30 border-t-[#EF6F8E] rounded-full animate-spin"></span>
                  <span className="text-xs">
                    {language === "vi"
                      ? "Đang tải nhận xét..."
                      : "Loading reviews..."}
                  </span>
                </div>
              ) : filteredReviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center px-4 bg-white rounded-3xl border border-dashed border-[#21151A]/10">
                  <div className="w-14 h-14 rounded-full bg-[#FFF0F3] text-[#EF6F8E] flex items-center justify-center mb-3">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-[#21151A]">
                    {language === "vi"
                      ? "Chưa có nhận xét nào"
                      : "No reviews found"}
                  </h4>
                  <p className="text-xs text-[#756369] mt-1 max-w-xs leading-relaxed">
                    {language === "vi"
                      ? "Khi bạn hoặc khách bôi đen chữ trên trang web và bấm 'Thêm nhận xét', ý kiến sẽ xuất hiện ở đây."
                      : "When you or visitors highlight text on the site and click 'Add Comment', reviews will appear here."}
                  </p>
                </div>
              ) : (
                filteredReviews.map((item) => {
                  const { prompt, intentLabels } = getPromptForReview(item);
                  const isCopied = copiedCardId === item.id;
                  const isPromptExpanded = expandedPromptId === item.id;
                  const isActiveCard = activeReviewId === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => void locateAndHighlightReview(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          void locateAndHighlightReview(item);
                        }
                      }}
                      title={
                        item.selectedText
                          ? language === "vi"
                            ? "Bấm để đi tới đúng đoạn văn bản này"
                            : "Click to jump to this exact text"
                          : undefined
                      }
                      className={`bg-white rounded-3xl p-4 sm:p-5 border transition-all duration-200 shadow-sm flex flex-col gap-3 cursor-pointer group hover:shadow-md ${
                        isActiveCard
                          ? "ring-2 ring-[#EF6F8E] border-[#EF6F8E]"
                          : item.status === "Chưa sửa"
                          ? "border-[#EF6F8E]/30 hover:border-[#EF6F8E]"
                          : "border-[#1E7E34]/20 opacity-90 hover:opacity-100"
                      }`}
                    >
                      {/* Card Header: Checkbox (only on /dev), Sender, Time, Status */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          {isDevRoute && (
                            <input
                              type="checkbox"
                              checked={selectedReviewIds.includes(item.id)}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => toggleSelectReview(e, item.id)}
                              title={
                                language === "vi"
                                  ? "Chọn để copy vào Batch Prompt"
                                  : "Select for Batch Prompt"
                              }
                              className="mt-1 w-4 h-4 rounded accent-[#D93863] cursor-pointer flex-shrink-0"
                            />
                          )}
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                                {item.sender}
                              </h4>
                              {item.selectedText && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFF6F8] group-hover:bg-[#EF6F8E] text-[#D93863] group-hover:text-white text-[10px] font-bold border border-[#EF6F8E]/25 transition-colors">
                                  <MapPin className="w-2.5 h-2.5" />
                                  <span>
                                    {language === "vi"
                                      ? "Đi tới đoạn chữ"
                                      : "Jump to text"}
                                  </span>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-[11px] text-[#756369] mt-0.5">
                              <span className="font-mono">
                                {formatDate(item.createdAt)}
                              </span>
                              <span>•</span>
                              <span className="px-2 py-0.5 bg-[#FFF6F8] rounded-md font-mono text-[10px] text-[#21151A]">
                                {item.pagePath}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                            item.status === "Chưa sửa"
                              ? "bg-[#FFF0F3] text-[#D93863] border border-[#EF6F8E]/30"
                              : "bg-[#E6F4EA] text-[#1E7E34] border border-[#1E7E34]/20"
                          }`}
                        >
                          {item.status === "Chưa sửa" ? (
                            <Clock className="w-3 h-3 text-[#D93863]" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3 text-[#1E7E34]" />
                          )}
                          <span>
                            {item.status === "Chưa sửa"
                              ? language === "vi"
                                ? "Chưa sửa"
                                : "Pending"
                              : language === "vi"
                              ? "Đã sửa"
                              : "Resolved"}
                          </span>
                        </span>
                      </div>

                      {/* Selected Text Reference */}
                      {item.selectedText && (
                        <div className="p-3 bg-[#FFF6F8] group-hover:bg-[#FFF0F3] rounded-2xl border-l-4 border-[#EF6F8E] text-xs text-[#21151A] transition-colors">
                          <span className="font-bold text-[#D93863] text-[10px] uppercase tracking-wider block mb-0.5">
                            {language === "vi"
                              ? "Nội dung được bôi đen (bấm để nhảy tới):"
                              : "Highlighted text (click to locate):"}
                          </span>
                          <p className="italic text-[#756369] line-clamp-2">
                            &ldquo;{item.selectedText}&rdquo;
                          </p>
                        </div>
                      )}

                      {/* Review Content */}
                      <p className="font-sans text-xs sm:text-sm text-[#21151A] leading-relaxed whitespace-pre-wrap">
                        {item.content}
                      </p>

                      {/* Auto-Detected Intent Chips + Expandable Prompt (only on /dev) */}
                      {isDevRoute && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="flex flex-col gap-2 cursor-default"
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {intentLabels.slice(0, 3).map((label, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 rounded-md bg-[#21151A]/[0.04] text-[#756369] text-[10px] font-semibold border border-[#21151A]/10"
                                >
                                  {label}
                                </span>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedPromptId((prev) =>
                                  prev === item.id ? null : item.id
                                );
                              }}
                              className="text-[11px] font-semibold text-[#D93863] hover:underline flex items-center gap-1"
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>
                                {isPromptExpanded
                                  ? language === "vi"
                                    ? "Ẩn Prompt AI"
                                    : "Hide AI Prompt"
                                  : language === "vi"
                                  ? "Xem Prompt AI"
                                  : "View AI Prompt"}
                              </span>
                            </button>
                          </div>

                          {isPromptExpanded && (
                            <pre className="p-3 rounded-2xl bg-[#FFF6F8] border border-[#21151A]/10 text-[11px] font-mono text-[#21151A] whitespace-pre-wrap max-h-52 overflow-y-auto leading-relaxed">
                              {prompt}
                            </pre>
                          )}
                        </div>
                      )}

                      {/* Card Actions */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="pt-3 border-t border-[#21151A]/10 flex flex-wrap items-center justify-between gap-2 text-xs cursor-default"
                      >
                        <div className="flex items-center gap-2 flex-wrap">
                          {isDevRoute && (
                            <button
                              type="button"
                              onClick={(e) => void handleCopyCardPrompt(e, item)}
                              className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                                isCopied
                                  ? "bg-[#1E7E34] text-white"
                                  : "bg-[#FEE79A] hover:bg-[#FEDC70] text-[#21151A] border border-[#21151A]/10"
                              }`}
                              title={
                                language === "vi"
                                  ? "Copy prompt AI để dán vào công cụ lập trình"
                                  : "Copy generated AI prompt"
                              }
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>
                                    {language === "vi" ? "Đã copy!" : "Copied!"}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Sparkles className="w-3.5 h-3.5 text-[#D93863]" />
                                  <span>
                                    {language === "vi"
                                      ? "Copy Prompt AI"
                                      : "Copy AI Prompt"}
                                  </span>
                                </>
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            disabled={updatingStatusId === item.id}
                            onClick={(e) => void handleToggleStatus(e, item)}
                            className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all disabled:opacity-60 ${
                              item.status === "Chưa sửa"
                                ? "bg-[#1E7E34] text-white hover:bg-[#155d27] shadow-sm"
                                : "bg-[#21151A] text-white hover:bg-[#150D10]"
                            }`}
                          >
                            {updatingStatusId === item.id ? (
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            ) : item.status === "Chưa sửa" ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>
                                  {language === "vi"
                                    ? "Đánh dấu đã sửa"
                                    : "Mark as Resolved"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Clock className="w-3.5 h-3.5" />
                                <span>
                                  {language === "vi"
                                    ? "Chuyển về chưa sửa"
                                    : "Reopen"}
                                </span>
                              </>
                            )}
                            {updatingStatusId === item.id && (
                              <span>
                                {language === "vi" ? "Đang cập nhật..." : "Updating..."}
                              </span>
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => void handleDelete(e, item.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          title={
                            language === "vi"
                              ? "Xóa nhận xét"
                              : "Delete review"
                          }
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Sidebar Bottom Info */}
            <div className="px-4 py-3 bg-white border-t border-[#21151A]/10 text-center text-[11px] text-[#756369]">
              <span>
                {language === "vi"
                  ? "Dữ liệu được lưu trữ trực tiếp trên Supabase."
                  : "All comments are persisted on Supabase Postgres."}
              </span>
            </div>
        </aside>
      )}

      {/* ======================================================== */}
      {/* 5. TOAST NOTIFICATION (WITH QUICK COPY PROMPT BUTTON)    */}
      {/* ======================================================== */}
      {toastState && (
        <div className="fixed bottom-20 right-6 z-50 bg-[#21151A] text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 border border-white/20 review-ignore max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-[#44A047] flex-shrink-0" />
          <span className="flex-1">{toastState.message}</span>
          {toastState.promptToCopy && (
            <button
              type="button"
              onClick={async () => {
                if (!toastState.promptToCopy) return;
                const ok = await copyTextToClipboard(toastState.promptToCopy);
                if (ok) {
                  setToastState((prev) =>
                    prev ? { ...prev, copied: true } : null
                  );
                }
              }}
              className="px-2.5 py-1 rounded-lg bg-[#FEE79A] hover:bg-[#FEDC70] text-[#21151A] font-bold flex items-center gap-1 flex-shrink-0 transition-colors"
            >
              {toastState.copied ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>{language === "vi" ? "Đã copy" : "Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>{language === "vi" ? "Copy Prompt" : "Copy Prompt"}</span>
                </>
              )}
            </button>
          )}
        </div>
      )}
    </>
  );
}
