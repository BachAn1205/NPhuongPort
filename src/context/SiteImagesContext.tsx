"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getSiteImages,
  upsertSiteImage,
  deleteSiteImage,
  SiteImageRecord,
} from "@/app/actions/images";

interface SiteImagesContextType {
  images: Record<string, SiteImageRecord>;
  isLoaded: boolean;
  saveImage: (slotKey: string, url: string, caption?: string) => Promise<boolean>;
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
        const MAX_SIZE = 1600;
        let { width, height } = img;

        if (width > MAX_SIZE || height > MAX_SIZE) {
          if (width > height) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          } else {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Prefer WebP for smaller size + transparency support, fallback to JPEG
        const dataUrl = canvas.toDataURL("image/webp", 0.85);
        resolve(dataUrl);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function SiteImagesProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<Record<string, SiteImageRecord>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getSiteImages()
      .then((res) => {
        if (active && res.success) {
          setImages(res.images);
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
    setImages((prev) => ({
      ...prev,
      [slotKey]: { url, caption: caption ?? null },
    }));
    const res = await upsertSiteImage(slotKey, url, caption);
    if (!res.success) {
      // Reload from server if failed
      const fresh = await getSiteImages();
      if (fresh.success) setImages(fresh.images);
      return false;
    }
    return true;
  };

  const removeImage = async (slotKey: string) => {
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
