import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Music, Users, Sparkles } from 'lucide-react'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import MemberCard from '../components/MemberCard'
import AlbumCard from '../components/AlbumCard'
import BT21Card from '../components/BT21Card'
import ImageWithFallback from '../components/ImageWithFallback'
import AnimatedText from '../components/AnimatedText'
import { members } from '../data/members'
import { albums } from '../data/albums'
import { bt21Characters } from '../data/bt21'
import { timelineEvents } from '../data/timeline'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function HomePage() {
  const reduced = useReducedMotion()
  const featuredAlbums = albums.filter((a) =>
    ['wings', 'love-yourself-tear', 'dynamite', 'proof'].includes(a.id)
  )
  const historyPreview = timelineEvents.slice(0, 3)

  return (
    <>
      <SEO
        title="BTS — L'univers de Bangtan Sonyeondan"
        description="Découvrez BTS (방탄소년단), le groupe de K-pop qui a conquis le monde. Membres, histoire, discographie, BT21 et bien plus."
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/bts/bts-hero-infobox.svg"
            alt="BTS — Bangtan Sonyeondan"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bts-dark/60 via-bts-dark/80 to-bts-dark" />
          <div className="absolute inset-0 bg-gradient-to-r from-bts-purple-deep/30 to-transparent" />
        </div>

        {!reduced && (
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-bts-purple/20 blur-[120px]"
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-bts-purple-light tracking-[0.3em] uppercase text-sm mb-4"
          >
            Bangtan Sonyeondan
          </motion.p>
          <h1 className="font-display text-7xl md:text-9xl font-black text-gradient mb-4">
            <AnimatedText text="BTS" delay={0.3} />
          </h1>
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl text-gray-300 mb-2 font-light"
          >
            방탄소년단
          </motion.p>
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Sept artistes, une seule voix. Depuis 2013, BTS redéfinit la K-pop avec des messages
            d&apos;espoir, d&apos;amour de soi et de connexion universelle.
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/histoire"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-bts-purple hover:bg-bts-purple-light text-white font-semibold transition-all glow-purple-sm"
            >
              Découvrir BTS
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/membres"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-semibold transition-all"
            >
              Découvrir les membres
              <Users size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Membres preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Les 7 artistes"
          title="Les membres de BTS"
          description="RM, Jin, SUGA, j-hope, Jimin, V et Jung Kook — sept personnalités uniques unies par la musique."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {members.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/membres"
            className="inline-flex items-center gap-2 text-bts-purple-light hover:text-white transition-colors"
          >
            Voir tous les membres <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Histoire preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bts-dark-card/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Notre histoire"
            title="De 2013 à aujourd'hui"
            description="Un parcours exceptionnel, de la salle de trainee au sommet mondial."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {historyPreview.map((event, i) => (
              <motion.article
                key={event.id}
                initial={reduced ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl glass p-6 card-hover"
              >
                <time className="text-bts-purple-light text-sm font-semibold">{event.date}</time>
                <h3 className="font-display text-xl font-bold text-white mt-2 mb-3">{event.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-4">{event.description}</p>
              </motion.article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/histoire"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition-all"
            >
              Timeline complète <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* K-pop teaser */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              subtitle="Culture"
              title="La K-pop"
              description="Comprenez l'univers musical coréen dont BTS est devenu l'ambassadeur le plus influent au monde."
              align="left"
            />
            <Link
              to="/kpop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bts-purple/20 text-bts-purple-light hover:bg-bts-purple/30 transition-all"
            >
              <Music size={18} /> Explorer la K-pop
            </Link>
          </div>
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden glow-purple-sm"
          >
            <ImageWithFallback
              src="/images/bts/bts-stage.svg"
              alt="BTS en performance — K-pop"
              className="w-full aspect-video object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* BT21 */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bts-dark-card/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="LINE FRIENDS × BTS"
            title="BT21"
            description="Les adorables mascottes créées par les membres de BTS en collaboration avec LINE FRIENDS."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {bt21Characters.map((char, i) => (
              <BT21Card key={char.id} character={char} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/bt21"
              className="inline-flex items-center gap-2 text-bts-purple-light hover:text-white transition-colors"
            >
              <Sparkles size={16} /> Découvrir BT21 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Discographie */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Musique"
          title="Discographie"
          description="Des débuts hip-hop aux records mondiaux — explorez l'évolution musicale de BTS."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredAlbums.map((album, i) => (
            <AlbumCard key={album.id} album={album} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/discographie"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition-all"
          >
            Toute la discographie <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Galerie teaser */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-bts-dark-card/30">
        <div className="max-w-7xl mx-auto text-center">
          <SectionTitle
            subtitle="Visuels"
            title="Galerie"
            description="Moments iconiques, performances légendaires et portraits des membres."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {members.slice(0, 4).map((m) => (
              <div key={m.id} className="rounded-xl overflow-hidden aspect-square">
                <ImageWithFallback
                  src={m.image}
                  alt={m.stageName}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <Link
            to="/galerie"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-bts-purple hover:bg-bts-purple-light text-white font-semibold transition-all"
          >
            Ouvrir la galerie <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
