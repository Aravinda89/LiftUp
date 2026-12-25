import { loadFor, type Exercise } from '../data/exercises'

interface Props {
  exercise: Exercise
  done: number
  onChange: (done: number) => void
}

/** A plate to tap for each set. Tapping the last finished set takes it off again. */
export function SetButtons({ exercise, done, onChange }: Props) {
  return (
    <div className={`sets load-${loadFor(exercise)}`} role="group" aria-label={`${exercise.name} sets`}>
      {Array.from({ length: exercise.sets }, (_, i) => i + 1).map((set) => (
        <button
          key={set}
          type="button"
          aria-pressed={set <= done}
          aria-label={`Set ${set} of ${exercise.sets}`}
          onClick={() => onChange(set === done ? set - 1 : set)}
        >
          <span className="set-plate">{set}</span>
        </button>
      ))}
    </div>
  )
}
