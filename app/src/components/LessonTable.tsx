import type { TableData } from '../types/lesson'

export function LessonTable({ headers, rows }: TableData) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-stef-200 bg-white shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="bg-stef-50 text-stef-800">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold border-b border-stef-100">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-stef-50 hover:bg-stef-50/50">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-slate-600">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
