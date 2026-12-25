export const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Legs', 'Triceps', 'Biceps', 'Abs'] as const
export type Muscle = (typeof MUSCLES)[number]

export interface Exercise {
  name: string
  /** Equipment or variation to pick from. */
  options?: string
  muscle: Muscle
  sets: number
  reps: readonly [min: number, max: number]
  /** Big multi-joint lifts need longer rests. */
  bigLift?: boolean
}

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
} as const satisfies Record<string, Exercise>

export type ExerciseId = keyof typeof library

export const EXERCISES: Record<ExerciseId, Exercise> = library

export const exercisesFor = (muscle: Muscle): Exercise[] =>
  Object.values(EXERCISES).filter((exercise) => exercise.muscle === muscle)

export const restFor = (exercise: Exercise) => (exercise.bigLift ? '2–3 min' : '1–2 min')

export const LOAD_LABELS = {
  heavy: 'Heavy',
  medium: 'Medium',
  light: 'Light',
  lightest: 'Very light',
}
export type Load = keyof typeof LOAD_LABELS

/** Fewer reps means a heavier weight, so the low end of the range sets the load. */
export function loadFor({ reps: [min] }: Exercise): Load {
  if (min < 8) return 'heavy'
  if (min < 10) return 'medium'
  if (min < 12) return 'light'
  return 'lightest'
}
