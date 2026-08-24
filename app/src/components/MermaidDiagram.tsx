import { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'

interface MermaidDiagramProps {
  chart: string
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        primaryColor: '#e0f2fe',
        primaryTextColor: '#1e3a5f',
        primaryBorderColor: '#5eb8e8',
        lineColor: '#94a3b8',
        secondaryColor: '#f0f9ff',
        tertiaryColor: '#ffffff',
        fontFamily: 'system-ui, sans-serif',
      },
    })

    const id = `mermaid-${Math.random().toString(36).slice(2)}`

    mermaid
      .render(id, chart)
      .then(({ svg }) => {
        if (ref.current) {
          ref.current.innerHTML = svg
          setError(null)
        }
      })
      .catch((err) => {
        setError(String(err))
      })
  }, [chart])

  if (error) {
    return (
      <pre className="my-4 p-4 bg-rose-50 rounded text-xs text-rose-600 overflow-x-auto border border-rose-200">
        {chart}
      </pre>
    )
  }

  return (
    <div
      ref={ref}
      className="my-6 p-4 rounded-lg border border-stef-200 bg-white shadow-sm flex justify-center"
    />
  )
}
