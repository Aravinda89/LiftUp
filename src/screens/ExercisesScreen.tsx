import { useState } from 'react'
import { ExerciseRow } from '../components/ExerciseRow'
import { Plates } from '../components/Plates'
import { exercisesFor, loadFor, MUSCLES, type Exercise, type Muscle } from '../data/exercises'

const FILTERS = ['All', ...MUSCLES] as const

const platesFor = (exercise: Exercise) =>
  Array.from({ length: exercise.sets }, () => ({ load: loadFor(exercise), done: true }))

export function ExercisesScreen() {
  const [filter, setFilter] = useState<'All' | Muscle>('All')
  const shown = filter === 'All' ? MUSCLES : [filter]

  const choose = (next: 'All' | Muscle) => {
    setFilter(next)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <h1>Exercises</h1>
      <p className="intro">One plate for each set. Bigger plates mean heavier weights.</p>
      <div className="filters" role="group" aria-label="Filter by muscle">
        {FILTERS.map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="groups">
        {shown.map((muscle) => (
          <section key={muscle} className="group">
            <h2>{muscle}</h2>
            <ul className="exercises">
              {exercisesFor(muscle).map((exercise) => (
                <ExerciseRow key={exercise.name} exercise={exercise}>
                  <Plates plates={platesFor(exercise)} />
                </ExerciseRow>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
