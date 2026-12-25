import { useEffect, useState, type ComponentType } from 'react'
import { NavIcon, type NavIconName } from './components/NavIcon'
import { ThemePicker } from './components/ThemePicker'
import { ExercisesScreen } from './screens/ExercisesScreen'
import { PlanScreen } from './screens/PlanScreen'
import { RulesScreen } from './screens/RulesScreen'

const SCREENS: { hash: string; label: string; icon: NavIconName; Screen: ComponentType }[] = [
  { hash: '#/plan', label: 'Weekly plan', icon: 'plan', Screen: PlanScreen },
  { hash: '#/exercises', label: 'Exercises', icon: 'exercises', Screen: ExercisesScreen },
  { hash: '#/rules', label: 'How to train', icon: 'rules', Screen: RulesScreen },
]

const currentScreen = () => SCREENS.find(({ hash }) => hash === window.location.hash) ?? SCREENS[0]

export default function App() {
  const [active, setActive] = useState(currentScreen)

  useEffect(() => {
    const onHashChange = () => {
      setActive(currentScreen())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = `${active.label} | LiftUp`
  }, [active])

  return (
    <>
      <header className="topbar">
        <span className="brand">LiftUp</span>
        <nav className="nav" aria-label="Main">
          {SCREENS.map(({ hash, label, icon }) => (
            <a key={hash} href={hash} aria-current={hash === active.hash ? 'page' : undefined}>
              <NavIcon name={icon} />
              {label}
            </a>
          ))}
        </nav>
        <ThemePicker />
      </header>
      <main>
        <active.Screen />
      </main>
    </>
  )
}
