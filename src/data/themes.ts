const STORAGE_KEY = 'liftup:theme'

/** Each id has matching colours in index.css. The first is the default. */
export const THEMES = [
  { id: 'classic', name: 'Classic' },
  { id: 'ocean', name: 'Ocean' },
  { id: 'forest', name: 'Forest' },
  { id: 'sunset', name: 'Sunset' },
  { id: 'grape', name: 'Grape' },
  { id: 'berry', name: 'Berry' },
] as const
export type ThemeId = (typeof THEMES)[number]['id']

/** The saved theme, or the default if nothing valid is saved. */
export function loadTheme(): ThemeId {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage is blocked: use the default.
  }
  return (THEMES.find(({ id }) => id === saved) ?? THEMES[0]).id
}

export function saveTheme(id: ThemeId) {
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // Storage is full or blocked: the theme still lasts until the page closes.
  }
}

/** Colour the page, and the phone's status bar to match it. */
export function applyTheme(id: ThemeId) {
  const page = document.documentElement
  page.dataset.theme = id
  const { backgroundColor } = getComputedStyle(page)
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    if (window.matchMedia(meta.media).matches) meta.content = backgroundColor
  }
}
