# Arquitetura

## Stack prevista

| Camada | Tecnologia |
| --- | --- |
| Frontend | React, TypeScript e Vite (fundação visual implementada) |
| Backend futuro | Python |
| IA | Azure OpenAI |
| Persistência futura de observabilidade | SQLite |

Estão previstos Custom Agents, Skills, MCP e GitHub Actions. Seus papéis e configurações: `TBD`.

Framework do backend, modelo do Azure OpenAI e hospedagem: `TBD`.

## Fundação visual v0.2

- SPA estática com React Router. A hospedagem de produção deverá servir `index.html` para as rotas do portal. Não há rota pública de Instructor Mode.
- Componentes em `src/components`, páginas em `src/pages` e catálogo da navegação em `src/content/academy.ts`. A Home usa as durações definidas em [Workshops](WORKSHOPS.md).
- Os tokens CSS em `src/styles/tokens.css` usam o [HTML de referência](design/references/home.html) enquanto o [Design System](design/DESIGN_SYSTEM.md) estiver vazio. Executive Light é o padrão; a escolha de tema é salva em `localStorage`.
- As fontes e os ícones vêm do Google Fonts; o texto possui fontes de sistema como alternativa. As três URLs de imagens pedem login, então os cards mantêm as áreas 16:9 sinalizadas, sem reproduções substitutas.

## Project Intelligence v0.3

- A rota `/project-intelligence` usa o mesmo layout e os mesmos tokens da Home. O Vite inclui no bundle os Markdown públicos e o instantâneo JSON; o navegador não consulta o Git nem um backend.
- A árvore da página é uma seleção explícita de arquivos públicos. O script Python roda fora da SPA e não faz parte da arquitetura em execução. Veja o [guia de atualização dos dados](../README.md#atualizar-project-intelligence).
