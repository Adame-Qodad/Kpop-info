import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      onComplete()
      return
    }
    const timer = setTimeout(onComplete, 1600)
    return () => clearTimeout(timer)
  }, [onComplete, reduced])

  if (reduced) return null

  return (
    <AnimatePresence>
      <motion.div
        key="loading"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-bts-dark"
        role="status"
        aria-label="Chargement"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.h1
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="font-display text-5xl md:text-7xl font-bold text-gradient"
          >
            BTS
          </motion.h1>
          <p className="text-gray-500 mt-4 text-sm tracking-widest">방탄소년단</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
