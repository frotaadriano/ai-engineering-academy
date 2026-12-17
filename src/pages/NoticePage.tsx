import { ButtonLink } from '../components/ButtonLink'

type Props = {
  label: string
  title: string
  description: string
}

export function NoticePage({ label, title, description }: Props) {
  return (
    <section className="notice" aria-labelledby="notice-heading">
      <p className="eyebrow meta">{label}</p>
      <h1 id="notice-heading">{title}</h1>
      <p className="muted">{description}</p>
      <ButtonLink to="/">Voltar à Home</ButtonLink>
    </section>
  )
}
