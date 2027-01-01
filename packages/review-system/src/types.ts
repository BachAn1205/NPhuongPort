export type ReviewLanguage = "vi" | "en";

export type ReviewStatus = "Chưa sửa" | "Đã sửa";

export interface ReviewItem {
  id: string;
  content: string;
  sender: string;
  status: string;
  selectedText: string | null;
  pagePath: string;
  createdAt: Date | string;
}

export interface CreateReviewInput {
  content: string;
  sender: string;
  selectedText?: string;
  pagePath?: string;
}

export interface ReviewCounts {
  total: number;
  pending: number;
  resolved: number;
}

export interface GetReviewsResult {
  success: boolean;
  reviews: ReviewItem[];
  pages: string[];
  counts: ReviewCounts;
  error?: string;
}

export interface MutationReviewResult {
  success: boolean;
  review?: ReviewItem;
  error?: string;
}

export interface DeleteReviewResult {
  success: boolean;
  error?: string;
}

export interface SectionMetadata {
  sectionId: string;
  componentFile: string;
  labelVi: string;
  labelEn: string;
}

export interface TextLocatorMatch {
  language?: ReviewLanguage;
  sectionId: string;
  componentFile: string;
  sectionLabelVi: string;
  sectionLabelEn: string;
  matchedKeys?: string[];
  extraContext?: string;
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

export interface ReviewPromptConfig {
  /** Project name shown in generated AI prompts (e.g. "my-portfolio") */
  projectName?: string;
  /** Tech stack description (defaults to "Next.js + Tailwind CSS + TypeScript") */
  frameworkHint?: string;
  /** Optional design system / palette note appended to prompts */
  designGuidelines?: string;
  /** Optional map of sectionId -> SectionMetadata for accurate file/section resolution */
  sections?: Record<string, SectionMetadata>;
  /** Optional i18n/translation file path hint (e.g. "src/lib/translations.ts") */
  translationFile?: string;
  /** Optional custom text locator (e.g. matching against your app's translations object) */
  locateText?: (
    selectedText: string,
    preferredLang?: ReviewLanguage
  ) => TextLocatorMatch | null;
  /** Verification command appended to prompts (defaults to "npm run typecheck") */
  verifyCommand?: string;
}

export interface GeneratePromptInput {
  content: string;
  selectedText?: string | null;
  pagePath?: string;
  sender?: string;
  sectionId?: string | null;
  extraContext?: string | null;
  language?: ReviewLanguage;
}

export interface GeneratedPromptResult {
  prompt: string;
  analysis: AnalyzedReviewComment;
  locator: TextLocatorMatch | null;
}

export interface BatchReviewPromptItem extends GeneratePromptInput {
  id?: string;
  status?: string;
}

export interface SmartPromptResult {
  success: boolean;
  prompt: string;
  source?: "gemini" | "openai" | "builtin";
  analysis?: AnalyzedReviewComment;
  locator?: TextLocatorMatch | null;
}

export interface ReviewActions {
  getReviews: (pagePath?: string) => Promise<GetReviewsResult>;
  createReview: (data: CreateReviewInput) => Promise<MutationReviewResult>;
  updateReviewStatus: (
    id: string,
    status: ReviewStatus
  ) => Promise<MutationReviewResult>;
  deleteReview: (id: string) => Promise<DeleteReviewResult>;
  generateSmartPrompt?: (
    input: GeneratePromptInput
  ) => Promise<SmartPromptResult>;
}

export interface ReviewThemeConfig {
  accent?: string;
  accentHover?: string;
  accentText?: string;
  surface?: string;
  ink?: string;
  muted?: string;
  highlightBg?: string;
}

export interface ReviewSystemProps {
  /** Server actions or API handlers for CRUD + optional AI prompt generation */
  actions: ReviewActions;
  /** UI language (defaults to "vi") */
  language?: ReviewLanguage;
  /** Explicitly force developer mode (AI Prompt tools). If omitted, checks `devRoutes`. */
  isDevMode?: boolean;
  /** Route prefixes treated as developer mode when `isDevMode` is omitted (defaults to ["/dev"]) */
  devRoutes?: string[];
  /** Customizes prompt generation, section mapping, and optional translation lookup */
  promptConfig?: ReviewPromptConfig;
  /** Prefix for localStorage/sessionStorage keys (defaults to "review_system") */
  storageKeyPrefix?: string;
  /** Default sender name pre-filled in the comment modal (defaults to "reviewer") */
  defaultSender?: string;
  /** Optional footer note inside the review drawer */
  footerNote?: string;
  /** Optional theme color overrides */
  theme?: ReviewThemeConfig;
  /** Optional hook called right before jumping to a review's highlighted text (e.g. to switch tabs/language) */
  onBeforeLocateText?: (
    item: ReviewItem,
    match: TextLocatorMatch | null
  ) => Promise<void> | void;
}
