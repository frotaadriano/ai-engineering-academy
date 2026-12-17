export const sections = {
  overview: { id: 'pi-visao-geral', title: 'Visão geral' },
  architecture: { id: 'pi-arquitetura', title: 'Arquitetura' },
  structure: { id: 'pi-estrutura', title: 'Estrutura do projeto' },
  execution: { id: 'pi-fluxo', title: 'Fluxo de execução' },
  history: { id: 'pi-git', title: 'Evolução Git' },
  changelog: { id: 'pi-changelog', title: 'Changelog' },
  roadmap: { id: 'pi-roadmap', title: 'Roadmap' },
}

export const implemented = [
  { title: 'Navegador', detail: 'Carrega a entrada estática do Vite. JavaScript e CSS são executados no cliente.' },
  { title: 'SPA React', detail: 'O React Router seleciona a página. O layout compartilhado mantém a navegação e os temas Executive.' },
  { title: 'Dados locais', detail: 'O frontend importa o catálogo de navegação, os Markdown públicos e um instantâneo JSON gerado fora da aplicação.' },
]

export const planned = [
  { title: 'Backend em Python', detail: 'É uma camada futura. O script de histórico atual roda localmente e não oferece uma API.' },
  { title: 'Azure OpenAI', detail: 'A integração de IA está prevista. Nenhum modelo é chamado pelo portal.' },
  { title: 'SQLite', detail: 'A persistência de observabilidade está prevista. A SPA não usa banco de dados.' },
]

export const executionSteps = [
  { title: 'Abrir uma rota', detail: 'O navegador carrega index.html. Em produção, a hospedagem precisa retornar essa entrada também nas rotas internas.' },
  { title: 'Iniciar o React', detail: 'main.tsx importa os estilos, monta a árvore no elemento raiz e inicia BrowserRouter.' },
  { title: 'Resolver a página', detail: 'App.tsx resolve a rota. Layout.tsx envolve a página e aplica o tema salvo em localStorage.' },
  { title: 'Renderizar dados locais', detail: 'Project Intelligence usa os Markdown e o JSON incluídos pelo Vite. Os controles atualizam a interface no navegador, sem consultar o Git.' },
]

type ProjectEntry = {
  name: string
  description: string
  children?: readonly ProjectEntry[]
}

export const projectTree: readonly ProjectEntry[] = [
  {
    name: 'src/',
    description: 'Código da aplicação web.',
    children: [
      { name: 'main.tsx', description: 'Ponto de entrada do React e do roteador.' },
      { name: 'App.tsx', description: 'Declara as rotas públicas e a página 404.' },
      { name: 'components/', description: 'Layout, navegação, cartões e controles compartilhados.' },
      {
        name: 'pages/',
        description: 'Páginas selecionadas pelas rotas.',
        children: [
          { name: 'Home.tsx', description: 'Entrada dos workshops e dos recursos.' },
          { name: 'ProjectIntelligence.tsx', description: 'Apresenta a documentação e a evolução do projeto.' },
        ],
      },
      {
        name: 'content/',
        description: 'Catálogo e dados que alimentam as páginas.',
        children: [
          { name: 'academy.ts', description: 'Catálogo de workshops, recursos e destinos públicos.' },
          { name: 'git-history.json', description: 'Instantâneo público gerado a partir do Git local.' },
        ],
      },
      { name: 'styles/', description: 'Tokens Executive e estilos da interface.' },
    ],
  },
  {
    name: 'docs/',
    description: 'Documentação do portal.',
    children: [
      { name: 'PROJECT_BRIEF.md', description: 'Visão e escopo vigente.' },
      { name: 'PRODUCT_SPEC.md', description: 'Áreas e requisitos do produto.' },
      { name: 'ARCHITECTURE.md', description: 'Decisões técnicas e tecnologias planejadas.' },
    ],
  },
  {
    name: 'scripts/',
    description: 'Geração local dos dados públicos.',
    children: [
      { name: 'generate_git_history.py', description: 'Extrai o histórico revisado do Git sem dependências externas.' },
    ],
  },
  { name: 'index.html', description: 'Entrada HTML que hospeda a aplicação.' },
  { name: 'README.md', description: 'Visão do portal, execução local e atualização dos dados.' },
  { name: 'CHANGELOG.md', description: 'Registro das mudanças por checkpoint.' },
  { name: 'NEXT.md', description: 'Próximos passos e decisões pendentes.' },
]
