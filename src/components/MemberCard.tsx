import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Member } from '../types'
import ImageWithFallback from './ImageWithFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface MemberCardProps {
  member: Member
  index?: number
}

export default function MemberCard({ member, index = 0 }: MemberCardProps) {
  const reduced = useReducedMotion()

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/membres/${member.id}`}
        className="group block relative overflow-hidden rounded-2xl glass card-hover"
        aria-label={`Découvrir ${member.stageName}`}
      >
        <div className="aspect-[3/4] overflow-hidden relative">
          <ImageWithFallback
            src={member.image}
            alt={`${member.stageName} — ${member.realName}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bts-dark via-bts-dark/40 to-transparent" />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              boxShadow: `inset 0 0 60px ${member.accentColor}40`,
            }}
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-2xl font-bold text-white group-hover:text-gradient transition-all">
            {member.stageName}
          </h3>
          <p className="text-gray-400 text-sm">{member.realName}</p>
          <p className="text-gray-500 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
            {member.shortDescription}
          </p>
          <span className="inline-block mt-2 text-xs text-bts-purple-light opacity-0 group-hover:opacity-100 transition-opacity">
            BT21 : {member.bt21Character}
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
