import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { destinations, projectIntelligencePath } from './content/academy'
import { Home } from './pages/Home'
import { NoticePage } from './pages/NoticePage'
import { ProjectIntelligence } from './pages/ProjectIntelligence'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {destinations.map(({ path, title, summary }) => (
          <Route
            key={path}
            path={path}
            element={path === projectIntelligencePath
              ? <ProjectIntelligence />
              : <NoticePage label="Em preparação" title={title} description={summary} />}
          />
        ))}
        <Route
          path="*"
          element={(
            <NoticePage
              label="Erro 404"
              title="Página não encontrada"
              description="Este endereço não corresponde a nenhuma página pública da Academy."
            />
          )}
        />
      </Route>
    </Routes>
  )
}
