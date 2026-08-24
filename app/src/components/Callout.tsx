import type { CalloutType } from '../types/lesson'

const styles: Record<CalloutType, string> = {
  tip: 'border-emerald-200 bg-emerald-50',
  warning: 'border-amber-200 bg-amber-50',
  important: 'border-rose-200 bg-rose-50',
  'ai-trap': 'border-orange-200 bg-orange-50',
  'company-rule': 'border-stef-300 bg-stef-50',
  task: 'border-sky-200 bg-sky-50',
  resource: 'border-violet-200 bg-violet-50',
}

const icons: Record<CalloutType, string> = {
  tip: '💡',
  warning: '⚠️',
  important: '❗',
  'ai-trap': '🚫',
  'company-rule': '💡',
  task: '✅',
  resource: '📚',
}

const defaultTitles: Record<CalloutType, string> = {
  tip: 'Savet',
  warning: 'Pažnja',
  important: 'Važno',
  'ai-trap': 'Česta AI greška',
  'company-rule': 'Korisni savet',
  task: 'Zadatak',
  resource: 'Resurs',
}

interface CalloutProps {
  type: CalloutType
  title?: string
  content: string
}

export function Callout({ type, title, content }: CalloutProps) {
  return (
    <div
      className={`my-4 rounded-lg border px-4 py-3 ${styles[type]}`}
      role="note"
    >
      <p className="font-semibold text-stef-800 text-sm mb-1">
        {icons[type]} {title ?? defaultTitles[type]}
      </p>
      <p className="text-slate-600 text-sm leading-relaxed">{content}</p>
    </div>
  )
}
