import { EXERCISES, isCardio, type ExerciseId } from './exercises'
import { WEEK, weekIndex, type Session } from './plan'

const STORAGE_KEY = 'liftup:week'

/** Finished sets for one day, by exercise. */
export type DayProgress = Partial<Record<ExerciseId, number>>

export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`

const mondayOf = (date: Date) =>
  dateKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - weekIndex(date)))

/** How much of a session is finished, in its own unit: sets of lifting or minutes of cardio. */
export function measure(session: Session, progress: DayProgress) {
  let done = 0
  let total = 0
  for (const id of session.exercises) {
    const exercise = EXERCISES[id]
    const size = isCardio(exercise) ? exercise.minutes + (exercise.recovery ?? 0) : 1
    done += size * (progress[id] ?? 0)
    total += size * exercise.sets
  }
  return { done, total }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

/** Saved data can be damaged or edited, so keep only set counts that fit the plan. */
function cleanDay(session: Session | undefined, saved: unknown): DayProgress {
  const progress: DayProgress = {}
  if (!session || !isRecord(saved)) return progress
  for (const id of session.exercises) {
    const sets = saved[id]
    if (typeof sets === 'number' && Number.isInteger(sets) && sets > 0 && sets <= EXERCISES[id].sets) {
      progress[id] = sets
    }
  }
  return progress
}

/** This week's progress, one entry per day of WEEK. Each Monday starts empty. */
export function loadWeek(today: Date): DayProgress[] {
  let days: unknown[] = []
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (isRecord(saved) && saved.week === mondayOf(today) && Array.isArray(saved.days)) days = saved.days
  } catch {
    // Storage is unavailable or unreadable: start the week empty.
  }
  return WEEK.map(({ session }, index) => cleanDay(session, days[index]))
}

export function saveWeek(today: Date, days: DayProgress[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ week: mondayOf(today), days }))
  } catch {
    // Storage is full or blocked: progress still works until the page closes.
  }
}
