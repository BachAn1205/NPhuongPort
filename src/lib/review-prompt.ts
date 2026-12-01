import { translations } from "@/lib/translations";
import type { Language } from "@/context/LanguageContext";

export interface SectionMetadata {
  sectionId: string;
  componentFile: string;
  labelVi: string;
  labelEn: string;
}

export const SECTION_METADATA: Record<string, SectionMetadata> = {
  hero: {
    sectionId: "hero",
    componentFile: "src/components/sites/three-circles/HeroSection.tsx",
    labelVi: "Phần mở đầu (Hero)",
    labelEn: "Hero Section",
  },
  about: {
    sectionId: "about-section",
    componentFile: "src/components/sites/three-circles/AboutSection.tsx",
    labelVi: "01 Giới thiệu & Câu chuyện cá nhân",
    labelEn: "01 About & Personal Narrative",
  },
  projects: {
    sectionId: "education-impact-section",
    componentFile: "src/components/sites/three-circles/ProjectsSection.tsx",
    labelVi: "02 Giáo dục & Tác động cộng đồng",
    labelEn: "02 Education & Community Impact",
  },
  services: {
    sectionId: "artistic-works-section",
    componentFile: "src/components/sites/three-circles/ServicesSection.tsx",
    labelVi: "03 Nghệ thuật & Văn hóa",
    labelEn: "03 Artistic & Cultural Works",
  },
  stats: {
    sectionId: "honors-section",
    componentFile: "src/components/sites/three-circles/StatsSection.tsx",
    labelVi: "Thống kê thành tích học thuật",
    labelEn: "Academic Stats Section",
  },
  awards: {
    sectionId: "honors-section",
    componentFile: "src/components/sites/three-circles/AwardsSection.tsx",
    labelVi: "04 Thành tích & Hoạt động ngoại khóa",
    labelEn: "04 Leadership, Activities & Honors",
  },
  blog: {
    sectionId: "blog-section",
    componentFile: "src/components/sites/three-circles/BlogSection.tsx",
    labelVi: "Bài viết & Nghiên cứu",
    labelEn: "Writings & Essays Section",
  },
  testimonials: {
    sectionId: "testimonial-section",
    componentFile: "src/components/sites/three-circles/TestimonialsSection.tsx",
    labelVi: "Nhận xét & Đánh giá",
    labelEn: "Testimonials Section",
  },
  contact: {
    sectionId: "contact-section",
    componentFile: "src/components/sites/three-circles/ContactSection.tsx",
    labelVi: "05 Liên hệ & Hồ sơ",
    labelEn: "05 Contact & Inquiry",
  },
  footer: {
    sectionId: "contact-section",
    componentFile: "src/components/sites/three-circles/FooterBanner.tsx",
    labelVi: "Chân trang (Footer Banner)",
    labelEn: "Footer Banner",
  },
  nav: {
    sectionId: "hero",
    componentFile: "src/components/sites/three-circles/Sidebar.tsx",
    labelVi: "Thanh điều hướng bên trái (Sidebar)",
    labelEn: "Sidebar Navigation",
  },
  topBar: {
    sectionId: "hero",
    componentFile: "src/components/sites/three-circles/TopBar.tsx",
    labelVi: "Thanh trạng thái phía trên (TopBar)",
    labelEn: "Top Status Bar",
  },
  common: {
    sectionId: "hero",
    componentFile: "src/lib/translations.ts",
    labelVi: "Thông tin dùng chung",
    labelEn: "Common Labels",
  },
};

export const SECTION_ID_TO_META: Record<string, SectionMetadata> = {
  hero: SECTION_METADATA.hero,
  "about-section": SECTION_METADATA.about,
  "education-impact-section": SECTION_METADATA.projects,
  "artistic-works-section": SECTION_METADATA.services,
  "honors-section": SECTION_METADATA.awards,
  "blog-section": SECTION_METADATA.blog,
  "testimonial-section": SECTION_METADATA.testimonials,
  "contact-section": SECTION_METADATA.contact,
};

export interface TranslationMatch {
  language: Language;
  topKey: string;
  sectionId: string;
  componentFile: string;
  sectionLabelVi: string;
  sectionLabelEn: string;
  projectTab: "hshk" | "advisor" | null;
  matchedKeys: string[];
  score: number;
}

export function normalizeComparableText(input: string): string {
  return input
    .replace(/[\u201C\u201D\u2018\u2019]/g, '"')
    .replace(/^["'\s]+|["'\s]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

interface FlattenedEntry {
  key: string;
  topKey: string;
  value: string;
  normalized: string;
}

function flattenTranslationNode(
  node: unknown,
  prefix: string,
  topKey: string,
  out: FlattenedEntry[]
) {
  if (typeof node === "string") {
    const normalized = normalizeComparableText(node);
    if (normalized.length > 0) {
      out.push({ key: prefix, topKey, value: node, normalized });
    }
    return;
  }

  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      flattenTranslationNode(item, `${prefix}[${index}]`, topKey, out);
    });
    return;
  }

  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      const nextTop = topKey || k;
      const nextPrefix = prefix ? `${prefix}.${k}` : k;
      flattenTranslationNode(v, nextPrefix, nextTop, out);
    }
  }
}

const FLATTENED_CACHE: Record<Language, FlattenedEntry[]> = {
  vi: [],
  en: [],
};

function getFlattenedTranslations(lang: Language): FlattenedEntry[] {
  if (FLATTENED_CACHE[lang].length === 0) {
    flattenTranslationNode(translations[lang], "", "", FLATTENED_CACHE[lang]);
  }
  return FLATTENED_CACHE[lang];
}

function detectProjectTabFromKeys(keys: string[]): "hshk" | "advisor" | null {
  if (keys.some((k) => k.startsWith("projects.advisor."))) return "advisor";
  if (keys.some((k) => k.startsWith("projects.hshk."))) return "hshk";
  return null;
}

/**
 * Matches highlighted text against vi/en translations to determine section, component file,
 * active language, and project tab (HSHK vs Advisor).
 */
export function locateTextInTranslations(
  selectedText: string,
  preferredLang?: Language
): TranslationMatch | null {
  const target = normalizeComparableText(selectedText);
  if (!target || target.length < 2) return null;

  const targetLower = target.toLowerCase();
  const langs: Language[] = preferredLang === "en" ? ["en", "vi"] : ["vi", "en"];

  let bestMatch: TranslationMatch | null = null;

  for (const lang of langs) {
    const entries = getFlattenedTranslations(lang);
    const matchedByTopKey: Record<string, { keys: string[]; score: number }> = {};

    for (const entry of entries) {
      const entryLower = entry.normalized.toLowerCase();
      let score = 0;

      if (entryLower === targetLower) {
        score = 1000 + entryLower.length;
      } else if (targetLower.length >= 6 && entryLower.includes(targetLower)) {
        score = 600 + targetLower.length;
      } else if (entryLower.length >= 6 && targetLower.includes(entryLower)) {
        score = 400 + entryLower.length;
      } else if (targetLower.length >= 20) {
        const prefix = targetLower.slice(0, 28);
        if (entryLower.includes(prefix)) {
          score = 250 + prefix.length;
        }
      }

      if (score > 0) {
        // Avoid generic `common.*` overpowering a specific section match unless no specific match exists
        const effectiveScore = entry.topKey === "common" ? score * 0.45 : score;
        if (!matchedByTopKey[entry.topKey]) {
          matchedByTopKey[entry.topKey] = { keys: [], score: 0 };
        }
        matchedByTopKey[entry.topKey].keys.push(entry.key);
        matchedByTopKey[entry.topKey].score = Math.max(
          matchedByTopKey[entry.topKey].score,
          effectiveScore
        ) + 10;
      }
    }

    for (const [topKey, info] of Object.entries(matchedByTopKey)) {
      const meta = SECTION_METADATA[topKey] ?? SECTION_METADATA.common;
      const candidate: TranslationMatch = {
        language: lang,
        topKey,
        sectionId: meta.sectionId,
        componentFile: meta.componentFile,
        sectionLabelVi: meta.labelVi,
        sectionLabelEn: meta.labelEn,
        projectTab: detectProjectTabFromKeys(info.keys),
        matchedKeys: info.keys.slice(0, 5),
        score: info.score,
      };

      if (!bestMatch || candidate.score > bestMatch.score) {
        bestMatch = candidate;
      }
    }
  }

  return bestMatch;
}

export type ReviewIntentType =
  | "replace"
  | "rewrite"
  | "typo"
  | "translate"
  | "delete"
  | "add"
  | "style"
  | "media"
  | "data_link"
  | "general";

export interface AnalyzedReviewComment {
  intents: ReviewIntentType[];
  intentLabelsVi: string[];
  intentLabelsEn: string[];
  extractedReplacement: string | null;
  toneHints: string[];
  styleHints: string[];
  actionSummaryVi: string;
  actionSummaryEn: string;
}

const INTENT_META: Record<ReviewIntentType, { vi: string; en: string }> = {
  replace: { vi: "Thay thế nội dung", en: "Replace Content" },
  rewrite: { vi: "Viết lại / Tinh chỉnh câu chữ", en: "Rewrite / Refine Copy" },
  typo: { vi: "Sửa chính tả / Ngữ pháp", en: "Fix Typo / Grammar" },
  translate: { vi: "Dịch / Điều chỉnh song ngữ", en: "Translation / Bilingual" },
  delete: { vi: "Xóa / Ẩn thành phần", en: "Remove / Hide" },
  add: { vi: "Bổ sung nội dung", en: "Add Content" },
  style: { vi: "Chỉnh giao diện / CSS", en: "UI / Styling Adjustment" },
  media: { vi: "Cập nhật hình ảnh / Media", en: "Update Image / Media" },
  data_link: { vi: "Cập nhật số liệu / Liên kết", en: "Update Metric / Link" },
  general: { vi: "Cải thiện theo góp ý", en: "General Feedback Fix" },
};

function extractQuotedOrTargetReplacement(comment: string): string | null {
  // Pattern 1: explicit replacement phrases followed by quoted text
  const quotedPattern =
    /(?:thành|bằng|sang|là|to|with|into|->|=>|:)\s*["“'`]([^"”'`]{2,300})["”'`]/i;
  const quotedMatch = comment.match(quotedPattern);
  if (quotedMatch?.[1]) {
    return quotedMatch[1].trim();
  }

  // Pattern 2: standalone quoted text when comment mentions sửa/đổi/thay/replace/change
  if (/(sửa|đổi|thay|chỉnh|cập nhật|replace|change|update)/i.test(comment)) {
    const anyQuote = comment.match(/["“'`]([^"”'`]{2,300})["”'`]/);
    if (anyQuote?.[1]) {
      return anyQuote[1].trim();
    }
  }

  // Pattern 3: phrase after "thành " / "bằng " / "to " until punctuation/clause connector
  const clausePattern =
    /(?:sửa|đổi|thay|chỉnh)(?:\s+lại)?(?:\s+chữ|\s+từ|\s+đoạn|\s+câu|\s+này|\s+chỗ này)?\s+(?:thành|bằng|sang)\s+([^\n.;!?]{2,180})/i;
  const clauseMatch = comment.match(clausePattern);
  if (clauseMatch?.[1]) {
    const cleaned = clauseMatch[1]
      .replace(/\s+(cho|để|vì|nhé|nha|ạ|nhỉ)\b.*$/i, "")
      .trim();
    if (cleaned.length >= 2) return cleaned;
  }

  return null;
}

/**
 * Reads natural-language Vietnamese/English feedback and extracts structured intent,
 * replacement suggestions, tone/style hints, and actionable summaries.
 */
export function analyzeReviewComment(comment: string): AnalyzedReviewComment {
  const raw = comment.trim();
  const lower = raw.toLowerCase();
  const intents: ReviewIntentType[] = [];

  const extractedReplacement = extractQuotedOrTargetReplacement(raw);

  if (
    extractedReplacement ||
    /(sửa\s+(lại\s+)?thành|đổi\s+(lại\s+)?thành|thay\s+(lại\s+)?bằng|chỉnh\s+thành|cập nhật\s+thành|replace\s+with|change\s+to|should\s+be)/i.test(
      lower
    )
  ) {
    intents.push("replace");
  }

  if (
    /(viết\s*lại|diễn\s*đạt|nghe\s*cứng|tự\s*nhiên\s*hơn|mượt\s*hơn|hay\s*hơn|truyền\s*cảm\s*hứng|chuyên\s*nghiệp|ngắn\s*gọn|súc\s*tích|chi\s*tiết\s*hơn|lủng\s*củng|rewrite|rephrase|polish|more\s+natural|concise|engaging|professional)/i.test(
      lower
    )
  ) {
    intents.push("rewrite");
  }

  if (
    /(chính\s*tả|ngữ\s*pháp|dấu\s*câu|viết\s*hoa|sai\s*từ|typo|spelling|grammar|punctuation)/i.test(
      lower
    )
  ) {
    intents.push("typo");
  }

  if (
    /(dịch|tiếng\s*anh|tiếng\s*việt|song\s*ngữ|translate|english|vietnamese|bilingual)/i.test(
      lower
    )
  ) {
    intents.push("translate");
  }

  if (
    /(xóa|xoá|bỏ\s*(đi|bớt|phần|đoạn|chỗ)?|ẩn\s*(đi)?|gỡ\s*(bỏ)?|thừa|dư\s*thừa|delete|remove|hide|drop|unnecessary)/i.test(
      lower
    )
  ) {
    intents.push("delete");
  }

  if (
    /(thêm|bổ\s*sung|chèn|còn\s*thiếu|nên\s*có|add\b|insert|include|append|missing)/i.test(
      lower
    )
  ) {
    intents.push("add");
  }

  if (
    /(màu|font|cỡ\s*chữ|kích\s*thước|to\s*hơn|nhỏ\s*hơn|in\s*đậm|đậm\s*hơn|nhạt\s*hơn|căn\s*giữa|căn\s*lề|lệch|khoảng\s*cách|sát\s*nhau|thưa|padding|margin|layout|responsive|mobile|bo\s*góc|viền|nút|bóng|shadow|color|size|bold|align|spacing|border|button|ui|ux|highlight)/i.test(
      lower
    )
  ) {
    intents.push("style");
  }

  if (/(ảnh|hình|avatar|logo|icon|banner|video|image|photo|picture)/i.test(lower)) {
    intents.push("media");
  }

  if (
    /(link|url|http|cv|resume|email|số\s*liệu|con\s*số|năm\s*học|thời\s*gian|metric|number|date)/i.test(
      lower
    )
  ) {
    intents.push("data_link");
  }

  if (intents.length === 0) {
    intents.push("general");
  }

  // Extract tone hints
  const toneHints: string[] = [];
  if (/(ngắn\s*gọn|súc\s*tích|concise|shorter|brief)/i.test(lower)) {
    toneHints.push("Ngắn gọn, súc tích hơn (more concise)");
  }
  if (/(tự\s*nhiên|mượt|natural|fluent)/i.test(lower)) {
    toneHints.push("Tự nhiên, mượt mà hơn (more natural & fluent)");
  }
  if (/(chuyên\s*nghiệp|học\s*thuật|trang\s*trọng|professional|academic|formal)/i.test(lower)) {
    toneHints.push("Chuyên nghiệp, chuẩn học thuật (professional & academic)");
  }
  if (/(truyền\s*cảm\s*hứng|cảm\s*xúc|inspiring|storytelling)/i.test(lower)) {
    toneHints.push("Truyền cảm hứng, giàu tính kể chuyện (inspiring & storytelling)");
  }
  if (/(chi\s*tiết|cụ\s*thể|rõ\s*hơn|detail|specific|clearer)/i.test(lower)) {
    toneHints.push("Rõ ràng, cụ thể và chi tiết hơn (clearer & more specific)");
  }

  // Extract style hints
  const styleHints: string[] = [];
  if (/(màu|color|nền|background)/i.test(lower)) styleHints.push("Điều chỉnh màu sắc / nền");
  if (/(cỡ\s*chữ|font|size|to\s*hơn|nhỏ\s*hơn|đậm)/i.test(lower)) {
    styleHints.push("Điều chỉnh typography (font-size / font-weight)");
  }
  if (/(căn|lệch|khoảng\s*cách|padding|margin|spacing|layout)/i.test(lower)) {
    styleHints.push("Điều chỉnh bố cục / căn chỉnh / khoảng cách (spacing & alignment)");
  }
  if (/(mobile|responsive|điện\s*thoại)/i.test(lower)) {
    styleHints.push("Tối ưu hiển thị responsive trên mobile");
  }

  const intentLabelsVi = intents.map((i) => INTENT_META[i].vi);
  const intentLabelsEn = intents.map((i) => INTENT_META[i].en);

  const actionPartsVi: string[] = [];
  const actionPartsEn: string[] = [];

  if (extractedReplacement) {
    actionPartsVi.push(`Thay thế/cập nhật nội dung được chọn thành: "${extractedReplacement}"`);
    actionPartsEn.push(`Replace/update the highlighted text with: "${extractedReplacement}"`);
  }
  if (intents.includes("rewrite")) {
    actionPartsVi.push(
      `Viết lại đoạn văn bản${toneHints.length ? ` theo hướng ${toneHints.join(", ")}` : " cho tự nhiên và thuyết phục hơn"}`
    );
    actionPartsEn.push(
      `Rewrite the copy${toneHints.length ? ` (${toneHints.join(", ")})` : " to read more naturally and persuasively"}`
    );
  }
  if (intents.includes("typo")) {
    actionPartsVi.push("Kiểm tra và sửa lỗi chính tả, ngữ pháp hoặc dấu câu");
    actionPartsEn.push("Fix spelling, grammar, and punctuation issues");
  }
  if (intents.includes("translate")) {
    actionPartsVi.push("Rà soát và đồng bộ bản dịch song ngữ Việt - Anh trong translations.ts");
    actionPartsEn.push("Review and synchronize Vietnamese & English translations in translations.ts");
  }
  if (intents.includes("delete")) {
    actionPartsVi.push("Loại bỏ hoặc ẩn phần nội dung dư thừa được chỉ định và giữ bố cục cân đối");
    actionPartsEn.push("Remove or hide the specified redundant element while preserving layout balance");
  }
  if (intents.includes("add")) {
    actionPartsVi.push("Bổ sung thông tin/thành phần mới theo yêu cầu vào đúng vị trí liên quan");
    actionPartsEn.push("Add the requested information/element in the corresponding section");
  }
  if (intents.includes("style")) {
    actionPartsVi.push(
      `Chỉnh sửa giao diện/Tailwind CSS (${styleHints.length ? styleHints.join("; ") : "màu sắc, kích thước hoặc bố cục"}) theo đúng bảng màu thương hiệu`
    );
    actionPartsEn.push(
      `Adjust UI/Tailwind styling (${styleHints.length ? styleHints.join("; ") : "colors, sizing, or layout"}) matching the studio design tokens`
    );
  }
  if (intents.includes("media")) {
    actionPartsVi.push("Cập nhật hình ảnh/slot ảnh hoặc caption tương ứng");
    actionPartsEn.push("Update the corresponding image slot, visual asset, or caption");
  }
  if (intents.includes("data_link")) {
    actionPartsVi.push("Cập nhật lại số liệu, thời gian hoặc đường dẫn liên kết chính xác");
    actionPartsEn.push("Update the exact metrics, dates, or links");
  }
  if (actionPartsVi.length === 0) {
    actionPartsVi.push("Thực hiện chỉnh sửa đoạn nội dung/giao diện tương ứng đúng theo nhận xét của người dùng");
    actionPartsEn.push("Apply the requested modification to the targeted content/component");
  }

  return {
    intents,
    intentLabelsVi,
    intentLabelsEn,
    extractedReplacement,
    toneHints,
    styleHints,
    actionSummaryVi: actionPartsVi.join(". "),
    actionSummaryEn: actionPartsEn.join(". "),
  };
}

export interface GeneratePromptInput {
  content: string;
  selectedText?: string | null;
  pagePath?: string;
  sender?: string;
  sectionId?: string | null;
  projectTab?: "hshk" | "advisor" | null;
  language?: Language;
}

export interface GeneratedPromptResult {
  prompt: string;
  analysis: AnalyzedReviewComment;
  locator: TranslationMatch | null;
}

export interface BatchReviewPromptItem extends GeneratePromptInput {
  id?: string;
  status?: string;
}

function resolvePromptContext(input: GeneratePromptInput) {
  const comment = input.content.trim();
  const selectedText = input.selectedText?.trim() || "";
  const pagePath = input.pagePath || "/";

  const analysis = analyzeReviewComment(comment);
  const locator = selectedText
    ? locateTextInTranslations(selectedText, input.language)
    : null;

  const resolvedSectionId = locator?.sectionId || input.sectionId || null;
  const sectionMeta = resolvedSectionId ? SECTION_ID_TO_META[resolvedSectionId] : null;
  const componentFile =
    locator?.componentFile || sectionMeta?.componentFile || "src/components/sites/three-circles/";
  const sectionLabel =
    locator?.sectionLabelVi || sectionMeta?.labelVi || "Trang Portfolio (/)";
  const resolvedTab = locator?.projectTab || input.projectTab || null;

  const needsTranslationSync =
    analysis.intents.some((i) =>
      ["replace", "rewrite", "typo", "translate", "add", "data_link", "general"].includes(i)
    ) || Boolean(locator?.matchedKeys.length);

  return {
    comment,
    selectedText,
    pagePath,
    analysis,
    locator,
    resolvedSectionId,
    componentFile,
    sectionLabel,
    resolvedTab,
    needsTranslationSync,
  };
}

/**
 * Generates a structured, codebase-aware AI prompt from a natural-language review comment.
 */
export function generateReviewPrompt(input: GeneratePromptInput): GeneratedPromptResult {
  const ctx = resolvePromptContext(input);
  const { analysis, locator } = ctx;

  const lines: string[] = [];

  lines.push("Bạn là AI Senior Frontend Developer đang làm việc trên dự án Next.js Portfolio (`three-circles-studio`).");
  lines.push("Hãy đọc kỹ góp ý bằng ngôn ngữ tự nhiên từ reviewer dưới đây và chỉnh sửa chính xác trong mã nguồn.");
  lines.push("");
  lines.push("### 1. Mục tiêu chỉnh sửa (AI tự phân tích từ nhận xét)");
  lines.push(`- **Phân loại yêu cầu:** ${analysis.intentLabelsVi.join(" • ")}`);
  lines.push(`- **Hành động cần thực hiện:** ${analysis.actionSummaryVi}`);
  if (analysis.extractedReplacement) {
    lines.push(`- **Nội dung gợi ý thay thế:** \`${analysis.extractedReplacement}\``);
  }
  if (analysis.toneHints.length > 0) {
    lines.push(`- **Giọng văn / phong cách mong muốn:** ${analysis.toneHints.join("; ")}`);
  }
  if (analysis.styleHints.length > 0) {
    lines.push(`- **Yêu cầu giao diện / CSS:** ${analysis.styleHints.join("; ")}`);
  }

  lines.push("");
  lines.push("### 2. Vị trí chính xác trong codebase");
  lines.push(`- **Đường dẫn trang (Route):** \`${ctx.pagePath}\``);
  lines.push(
    `- **Khu vực (Section):** ${ctx.sectionLabel}${ctx.resolvedSectionId ? ` (\`#${ctx.resolvedSectionId}\`)` : ""}${
      ctx.resolvedTab ? ` — Tab: \`${ctx.resolvedTab}\`` : ""
    }`
  );
  lines.push(`- **Component liên quan:** \`${ctx.componentFile}\``);
  if (locator?.matchedKeys && locator.matchedKeys.length > 0) {
    lines.push(
      `- **Key trong \`src/lib/translations.ts\` (${locator.language.toUpperCase()}):** ${locator.matchedKeys
        .map((k) => `\`${locator.language}.${k}\``)
        .join(", ")}`
    );
  }

  lines.push("");
  lines.push("### 3. Ngữ cảnh & Nhận xét gốc");
  if (ctx.selectedText) {
    lines.push(`- **Đoạn văn bản được bôi đen:**\n  > "${ctx.selectedText}"`);
  } else {
    lines.push("- **Đoạn văn bản được bôi đen:** (Không có đoạn text cụ thể)");
  }
  lines.push(`- **Nhận xét của ${input.sender?.trim() || "reviewer"}:**\n  > ${ctx.comment}`);

  lines.push("");
  lines.push("### 4. Yêu cầu triển khai");
  lines.push(`1. Mở và kiểm tra \`${ctx.componentFile}\`${ctx.needsTranslationSync ? " cùng `src/lib/translations.ts`" : ""}.`);
  if (ctx.needsTranslationSync) {
    lines.push(
      "2. Nếu thay đổi nội dung chữ, hãy cập nhật **đồng bộ cả hai ngôn ngữ `vi` và `en`** trong `src/lib/translations.ts` (trừ khi reviewer chỉ yêu cầu sửa riêng một ngôn ngữ)."
    );
  } else {
    lines.push("2. Áp dụng thay đổi đúng phần giao diện/logic được nhắc tới mà không làm vỡ responsive layout.");
  }
  lines.push(
    "3. Giữ nguyên phong cách thiết kế Warm Creative Studio (`#EF6F8E`, `#FFF6F8`, `#FEE79A`, `#21151A`, `#756369`, `#D93863`) và cấu trúc component hiện tại."
  );
  lines.push("4. Sau khi sửa xong, chạy `npm run typecheck` để đảm bảo không có lỗi TypeScript.");

  return {
    prompt: lines.join("\n"),
    analysis,
    locator,
  };
}

/**
 * Combines multiple review comments into a single cohesive batch AI prompt.
 */
export function generateBatchReviewPrompt(items: BatchReviewPromptItem[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) {
    return generateReviewPrompt(items[0]).prompt;
  }

  const resolvedItems = items.map((item) => ({
    item,
    ctx: resolvePromptContext(item),
  }));

  const uniqueFiles = new Set<string>();
  let anyTranslationSync = false;
  for (const { ctx } of resolvedItems) {
    uniqueFiles.add(ctx.componentFile);
    if (ctx.needsTranslationSync) {
      anyTranslationSync = true;
      uniqueFiles.add("src/lib/translations.ts");
    }
  }

  const lines: string[] = [];
  lines.push("Bạn là AI Senior Frontend Developer đang làm việc trên dự án Next.js Portfolio (`three-circles-studio`).");
  lines.push(
    `Hãy xử lý trọn vẹn **${resolvedItems.length} nhận xét** dưới đây trong **1 lượt chỉnh sửa duy nhất**, đảm bảo không xung đột giữa các thay đổi.`
  );

  lines.push("");
  lines.push("### 1. Tổng quan các file có khả năng cần chỉnh sửa");
  for (const file of uniqueFiles) {
    lines.push(`- \`${file}\``);
  }

  lines.push("");
  lines.push(`### 2. Danh sách chi tiết ${resolvedItems.length} yêu cầu cần sửa`);

  resolvedItems.forEach(({ item, ctx }, index) => {
    const num = index + 1;
    lines.push("");
    lines.push(`#### Yêu cầu #${num} — ${item.sender?.trim() || "reviewer"}${item.status ? ` (${item.status})` : ""}`);
    lines.push(`- **Phân loại:** ${ctx.analysis.intentLabelsVi.join(" • ")}`);
    lines.push(`- **Hành động:** ${ctx.analysis.actionSummaryVi}`);
    if (ctx.analysis.extractedReplacement) {
      lines.push(`- **Nội dung gợi ý thay thế:** \`${ctx.analysis.extractedReplacement}\``);
    }
    if (ctx.analysis.toneHints.length > 0) {
      lines.push(`- **Giọng văn / phong cách:** ${ctx.analysis.toneHints.join("; ")}`);
    }
    if (ctx.analysis.styleHints.length > 0) {
      lines.push(`- **Giao diện / CSS:** ${ctx.analysis.styleHints.join("; ")}`);
    }
    lines.push(
      `- **Vị trí:** Route \`${ctx.pagePath}\` • ${ctx.sectionLabel}${
        ctx.resolvedSectionId ? ` (\`#${ctx.resolvedSectionId}\`)` : ""
      }${ctx.resolvedTab ? ` — Tab: \`${ctx.resolvedTab}\`` : ""} • Component: \`${ctx.componentFile}\``
    );
    if (ctx.locator?.matchedKeys && ctx.locator.matchedKeys.length > 0) {
      lines.push(
        `- **Key \`translations.ts\` (${ctx.locator.language.toUpperCase()}):** ${ctx.locator.matchedKeys
          .map((k) => `\`${ctx.locator?.language}.${k}\``)
          .join(", ")}`
      );
    }
    if (ctx.selectedText) {
      lines.push(`- **Đoạn text được bôi đen:** "${ctx.selectedText}"`);
    }
    lines.push(`- **Nhận xét gốc:** ${ctx.comment}`);
  });

  lines.push("");
  lines.push("### 3. Yêu cầu triển khai chung");
  lines.push(`1. Thực hiện đầy đủ cả ${resolvedItems.length} yêu cầu trên theo đúng vị trí component và file liên quan.`);
  if (anyTranslationSync) {
    lines.push(
      "2. Với các chỉnh sửa nội dung chữ, cập nhật **đồng bộ cả `vi` và `en`** trong `src/lib/translations.ts` (trừ khi reviewer chỉ định riêng 1 ngôn ngữ)."
    );
  } else {
    lines.push("2. Đảm bảo responsive layout trên cả desktop và mobile không bị vỡ sau khi chỉnh sửa.");
  }
  lines.push(
    "3. Giữ nguyên bảng màu Warm Creative Studio (`#EF6F8E`, `#FFF6F8`, `#FEE79A`, `#21151A`, `#756369`, `#D93863`) và cấu trúc component hiện tại."
  );
  lines.push("4. Sau khi hoàn tất toàn bộ thay đổi, chạy `npm run typecheck` để xác nhận không có lỗi TypeScript.");

  return lines.join("\n");
}
