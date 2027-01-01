export { ReviewSystem } from "./client/ReviewSystem";
export {
  findDomRangeForText,
  normalizeComparableText,
  type LocatedDomRange,
} from "./core/dom-text-locator";
export {
  analyzeReviewComment,
  generateReviewPrompt,
  generateBatchReviewPrompt,
} from "./core/prompt-generator";
export type {
  AnalyzedReviewComment,
  BatchReviewPromptItem,
  CreateReviewInput,
  DeleteReviewResult,
  GeneratePromptInput,
  GeneratedPromptResult,
  GetReviewsResult,
  MutationReviewResult,
  ReviewActions,
  ReviewCounts,
  ReviewIntentType,
  ReviewItem,
  ReviewLanguage,
  ReviewPromptConfig,
  ReviewStatus,
  ReviewSystemProps,
  ReviewThemeConfig,
  SectionMetadata,
  SmartPromptResult,
  TextLocatorMatch,
} from "./types";
