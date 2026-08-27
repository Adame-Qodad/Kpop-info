import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { BT21Character } from '../types'
import ImageWithFallback from './ImageWithFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface BT21CardProps {
  character: BT21Character
  index?: number
}

export default function BT21Card({ character, index = 0 }: BT21CardProps) {
  const reduced = useReducedMotion()

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={reduced ? undefined : { y: -8 }}
      className="group relative rounded-2xl glass p-6 text-center card-hover overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at center, ${character.color}15, transparent 70%)` }}
      />

      <motion.div
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-32 h-32 mx-auto mb-4"
      >
        <ImageWithFallback
          src={character.image}
          alt={`${character.name} — mascotte BT21 de ${character.memberName}`}
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </motion.div>

      <h3 className="font-display text-xl font-bold mb-1" style={{ color: character.color }}>
        {character.name}
      </h3>
      <Link
        to={`/membres/${character.memberId}`}
        className="text-sm text-gray-400 hover:text-white transition-colors"
      >
        Créé par {character.memberName}
      </Link>
      <p className="text-gray-400 text-sm mt-3 line-clamp-3">{character.description}</p>
      <p className="text-xs text-gray-500 mt-2">{character.personality}</p>
    </motion.article>
  )
}
