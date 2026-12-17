import { useId } from 'react'
import type { Theme } from '../theme'

type Props = {
  theme: Theme
  onChange: (theme: Theme) => void
}

export function ThemeSelector({ theme, onChange }: Props) {
  const name = useId()

  return (
    <fieldset className="theme-selector">
      <legend className="visually-hidden">Tema visual</legend>
      {(['light', 'dark'] as const).map((option) => (
        <label key={option}>
          <input
            className="visually-hidden"
            type="radio"
            name={name}
            value={option}
            checked={theme === option}
            onChange={() => onChange(option)}
          />
          <span>{option === 'light' ? 'Light' : 'Dark'}</span>
        </label>
      ))}
    </fieldset>
  )
}
