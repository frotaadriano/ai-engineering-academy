import { Link } from 'react-router'
import type { Workshop } from '../content/academy'
import { Icon } from './Icon'

export function ModuleCard({ workshop }: { workshop: Workshop }) {
  const titleId = `module-title-${workshop.number}`

  return (
    <Link
      to={workshop.path}
      className="card module-card"
      data-accent={workshop.accent}
      aria-labelledby={titleId}
    >
      <div className="module-card__body">
        <div className="module-card__media meta" aria-hidden="true">
          Imagem indisponível
        </div>
        <div className="module-card__group">
          <div className="module-card__meta meta">
            <span className="card-accent">Módulo {workshop.number}</span>
            <span>{workshop.minutes} min</span>
          </div>
          <h3 id={titleId}>{workshop.title}</h3>
        </div>
        <div className="module-card__group">
          <p>{workshop.topic}</p>
          <p className="muted">{workshop.summary}</p>
        </div>
      </div>
      <div className="module-card__action">
        <span>Explorar módulo</span>
        <Icon name="arrow_forward" />
      </div>
    </Link>
  )
}
