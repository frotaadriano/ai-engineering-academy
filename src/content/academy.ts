type Accent = 'primary' | 'secondary'

export const academyName = 'AI Engineering Academy'
export const projectIntelligencePath = '/project-intelligence'

export type Destination = {
  path: `/${string}`
  title: string
  summary: string
  accent: Accent
}

export type Workshop = Destination & {
  number: string
  topic: string
  minutes: number
}

export type Resource = Destination & {
  icon: 'code' | 'menu_book' | 'science' | 'monitoring'
}

export const workshops = [
  {
    path: '/build',
    title: 'BUILD',
    number: '01',
    minutes: 60,
    topic: 'VS Code e compreensão de projetos',
    summary: 'Explore a estrutura do projeto, o ambiente local e o fluxo de desenvolvimento.',
    accent: 'primary',
  },
  {
    path: '/engineer',
    title: 'ENGINEER',
    number: '02',
    minutes: 60,
    topic: 'Git, GitHub e qualidade',
    summary: 'Trabalhe com versionamento, testes e automação no fluxo de engenharia.',
    accent: 'secondary',
  },
  {
    path: '/accelerate',
    title: 'ACCELERATE',
    number: '03',
    minutes: 60,
    topic: 'GitHub Copilot',
    summary: 'Aplique desenvolvimento agêntico à evolução de um projeto real.',
    accent: 'primary',
  },
] as const satisfies readonly Workshop[]

export const resources = [
  {
    path: projectIntelligencePath,
    title: 'Project Intelligence',
    summary: 'Entenda a estrutura e as decisões do projeto.',
    icon: 'code',
    accent: 'primary',
  },
  {
    path: '/knowledge-hub',
    title: 'Knowledge Hub',
    summary: 'Consulte guias e materiais de apoio.',
    icon: 'menu_book',
    accent: 'secondary',
  },
  {
    path: '/agent-playground',
    title: 'Agent Playground',
    summary: 'Experimente fluxos agênticos em atividades práticas.',
    icon: 'science',
    accent: 'primary',
  },
  {
    path: '/ai-observability',
    title: 'AI Observability',
    summary: 'Explore como observar o comportamento de aplicações de IA.',
    icon: 'monitoring',
    accent: 'secondary',
  },
] as const satisfies readonly Resource[]

export const destinations: readonly Destination[] = [...workshops, ...resources]
