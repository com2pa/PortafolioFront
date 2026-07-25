import { AuthProvider } from '../context/AuthContext'
import { ProjectsProvider } from '../context/ProjectsContext'
import { ContentProvider } from '../context/ContentContext'

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <ProjectsProvider>
        <ContentProvider>{children}</ContentProvider>
      </ProjectsProvider>
    </AuthProvider>
  )
}
