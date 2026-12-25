import { LoadKey } from '../components/LoadKey'
import { RULES } from '../data/rules'

export function RulesScreen() {
  return (
    <>
      <h1>How to train</h1>
      <aside className="hero note">
        <h2>Before you start</h2>
        <p>New to lifting? Do 2 sets of each exercise and learn the form first.</p>
        <p>
          Swap any exercise that hurts. If you have an injury or a health condition, check with a
          professional before heavy lifting, hard cardio or kickboxing. Stop and get medical help if
          you have chest pain or feel faint.
        </p>
      </aside>
      <div className="rules">
        {RULES.map(({ title, figure, unit, text }) => (
          <section key={title} className="rule">
            <h2>{title}</h2>
            <p className="rule-figure">
              <strong>{figure}</strong> {unit}
            </p>
            <p>{text}</p>
          </section>
        ))}
        <section className="rule">
          <h2>How heavy</h2>
          <p>Pick a weight that makes the last reps of the range hard. Fewer reps means more weight.</p>
          <LoadKey />
        </section>
      </div>
    </>
  )
}
