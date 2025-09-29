export enum CopyStyle {
  Humorous = "Humorous",
  Professional = "Professional",
  Empathetic = "Empathetic",
  Promotional = "Promotional",
  Storytelling = "Storytelling",
}

export enum CopyPurpose {
  FacebookAd = "Facebook Ad",
  InstagramPost = "Instagram Post",
  EmailNewsletter = "Email Newsletter",
  ProductDescription = "Product Description",
  BlogTitle = "Blog Title",
  LinkedInPost = "LinkedIn Post",
}

export type Language = 'en' | 'zh-tw';

export interface CopyRequest {
  productName: string;
  productDescription: string;
  targetAudience: string;
  style: CopyStyle;
  purpose: CopyPurpose;
  keywords: string;
  language: Language;
}

export interface GeneratedCopy {
  id: string;
  copy: string;
  hashtags: string;
  cta: string;
}

export interface HistoryItem {
  id: string;
  request: CopyRequest;
  results: GeneratedCopy[];
  timestamp: string;
}
