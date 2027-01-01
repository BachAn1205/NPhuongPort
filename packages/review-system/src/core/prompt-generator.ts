import type {
  AnalyzedReviewComment,
  BatchReviewPromptItem,
  GeneratePromptInput,
  GeneratedPromptResult,
  ReviewIntentType,
  ReviewPromptConfig,
} from "../types";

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
  const quotedPattern =
    /(?:thành|bằng|sang|là|to|with|into|->|=>|:)\s*["“'`]([^"”'`]{2,300})["”'`]/i;
  const quotedMatch = comment.match(quotedPattern);
  if (quotedMatch?.[1]) {
    return quotedMatch[1].trim();
  }

  if (/(sửa|đổi|thay|chỉnh|cập nhật|replace|change|update)/i.test(comment)) {
    const anyQuote = comment.match(/["“'`]([^"”'`]{2,300})["”'`]/);
    if (anyQuote?.[1]) {
      return anyQuote[1].trim();
    }
  }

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
 * Extracts structured intent, replacement suggestions, tone/style hints,
 * and actionable summaries from natural-language Vietnamese/English feedback.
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

  const toneHints: string[] = [];
  if (/(ngắn\s*gọn|súc\s*tích|concise|shorter|brief)/i.test(lower)) {
    toneHints.push("Ngắn gọn, súc tích hơn (more concise)");
  }
  if (/(tự\s*nhiên|mượt|natural|fluent)/i.test(lower)) {
    toneHints.push("Tự nhiên, mượt mà hơn (more natural & fluent)");
  }
  if (/(chuyên\s*nghiệp|học\s*thuật|trang\s*trọng|professional|academic|formal)/i.test(lower)) {
    toneHints.push("Chuyên nghiệp, chuẩn mực (professional & formal)");
  }
  if (/(truyền\s*cảm\s*hứng|cảm\s*xúc|inspiring|storytelling)/i.test(lower)) {
    toneHints.push("Truyền cảm hứng, giàu tính kể chuyện (inspiring & storytelling)");
  }
  if (/(chi\s*tiết|cụ\s*thể|rõ\s*hơn|detail|specific|clearer)/i.test(lower)) {
    toneHints.push("Rõ ràng, cụ thể và chi tiết hơn (clearer & more specific)");
  }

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
    actionPartsVi.push("Rà soát và đồng bộ bản dịch song ngữ");
    actionPartsEn.push("Review and synchronize bilingual translations");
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
      `Chỉnh sửa giao diện/Tailwind CSS (${styleHints.length ? styleHints.join("; ") : "màu sắc, kích thước hoặc bố cục"})`
    );
    actionPartsEn.push(
      `Adjust UI/Tailwind styling (${styleHints.length ? styleHints.join("; ") : "colors, sizing, or layout"})`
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

function resolvePromptContext(
  input: GeneratePromptInput,
  config: ReviewPromptConfig = {}
) {
  const comment = input.content.trim();
  const selectedText = input.selectedText?.trim() || "";
  const pagePath = input.pagePath || "/";

  const analysis = analyzeReviewComment(comment);
  const locator =
    selectedText && config.locateText
      ? config.locateText(selectedText, input.language)
      : null;

  const resolvedSectionId = locator?.sectionId || input.sectionId || null;
  const sectionMeta =
    resolvedSectionId && config.sections
      ? config.sections[resolvedSectionId]
      : null;

  const componentFile =
    locator?.componentFile || sectionMeta?.componentFile || "src/components/";
  const sectionLabel =
    locator?.sectionLabelVi ||
    sectionMeta?.labelVi ||
    (resolvedSectionId ? `Section #${resolvedSectionId}` : `Trang (${pagePath})`);
  const extraContext = locator?.extraContext || input.extraContext || null;

  const needsTranslationSync =
    Boolean(config.translationFile) &&
    (analysis.intents.some((i) =>
      ["replace", "rewrite", "typo", "translate", "add", "data_link", "general"].includes(i)
    ) ||
      Boolean(locator?.matchedKeys?.length));

  return {
    comment,
    selectedText,
    pagePath,
    analysis,
    locator,
    resolvedSectionId,
    componentFile,
    sectionLabel,
    extraContext,
    needsTranslationSync,
  };
}

/**
 * Generates a structured, codebase-aware AI prompt from a natural-language review comment.
 */
export function generateReviewPrompt(
  input: GeneratePromptInput,
  config: ReviewPromptConfig = {}
): GeneratedPromptResult {
  const ctx = resolvePromptContext(input, config);
  const { analysis, locator } = ctx;
  const projectLabel = config.projectName ? ` (\`${config.projectName}\`)` : "";
  const frameworkHint = config.frameworkHint || "Next.js + Tailwind CSS + TypeScript";
  const verifyCmd = config.verifyCommand || "npm run typecheck";

  const lines: string[] = [];

  lines.push(
    `Bạn là AI Senior Frontend Developer đang làm việc trên dự án ${frameworkHint}${projectLabel}.`
  );
  lines.push(
    "Hãy đọc kỹ góp ý bằng ngôn ngữ tự nhiên từ reviewer dưới đây và chỉnh sửa chính xác trong mã nguồn."
  );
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
      ctx.extraContext ? ` — ${ctx.extraContext}` : ""
    }`
  );
  lines.push(`- **Component liên quan:** \`${ctx.componentFile}\``);
  if (locator?.matchedKeys && locator.matchedKeys.length > 0 && config.translationFile) {
    const langPrefix = locator.language ? `${locator.language}.` : "";
    lines.push(
      `- **Key trong \`${config.translationFile}\`:** ${locator.matchedKeys
        .map((k) => `\`${langPrefix}${k}\``)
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
  lines.push(
    `1. Mở và kiểm tra \`${ctx.componentFile}\`${
      ctx.needsTranslationSync && config.translationFile
        ? ` cùng \`${config.translationFile}\``
        : ""
    }.`
  );
  if (ctx.needsTranslationSync && config.translationFile) {
    lines.push(
      `2. Nếu thay đổi nội dung chữ, hãy cập nhật **đồng bộ các ngôn ngữ** trong \`${config.translationFile}\` (trừ khi reviewer chỉ yêu cầu sửa riêng một ngôn ngữ).`
    );
  } else {
    lines.push("2. Áp dụng thay đổi đúng phần giao diện/logic được nhắc tới mà không làm vỡ responsive layout.");
  }
  if (config.designGuidelines) {
    lines.push(`3. ${config.designGuidelines}`);
    lines.push(`4. Sau khi sửa xong, chạy \`${verifyCmd}\` để đảm bảo không có lỗi TypeScript.`);
  } else {
    lines.push(`3. Sau khi sửa xong, chạy \`${verifyCmd}\` để đảm bảo không có lỗi TypeScript.`);
  }

  return {
    prompt: lines.join("\n"),
    analysis,
    locator,
  };
}

/**
 * Combines multiple review comments into a single cohesive batch AI prompt.
 */
export function generateBatchReviewPrompt(
  items: BatchReviewPromptItem[],
  config: ReviewPromptConfig = {}
): string {
  if (items.length === 0) return "";
  if (items.length === 1) {
    return generateReviewPrompt(items[0], config).prompt;
  }

  const resolvedItems = items.map((item) => ({
    item,
    ctx: resolvePromptContext(item, config),
  }));

  const uniqueFiles = new Set<string>();
  let anyTranslationSync = false;
  for (const { ctx } of resolvedItems) {
    uniqueFiles.add(ctx.componentFile);
    if (ctx.needsTranslationSync && config.translationFile) {
      anyTranslationSync = true;
      uniqueFiles.add(config.translationFile);
    }
  }

  const projectLabel = config.projectName ? ` (\`${config.projectName}\`)` : "";
  const frameworkHint = config.frameworkHint || "Next.js + Tailwind CSS + TypeScript";
  const verifyCmd = config.verifyCommand || "npm run typecheck";

  const lines: string[] = [];
  lines.push(
    `Bạn là AI Senior Frontend Developer đang làm việc trên dự án ${frameworkHint}${projectLabel}.`
  );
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
    lines.push(
      `#### Yêu cầu #${num} — ${item.sender?.trim() || "reviewer"}${
        item.status ? ` (${item.status})` : ""
      }`
    );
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
      }${ctx.extraContext ? ` — ${ctx.extraContext}` : ""} • Component: \`${ctx.componentFile}\``
    );
    if (
      ctx.locator?.matchedKeys &&
      ctx.locator.matchedKeys.length > 0 &&
      config.translationFile
    ) {
      const langPrefix = ctx.locator.language ? `${ctx.locator.language}.` : "";
      lines.push(
        `- **Key \`${config.translationFile}\`:** ${ctx.locator.matchedKeys
          .map((k) => `\`${langPrefix}${k}\``)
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
  lines.push(
    `1. Thực hiện đầy đủ cả ${resolvedItems.length} yêu cầu trên theo đúng vị trí component và file liên quan.`
  );
  if (anyTranslationSync && config.translationFile) {
    lines.push(
      `2. Với các chỉnh sửa nội dung chữ, cập nhật **đồng bộ các ngôn ngữ** trong \`${config.translationFile}\` (trừ khi reviewer chỉ định riêng 1 ngôn ngữ).`
    );
  } else {
    lines.push("2. Đảm bảo responsive layout trên cả desktop và mobile không bị vỡ sau khi chỉnh sửa.");
  }
  if (config.designGuidelines) {
    lines.push(`3. ${config.designGuidelines}`);
    lines.push(`4. Sau khi hoàn tất toàn bộ thay đổi, chạy \`${verifyCmd}\` để xác nhận không có lỗi TypeScript.`);
  } else {
    lines.push(`3. Sau khi hoàn tất toàn bộ thay đổi, chạy \`${verifyCmd}\` để xác nhận không có lỗi TypeScript.`);
  }

  return lines.join("\n");
}
