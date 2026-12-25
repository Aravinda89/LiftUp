import type { Step } from '../data/routines'

/** A warm-up or cool-down that stays folded away until it is needed. */
export function Routine({ title, steps }: { title: string; steps: Step[] }) {
  const minutes = Math.round(steps.reduce((total, step) => total + step.minutes, 0))
  return (
    <details className="routine">
      <summary>
        <h2>{title}</h2>
        <span>
          {steps.length} moves, about {minutes} min
        </span>
      </summary>
      <ol>
        {steps.map(({ name, amount }) => (
          <li key={name}>
            <span>{name}</span>
            <span className="step-amount">{amount}</span>
          </li>
        ))}
      </ol>
    </details>
  )
}
