import { useState } from 'react'
import type { QuizQuestion } from '../types/lesson'
import { Callout } from './Callout'

interface QuizSectionProps {
  questions: QuizQuestion[]
}

export function QuizSection({ questions }: QuizSectionProps) {
  const [open, setOpen] = useState(false)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const answeredCount = Object.keys(answers).length
  const allAnswered = answeredCount === questions.length

  const score = questions.reduce((acc, q, i) => {
    return answers[i] === q.correctIndex ? acc + 1 : acc
  }, 0)

  function getOptionClassName(
    selected: boolean,
    showResult: boolean,
    isCorrect: boolean,
  ): string {
    const base =
      'w-full text-left px-3 py-2.5 rounded-lg border text-sm transition-all cursor-pointer '

    if (showResult) {
      if (selected && isCorrect) {
        return `${base} border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200`
      }
      if (selected && !isCorrect) {
        return `${base} border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-200`
      }
      if (!selected && isCorrect) {
        return `${base} border-emerald-400 bg-emerald-50/80 text-emerald-800`
      }
      return `${base} border-stef-100 bg-stef-50/50 text-slate-400`
    }

    if (selected) {
      return `${base} border-stef-500 bg-stef-100 text-stef-900 ring-2 ring-stef-300 shadow-sm font-medium`
    }

    return `${base} border-stef-200 bg-white text-slate-700 hover:border-stef-400 hover:bg-stef-50 active:scale-[0.99]`
  }

  return (
    <section className="relative z-10 mt-12 pt-8 border-t border-stef-200">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-stef-200 bg-white px-4 py-3 text-left shadow-sm hover:border-stef-300 hover:bg-stef-50/50 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-3 min-w-0">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-lg"
            aria-hidden
          >
            💡
          </span>
          <span className="min-w-0">
            <span className="block font-semibold text-stef-800">
              Provera znanja (opciono)
            </span>
            <span className="block text-xs text-slate-500 mt-0.5">
              {open
                ? 'Klikni da sakriješ kviz'
                : 'Nije obavezno — klikni da otvoriš kviz kad želiš'}
            </span>
          </span>
        </span>
        <span
          className={`shrink-0 text-stef-500 text-sm transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          ▼
        </span>
      </button>

      {open && (
        <div className="mt-4">
          {!submitted && (
            <p className="text-stef-600 text-sm mb-6 font-medium">
              Klikni na odgovor da ga izabereš ({answeredCount}/{questions.length}{' '}
              izabrano)
            </p>
          )}

          <div className="space-y-6">
            {questions.map((q, i) => (
              <div
                key={i}
                className="rounded-lg border border-stef-200 p-4 bg-white shadow-sm"
              >
                <p className="font-medium text-stef-800 mb-3">
                  {i + 1}. {q.question}
                </p>
                <div className="space-y-2" role="radiogroup" aria-label={q.question}>
                  {q.options.map((opt, j) => {
                    const selected = answers[i] === j
                    const showResult = submitted
                    const isCorrect = j === q.correctIndex

                    return (
                      <button
                        key={j}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={submitted}
                        onClick={() => {
                          if (!submitted) {
                            setAnswers((prev) => ({ ...prev, [i]: j }))
                          }
                        }}
                        className={getOptionClassName(selected, showResult, isCorrect)}
                      >
                        <span className="flex items-center gap-2">
                          {selected && !submitted && (
                            <span
                              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-stef-500 text-[10px] text-white"
                              aria-hidden
                            >
                              ✓
                            </span>
                          )}
                          <span>{opt}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
                {submitted && q.explanation && (
                  <p className="mt-3 text-xs text-slate-500 border-t border-stef-100 pt-2">
                    {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                disabled={!allAnswered}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-colors ${
                  allAnswered
                    ? 'bg-stef-500 hover:bg-stef-600 text-white cursor-pointer'
                    : 'bg-stef-200 text-stef-600 cursor-not-allowed'
                }`}
              >
                Proveri odgovore
              </button>
              {!allAnswered && (
                <span className="text-xs text-slate-500">
                  Izaberi odgovor za svako pitanje pre provere.
                </span>
              )}
            </div>
          ) : (
            <Callout
              type="tip"
              title="Rezultat"
              content={`${score} / ${questions.length} tačnih. Ako nešto nije jasno, vrati se na sekciju iznad.`}
            />
          )}
        </div>
      )}
    </section>
  )
}
