# `@nphuong/review-system`

Gói chức năng **In-Page Visual Review & AI Prompt Generator** tái sử dụng cho các dự án **Next.js (App Router) + Tailwind CSS + Prisma**.

## Tính năng chính
- **Bôi đen văn bản để góp ý:** Hiển thị tooltip nổi ngay cạnh đoạn chữ được chọn, tự động nhận diện `section[id]` và ngữ cảnh (`data-review-context`).
- **Sidebar quản lý nhận xét nổi song song:** Lọc theo trạng thái (`Chưa sửa` / `Đã sửa`), lọc theo trang (`pagePath`), đánh dấu đã sửa, xóa nhận xét.
- **Jump-to-text & Highlight DOM:** Bấm vào một nhận xét để tự động điều hướng (kể cả khác trang), cuộn tới đúng đoạn chữ gốc và tô sáng trực quan.
- **Phân tích ngôn ngữ tự nhiên & Tạo AI Prompt (Dev Mode):** Tự động phân loại ý định (thay thế, viết lại, sửa chính tả, dịch, chỉnh CSS, xóa/thêm...), tạo Prompt AI cho từng nhận xét hoặc **Batch Prompt** cho nhiều nhận xét cùng lúc. Hỗ trợ nâng cấp prompt bằng `GEMINI_API_KEY` hoặc `OPENAI_API_KEY` (tự động fallback về bộ phân tích NLP tích hợp nếu không có API key).
- **Tùy biến giao diện & cấu hình:** Đổi bảng màu (`theme`), ngôn ngữ (`vi` / `en`), route dev (`devRoutes`), mapping section/i18n (`promptConfig`).

---

## Cách tích hợp vào dự án Next.js khác

### Bước 1: Cài đặt package
**Cách A — Cài trực tiếp từ thư mục local hoặc file `.tgz`:**
```bash
# Trong thư mục dự án mới của bạn:
npm install ../NPhuongPort/packages/review-system
```
Và thêm `transpilePackages` vào `next.config.ts`:
```ts
const nextConfig = {
  transpilePackages: ["@nphuong/review-system"],
};
export default nextConfig;
```

**Cách B — Copy trực tiếp source:**
Copy toàn bộ thư mục `packages/review-system/src` vào `src/review-system/` trong dự án mới (chỉ cần cài `lucide-react` nếu chưa có).

---

### Bước 2: Thêm model `Review` vào `prisma/schema.prisma`
Copy model từ `prisma/review.prisma` vào `prisma/schema.prisma` của dự án mới:
```prisma
model Review {
  id           String   @id @default(cuid())
  content      String   @db.Text
  sender       String
  status       String   @default("Chưa sửa") // "Chưa sửa" | "Đã sửa"
  selectedText String?  @db.Text
  pagePath     String   @default("/")
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("reviews")
}
```
Sau đó chạy:
```bash
npx prisma db push
```

---

### Bước 3: Tạo Server Actions (`src/app/actions/reviews.ts`)
```ts
"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createReviewHandlers } from "@nphuong/review-system/server";
import type { CreateReviewInput, GeneratePromptInput, ReviewStatus } from "@nphuong/review-system/server";

const handlers = createReviewHandlers({
  prisma,
  revalidatePath,
  promptConfig: {
    projectName: "ten-du-an-cua-ban",
    verifyCommand: "npm run typecheck",
  },
});

export async function getReviews(pagePath?: string) {
  return handlers.getReviews(pagePath);
}

export async function createReview(data: CreateReviewInput) {
  return handlers.createReview(data);
}

export async function updateReviewStatus(id: string, status: ReviewStatus) {
  return handlers.updateReviewStatus(id, status);
}

export async function deleteReview(id: string) {
  return handlers.deleteReview(id);
}

export async function generateSmartPromptAction(input: GeneratePromptInput) {
  return handlers.generateSmartPrompt(input);
}
```

---

### Bước 4: Gắn `<ReviewSystem />` vào Layout hoặc Page
```tsx
"use client";

import { ReviewSystem } from "@nphuong/review-system";
import {
  getReviews,
  createReview,
  updateReviewStatus,
  deleteReview,
  generateSmartPromptAction,
} from "@/app/actions/reviews";

export function AppReviewWidget() {
  return (
    <ReviewSystem
      actions={{
        getReviews,
        createReview,
        updateReviewStatus,
        deleteReview,
        generateSmartPrompt: generateSmartPromptAction,
      }}
      language="vi"
      devRoutes={["/dev"]}
      promptConfig={{
        projectName: "ten-du-an-cua-ban",
        sections: {
          hero: {
            sectionId: "hero",
            componentFile: "src/components/HeroSection.tsx",
            labelVi: "Phần mở đầu",
            labelEn: "Hero Section",
          },
        },
      }}
      theme={{
        accent: "#2563EB",
        accentHover: "#1D4ED8",
        accentText: "#1D4ED8",
        surface: "#F8FAFC",
        ink: "#0F172A",
        muted: "#64748B",
        highlightBg: "#FDE68A",
      }}
    />
  );
}
```

> **Mẹo:**
> - Thêm `data-review-context="Tab Pricing"` lên các container động (tab/modal) để prompt AI ghi chú thêm ngữ cảnh.
> - Thêm class `review-ignore` lên các phần tử UI không muốn kích hoạt tooltip bôi đen.
> - Đặt `GEMINI_API_KEY` hoặc `OPENAI_API_KEY` trong `.env` nếu muốn dùng LLM tinh chỉnh lại prompt (tùy chọn).
