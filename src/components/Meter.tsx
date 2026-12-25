import { isCardio, loadFor, type Exercise } from '../data/exercises'
import { Beats, type Beat } from './Beats'
import { Plates, type Plate } from './Plates'

interface Props {
  items: { exercise: Exercise; done: number }[]
  /** Split long easy cardio into five-minute peaks, for when there is room. */
  detailed?: boolean
}

/** Pictures the work in a list of exercises: plates on a bar for lifts, a heartbeat for cardio. */
export function Meter({ items, detailed = false }: Props) {
  const plates: Plate[] = []
  const beats: Beat[] = []

  for (const { exercise, done } of items) {
    for (let set = 0; set < exercise.sets; set++) {
      const finished = set < done
      if (isCardio(exercise)) {
        const peaks = detailed ? Math.ceil(exercise.minutes / 5) : 1
        for (let i = 0; i < peaks; i++) beats.push({ effort: exercise.effort, done: finished })
      } else {
        plates.push({ load: loadFor(exercise), done: finished })
      }
    }
  }

  return (
    <>
      {plates.length > 0 && <Plates plates={plates} />}
      {beats.length > 0 && <Beats beats={beats} />}
    </>
  )
}
