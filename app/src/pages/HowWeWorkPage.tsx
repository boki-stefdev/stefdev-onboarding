import { getLessonByTrackAndSlug } from '../content/registry'
import { LessonView } from '../components/LessonView'

export function HowWeWorkPage() {
  const lesson = getLessonByTrackAndSlug('shared', 'how-we-work')

  if (!lesson) {
    return <p className="text-slate-400">Sadržaj se učitava...</p>
  }

  return <LessonView lesson={lesson} />
}
