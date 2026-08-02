export type Language = 'he' | 'en'

export type Topic = 'tennis' | 'technology' | 'environment'

export type ArticleStatus = 'published' | 'draft'

export interface LocalizedText {
  he: string
  en: string
}

export interface Article {
  id: string
  slug: string
  title: LocalizedText
  excerpt: LocalizedText
  content: LocalizedText
  topic: Topic
  language: Language
  sourceUrl: string
  publishedAt: string
  status: ArticleStatus
}

export interface CommentItem {
  id: string
  articleId: string
  name: string
  text: string
  createdAt: string
  status: 'pending' | 'approved' | 'rejected'
}

export interface AnalyticsSnapshot {
  pageViews: Record<string, number>
  articleViews: Record<string, number>
  newsletterSignups: number
  contactSubmissions: number
}
