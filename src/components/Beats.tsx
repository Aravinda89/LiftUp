export interface Beat {
  effort: 'easy' | 'hard'
  done: boolean
}

const WIDTH = 22
const PEAKS = { easy: [9, 5], hard: [16, 10] }

/** A heartbeat line with a peak per part. Hard efforts peak higher, finished ones are coloured. */
export function Beats({ beats }: { beats: Beat[] }) {
  const width = beats.length * WIDTH
  return (
    <svg className="beats" viewBox={`0 0 ${width} 36`} aria-hidden="true">
      {beats.map(({ effort, done }, i) => {
        const [up, down] = PEAKS[effort]
        return (
          <path
            key={i}
            className={`beat load-${effort}${done ? ' is-done' : ''}`}
            d={`M${i * WIDTH} 20h6l3-${up}l4 ${up + down}l3-${down}h6`}
          />
        )
      })}
    </svg>
  )
}
