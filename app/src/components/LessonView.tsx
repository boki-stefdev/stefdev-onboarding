import { useEffect } from 'react'
import type { Lesson } from '../types/lesson'
import { Callout } from './Callout'
import { CodeBlock } from './CodeBlock'
import { VideoEmbed } from './VideoEmbed'
import { MermaidDiagram } from './MermaidDiagram'
import { LessonTable } from './LessonTable'
import { QuizSection } from './QuizSection'
import { useProgress } from '../hooks/useProgress'

interface LessonViewProps {
  lesson: Lesson
}

export function LessonView({ lesson }: LessonViewProps) {
  const { markComplete, isComplete } = useProgress()
  const lessonId = `${lesson.track}/${lesson.slug}`
  const completed = isComplete(lessonId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [lesson.slug])

  return (
    <article className="w-full max-w-4xl">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <span className="px-2 py-0.5 rounded bg-stef-100 text-stef-700 uppercase tracking-wide font-medium">
            {lesson.track}
          </span>
          <span>•</span>
          <span>{lesson.difficulty === 'beginner' ? 'Početnik' : 'Srednji nivo'}</span>
        </div>
        <h1 className="text-3xl font-bold text-stef-900">{lesson.title}</h1>
      </header>

      <div className="prose-lesson">
        {lesson.sections
          .filter((section) => section.id !== 'optional-quiz')
          .map((section) => (
          <section key={section.id} id={section.id} className="mb-10">
            <h2 className="text-xl font-bold text-stef-800 mb-4 border-b border-stef-100 pb-2">
              {section.title}
            </h2>

            {section.paragraphs?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {section.callouts?.map((c, i) => (
              <Callout key={i} type={c.type} title={c.title} content={c.content} />
            ))}

            {section.mermaid && <MermaidDiagram chart={section.mermaid} />}

            {section.table && <LessonTable {...section.table} />}

            {section.code?.map((block, i) => (
              <CodeBlock
                key={i}
                code={block.code}
                language={block.language}
                title={block.title}
              />
            ))}

            {section.videos?.map((v, i) => (
              <VideoEmbed key={i} youtubeId={v.youtubeId} title={v.title} />
            ))}

            {section.links && section.links.length > 0 && (
              <div className="my-4">
                <h3 className="text-sm font-semibold text-slate-500 mb-2">Linkovi</h3>
                <ul className="space-y-1">
                  {section.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      {lesson.practicalTask && (
        <Callout
          type="task"
          title={lesson.practicalTask.title}
          content={lesson.practicalTask.description}
        />
      )}

      {lesson.quiz && lesson.quiz.length > 0 && (
        <QuizSection questions={lesson.quiz} />
      )}

      <div className="mt-10 pt-6 border-t border-stef-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => markComplete(lessonId)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            completed
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-white text-stef-700 hover:bg-stef-50 border border-stef-200 shadow-sm'
          }`}
        >
          {completed ? '✓ Označeno kao pročitano' : 'Označi kao pročitano'}
        </button>
      </div>
    </article>
  )
}
