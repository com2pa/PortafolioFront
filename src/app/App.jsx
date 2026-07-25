import { BrowserRouter } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import DocumentTitle from '../components/layout/DocumentTitle'
import AppProviders from './providers'
import AppRouter from './router'
import '../styles/App.css'

export default function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <DocumentTitle />
        <div className="app">
          <Navbar />
          <main className="main">
            <AppRouter />
          </main>
        </div>
      </BrowserRouter>
    </AppProviders>
  )
}
