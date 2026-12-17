import { useLayoutEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const storageKey = 'academy-theme'

function readTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem(storageKey)
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme
    if (savedTheme !== null) console.warn('Preferência de tema inválida; usando Executive Light.')
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'SecurityError')) throw error
    console.warn('Não foi possível ler a preferência de tema.', error)
  }
  return 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function changeTheme(nextTheme: Theme) {
    setTheme(nextTheme)
    try {
      window.localStorage.setItem(storageKey, nextTheme)
    } catch (error) {
      if (!(error instanceof DOMException && ['SecurityError', 'QuotaExceededError'].includes(error.name))) throw error
      console.warn('O tema mudou, mas a preferência não pôde ser salva.', error)
    }
  }

  return { theme, changeTheme }
}
