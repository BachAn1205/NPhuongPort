"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export interface SiteImageRecord {
  url: string;
  caption: string | null;
}

export async function getSiteImages(): Promise<{
  success: boolean;
  images: Record<string, SiteImageRecord>;
}> {
  try {
    const rows = await prisma.siteImage.findMany();
    const images: Record<string, SiteImageRecord> = {};
    for (const row of rows) {
      images[row.slotKey] = {
        url: row.url,
        caption: row.caption,
      };
    }
    return { success: true, images };
  } catch (error) {
    console.error("Error fetching site images:", error);
    return { success: false, images: {} };
  }
}

export async function upsertSiteImage(
  slotKey: string,
  url: string,
  caption?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    if (!slotKey || !url) {
      return { success: false, error: "Thiếu thông tin vị trí hoặc ảnh" };
    }
    if (
      !/^data:image\/(webp|jpeg|png);base64,/.test(url) ||
      url.length > 2.5 * 1024 * 1024
    ) {
      return {
        success: false,
        error: "Ảnh không đúng định dạng hoặc vượt quá dung lượng cho phép",
      };
    }

    await prisma.siteImage.upsert({
      where: { slotKey },
      update: {
        url,
        caption: caption ?? null,
      },
      create: {
        slotKey,
        url,
        caption: caption ?? null,
      },
    });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error saving site image:", error);
    return {
      success: false,
      error: "Không thể lưu ảnh. Hãy kiểm tra kết nối cơ sở dữ liệu rồi thử lại.",
    };
  }
}

export async function deleteSiteImage(
  slotKey: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await prisma.siteImage.delete({
      where: { slotKey },
    });

    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error deleting site image:", error);
    return { success: false, error: "Không thể xóa ảnh" };
  }
}
