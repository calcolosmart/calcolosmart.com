export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  publishDate: string;
  updatedDate: string;
  author: string;
  readTime: string;
  category: string;
  relatedToolSlug: string;
  relatedToolName: string;
  content: string; // Markdown/HTML-friendly text
  faqs: ArticleFaq[];
}
