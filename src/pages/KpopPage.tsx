import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import { kpopGenerations, kpopTerms } from '../data/kpop'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function KpopPage() {
  const [openTerm, setOpenTerm] = useState<string | null>(null)
  const reduced = useReducedMotion()

  return (
    <>
      <SEO
        title="BTS — La K-pop"
        description="Découvrez la K-pop : origines, générations, agences, fandoms et vocabulaire. Tout comprendre sur la musique populaire coréenne."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Qu'est-ce que la K-pop */}
        <SectionTitle
          subtitle="Introduction"
          title="Qu'est-ce que la K-pop ?"
          align="left"
        />
        <div className="prose prose-invert max-w-none mb-20">
          <p className="text-gray-300 leading-relaxed text-lg">
            La K-pop (Korean Pop) désigne la musique populaire produite en Corée du Sud. Bien plus
            qu&apos;un simple genre musical, c&apos;est un univers complet mêlant musique, danse,
            mode, esthétique visuelle et interaction avec les fans. Les artistes K-pop, appelés
            « idols », sont formés pendant des années au sein d&apos;agences spécialisées avant
            leur début officiel.
          </p>
          <p className="text-gray-400 leading-relaxed mt-4">
            BTS (Bangtan Sonyeondan) est l&apos;un des groupes les plus emblématiques de la
            3ème génération, ayant ouvert la voie à la reconnaissance mondiale de la K-pop au-delà
            de l&apos;Asie.
          </p>
        </div>

        {/* Origines */}
        <SectionTitle subtitle="Histoire" title="Les origines" align="left" />
        <div className="glass rounded-2xl p-8 mb-20">
          <p className="text-gray-300 leading-relaxed">
            La musique populaire coréenne moderne trouve ses racines dans les années 1990, avec
            l&apos;apparition des premiers groupes idols comme Seo Taiji and Boys (1992), qui a
            révolutionné la scène en intégrant hip-hop et rock. Les grandes agences — SM
            Entertainment, YG Entertainment, JYP Entertainment puis Big Hit Entertainment
            (aujourd&apos;hui HYBE) — ont structuré l&apos;industrie avec le système de trainees.
          </p>
          <p className="text-gray-400 leading-relaxed mt-4">
            La Hallyu (vague coréenne) des années 2000 a exporté dramas et musique en Asie, avant
            que YouTube et les réseaux sociaux ne propulsent la K-pop sur la scène mondiale dans
            les années 2010.
          </p>
        </div>

        {/* Générations */}
        <SectionTitle subtitle="Évolution" title="Les générations de K-pop" align="left" />
        <div className="space-y-6 mb-20">
          {kpopGenerations.map((gen, i) => (
            <motion.article
              key={gen.id}
              initial={reduced ? false : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="font-display text-xl font-bold text-gradient">{gen.name}</h3>
                <span className="text-sm text-gray-500">{gen.period}</span>
              </div>
              <ul className="space-y-2 mb-4">
                {gen.characteristics.map((c) => (
                  <li key={c} className="text-gray-400 text-sm flex gap-2">
                    <span className="text-bts-purple-light" aria-hidden="true">•</span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="text-gray-500 text-xs">
                Groupes notables : {gen.notableGroups.join(', ')}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Groupes et agences */}
        <SectionTitle subtitle="Industrie" title="Groupes et agences" align="left" />
        <div className="glass rounded-2xl p-8 mb-20 space-y-4">
          <p className="text-gray-300 leading-relaxed">
            Les agences de divertissement coréennes recrutent de jeunes talents (trainees) qu&apos;elles
            forment pendant plusieurs années à la danse, au chant, au rap et à la langue étrangère.
            Un groupe est composé de membres ayant des rôles distincts : leader, vocalistes,
            rappeurs, danseurs et maknae (plus jeune).
          </p>
          <p className="text-gray-300 leading-relaxed">
            Le <strong className="text-white">comeback</strong> est le retour d&apos;un artiste avec
            de la nouvelle musique, accompagné d&apos;un MV, de performances télévisées et de
            promotions. Les albums physiques incluent souvent photobooks, photocards et goodies
            collectibles.
          </p>
          <p className="text-gray-400 leading-relaxed">
            BTS est signé chez HYBE (anciennement Big Hit Entertainment), fondée par Bang Si-hyuk.
          </p>
        </div>

        {/* Fandoms */}
        <SectionTitle subtitle="Communauté" title="Les fandoms" align="left" />
        <div className="glass rounded-2xl p-8 mb-20">
          <p className="text-gray-300 leading-relaxed mb-6">
            Un fandom est la communauté de fans d&apos;un artiste ou d&apos;un groupe. Chaque
            fandom possède un nom officiel et une couleur associée. Les fans organisent des
            projets de soutien, streament la musique, achètent des albums et participent aux
            événements.
          </p>
          <div className="rounded-xl bg-bts-purple/10 border border-bts-purple/20 p-6">
            <h3 className="font-display text-2xl font-bold text-gradient mb-2">ARMY</h3>
            <p className="text-gray-300 leading-relaxed">
              ARMY (Adorable Representative M.C for Youth) est le fandom officiel de BTS. Fondé
              le 9 juillet 2013, ARMY compte des millions de membres dans le monde entier. Le
              lightstick officiel, l&apos;Army Bomb, crée des océans de lumière violet lors des
              concerts.
            </p>
          </div>
        </div>

        {/* Vocabulaire */}
        <SectionTitle
          subtitle="Dictionnaire"
          title="Le vocabulaire K-pop"
          description="Cliquez sur un terme pour découvrir sa définition."
          align="left"
        />
        <div className="space-y-2">
          {kpopTerms.map((item) => (
            <div key={item.term} className="glass rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenTerm(openTerm === item.term ? null : item.term)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
                aria-expanded={openTerm === item.term}
              >
                <span className="font-semibold text-white">{item.term}</span>
                <ChevronDown
                  size={18}
                  className={`text-gray-400 transition-transform ${
                    openTerm === item.term ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openTerm === item.term && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-gray-400 text-sm leading-relaxed">
                      {item.definition}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
