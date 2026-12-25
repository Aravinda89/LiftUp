const PATHS = {
  plan: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5V7M15.5 3.5V7M9 15.5l2 2 4-4',
  exercises: 'M2.5 12h19M6 7v10M9 5v14M15 5v14M18 7v10',
  rules: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V15.500h7v-1.600A6 6 0 0 0 12 3z',
}
export type NavIconName = keyof typeof PATHS

export function NavIcon({ name }: { name: NavIconName }) {
  return (
    <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
