import type { Lesson } from '../../types/lesson'
import { lessonsA } from './lessons-a'
import { lessonsB } from './lessons-b'
import { lessonsC } from './lessons-c'

export const sharedLessons: Lesson[] = [
 ...lessonsA,
 ...lessonsB,
 ...lessonsC,
]
