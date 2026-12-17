import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

type Props = {
  to: LinkProps['to']
  variant?: 'primary' | 'secondary'
  children: ReactNode
}

export function ButtonLink({ to, variant = 'secondary', children }: Props) {
  return <Link className={`button button--${variant}`} to={to}>{children}</Link>
}
