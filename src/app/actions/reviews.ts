"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import {
  generateReviewPrompt,
  type GeneratePromptInput,
} from "@/lib/review-prompt";

export interface CreateReviewInput {
  content: string;
  sender: string;
  selectedText?: string;
  pagePath?: string;
}

export async function getReviews(pagePath?: string) {
  try {
    const where = pagePath && pagePath !== "all" ? { pagePath } : {};
    const reviews = await prisma.review.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const allPages = await prisma.review.findMany({
      select: { pagePath: true },
      distinct: ["pagePath"],
    });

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

export async function createReview(data: CreateReviewInput) {
  try {
    if (!data.content?.trim() || !data.sender?.trim()) {
      return { success: false, error: "Vui lòng nhập đầy đủ họ tên và nội dung nhận xét" };
    }

    const review = await prisma.review.create({
      data: {
        content: data.content.trim(),
        sender: data.sender.trim(),
        selectedText: data.selectedText?.trim() || null,
        pagePath: data.pagePath || "/",
        status: "Chưa sửa",
      },
    });

    revalidatePath(data.pagePath || "/");
    return { success: true, review };
  } catch (error) {
    console.error("Error creating review:", error);
    return { success: false, error: "Không thể lưu nhận xét, vui lòng thử lại" };
  }
}

export async function updateReviewStatus(id: string, status: "Chưa sửa" | "Đã sửa") {
  try {
    const review = await prisma.review.update({
      where: { id },
      data: { status },
    });

    revalidatePath(review.pagePath);
    return { success: true, review };
  } catch (error) {
    console.error("Error updating review status:", error);
    return { success: false, error: "Không thể cập nhật trạng thái" };
  }
}

export async function deleteReview(id: string) {
  try {
    const review = await prisma.review.delete({
      where: { id },
    });

    revalidatePath(review.pagePath);
    return { success: true };
  } catch (error) {
    console.error("Error deleting review:", error);
    return { success: false, error: "Không thể xóa nhận xét" };
  }
}

export async function generateSmartPromptAction(input: GeneratePromptInput) {
  const base = generateReviewPrompt(input);

  const systemInstruction = [
    "You convert natural-language website review feedback into a clear, actionable AI coding prompt for a Next.js + Tailwind CSS + TypeScript codebase (`three-circles-studio`).",
    "Keep every exact file path, section ID, translation key, and quoted text accurate from the provided context. Output only the final ready-to-copy markdown prompt in Vietnamese (keeping code identifiers/paths in English backticks).",
  ].join(" ");

  const userPayload = `Dựa trên ngữ cảnh đã phân tích tự động bên dưới, hãy viết lại hoặc giữ nguyên để tạo ra một prompt hoàn chỉnh, súc tích, rõ ràng nhất để copy dán cho AI lập trình viên:\n\n${base.prompt}`;

  const geminiKey = process.env.GEMINI_API_KEY;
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
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const aiText = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (aiText) {
          return {
            success: true,
            prompt: aiText,
            source: "gemini" as const,
            analysis: base.analysis,
            locator: base.locator,
          };
        }
      }
    } catch {
      // Fallback gracefully to built-in NLP prompt generator
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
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
            source: "openai" as const,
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
    source: "builtin" as const,
    analysis: base.analysis,
    locator: base.locator,
  };
}
