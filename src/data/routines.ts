import { EXERCISES, type Muscle } from './exercises'
import type { Session } from './plan'

export interface Step {
  name: string
  amount: string
  /** Rough length, used to total a routine. */
  minutes: number
}

/** Moving drills that loosen each muscle before training. */
export const WARM_UPS: Record<Muscle, Step[]> = {
  Chest: [{ name: 'Incline push-ups', amount: '10 reps', minutes: 0.5 }],
  Back: [{ name: 'Cat-cow', amount: '8 slow reps', minutes: 0.5 }],
  Shoulders: [{ name: 'Arm circles', amount: '10 each way', minutes: 0.5 }],
  Legs: [
    { name: 'Leg swings', amount: '10 each leg', minutes: 0.5 },
    { name: 'Bodyweight squats', amount: '10 reps', minutes: 0.5 },
  ],
  Triceps: [{ name: 'Very light pushdowns', amount: '15 reps', minutes: 0.5 }],
  Biceps: [{ name: 'Very light curls', amount: '15 reps', minutes: 0.5 }],
  Abs: [{ name: 'Dead bugs', amount: '6 each side', minutes: 0.5 }],
}

/** Held stretches for each muscle, for after training. */
export const STRETCHES: Record<Muscle, Step[]> = {
  Chest: [{ name: 'Doorway stretch', amount: '30 sec each side', minutes: 1 }],
  Back: [{ name: 'Child’s pose', amount: '45 sec', minutes: 1 }],
  Shoulders: [{ name: 'Cross-body arm stretch', amount: '30 sec each side', minutes: 1 }],
  Legs: [
    { name: 'Standing quad stretch', amount: '30 sec each side', minutes: 1 },
    { name: 'Hamstring stretch', amount: '30 sec each side', minutes: 1 },
    { name: 'Kneeling hip stretch', amount: '30 sec each side', minutes: 1 },
    { name: 'Calf stretch', amount: '30 sec each side', minutes: 1 },
  ],
  Triceps: [{ name: 'Overhead triceps stretch', amount: '30 sec each side', minutes: 1 }],
  Biceps: [{ name: 'Wall biceps stretch', amount: '30 sec each side', minutes: 1 }],
  Abs: [{ name: 'Cobra stretch', amount: '45 sec', minutes: 1 }],
}

/** Lifting days also need a few easy minutes first and lighter sets of the first lift. */
export function warmUpFor({ unit, muscles, exercises }: Session): Step[] {
  const drills = muscles.flatMap((muscle) => WARM_UPS[muscle])
  if (unit !== 'sets') return drills
  const { name } = EXERCISES[exercises[0]]
  return [
    { name: 'Easy walk, bike or row', amount: '5 min', minutes: 5 },
    ...drills,
    { name: `${name}, half weight`, amount: '10 reps', minutes: 1 },
    { name: `${name}, three-quarter weight`, amount: '5 reps', minutes: 1.5 },
  ]
}

export const coolDownFor = ({ muscles }: Session): Step[] => muscles.flatMap((muscle) => STRETCHES[muscle])
