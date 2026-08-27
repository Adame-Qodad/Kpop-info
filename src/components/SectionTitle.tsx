import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface SectionTitleProps {
  subtitle?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = 'center',
}: SectionTitleProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {subtitle && (
        <span className="inline-block text-bts-purple-light text-sm font-semibold tracking-widest uppercase mb-3">
          {subtitle}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">{title}</h2>
      {description && (
        <p className={`text-gray-400 text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
