import { useLayoutEffect, useRef } from 'react'
import { Link, matchPath, Outlet, useLocation } from 'react-router'
import { academyName, destinations, projectIntelligencePath } from '../content/academy'
import { useTheme } from '../theme'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { theme, changeTheme } = useTheme()
  const { pathname, hash, key } = useLocation()
  const previousKey = useRef(key)
  const mainRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const destination = destinations.find(({ path }) => matchPath(path, pathname))
    document.title = matchPath('/', pathname)
      ? academyName
      : `${destination?.title ?? 'Página não encontrada'} | ${academyName}`

    const isSectionLink = hash === '#modulos' || hash === '#conteudo'
      || (destination?.path === projectIntelligencePath && hash.startsWith('#pi-'))
    const target = isSectionLink ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    } else if (key !== previousKey.current) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
    }
    previousKey.current = key
  }, [pathname, hash, key])

  return (
    <div className="app-shell">
      <Link to="#conteudo" className="skip-link button button--primary">Pular para o conteúdo</Link>
      <Header theme={theme} onThemeChange={changeTheme} />
      <main id="conteudo" className="container page-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
