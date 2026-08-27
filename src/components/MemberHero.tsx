import { motion } from 'framer-motion'
import type { Member } from '../types'
import ImageWithFallback from './ImageWithFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface MemberHeroProps {
  member: Member
}

export default function MemberHero({ member }: MemberHeroProps) {
  const reduced = useReducedMotion()

  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src={member.heroImage}
          alt={`${member.stageName} — photo hero`}
          className="w-full h-full object-cover object-top"
          loading="eager"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #0a0a0f 10%, transparent 50%), linear-gradient(to right, ${member.accentColor}15, transparent)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32 w-full">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
            style={{ backgroundColor: `${member.accentColor}30`, color: member.accentColor }}
          >
            {member.role}
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-2">
            {member.stageName}
          </h1>
          <p className="text-xl text-gray-300 mb-1">{member.realName}</p>
          <p className="text-lg text-gray-500">{member.koreanName}</p>
        </motion.div>
      </div>
    </section>
  )
}
