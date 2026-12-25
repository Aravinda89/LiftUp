export const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Legs', 'Triceps', 'Biceps', 'Abs'] as const
export type Muscle = (typeof MUSCLES)[number]

interface Common {
  name: string
  /** Equipment or variation to pick from. */
  options?: string
  /** How many parts to tick off: sets of a lift, stretches of time or rounds of cardio. */
  sets: number
}

export interface Lift extends Common {
  muscle: Muscle
  reps: readonly [min: number, max: number]
  /** Big multi-joint lifts need longer rests. */
  bigLift?: boolean
}

export interface Cardio extends Common {
  effort: 'easy' | 'hard'
  /** Length of each part. */
  minutes: number
  /** Easy minutes after each hard round. */
  recovery?: number
}

export type Exercise = Lift | Cardio

export const isCardio = (exercise: Exercise): exercise is Cardio => 'effort' in exercise

const library = {
  benchPress: { name: 'Bench press', options: 'Barbell or dumbbell', muscle: 'Chest', sets: 3, reps: [6, 10], bigLift: true },
  inclinePress: { name: 'Incline dumbbell press', muscle: 'Chest', sets: 3, reps: [8, 12], bigLift: true },
  chestFly: { name: 'Chest fly', options: 'Cable or machine', muscle: 'Chest', sets: 2, reps: [12, 15] },

  pullUp: { name: 'Pull-up', options: 'Or lat pulldown', muscle: 'Back', sets: 3, reps: [6, 12], bigLift: true },
  row: { name: 'Row', options: 'Chest-supported, cable or barbell', muscle: 'Back', sets: 3, reps: [8, 12], bigLift: true },

  overheadPress: { name: 'Overhead press', muscle: 'Shoulders', sets: 3, reps: [6, 10], bigLift: true },
  lateralRaise: { name: 'Lateral raise', muscle: 'Shoulders', sets: 3, reps: [12, 20] },
  rearDeltFly: { name: 'Rear delt fly', options: 'Or face pull', muscle: 'Shoulders', sets: 3, reps: [12, 20] },

  squat: { name: 'Squat', options: 'Or leg press', muscle: 'Legs', sets: 3, reps: [6, 10], bigLift: true },
  romanianDeadlift: { name: 'Romanian deadlift', muscle: 'Legs', sets: 3, reps: [8, 10], bigLift: true },
  legCurl: { name: 'Leg curl', muscle: 'Legs', sets: 3, reps: [10, 15] },
  calfRaise: { name: 'Calf raise', muscle: 'Legs', sets: 3, reps: [10, 15] },

  overheadExtension: { name: 'Overhead cable extension', muscle: 'Triceps', sets: 3, reps: [10, 15] },
  pushdown: { name: 'Triceps pushdown', muscle: 'Triceps', sets: 2, reps: [10, 15] },

  inclineCurl: { name: 'Incline dumbbell curl', muscle: 'Biceps', sets: 3, reps: [8, 12] },
  hammerCurl: { name: 'Hammer curl', muscle: 'Biceps', sets: 2, reps: [10, 12] },

  cableCrunch: { name: 'Cable crunch', muscle: 'Abs', sets: 3, reps: [10, 15] },
  hangingLegRaise: { name: 'Hanging leg raise', muscle: 'Abs', sets: 3, reps: [8, 15] },

  steadyCardio: { name: 'Steady cardio', options: 'Walk, cycle, row or run', effort: 'easy', sets: 3, minutes: 15 },

  warmUp: { name: 'Warm-up', options: 'Skipping or light footwork', effort: 'easy', sets: 1, minutes: 5 },
  punches: { name: 'Punches', options: 'Jab, cross, hook', effort: 'hard', sets: 2, minutes: 2, recovery: 1 },
  kicks: { name: 'Kicks', options: 'Front and roundhouse', effort: 'hard', sets: 2, minutes: 2, recovery: 1 },
  knees: { name: 'Knee strikes', options: 'Swap sides each time', effort: 'hard', sets: 2, minutes: 2, recovery: 1 },
  combos: { name: 'Combos', options: 'Jab, cross, roundhouse', effort: 'hard', sets: 2, minutes: 2, recovery: 1 },
  coolDown: { name: 'Cool-down', options: 'Walk, then stretch your hips', effort: 'easy', sets: 1, minutes: 5 },
} as const satisfies Record<string, Exercise>

export type ExerciseId = keyof typeof library

export const EXERCISES: Record<ExerciseId, Exercise> = library

export const liftsFor = (muscle: Muscle): Exercise[] =>
  Object.values(EXERCISES).filter((exercise) => !isCardio(exercise) && exercise.muscle === muscle)

export const KICKBOXING: Exercise[] = [library.punches, library.kicks, library.knees, library.combos]

/** Ways to do steady cardio, plus intervals as another hard option. */
export const CARDIO: Exercise[] = [
  { name: 'Incline walk', options: 'Treadmill or hills', effort: 'easy', sets: 3, minutes: 15 },
  { name: 'Cycling', options: 'Outdoors or a gym bike', effort: 'easy', sets: 3, minutes: 15 },
  { name: 'Rowing', options: 'Works your whole body', effort: 'easy', sets: 2, minutes: 15 },
  { name: 'Running', options: 'Build up from walking', effort: 'easy', sets: 2, minutes: 15 },
  { name: 'Intervals', options: 'Bike, rower or hill', effort: 'hard', sets: 8, minutes: 1, recovery: 2 },
]

export const LOAD_LABELS = {
  heavy: 'Heavy',
  medium: 'Medium',
  light: 'Light',
  lightest: 'Very light',
  easy: 'Easy',
  hard: 'Hard',
}
export type Load = keyof typeof LOAD_LABELS

/** Fewer reps means a heavier weight, so the low end of the range sets the load. */
export function loadFor(exercise: Exercise): Load {
  if (isCardio(exercise)) return exercise.effort
  const [min] = exercise.reps
  if (min < 8) return 'heavy'
  if (min < 10) return 'medium'
  if (min < 12) return 'light'
  return 'lightest'
}

/** What to do between or during sets, to follow the load label. */
export function adviceFor(exercise: Exercise): string {
  if (!isCardio(exercise)) return exercise.bigLift ? 'rest 2–3 min' : 'rest 1–2 min'
  return exercise.recovery ? `then ${exercise.recovery} min easy` : 'you can still talk'
}

export function doseFor(exercise: Exercise): { amount: string; unit: string } {
  if (!isCardio(exercise)) {
    const [min, max] = exercise.reps
    return { amount: `${exercise.sets} × ${min}–${max}`, unit: 'reps' }
  }
  const { sets, minutes, recovery } = exercise
  return { amount: recovery ? `${sets} × ${minutes}` : `${sets * minutes}`, unit: 'min' }
}
