export type ArticleStatus = "draft" | "published";

export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string | null;
  publishedAt: string | null;
  readingTime: number;
  isSample: boolean;
};

export type Article = ArticleSummary & {
  id: string;
  content: string;
  status: ArticleStatus;
  updatedAt: string;
};