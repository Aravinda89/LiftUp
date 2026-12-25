import type { Load } from '../data/exercises'

export interface Plate {
  load: Load
  done: boolean
}

const HEIGHTS: Record<Load, number> = { heavy: 34, medium: 29, light: 24, lightest: 19, easy: 19, hard: 34 }

/** One end of a barbell with a plate per set. Finished sets are solid, the rest are outlines. */
export function Plates({ plates }: { plates: Plate[] }) {
  const width = 13 + plates.length * 9
  return (
    <svg className="plates" viewBox={`0 0 ${width} 36`} aria-hidden="true">
      <rect className="bar" x="0" y="16.5" width={width} height="3" rx="1" />
      <rect className="bar" x="4" y="12" width="3.5" height="12" rx="1" />
      {plates.map(({ load, done }, i) => (
        <rect
          key={i}
          className={`plate load-${load}${done ? ' is-done' : ''}`}
          x={9.5 + i * 9}
          y={18 - HEIGHTS[load] / 2}
          width="7"
          height={HEIGHTS[load]}
          rx="1.5"
        />
      ))}
    </svg>
  )
}
