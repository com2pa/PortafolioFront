import { useState } from 'react'
import { motion } from 'motion/react'
import { useAuth } from '../context/AuthContext'
import { pageMotion } from '../constants'
import ProjectsPanel from '../components/dashboard/ProjectsPanel'
import AboutPanel from '../components/dashboard/AboutPanel'
import CvPanel from '../components/dashboard/CvPanel'
import ContactPanel from '../components/dashboard/ContactPanel'
import ProfilePanel from '../components/dashboard/ProfilePanel'

const TABS = [
  { id: 'projects', label: 'Proyectos' },
  { id: 'about', label: 'Sobre mí' },
  { id: 'cv', label: 'Mi CV' },
  { id: 'contact', label: 'Contacto & Redes' },
  { id: 'profile', label: 'Perfil' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [tab, setTab] = useState('projects')

  return (
    <motion.section className="page-shell dashboard" {...pageMotion}>
      <div className="page-header dashboard-header">
        <div>
          <span className="pill pill-muted">Admin</span>
          <h1>Panel de control</h1>
          <p className="page-lead">
            Conectado como: <strong>{user?.name || 'Merwil Vegas'}</strong>
          </p>
        </div>
      </div>

      <div className="dashboard-tabs" role="tablist" aria-label="Secciones del panel">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`dashboard-tab${tab === item.id ? ' is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'projects' && <ProjectsPanel />}
      {tab === 'about' && <AboutPanel />}
      {tab === 'cv' && <CvPanel />}
      {tab === 'contact' && <ContactPanel />}
      {tab === 'profile' && <ProfilePanel />}
    </motion.section>
  )
}
