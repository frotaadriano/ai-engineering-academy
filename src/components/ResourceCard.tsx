import { Link } from 'react-router'
import type { Resource } from '../content/academy'
import { Icon } from './Icon'

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Link to={resource.path} className="card resource-card" data-accent={resource.accent}>
      <span className="resource-card__icon card-accent">
        <Icon name={resource.icon} />
      </span>
      <div className="resource-card__body">
        <h3>{resource.title}</h3>
        <p className="muted">{resource.summary}</p>
      </div>
      <Icon name="arrow_outward" />
    </Link>
  )
}
