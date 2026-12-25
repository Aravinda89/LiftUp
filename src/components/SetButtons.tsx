import { isCardio, loadFor, type Exercise } from '../data/exercises'

interface Props {
  exercise: Exercise
  done: number
  onChange: (done: number) => void
}

/** What a button shows, and what a screen reader says for it. */
function labelFor(exercise: Exercise, set: number): [text: number, spoken: string] {
  if (!isCardio(exercise)) return [set, `Set ${set} of ${exercise.sets}`]
  if (exercise.recovery) return [set, `Round ${set} of ${exercise.sets}`]
  const { minutes, sets } = exercise
  return [set * minutes, `${set * minutes} of ${sets * minutes} minutes`]
}

/** A button to tap for each set, round or stretch of time. Tapping the last finished one undoes it. */
export function SetButtons({ exercise, done, onChange }: Props) {
  const kind = isCardio(exercise) ? 'sets-cardio' : 'sets-lift'
  return (
    <div className={`sets ${kind} load-${loadFor(exercise)}`} role="group" aria-label={exercise.name}>
      {Array.from({ length: exercise.sets }, (_, i) => i + 1).map((set) => {
        const [text, spoken] = labelFor(exercise, set)
        return (
          <button
            key={set}
            type="button"
            aria-pressed={set <= done}
            aria-label={spoken}
            onClick={() => onChange(set === done ? set - 1 : set)}
          >
            <span className="set-plate">{text}</span>
          </button>
        )
      })}
    </div>
  )
}
