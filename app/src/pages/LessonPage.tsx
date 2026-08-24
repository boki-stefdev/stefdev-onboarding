import { useParams, Navigate } from 'react-router-dom'
import { getLessonByTrackAndSlug } from '../content/registry'
import { LessonView } from '../components/LessonView'

export function LessonPage() {
  const { track, slug } = useParams<{ track: string; slug: string }>()

  if (!track || !slug) {
    return <Navigate to="/" replace />
  }

  const lesson = getLessonByTrackAndSlug(track, slug)

  if (!lesson) {
    return (
      <div className="text-slate-500">
        Lekcija nije pronađena: {track}/{slug}
      </div>
    )
  }

  return <LessonView lesson={lesson} />
}
