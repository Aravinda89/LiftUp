import { EXERCISES, type ExerciseId } from './exercises'

export interface Session {
  name: string
  focus: string
  exercises: ExerciseId[]
}

const SESSIONS = {
  upperA: {
    name: 'Upper body A',
    focus: 'Chest, back, shoulders, triceps and biceps',
    exercises: ['benchPress', 'row', 'overheadPress', 'pullUp', 'lateralRaise', 'overheadExtension', 'inclineCurl'],
  },
  lowerA: {
    name: 'Lower body A',
    focus: 'Legs and abs',
    exercises: ['squat', 'romanianDeadlift', 'legCurl', 'calfRaise', 'cableCrunch'],
  },
  upperB: {
    name: 'Upper body B',
    focus: 'Chest, back, shoulders, triceps and biceps',
    exercises: ['benchPress', 'pullUp', 'inclinePress', 'row', 'chestFly', 'rearDeltFly', 'pushdown', 'hammerCurl'],
  },
  lowerB: {
    name: 'Lower body B',
    focus: 'Legs and abs',
    exercises: ['squat', 'romanianDeadlift', 'legCurl', 'calfRaise', 'hangingLegRaise'],
  },
} satisfies Record<string, Session>

export interface Day {
  name: string
  session?: Session
}

export const WEEK: Day[] = [
  { name: 'Monday', session: SESSIONS.upperA },
  { name: 'Tuesday', session: SESSIONS.lowerA },
  { name: 'Wednesday' },
  { name: 'Thursday', session: SESSIONS.upperB },
  { name: 'Friday', session: SESSIONS.lowerB },
  { name: 'Saturday' },
  { name: 'Sunday' },
]

/** Position in WEEK, which starts on Monday (Date starts on Sunday). */
export const weekIndex = (date: Date) => (date.getDay() + 6) % 7

/** Position in WEEK of the first training day after the given one. */
export function nextTrainingDay(from: number): number {
  for (let step = 1; step <= WEEK.length; step++) {
    const index = (from + step) % WEEK.length
    if (WEEK[index].session) return index
  }
  throw new Error('The weekly plan has no training days')
}

export const totalSets = (session: Session) =>
  session.exercises.reduce((sum, id) => sum + EXERCISES[id].sets, 0)
