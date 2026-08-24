import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
}

export function CodeBlock({ code, language = 'text', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-4 rounded-lg border border-stef-200 bg-white overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-stef-50 border-b border-stef-100">
        <span className="text-xs text-stef-600 font-mono">
          {title ?? language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="text-xs text-stef-600 hover:text-stef-800 px-2 py-1 rounded hover:bg-stef-100 transition-colors"
        >
          {copied ? 'Kopirano!' : 'Kopiraj'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed bg-slate-50">
        <code className="text-stef-800 font-mono">{code}</code>
      </pre>
    </div>
  )
}
