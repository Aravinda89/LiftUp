import { LOAD_LABELS, type Load } from '../data/exercises'

const LOADS: { load: Load; reps: string }[] = [
  { load: 'heavy', reps: 'from 6 reps' },
  { load: 'medium', reps: 'from 8 reps' },
  { load: 'light', reps: 'from 10 reps' },
  { load: 'lightest', reps: 'from 12 reps' },
]

export function LoadKey() {
  return (
    <ul className="key">
      {LOADS.map(({ load, reps }) => (
        <li key={load}>
          <span className={`load load-${load}`}>{LOAD_LABELS[load]}</span>, {reps}
        </li>
      ))}
    </ul>
  )
}
