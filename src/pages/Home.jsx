import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { pageMotion, VIDEO_SRC } from '../constants'

export default function Home() {
  return (
    <motion.section className="home" {...pageMotion}>
      <div className="home-video-wrap" aria-hidden="true">
        <video className="home-video" autoPlay muted loop playsInline>
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="home-gradient" />
      </div>

      <div className="home-content">
        <p className="home-kicker">Ingeniero en Informática</p>
        <h1 className="home-title">Merwil Vegas</h1>
        <p className="home-subtitle">
          Arquitectura de software, Stack MERN y sistemas que unen hardware con
          software.
        </p>
        <div className="home-cta">
          <Link to="/portafolio" className="btn btn-primary">
            Ver portafolio
            <ArrowRight size={16} />
          </Link>
          <Link to="/cv" className="btn btn-ghost">
            Descargar CV
          </Link>
        </div>
      </div>
    </motion.section>
  )
}
