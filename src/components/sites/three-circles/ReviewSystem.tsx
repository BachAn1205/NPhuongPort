"use client";

import React, { useState, useEffect, useRef } from "react";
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
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  getReviews,
  createReview,
  updateReviewStatus,
  deleteReview,
} from "@/app/actions/reviews";

interface ReviewItem {
  id: string;
  content: string;
  sender: string;
  status: string;
  selectedText: string | null;
  pagePath: string;
  createdAt: Date | string;
}

export function ReviewSystem() {
  const { language } = useLanguage();

  // Floating selection state
  const [selectionText, setSelectionText] = useState<string>("");
  const [tooltipPos, setTooltipPos] = useState<{
    x: number;
    y: number;
    placement: "top" | "bottom";
  } | null>(null);
  const [isAddingModalOpen, setIsAddingModalOpen] = useState<boolean>(false);

  // New review form
  const [senderName, setSenderName] = useState<string>("");
  const [reviewContent, setReviewContent] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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

  const drawerRef = useRef<HTMLDivElement>(null);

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
          // If selection is scrolled completely out of viewport, hide tooltip
          if (rect.bottom < 0 || rect.top > window.innerHeight) {
            setTooltipPos(null);
            return;
          }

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

  // 2. Fetch reviews data
  const fetchReviewsData = async () => {
    setLoadingReviews(true);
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
      setLoadingReviews(false);
    }
  };

  useEffect(() => {
    fetchReviewsData();
  }, [selectedPage]);

  // Toast auto-hide
  useEffect(() => {
    if (toastMsg) {
      const timer = setTimeout(() => setToastMsg(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  // Handle open add modal from selection
  const handleOpenAddModal = () => {
    setTooltipPos(null);
    setIsAddingModalOpen(true);
  };

  // Submit new review
  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewContent.trim() || !senderName.trim()) return;

    setSubmitting(true);
    try {
      const res = await createReview({
        content: reviewContent,
        sender: senderName,
        selectedText: selectionText || undefined,
        pagePath: window.location.pathname || "/",
      });

      if (res.success) {
        setIsAddingModalOpen(false);
        setReviewContent("");
        setSelectionText("");
        setToastMsg(
          language === "vi"
            ? "Đã gửi nhận xét thành công! Cảm ơn bạn."
            : "Review submitted successfully! Thank you."
        );
        fetchReviewsData();
      } else {
        alert(res.error || "Có lỗi xảy ra");
      }
    } catch {
      alert("Lỗi kết nối");
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle status
  const handleToggleStatus = async (review: ReviewItem) => {
    const nextStatus = review.status === "Chưa sửa" ? "Đã sửa" : "Chưa sửa";
    try {
      const res = await updateReviewStatus(review.id, nextStatus as "Chưa sửa" | "Đã sửa");
      if (res.success) {
        setReviews((prev) =>
          prev.map((r) => (r.id === review.id ? { ...r, status: nextStatus } : r))
        );
        fetchReviewsData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete review
  const handleDelete = async (id: string) => {
    const confirmText =
      language === "vi"
        ? "Bạn có chắc chắn muốn xóa nhận xét này không?"
        : "Are you sure you want to delete this review?";
    if (!window.confirm(confirmText)) return;

    try {
      const res = await deleteReview(id);
      if (res.success) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
        fetchReviewsData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filter reviews
  const filteredReviews = reviews.filter((r) => {
    if (statusFilter === "all") return true;
    return r.status === statusFilter;
  });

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
            title={language === "vi" ? "Thêm nhận xét cho đoạn này" : "Add review for this selection"}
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
      {/* 2. MODAL: ADD COMMENT POPUP                              */}
      {/* ======================================================== */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200 review-ignore">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-[#21151A]/10 flex flex-col gap-5">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#21151A]/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#EF6F8E]/20 text-[#D93863] flex items-center justify-center">
                  <MessageSquarePlus className="w-4 h-4" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#21151A]">
                  {language === "vi" ? "Thêm nhận xét & góp ý" : "Add Feedback & Review"}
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
                  <span className="font-bold text-[#D93863] block mb-0.5">
                    {language === "vi" ? "Đoạn văn bản được chọn:" : "Selected text:"}
                  </span>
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
                  {language === "vi" ? "Người gửi (Tên hoặc Email):" : "Sender (Name or Email):"}
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={
                    language === "vi" ? "Ví dụ: Nguyễn Văn A hoặc an@example.com" : "e.g. Alex or alex@example.com"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#21151A]/20 bg-[#FFF6F8]/60 text-sm focus:border-[#EF6F8E] outline-none text-[#21151A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#21151A] mb-1">
                  {language === "vi" ? "Nội dung nhận xét / đóng góp ý kiến:" : "Review / Feedback content:"}
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewContent}
                  onChange={(e) => setReviewContent(e.target.value)}
                  placeholder={
                    language === "vi"
                      ? "Ghi chú những điểm cần sửa, cảm nhận hoặc ý tưởng cải thiện..."
                      : "Write your notes, suggestions, or comments here..."
                  }
                  className="w-full p-3.5 rounded-xl border border-[#21151A]/20 bg-[#FFF6F8]/60 text-sm focus:border-[#EF6F8E] outline-none text-[#21151A] resize-none"
                />
              </div>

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
                  <span>{language === "vi" ? "Gửi nhận xét" : "Submit Review"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. FLOATING ACTION BUTTON (BOTTOM-RIGHT)                 */}
      {/* ======================================================== */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2 review-ignore">
        <button
          onClick={() => {
            setIsDrawerOpen(true);
            fetchReviewsData();
          }}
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

      {/* ======================================================== */}
      {/* 4. DRAWER / MODAL: REVIEW MANAGEMENT BY PAGE             */}
      {/* ======================================================== */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end animate-in fade-in duration-200 review-ignore">
          <div
            ref={drawerRef}
            className="w-full max-w-xl h-full bg-[#FFF6F8] shadow-2xl flex flex-col justify-between border-l border-[#21151A]/10 animate-in slide-in-from-right duration-300"
          >
            {/* Drawer Top Header */}
            <div className="p-5 sm:p-6 bg-white border-b border-[#21151A]/10 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#21151A] flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#EF6F8E]" />
                    <span>{language === "vi" ? "Quản lý nhận xét trang web" : "Page Reviews Manager"}</span>
                  </h3>
                  <p className="font-sans text-xs text-[#756369] mt-0.5">
                    {language === "vi"
                      ? "Xem, lọc và cập nhật trạng thái các góp ý từ khách hàng"
                      : "Browse, filter and update visitor comments & feedback"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={fetchReviewsData}
                    disabled={loadingReviews}
                    title={language === "vi" ? "Tải lại dữ liệu" : "Refresh"}
                    className="p-2 text-[#756369] hover:text-[#21151A] hover:bg-black/5 rounded-xl transition-colors"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingReviews ? "animate-spin" : ""}`} />
                  </button>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 text-[#756369] hover:text-[#21151A] hover:bg-black/5 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5" />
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

                {/* Page Selector (theo từng trang) */}
                <div className="flex items-center gap-1.5 text-xs text-[#756369]">
                  <span className="font-medium">{language === "vi" ? "Trang:" : "Page:"}</span>
                  <select
                    value={selectedPage}
                    onChange={(e) => setSelectedPage(e.target.value)}
                    className="bg-white border border-[#21151A]/15 rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#21151A] outline-none cursor-pointer focus:border-[#EF6F8E]"
                  >
                    <option value="all">{language === "vi" ? "Tất cả các trang" : "All Pages"}</option>
                    {availablePages.map((pg, idx) => (
                      <option key={idx} value={pg}>
                        {pg === "/" ? (language === "vi" ? "Trang chủ (/)" : "Home (/)") : pg}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Drawer Body: Review Cards List */}
            <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4">
              {loadingReviews ? (
                <div className="flex flex-col items-center justify-center py-20 text-[#756369] gap-3">
                  <span className="w-6 h-6 border-2 border-[#EF6F8E]/30 border-t-[#EF6F8E] rounded-full animate-spin"></span>
                  <span className="text-xs">{language === "vi" ? "Đang tải nhận xét..." : "Loading reviews..."}</span>
                </div>
              ) : filteredReviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center px-4 bg-white rounded-3xl border border-dashed border-[#21151A]/10">
                  <div className="w-14 h-14 rounded-full bg-[#FFF0F3] text-[#EF6F8E] flex items-center justify-center mb-3">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-base text-[#21151A]">
                    {language === "vi" ? "Chưa có nhận xét nào" : "No reviews found"}
                  </h4>
                  <p className="text-xs text-[#756369] mt-1 max-w-xs leading-relaxed">
                    {language === "vi"
                      ? "Khi bạn hoặc khách bôi đen chữ trên trang web và bấm 'Thêm nhận xét', ý kiến sẽ xuất hiện ở đây."
                      : "When you or visitors highlight text on the site and click 'Add Comment', reviews will appear here."}
                  </p>
                </div>
              ) : (
                filteredReviews.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-3xl p-5 border transition-all duration-200 shadow-sm flex flex-col gap-3.5 ${
                      item.status === "Chưa sửa"
                        ? "border-[#EF6F8E]/30 hover:border-[#EF6F8E]"
                        : "border-[#1E7E34]/20 opacity-90"
                    }`}
                  >
                    {/* Card Header: Sender, Time, Status */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-[#21151A]">
                          {item.sender}
                        </h4>
                        <div className="flex items-center gap-2 text-[11px] text-[#756369] mt-0.5">
                          <span className="font-mono">{formatDate(item.createdAt)}</span>
                          <span>•</span>
                          <span className="px-2 py-0.5 bg-[#FFF6F8] rounded-md font-mono text-[10px] text-[#21151A]">
                            {item.pagePath}
                          </span>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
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
                      <div className="p-3 bg-[#FFF6F8] rounded-2xl border-l-4 border-[#EF6F8E] text-xs text-[#21151A]">
                        <span className="font-bold text-[#D93863] text-[10px] uppercase tracking-wider block mb-0.5">
                          {language === "vi" ? "Nội dung được bôi đen:" : "Highlighted text:"}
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

                    {/* Card Actions */}
                    <div className="pt-3 border-t border-[#21151A]/10 flex items-center justify-between text-xs">
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 transition-all ${
                          item.status === "Chưa sửa"
                            ? "bg-[#1E7E34] text-white hover:bg-[#155d27] shadow-sm"
                            : "bg-[#21151A] text-white hover:bg-[#150D10]"
                        }`}
                      >
                        {item.status === "Chưa sửa" ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{language === "vi" ? "Đánh dấu đã sửa" : "Mark as Resolved"}</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{language === "vi" ? "Chuyển về chưa sửa" : "Reopen"}</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        title={language === "vi" ? "Xóa nhận xét" : "Delete review"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Bottom Info */}
            <div className="p-4 bg-white border-t border-[#21151A]/10 text-center text-xs text-[#756369]">
              <span>
                {language === "vi"
                  ? "Dữ liệu được lưu trữ trực tiếp trên cơ sở dữ liệu Supabase."
                  : "All comments are securely persisted on Supabase Postgres."}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. TOAST NOTIFICATION                                    */}
      {/* ======================================================== */}
      {toastMsg && (
        <div className="fixed bottom-20 right-6 z-50 bg-[#21151A] text-white px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 border border-white/20 review-ignore">
          <CheckCircle2 className="w-4 h-4 text-[#44A047]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
