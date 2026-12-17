import { useState } from 'react'
import snapshot from '../content/git-history.json'

type Snapshot = {
  generatedAt: string
  commits: {
    hash: string
    message: string | null
    date: string
    type: string | null
    tags: string[]
  }[]
}

const { generatedAt, commits }: Snapshot = snapshot
const types = [...new Set(commits.flatMap(({ type }) => type === null ? [] : [type]))].sort()
const noType = ':none'
const commitDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'UTC' })
const generationDate = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'UTC',
})

export function ProjectGitHistory() {
  const [filter, setFilter] = useState('')
  const entries = commits.filter(({ type }) => !filter || (type ?? noType) === filter)

  return (
    <>
      <p className="muted">
        Instantâneo gerado em <time dateTime={generatedAt}>{generationDate.format(new Date(generatedAt))} UTC</time>.
        {' '}Inclui os commits alcançáveis a partir do HEAD da cópia local na última geração; não é atualizado em tempo real.
      </p>
      <div className="intelligence__controls">
        <label htmlFor="git-type">Tipo de commit</label>
        <select id="git-type" value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="">Todos os tipos</option>
          {types.map((type) => <option key={type} value={type}>{type}</option>)}
          {commits.some(({ type }) => type === null) && <option value={noType}>Sem tipo convencional</option>}
        </select>
        <p className="meta" role="status">{entries.length} de {commits.length} commits</p>
      </div>
      {entries.length === 0 ? <p className="muted">Nenhum commit neste filtro.</p> : (
        <ol className="intelligence__timeline" role="list">
          {entries.map(({ hash, message, date, type, tags }) => (
            <li key={hash} data-checkpoint={tags.length > 0}>
              <article className="card intelligence__panel" data-accent={tags.length ? 'primary' : 'secondary'}>
                <div className="intelligence__metadata meta">
                  <time dateTime={date}>{commitDate.format(new Date(date))}</time>
                  <code>{hash}</code>
                  {type && <span className="intelligence__badge">{type}</span>}
                  {tags.map((tag) => (
                    <span className="intelligence__badge intelligence__badge--checkpoint" key={tag}>Checkpoint {tag}</span>
                  ))}
                </div>
                <h3>{message ?? 'Mensagem não publicada'}</h3>
              </article>
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
