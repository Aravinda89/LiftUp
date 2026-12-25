import type { ReactNode } from 'react'
import { LOAD_LABELS, loadFor, restFor, type Exercise } from '../data/exercises'

interface Props {
  exercise: Exercise
  finished?: boolean
  /** The plates shown under the sets and reps. */
  children: ReactNode
}

export function ExerciseRow({ exercise, finished = false, children }: Props) {
  const [min, max] = exercise.reps
  const load = loadFor(exercise)
  return (
    <li className="exercise">
      <div className="exercise-text">
        <h3>{exercise.name}</h3>
        {exercise.options && <p>{exercise.options}</p>}
        {finished ? (
          <p className="finished">✓ All sets done</p>
        ) : (
          <p>
            <span className={`load load-${load}`}>{LOAD_LABELS[load]}</span>, rest {restFor(exercise)}
          </p>
        )}
      </div>
      <div className="exercise-side">
        <p className="dose">
          {exercise.sets} × {min}–{max} <small>reps</small>
        </p>
        {children}
      </div>
    </li>
  )
}
