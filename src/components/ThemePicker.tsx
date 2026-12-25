import { useEffect, useState } from 'react'
import { applyTheme, loadTheme, saveTheme, THEMES, type ThemeId } from '../data/themes'

export function ThemePicker() {
  const [theme, setTheme] = useState(loadTheme)

  useEffect(() => {
    const apply = () => applyTheme(theme)
    apply()
    // Switching the device between light and dark changes the status bar colour too.
    const darkMode = window.matchMedia('(prefers-color-scheme: dark)')
    darkMode.addEventListener('change', apply)
    return () => darkMode.removeEventListener('change', apply)
  }, [theme])

  const choose = (id: ThemeId) => {
    setTheme(id)
    saveTheme(id)
  }

  return (
    <>
      <button type="button" className="theme-button" popoverTarget="themes">
        <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.9-.9 1.9-1.9 0-1.3-1-1.6-1-2.7 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.3 17 3 12 3Z" />
          <path d="M7.5 12.5h.01M9 8h.01M14.5 7.5h.01" strokeWidth="2.5" />
        </svg>
        Theme
      </button>
      <div id="themes" className="themes" popover="auto">
        <fieldset>
          <legend>Theme</legend>
          {THEMES.map(({ id, name }) => (
            <label key={id} className="theme">
              <input
                type="radio"
                name="theme"
                className="sr-only"
                checked={id === theme}
                onChange={() => choose(id)}
              />
              <span className="swatch" data-theme={id} />
              {name}
            </label>
          ))}
        </fieldset>
        <p>Light or dark follows your device.</p>
      </div>
    </>
  )
}
