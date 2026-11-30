"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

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
