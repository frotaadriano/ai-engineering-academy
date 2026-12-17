import { academyName } from '../content/academy'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner meta">
        <span>{academyName} · Workshops</span>
        <span>Edição corporativa</span>
      </div>
    </footer>
  )
}
