const STORAGE_KEY = 'onboarding-progress'

export function useProgress() {
  function getCompleted(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  }

  function markComplete(lessonId: string) {
    const current = getCompleted()
    if (!current.includes(lessonId)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...current, lessonId]))
    }
  }

  function isComplete(lessonId: string): boolean {
    return getCompleted().includes(lessonId)
  }

  function getProgressPercent(totalLessons: number): number {
    if (totalLessons === 0) return 0
    return Math.round((getCompleted().length / totalLessons) * 100)
  }

  return { markComplete, isComplete, getCompleted, getProgressPercent }
}
