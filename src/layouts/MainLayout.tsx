import { motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import StarBackground from '../components/StarBackground'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function MainLayout() {
  const location = useLocation()
  const reduced = useReducedMotion()

  return (
    <div className="relative min-h-screen flex flex-col">
      <StarBackground />
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex-1 relative z-10 pt-16 md:pt-20"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}
