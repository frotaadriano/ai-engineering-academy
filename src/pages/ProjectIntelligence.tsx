import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Icon } from '../components/Icon'
import { ProjectChangelog, ProjectOverview, ProjectRoadmap } from '../components/ProjectDocumentation'
import { ProjectGitHistory } from '../components/ProjectGitHistory'
import { executionSteps, implemented, planned, projectTree, sections } from '../content/project-intelligence'
import '../styles/project-intelligence.css'

type SectionProps = {
  section: { id: string; title: string }
  children: ReactNode
}

function ProjectSection({ section: { id, title }, children }: SectionProps) {
  return (
    <section id={id} className="intelligence__section" aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  )
}

function ProjectArchitecture() {
  return (
    <div className="intelligence__architecture">
      <div className="intelligence__architecture-group">
        <h3 id="architecture-live" className="eyebrow meta">Implementado · em execução</h3>
        <ol className="intelligence__diagram" aria-labelledby="architecture-live" role="list">
          {implemented.map(({ title, detail }) => (
            <li key={title}>
              <details className="card intelligence__disclosure">
                <summary>{title}</summary>
                <p className="muted">{detail}</p>
              </details>
            </li>
          ))}
        </ol>
      </div>
      <div className="intelligence__architecture-group">
        <h3 id="architecture-planned" className="meta">Planejado · fora da aplicação atual</h3>
        <ul className="intelligence__diagram intelligence__diagram--planned" aria-labelledby="architecture-planned" role="list">
          {planned.map(({ title, detail }) => (
            <li key={title}>
              <details className="card intelligence__disclosure" data-accent="secondary">
                <summary>{title}</summary>
                <p className="muted">{detail}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ProjectTree({ entries }: { entries: typeof projectTree }) {
  return (
    <ul className="intelligence__tree" role="list">
      {entries.map(({ name, description, children }) => (
        <li key={name}>
          {children ? (
            <details className="intelligence__disclosure">
              <summary><code>{name}</code></summary>
              <p className="muted">{description}</p>
              <ProjectTree entries={children} />
            </details>
          ) : (
            <div className="intelligence__tree-file">
              <code>{name}</code>
              <p className="muted">{description}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export function ProjectIntelligence() {
  return (
    <>
      <header className="hero__intro">
        <p className="eyebrow meta"><Icon name="code" /> Estudo de caso</p>
        <h1>Project Intelligence</h1>
        <p className="hero__description muted">
          Explore como a Academy funciona hoje e acompanhe sua evolução, da arquitetura ao histórico de commits.
        </p>
        <nav className="intelligence__index" aria-label="Nesta página">
          {Object.values(sections).map(({ id, title }) => (
            <Link key={id} to={`#${id}`} className="button button--secondary">{title}</Link>
          ))}
        </nav>
      </header>

      <ProjectSection section={sections.overview}><ProjectOverview /></ProjectSection>

      <ProjectSection section={sections.architecture}>
        <p className="muted">Selecione um bloco para ver seu papel. Somente os componentes implementados participam do fluxo atual.</p>
        <ProjectArchitecture />
      </ProjectSection>

      <ProjectSection section={sections.structure}>
        <p className="muted">Expanda as pastas para explorar uma seleção de arquivos públicos e suas responsabilidades.</p>
        <div className="card intelligence__panel"><ProjectTree entries={projectTree} /></div>
      </ProjectSection>

      <ProjectSection section={sections.execution}>
        <ol className="intelligence__flow" role="list">
          {executionSteps.map(({ title, detail }, index) => (
            <li className="card intelligence__panel" key={title}>
              <span className="eyebrow meta">Etapa {index + 1}</span>
              <h3>{title}</h3>
              <p className="muted">{detail}</p>
            </li>
          ))}
        </ol>
      </ProjectSection>

      <ProjectSection section={sections.history}><ProjectGitHistory /></ProjectSection>
      <ProjectSection section={sections.changelog}><ProjectChangelog /></ProjectSection>
      <ProjectSection section={sections.roadmap}><ProjectRoadmap /></ProjectSection>
    </>
  )
}
