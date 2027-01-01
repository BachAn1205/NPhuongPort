import { generateReviewPrompt } from "../core/prompt-generator";
import type {
  CreateReviewInput,
  DeleteReviewResult,
  GeneratePromptInput,
  GetReviewsResult,
  MutationReviewResult,
  ReviewItem,
  ReviewPromptConfig,
  ReviewStatus,
  SmartPromptResult,
} from "../types";

export interface PrismaReviewDelegate {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  findMany(args?: any): Promise<any[]>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  create(args: { data: any }): Promise<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  update(args: { where: { id: string }; data: any }): Promise<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete(args: { where: { id: string } }): Promise<any>;
}

export interface CreateReviewHandlersOptions {
  prisma: { review: PrismaReviewDelegate };
  /** Pass `revalidatePath` from `next/cache` in your Server Actions file */
  revalidatePath?: (path: string) => void;
  /** Optional prompt config passed to the built-in NLP prompt generator */
  promptConfig?: ReviewPromptConfig;
  /** Optional Gemini API key (falls back to `process.env.GEMINI_API_KEY`) */
  geminiApiKey?: string;
  /** Optional OpenAI API key (falls back to `process.env.OPENAI_API_KEY`) */
  openaiApiKey?: string;
}

/**
 * Creates framework-agnostic CRUD + smart AI prompt handlers backed by Prisma.
 * Wrap these in `"use server"` functions inside your Next.js app's `app/actions/reviews.ts`.
 */
export function createReviewHandlers(options: CreateReviewHandlersOptions) {
  const { prisma, revalidatePath, promptConfig } = options;

  async function getReviews(pagePath?: string): Promise<GetReviewsResult> {
    try {
      const where = pagePath && pagePath !== "all" ? { pagePath } : {};
      const reviews = (await prisma.review.findMany({
        where,
        orderBy: { createdAt: "desc" },
      })) as ReviewItem[];

      const allPages = (await prisma.review.findMany({
        select: { pagePath: true },
        distinct: ["pagePath"],
      })) as Array<{ pagePath: string }>;

      const pendingCount = reviews.filter((r) => r.status === "Chưa sửa").length;
      const resolvedCount = reviews.filter((r) => r.status === "Đã sửa").length;

      return {
        success: true,
        reviews,
        pages: allPages.map((p) => p.pagePath),
        counts: {
          total: reviews.length,
          pending: pendingCount,
          resolved: resolvedCount,
        },
      };
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return {
        success: false,
        reviews: [],
        pages: [],
        counts: { total: 0, pending: 0, resolved: 0 },
        error: "Không thể tải danh sách nhận xét",
      };
    }
  }

  async function createReview(
    data: CreateReviewInput
  ): Promise<MutationReviewResult> {
    try {
      if (!data.content?.trim() || !data.sender?.trim()) {
        return {
          success: false,
          error: "Vui lòng nhập đầy đủ họ tên và nội dung nhận xét",
        };
      }

      const review = (await prisma.review.create({
        data: {
          content: data.content.trim(),
          sender: data.sender.trim(),
          selectedText: data.selectedText?.trim() || null,
          pagePath: data.pagePath || "/",
          status: "Chưa sửa",
        },
      })) as ReviewItem;

      revalidatePath?.(data.pagePath || "/");
      return { success: true, review };
    } catch (error) {
      console.error("Error creating review:", error);
      return {
        success: false,
        error: "Không thể lưu nhận xét, vui lòng thử lại",
      };
    }
  }

  async function updateReviewStatus(
    id: string,
    status: ReviewStatus
  ): Promise<MutationReviewResult> {
    try {
      const review = (await prisma.review.update({
        where: { id },
        data: { status },
      })) as ReviewItem;

      revalidatePath?.(review.pagePath);
      return { success: true, review };
    } catch (error) {
      console.error("Error updating review status:", error);
      return { success: false, error: "Không thể cập nhật trạng thái" };
    }
  }

  async function deleteReview(id: string): Promise<DeleteReviewResult> {
    try {
      const review = (await prisma.review.delete({
        where: { id },
      })) as ReviewItem;

      revalidatePath?.(review.pagePath);
      return { success: true };
    } catch (error) {
      console.error("Error deleting review:", error);
      return { success: false, error: "Không thể xóa nhận xét" };
    }
  }

  async function generateSmartPrompt(
    input: GeneratePromptInput
  ): Promise<SmartPromptResult> {
    const base = generateReviewPrompt(input, promptConfig);
    const projectLabel = promptConfig?.projectName
      ? ` (\`${promptConfig.projectName}\`)`
      : "";
    const frameworkHint =
      promptConfig?.frameworkHint || "Next.js + Tailwind CSS + TypeScript";

    const systemInstruction = [
      `You convert natural-language website review feedback into a clear, actionable AI coding prompt for a ${frameworkHint} codebase${projectLabel}.`,
      "Keep every exact file path, section ID, translation key, and quoted text accurate from the provided context. Output only the final ready-to-copy markdown prompt in Vietnamese (keeping code identifiers/paths in English backticks).",
    ].join(" ");

    const userPayload = `Dựa trên ngữ cảnh đã phân tích tự động bên dưới, hãy viết lại hoặc giữ nguyên để tạo ra một prompt hoàn chỉnh, súc tích, rõ ràng nhất để copy dán cho AI lập trình viên:\n\n${base.prompt}`;

    const geminiKey = options.geminiApiKey ?? process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: [{ role: "user", parts: [{ text: userPayload }] }],
              generationConfig: { temperature: 0.25, maxOutputTokens: 1024 },
            }),
            signal: AbortSignal.timeout(6000),
          }
        );

        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };
          const aiText = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (aiText) {
            return {
              success: true,
              prompt: aiText,
              source: "gemini",
              analysis: base.analysis,
              locator: base.locator,
            };
          }
        }
      } catch {
        // Fallback gracefully to built-in NLP prompt generator
      }
    }

    const openaiKey = options.openaiApiKey ?? process.env.OPENAI_API_KEY;
    if (openaiKey) {
      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            temperature: 0.25,
            messages: [
              { role: "system", content: systemInstruction },
              { role: "user", content: userPayload },
            ],
          }),
          signal: AbortSignal.timeout(6000),
        });

        if (res.ok) {
          const json = (await res.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const aiText = json.choices?.[0]?.message?.content?.trim();
          if (aiText) {
            return {
              success: true,
              prompt: aiText,
              source: "openai",
              analysis: base.analysis,
              locator: base.locator,
            };
          }
        }
      } catch {
        // Fallback gracefully to built-in NLP prompt generator
      }
    }

    return {
      success: true,
      prompt: base.prompt,
      source: "builtin",
      analysis: base.analysis,
      locator: base.locator,
    };
  }

  return {
    getReviews,
    createReview,
    updateReviewStatus,
    deleteReview,
    generateSmartPrompt,
  };
}
