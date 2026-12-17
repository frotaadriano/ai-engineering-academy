import { Fragment } from 'react'
import readme from '../../README.md?raw'
import changelog from '../../CHANGELOG.md?raw'
import roadmap from '../../NEXT.md?raw'

const publicSources = new Set([
  'README.md', 'CHANGELOG.md', 'NEXT.md', 'scripts/', 'docs/archive/',
  'docs/design/DESIGN_SYSTEM.md', 'docs/ARCHITECTURE.md', 'docs/PRODUCT_SPEC.md',
  'docs/WORKSHOPS.md', 'docs/DEMO_PLAN.md', 'docs/CONTEXT_STRATEGY.md', 'docs/OBSERVABILITY.md',
])

function sourceUrl(reference: string) {
  const [path = '', anchor] = reference.replace(/^\.\//, '').split('#', 2)
  if (!publicSources.has(path)) return null
  const kind = path.endsWith('/') ? 'tree' : 'blob'
  return `https://github.com/frotaadriano/ai-engineering-academy/${kind}/HEAD/${path}${anchor ? `#${encodeURIComponent(anchor)}` : ''}`
}

function SourceLink({ file }: { file: string }) {
  const href = sourceUrl(file)
  if (!href) throw new Error(`Fonte pública não cadastrada: ${file}`)
  return <p className="meta">Fonte: <a href={href}>{file}</a></p>
}

function markdownSections(source: string, level: 2 | 3) {
  const heading = new RegExp(`^${'#'.repeat(level)} `, 'm')
  return source.split(heading).slice(1).map((section) => {
    const [title = '', ...body] = section.split(/\r?\n/)
    return { title: title.trim(), body: body.join('\n').trim() }
  })
}

function InlineMarkdown({ text }: { text: string }) {
  return text.split(/(`[^`\n]+`|\[[^\]\n]+\]\([^\s)]+\))/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (link) {
      const href = sourceUrl(link[2] ?? '')
      if (href) return <a key={index} href={href}>{link[1]}</a>
      return <Fragment key={index}>{link[1]}</Fragment>
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}

// The public documents use paragraphs, bullet lists, inline code and relative links.
function MarkdownBody({ body }: { body: string }) {
  if (!body) return null
  return body.split(/\n\s*\n/).map((block, index) => {
    const lines = block.split('\n')
    return lines.every((line) => line.startsWith('- ')) ? (
      <ul key={index}>
        {lines.map((line, item) => <li key={item}><InlineMarkdown text={line.slice(2)} /></li>)}
      </ul>
    ) : <p key={index}><InlineMarkdown text={block} /></p>
  })
}

export function ProjectOverview() {
  const overview = markdownSections(readme, 2).find(({ title }) => title === 'Visão geral')
  if (!overview) throw new Error('Seção pública "Visão geral" não encontrada no README.')

  return (
    <>
      <div className="intelligence__grid">
        {markdownSections(overview.body, 3).map(({ title, body }) => (
          <article className="card intelligence__panel" key={title}>
            <h3>{title}</h3>
            <MarkdownBody body={body} />
          </article>
        ))}
      </div>
      <SourceLink file="README.md" />
    </>
  )
}

export function ProjectChangelog() {
  return (
    <>
      <div className="intelligence__grid">
        {markdownSections(changelog, 2).map(({ title, body }) => (
          <article className="card intelligence__panel" key={title}>
            <h3><InlineMarkdown text={title} /></h3>
            <MarkdownBody body={body.split(/^### /m, 1)[0]?.trim() ?? ''} />
            {markdownSections(body, 3).map((group) => (
              <div className="intelligence__document-group" key={group.title}>
                <h4 className="meta">{group.title}</h4>
                <MarkdownBody body={group.body} />
              </div>
            ))}
          </article>
        ))}
      </div>
      <SourceLink file="CHANGELOG.md" />
    </>
  )
}

export function ProjectRoadmap() {
  return (
    <>
      <div className="intelligence__grid">
        {markdownSections(roadmap, 2).map(({ title, body }) => (
          <article className="card intelligence__panel" key={title}>
            <h3><InlineMarkdown text={title} /></h3>
            <MarkdownBody body={body} />
          </article>
        ))}
      </div>
      <SourceLink file="NEXT.md" />
    </>
  )
}
