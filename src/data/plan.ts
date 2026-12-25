import type { ExerciseId, Muscle } from './exercises'

export interface Session {
  name: string
  /** One word for the week strip. */
  short: string
  focus: string
  /** Lifting is counted in sets and cardio in minutes. */
  unit: 'sets' | 'minutes'
  /** What to warm up before and stretch after. */
  muscles: Muscle[]
  exercises: ExerciseId[]
}

const SESSIONS = {
  upperA: {
    name: 'Upper body A',
    short: 'Upper',
    focus: 'Chest, back, shoulders, triceps and biceps',
    unit: 'sets',
    muscles: ['Chest', 'Back', 'Shoulders', 'Triceps', 'Biceps'],
    exercises: ['benchPress', 'row', 'overheadPress', 'pullUp', 'lateralRaise', 'overheadExtension', 'inclineCurl'],
  },
  lowerA: {
    name: 'Lower body A',
    short: 'Lower',
    focus: 'Legs and abs',
    unit: 'sets',
    muscles: ['Legs', 'Abs'],
    exercises: ['squat', 'romanianDeadlift', 'legCurl', 'calfRaise', 'cableCrunch'],
  },
  easyCardio: {
    name: 'Easy cardio',
    short: 'Cardio',
    focus: 'Builds fitness and helps you recover',
    unit: 'minutes',
    muscles: ['Legs'],
    exercises: ['steadyCardio'],
  },
  upperB: {
    name: 'Upper body B',
    short: 'Upper',
    focus: 'Chest, back, shoulders, triceps and biceps',
    unit: 'sets',
    muscles: ['Chest', 'Back', 'Shoulders', 'Triceps', 'Biceps'],
    exercises: ['benchPress', 'pullUp', 'inclinePress', 'row', 'chestFly', 'rearDeltFly', 'pushdown', 'hammerCurl'],
  },
  lowerB: {
    name: 'Lower body B',
    short: 'Lower',
    focus: 'Legs and abs',
    unit: 'sets',
    muscles: ['Legs', 'Abs'],
    exercises: ['squat', 'romanianDeadlift', 'legCurl', 'calfRaise', 'hangingLegRaise'],
  },
  kickboxing: {
    name: 'Kickboxing',
    short: 'Boxing',
    focus: 'Heavy bag or shadow boxing',
    unit: 'minutes',
    muscles: ['Legs', 'Shoulders', 'Back'],
    exercises: ['warmUp', 'punches', 'kicks', 'knees', 'combos', 'coolDown'],
  },
} satisfies Record<string, Session>

export interface Day {
  name: string
  session?: Session
}

export const WEEK: Day[] = [
  { name: 'Monday', session: SESSIONS.upperA },
  { name: 'Tuesday', session: SESSIONS.lowerA },
  { name: 'Wednesday', session: SESSIONS.easyCardio },
  { name: 'Thursday', session: SESSIONS.upperB },
  { name: 'Friday', session: SESSIONS.lowerB },
  { name: 'Saturday', session: SESSIONS.kickboxing },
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
