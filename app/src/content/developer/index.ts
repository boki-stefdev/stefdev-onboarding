import type { Lesson } from '../../types/lesson'
import { webLessons } from './web'
import { backendLessons } from './backend'
import { dataLessons } from './data'
import { gitAiLessons } from './git-ai'

export const developerLessons: Lesson[] = [
 ...webLessons,
 ...backendLessons,
 ...dataLessons,
 ...gitAiLessons,
]
