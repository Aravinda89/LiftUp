import { useState } from 'react'
import { ExerciseRow } from '../components/ExerciseRow'
import { Meter } from '../components/Meter'
import { CARDIO, liftsFor, MUSCLES } from '../data/exercises'

const GROUPS = [
  ...MUSCLES.map((muscle) => ({ name: muscle as string, exercises: liftsFor(muscle) })),
  { name: 'Cardio', exercises: CARDIO },
]
const FILTERS = ['All', ...GROUPS.map(({ name }) => name)]

export function ExercisesScreen() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? GROUPS : GROUPS.filter(({ name }) => name === filter)

  const choose = (next: string) => {
    setFilter(next)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <h1>Exercises</h1>
      <p className="intro">
        {filter === 'Cardio'
          ? 'Pick whichever you enjoy. Taller peaks mean harder effort.'
          : 'One plate for each set. Bigger plates mean heavier weights.'}
      </p>
      <div className="filters" role="group" aria-label="Filter by muscle or cardio">
        {FILTERS.map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="groups">
        {shown.map(({ name, exercises }) => (
          <section key={name} className="group">
            <h2>{name}</h2>
            <ul className="exercises">
              {exercises.map((exercise) => (
                <ExerciseRow key={exercise.name} exercise={exercise}>
                  <Meter items={[{ exercise, done: exercise.sets }]} />
                </ExerciseRow>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
