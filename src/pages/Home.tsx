import { ButtonLink } from '../components/ButtonLink'
import { Icon } from '../components/Icon'
import { ModuleCard } from '../components/ModuleCard'
import { ResourceCard } from '../components/ResourceCard'
import { resources, workshops } from '../content/academy'

const [firstWorkshop] = workshops
const lastWorkshop = workshops.reduce((_, workshop) => workshop)
const totalMinutes = workshops.reduce((total, workshop) => total + workshop.minutes, 0)

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__intro">
          <p className="eyebrow meta">Sua jornada de aprendizado</p>
          <h1 id="hero-heading">From Architecture to Code.</h1>
          <p className="hero__description muted">
            Uma jornada prática de engenharia de software com VS Code, Git, GitHub e GitHub Copilot.
          </p>
        </div>
        <div className="hero__action">
          <ButtonLink to={firstWorkshop.path} variant="primary">
            <Icon name="play_arrow" />
            Iniciar módulo {firstWorkshop.number}
          </ButtonLink>
          <span className="meta">{totalMinutes} min no total · Trilha prática</span>
        </div>
      </section>

      <section id="modulos" className="home-section" aria-labelledby="modules-heading" tabIndex={-1}>
        <div className="section-heading meta">
          <h2 id="modules-heading">Módulos de treinamento</h2>
          <span>{firstWorkshop.number} — {lastWorkshop.number}</span>
        </div>
        <div className="module-grid">
          {workshops.map((workshop) => <ModuleCard key={workshop.path} workshop={workshop} />)}
        </div>
      </section>

      <section className="home-section resources" aria-labelledby="resources-heading">
        <div className="section-heading meta">
          <h2 id="resources-heading">Recursos e laboratórios</h2>
          <span>{resources.length} itens</span>
        </div>
        <div className="resource-grid">
          {resources.map((resource) => <ResourceCard key={resource.path} resource={resource} />)}
        </div>
      </section>
    </>
  )
}
