import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import SEO from '../components/SEO'
import MemberHero from '../components/MemberHero'
import SectionTitle from '../components/SectionTitle'
import BT21Card from '../components/BT21Card'
import ImageWithFallback from '../components/ImageWithFallback'
import { getMemberById, getAdjacentMembers } from '../data/members'
import { getBT21ByMemberId } from '../data/bt21'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function MemberDetailPage() {
  const { id } = useParams<{ id: string }>()
  const member = id ? getMemberById(id) : undefined
  const adjacent = id ? getAdjacentMembers(id) : null
  const bt21 = id ? getBT21ByMemberId(id) : undefined
  const reduced = useReducedMotion()

  if (!member) return <Navigate to="/membres" replace />

  return (
    <>
      <SEO
        title={`${member.stageName} — BTS`}
        description={`${member.stageName} (${member.realName}) — ${member.role}. Découvrez le parcours, la carrière solo et le BT21 de ${member.stageName}.`}
        image={member.heroImage}
      />

      <MemberHero member={member} />

      {/* Présentation */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gray-300 text-lg leading-relaxed"
        >
          {member.fullDescription}
        </motion.p>
        {member.quote && (
          <blockquote className="mt-8 pl-6 border-l-2 border-bts-purple flex gap-3">
            <Quote size={20} className="text-bts-purple-light shrink-0 mt-1" aria-hidden="true" />
            <p className="text-bts-purple-light italic text-lg">&ldquo;{member.quote}&rdquo;</p>
          </blockquote>
        )}
      </section>

      {/* Infos personnelles */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionTitle subtitle="Profil" title="Informations personnelles" align="left" />
        <dl className="grid sm:grid-cols-2 gap-4">
          {[
            ['Nom de scène', member.stageName],
            ['Nom réel', member.realName],
            ['Nom coréen', member.koreanName],
            ['Date de naissance', member.birthDate],
            ['Lieu de naissance', member.birthPlace],
            ['Nationalité', member.nationality],
            ['Rôle', member.role],
          ].map(([label, value]) => (
            <div key={label} className="glass rounded-xl p-4">
              <dt className="text-gray-500 text-sm mb-1">{label}</dt>
              <dd className="text-white font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Parcours */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionTitle subtitle="Histoire" title="Parcours" align="left" />
        <p className="text-gray-300 leading-relaxed mb-6">{member.debut}</p>
        <div className="flex flex-wrap gap-2">
          {member.personality.map((trait) => (
            <span
              key={trait}
              className="px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: `${member.accentColor}20`, color: member.accentColor }}
            >
              {trait}
            </span>
          ))}
        </div>
      </section>

      {/* Carrière musicale */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionTitle subtitle="Musique" title="Carrière musicale" align="left" />
        <div className="flex flex-wrap gap-2 mb-6">
          {member.musicalActivities.map((act) => (
            <span key={act} className="px-3 py-1 rounded-full text-sm glass text-gray-300">
              {act}
            </span>
          ))}
        </div>
        <h3 className="text-white font-semibold mb-3">Chansons importantes</h3>
        <ul className="grid sm:grid-cols-2 gap-2 mb-8">
          {member.importantSongs.map((song) => (
            <li key={song} className="text-gray-400 text-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-bts-purple-light" aria-hidden="true" />
              {song}
            </li>
          ))}
        </ul>
        {member.collaborations.length > 0 && (
          <>
            <h3 className="text-white font-semibold mb-3">Collaborations</h3>
            <ul className="space-y-1">
              {member.collaborations.map((collab) => (
                <li key={collab} className="text-gray-400 text-sm">{collab}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      {/* Carrière solo */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionTitle subtitle="Solo" title="Carrière solo" align="left" />
        <p className="text-gray-300 leading-relaxed mb-6">{member.soloCareer}</p>
        {member.soloAlbums.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {member.soloAlbums.map((album) => (
              <div key={album.title} className="glass rounded-xl p-4 card-hover">
                <h4 className="text-white font-semibold">{album.title}</h4>
                <p className="text-gray-500 text-sm">{album.year} — {album.type}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Accomplissements */}
      {member.achievements.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <SectionTitle subtitle="Palmares" title="Accomplissements" align="left" />
          <ul className="space-y-3">
            {member.achievements.map((ach) => (
              <li key={ach} className="flex gap-3 text-gray-300">
                <span className="text-bts-purple-light" aria-hidden="true">★</span>
                {ach}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Anecdotes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <SectionTitle subtitle="Fun facts" title="Anecdotes" align="left" />
        <div className="space-y-4">
          {member.anecdotes.map((anecdote, i) => (
            <motion.div
              key={i}
              initial={reduced ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-5"
            >
              <p className="text-gray-300 text-sm leading-relaxed">{anecdote}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BT21 */}
      {bt21 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <SectionTitle subtitle="BT21" title={`${bt21.name} — mascotte de ${member.stageName}`} align="left" />
          <div className="max-w-sm mx-auto">
            <BT21Card character={bt21} />
          </div>
        </section>
      )}

      {/* Galerie membre */}
      {member.galleryImages.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <SectionTitle subtitle="Photos" title="Galerie" align="left" />
          <div className="grid grid-cols-2 gap-4">
            {member.galleryImages.map((img) => (
              <div key={img} className="rounded-xl overflow-hidden aspect-square">
                <ImageWithFallback
                  src={img}
                  alt={`${member.stageName} — galerie`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Navigation prev/next */}
      {adjacent && (
        <nav className="py-12 px-4 border-t border-white/10 max-w-4xl mx-auto flex justify-between" aria-label="Navigation entre membres">
          <Link
            to={`/membres/${adjacent.prev.id}`}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <div>
              <span className="text-xs text-gray-500 block">Précédent</span>
              <span className="font-semibold">{adjacent.prev.stageName}</span>
            </div>
          </Link>
          <Link
            to={`/membres/${adjacent.next.id}`}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group text-right"
          >
            <div>
              <span className="text-xs text-gray-500 block">Suivant</span>
              <span className="font-semibold">{adjacent.next.stageName}</span>
            </div>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </nav>
      )}
    </>
  )
}
