import type { Lesson } from '../types/lesson'
import { sharedLessons } from './shared'
import { marketingLessons } from './marketing'
import { developerLessons } from './developer'

export const allLessons: Lesson[] = [
 ...sharedLessons,
 ...marketingLessons,
 ...developerLessons,
]

const lessonMap = new Map<string, Lesson>(
 allLessons.map((l) => [`${l.track}/${l.slug}`, l]),
)

export function getLessonByTrackAndSlug(track: string, slug: string): Lesson | undefined {
 return lessonMap.get(`${track}/${slug}`)
}

export function getLessonsByTrack(track: Lesson['track']): Lesson[] {
 return allLessons.filter((l) => l.track === track)
}
