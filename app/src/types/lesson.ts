export type CalloutType =
  | 'tip'
  | 'warning'
  | 'important'
  | 'ai-trap'
  | 'company-rule'
  | 'task'
  | 'resource'

export interface Callout {
  type: CalloutType
  title?: string
  content: string
}

export interface CodeBlock {
  language: string
  code: string
  title?: string
}

export interface VideoEmbed {
  youtubeId: string
  title: string
}

export interface ExternalLink {
  label: string
  url: string
}

export interface TableData {
  headers: string[]
  rows: string[][]
}

export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export interface LessonSection {
  id: string
  title: string
  paragraphs?: string[]
  callouts?: Callout[]
  code?: CodeBlock[]
  videos?: VideoEmbed[]
  mermaid?: string
  table?: TableData
  links?: ExternalLink[]
}

export interface Lesson {
  slug: string
  track: 'shared' | 'marketing' | 'developer'
  title: string
  outcome: string
  difficulty: 'beginner' | 'intermediate'
  whyMatters: string[]
  sections: LessonSection[]
  quiz?: QuizQuestion[]
  practicalTask?: {
    title: string
    description: string
  }
}

export type TrackId = 'shared' | 'marketing' | 'developer'

export interface NavItem {
  slug: string
  title: string
  track: TrackId
}

export interface NavGroup {
  id: string
  title: string
  track: TrackId
  items: NavItem[]
}
