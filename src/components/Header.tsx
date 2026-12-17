import { Link } from 'react-router'
import { academyName, workshops } from '../content/academy'
import type { Theme } from '../theme'
import { ButtonLink } from './ButtonLink'
import { ThemeSelector } from './ThemeSelector'

function Navigation() {
  return (
    <nav className="site-nav" aria-label="Workshops">
      <span className="site-nav__status meta">
        <span className="site-nav__dot" aria-hidden="true" />
        {workshops.length} módulos · workshops
      </span>
      <ButtonLink to="/#modulos">Ver trilha</ButtonLink>
    </nav>
  )
}

type Props = {
  theme: Theme
  onThemeChange: (theme: Theme) => void
}

export function Header({ theme, onThemeChange }: Props) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand meta" to="/" aria-label={academyName}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__accent">AI Engineering</span>
          <span className="brand__separator" aria-hidden="true">/</span>
          <span>Academy</span>
        </Link>
        <div className="site-header__controls">
          <Navigation />
          <ThemeSelector theme={theme} onChange={onThemeChange} />
        </div>
      </div>
    </header>
  )
}
