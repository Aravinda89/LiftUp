import { useEffect, useState } from 'react'
import { ExerciseRow } from '../components/ExerciseRow'
import { Meter } from '../components/Meter'
import { Routine } from '../components/Routine'
import { SetButtons } from '../components/SetButtons'
import { EXERCISES } from '../data/exercises'
import { nextTrainingDay, WEEK, weekIndex, type Session } from '../data/plan'
import { dateKey, loadWeek, measure, saveWeek, type DayProgress } from '../data/progress'
import { coolDownFor, warmUpFor } from '../data/routines'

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
            const { done, total } = day.session ? measure(day.session, week[index]) : { done: 0, total: 0 }
            const label = [
              day.name,
              index === todayIndex && 'today',
              day.session?.name ?? 'rest day',
              done > 0 && `${done} of ${total} ${day.session?.unit} done`,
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
                <span className="week-kind">{day.session?.short ?? 'Rest'}</span>
                {day.session && <progress value={done} max={total} aria-hidden="true" />}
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
              <Meter
                items={session.exercises.map((id) => ({ exercise: EXERCISES[id], done: progress[id] ?? 0 }))}
                detailed
              />
              <div className="hero-foot">
                <p aria-live="polite">
                  <SessionStatus
                    session={session}
                    progress={progress}
                    next={`${next.session?.name} on ${next.name}`}
                  />
                </p>
                {measure(session, progress).done > 0 ? (
                  <button type="button" onClick={() => update({}, progress)}>
                    Clear
                  </button>
                ) : (
                  cleared && (
                    <button type="button" onClick={() => update(cleared)}>
                      Undo clear
                    </button>
                  )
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
        <section key={name} className="plan-list">
          <Routine title="Muscle warm-up" steps={warmUpFor(session)} />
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
          <Routine title="Cool-down stretches" steps={coolDownFor(session)} />
        </section>
      )}
    </div>
  )
}

function SessionStatus({ session, progress, next }: { session: Session; progress: DayProgress; next: string }) {
  const { done, total } = measure(session, progress)
  if (done === total) return <><strong>Workout done.</strong> Next up is {next}.</>
  if (done > 0) return <><strong>{done}</strong> of {total} {session.unit} done</>
  if (session.unit === 'sets') return <>{total} sets. Tap a plate after each.</>
  return <>{total} minutes. Tap as you go.</>
}
