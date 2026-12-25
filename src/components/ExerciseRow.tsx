import type { ReactNode } from 'react'
import { adviceFor, doseFor, LOAD_LABELS, loadFor, type Exercise } from '../data/exercises'

interface Props {
  exercise: Exercise
  finished?: boolean
  /** The picture or buttons shown under the amount to do. */
  children: ReactNode
}

export function ExerciseRow({ exercise, finished = false, children }: Props) {
  const { amount, unit } = doseFor(exercise)
  const load = loadFor(exercise)
  return (
    <li className="exercise">
      <div className="exercise-text">
        <h3>{exercise.name}</h3>
        {exercise.options && <p>{exercise.options}</p>}
        {finished ? (
          <p className="finished">✓ All done</p>
        ) : (
          <p>
            <span className={`load load-${load}`}>{LOAD_LABELS[load]}</span>, {adviceFor(exercise)}
          </p>
        )}
      </div>
      <div className="exercise-side">
        <p className="dose">
          {amount} <small>{unit}</small>
        </p>
        {children}
      </div>
    </li>
  )
}
