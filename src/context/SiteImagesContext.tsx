"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  getSiteImages,
  upsertSiteImage,
  deleteSiteImage,
  SiteImageRecord,
} from "@/app/actions/images";
import { staticSiteImages } from "@/lib/static-site-images";

interface SiteImagesContextType {
  images: Record<string, SiteImageRecord>;
  isLoaded: boolean;
  saveImage: (
    slotKey: string,
    url: string,
    caption?: string
  ) => Promise<{ success: boolean; error?: string }>;
  removeImage: (slotKey: string) => Promise<boolean>;
}

const SiteImagesContext = createContext<SiteImagesContextType | undefined>(undefined);

export async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không thể đọc file ảnh"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("File không phải định dạng ảnh hợp lệ"));
      img.onload = () => {
        const MAX_DIMENSION = 1400;
        const MAX_DATA_URL_BYTES = 2.5 * 1024 * 1024;
        let scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Không thể xử lý ảnh trên trình duyệt này"));
          return;
        }

        for (let resizeAttempt = 0; resizeAttempt < 5; resizeAttempt += 1) {
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          for (const quality of [0.82, 0.72, 0.62, 0.52]) {
            const dataUrl = canvas.toDataURL("image/webp", quality);
            if (dataUrl.length <= MAX_DATA_URL_BYTES) {
              resolve(dataUrl);
              return;
            }
          }
          scale *= 0.8;
        }

        reject(new Error("Ảnh quá lớn sau khi nén. Hãy chọn ảnh nhỏ hơn."));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function SiteImagesProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<Record<string, SiteImageRecord>>(
    staticSiteImages
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const locallyChangedKeys = useRef(new Set<string>());

  useEffect(() => {
    let active = true;
    getSiteImages()
      .then((res) => {
        if (active && res.success) {
          setImages((current) => {
            const next = { ...staticSiteImages, ...current };
            for (const [key, image] of Object.entries(res.images)) {
              if (!locallyChangedKeys.current.has(key)) next[key] = image;
            }
            return next;
          });
        }
      })
      .finally(() => {
        if (active) setIsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const saveImage = async (slotKey: string, url: string, caption?: string) => {
    locallyChangedKeys.current.add(slotKey);
    setImages((prev) => ({
      ...prev,
      [slotKey]: { url, caption: caption ?? null },
    }));
    let res: { success: boolean; error?: string };
    try {
      res = await upsertSiteImage(slotKey, url, caption);
    } catch {
      const fresh = await getSiteImages().catch(() => ({ success: false, images: {} }));
      if (fresh.success) setImages(fresh.images);
      return {
        success: false,
        error: "Không thể kết nối để lưu ảnh. Hãy tải lại trang và thử lại.",
      };
    }
    if (!res.success) {
      // Reload from server if failed
      const fresh = await getSiteImages();
      if (fresh.success) setImages(fresh.images);
      return res;
    }
    return { success: true };
  };

  const removeImage = async (slotKey: string) => {
    locallyChangedKeys.current.add(slotKey);
    setImages((prev) => {
      const next = { ...prev };
      delete next[slotKey];
      return next;
    });
    const res = await deleteSiteImage(slotKey);
    if (!res.success) {
      const fresh = await getSiteImages();
      if (fresh.success) setImages(fresh.images);
      return false;
    }
    return true;
  };

  return (
    <SiteImagesContext.Provider value={{ images, isLoaded, saveImage, removeImage }}>
      {children}
    </SiteImagesContext.Provider>
  );
}

export function useSiteImages() {
  const ctx = useContext(SiteImagesContext);
  if (!ctx) {
    throw new Error("useSiteImages must be used within a SiteImagesProvider");
  }
  return ctx;
}
