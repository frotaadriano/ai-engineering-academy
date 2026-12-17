import type { Resource } from '../content/academy'

type IconName = Resource['icon'] | 'arrow_forward' | 'arrow_outward' | 'play_arrow'

export function Icon({ name }: { name: IconName }) {
  return <span className="icon" aria-hidden="true">{name}</span>
}
