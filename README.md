# AI Engineering Academy

Portal interativo para workshops corporativos de engenharia de software.

## Visão geral

### Objetivo

Usar a própria Academy como estudo de caso para explorar, em workshops, como um projeto real é estruturado e evolui.

### Tecnologias

- React, TypeScript e Vite para a aplicação web.
- React Router para a navegação e Python com Git para gerar o histórico público.

### Já disponível

- Home responsiva, navegação pública e temas Executive Light e Executive Dark.
- Project Intelligence com visão geral, arquitetura, estrutura, fluxo, histórico Git, changelog e roadmap.

### Situação atual

O checkpoint v0.3 está em revisão. As páginas dos workshops e dos demais recursos ainda são provisórias. O portal não usa backend, banco de dados ou serviços de IA.

## Executar localmente

Pré-requisito: Node.js 20.19+ (série 20) ou 22.12+.

```sh
npm ci
npm run dev
```

Abra `http://localhost:5173` e acesse Project Intelligence pelo card na Home ou pela rota `/project-intelligence`. Para verificar os tipos e gerar o bundle de produção, execute `npm run build`.

## Atualizar Project Intelligence

O Vite lê a seção “Visão geral” deste README, o CHANGELOG e o NEXT. Edite os próprios Markdown e recompile para atualizar o site publicado. Mantenha notas privadas fora desses documentos públicos. Para atualizar o instantâneo Git, use Python 3.10+ e Git, sem instalar pacotes Python:

```sh
python scripts/generate_git_history.py
```

O [script](scripts/generate_git_history.py) percorre os commits alcançáveis a partir do `HEAD` da cópia local e atualiza [git-history.json](src/content/git-history.json). O site mostra a data de geração, não consulta o Git em tempo real e não infere relações entre branches. As tags numéricas `vX.Y` ou `vX.Y.Z` marcam os checkpoints quando apontam para esses commits.

Por padrão, novos assuntos ficam ocultos. Só adicione o hash completo a [public_git_subjects.txt](scripts/public_git_subjects.txt) se o assunto inteiro puder ser publicado sem dados pessoais nem segredos. Revise o JSON gerado: ele faz parte do bundle. O script não inclui corpos de commits nem dados de autores. Valide o gerador com `python -B -m unittest discover -s scripts`.

## Documentação

- [Visão e escopo](docs/PROJECT_BRIEF.md)
- [Especificação do portal](docs/PRODUCT_SPEC.md)
- [Workshops](docs/WORKSHOPS.md) e [plano de demonstração](docs/DEMO_PLAN.md)
- [Arquitetura](docs/ARCHITECTURE.md), [estratégia de contexto](docs/CONTEXT_STRATEGY.md) e [observabilidade](docs/OBSERVABILITY.md)
- [Próximos passos](NEXT.md) e [changelog](CHANGELOG.md)