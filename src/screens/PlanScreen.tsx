import { useEffect, useState } from 'react'
import { ExerciseRow } from '../components/ExerciseRow'
import { Plates } from '../components/Plates'
import { SetButtons } from '../components/SetButtons'
import { EXERCISES, loadFor } from '../data/exercises'
import { nextTrainingDay, totalSets, WEEK, weekIndex, type Session } from '../data/plan'
import { countDone, dateKey, loadWeek, saveWeek, type DayProgress } from '../data/progress'

/** Today's date, refreshed when someone returns to a page they left open overnight. */
function useToday() {
  const [today, setToday] = useState(() => new Date())
  useEffect(() => {
    const refresh = () => {
      const now = new Date()
      setToday((shown) => (dateKey(shown) === dateKey(now) ? shown : now))
    }
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [])
  return today
}

const platesFor = (session: Session, progress: DayProgress) =>
  session.exercises.flatMap((id) =>
    Array.from({ length: EXERCISES[id].sets }, (_, i) => ({
      load: loadFor(EXERCISES[id]),
      done: i < (progress[id] ?? 0),
    })),
  )

export function PlanScreen() {
  const today = useToday()
  return <WeekView key={dateKey(today)} today={today} />
}

function WeekView({ today }: { today: Date }) {
  const todayIndex = weekIndex(today)
  const [selected, setSelected] = useState(todayIndex)
  const [week, setWeek] = useState(() => loadWeek(today))
  const [cleared, setCleared] = useState<DayProgress | null>(null)

  const { name, session } = WEEK[selected]
  const progress = week[selected]
  const done = countDone(progress)
  const nextIndex = nextTrainingDay(selected)
  const next = WEEK[nextIndex]

  const select = (index: number) => {
    setSelected(index)
    setCleared(null)
  }

  const update = (day: DayProgress, undo: DayProgress | null = null) => {
    const days = week.with(selected, day)
    setWeek(days)
    saveWeek(today, days)
    setCleared(undo)
  }

  return (
    <div className="plan">
      <div className="plan-side">
        <div className="week" role="group" aria-label="Choose a day">
          {WEEK.map((day, index) => {
            const sets = day.session ? totalSets(day.session) : 0
            const setsDone = countDone(week[index])
            const label = [
              day.name,
              index === todayIndex && 'today',
              day.session?.name ?? 'rest day',
              setsDone > 0 && `${setsDone} of ${sets} sets done`,
            ]
            return (
              <button
                key={day.name}
                type="button"
                className={index === todayIndex ? 'is-today' : undefined}
                aria-pressed={index === selected}
                aria-label={label.filter(Boolean).join(', ')}
                onClick={() => select(index)}
              >
                <span className="week-day">{day.name.slice(0, 3)}</span>
                <span className="week-kind">{day.session?.name.split(' ')[0] ?? 'Rest'}</span>
                {day.session && <progress value={setsDone} max={sets} aria-hidden="true" />}
              </button>
            )
          })}
        </div>

        <section className="hero">
          <p className="hero-day">{selected === todayIndex ? `Today, ${name}` : name}</p>
          {session ? (
            <>
              <h1>{session.name}</h1>
              <p>{session.focus}</p>
              <Plates plates={platesFor(session, progress)} />
              <div className="hero-foot">
                <p aria-live="polite">
                  <SessionStatus done={done} total={totalSets(session)} next={`${next.session?.name} on ${next.name}`} />
                </p>
                {done > 0 && (
                  <button type="button" onClick={() => update({}, progress)}>
                    Clear
                  </button>
                )}
                {done === 0 && cleared && (
                  <button type="button" onClick={() => update(cleared)}>
                    Undo clear
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <h1>Rest day</h1>
              <p>
                Muscles grow between workouts. Next up is {next.session?.name} on {next.name}.
              </p>
              <div className="hero-foot">
                <button type="button" onClick={() => select(nextIndex)}>
                  See {next.name}’s workout
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      {session && (
        <section className="plan-list">
          <h2 className="sr-only">Exercises</h2>
          <ul className="exercises">
            {session.exercises.map((id) => {
              const exercise = EXERCISES[id]
              const setsDone = progress[id] ?? 0
              return (
                <ExerciseRow key={id} exercise={exercise} finished={setsDone === exercise.sets}>
                  <SetButtons
                    exercise={exercise}
                    done={setsDone}
                    onChange={(sets) => update({ ...progress, [id]: sets })}
                  />
                </ExerciseRow>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}

function SessionStatus({ done, total, next }: { done: number; total: number; next: string }) {
  if (done === 0) return <>{total} sets. Tap a plate after each.</>
  if (done === total) return <><strong>Workout done.</strong> Next up is {next}.</>
  return <><strong>{done}</strong> of {total} sets done</>
}
