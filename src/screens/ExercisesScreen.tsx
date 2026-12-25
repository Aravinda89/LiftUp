import { useState } from 'react'
import { ExerciseRow } from '../components/ExerciseRow'
import { Meter } from '../components/Meter'
import { CARDIO, KICKBOXING, liftsFor, MUSCLES, type Exercise } from '../data/exercises'
import { STRETCHES, WARM_UPS, type Step } from '../data/routines'

interface Group {
  name: string
  exercises: Exercise[]
  warmUp?: Step[]
  stretches?: Step[]
}

const GROUPS: Group[] = [
  ...MUSCLES.map((muscle) => ({
    name: muscle,
    exercises: liftsFor(muscle),
    warmUp: WARM_UPS[muscle],
    stretches: STRETCHES[muscle],
  })),
  { name: 'Cardio', exercises: CARDIO },
  { name: 'Kickboxing', exercises: KICKBOXING },
]
const FILTERS = ['All', ...GROUPS.map(({ name }) => name)]

const LIFTING_INTRO = 'One plate for each set. Bigger plates mean heavier weights.'
const INTROS: Record<string, string> = {
  Cardio: 'Pick whichever you enjoy. Taller peaks mean harder effort.',
  Kickboxing: 'Use a heavy bag or shadow box. One peak for each round.',
}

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
      <p className="intro">{INTROS[filter] ?? LIFTING_INTRO}</p>
      <div className="filters" role="group" aria-label="Filter by muscle or activity">
        {FILTERS.map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="groups">
        {shown.map(({ name, exercises, warmUp, stretches }) => (
          <section key={name} className="group">
            <h2>{name}</h2>
            <ul className="exercises">
              {exercises.map((exercise) => (
                <ExerciseRow key={exercise.name} exercise={exercise}>
                  <Meter items={[{ exercise, done: exercise.sets }]} />
                </ExerciseRow>
              ))}
            </ul>
            {warmUp && stretches && (
              <dl className="prep">
                <Prep title="Warm up" steps={warmUp} />
                <Prep title="Stretch after" steps={stretches} />
              </dl>
            )}
          </section>
        ))}
      </div>
    </>
  )
}

function Prep({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <div>
      <dt>{title}</dt>
      {steps.map(({ name, amount }) => (
        <dd key={name}>
          {name}, {amount}
        </dd>
      ))}
    </div>
  )
}
