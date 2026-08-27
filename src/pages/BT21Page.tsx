import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import BT21Card from '../components/BT21Card'
import { bt21Characters } from '../data/bt21'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function BT21Page() {
  const reduced = useReducedMotion()

  return (
    <>
      <SEO
        title="BTS — BT21"
        description="Découvrez BT21, les mascottes créées par BTS en collaboration avec LINE FRIENDS : Koya, RJ, Shooky, Mang, Chimmy, Tata et Cooky."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="LINE FRIENDS × BTS"
          title="BT21"
          description="BT21 est une franchise de personnages créée en 2017 par BTS en collaboration avec LINE FRIENDS. Chaque membre a conçu son propre personnage, reflet de sa personnalité."
        />

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 mb-16 max-w-3xl mx-auto text-center"
        >
          <p className="text-gray-300 leading-relaxed">
            Les BT21 sont nés de l&apos;imagination des membres de BTS, chacun ayant créé un
            personnage qui lui ressemble. De Koya le koala rêveur de RM à Cooky le lapin musclé
            de Jung Kook, ces mascottes sont devenues un phénomène mondial avec des produits
            dérivés, des animations et une large présence sur les réseaux sociaux.
          </p>
          <p className="text-gray-500 text-sm mt-4">
            BT21 est une propriété de LINE FRIENDS et HYBE. Les personnages et visuels appartiennent
            à leurs détenteurs respectifs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bt21Characters.map((char, i) => (
            <BT21Card key={char.id} character={char} index={i} />
          ))}
        </div>

        <div className="mt-16 glass rounded-2xl p-8 max-w-3xl mx-auto">
          <h2 className="font-display text-xl font-bold text-white mb-4 text-center">
            Associations officielles
          </h2>
          <ul className="space-y-2 text-sm">
            {bt21Characters.map((c) => (
              <li key={c.id} className="flex justify-between text-gray-400 border-b border-white/5 pb-2">
                <span className="text-white font-medium">{c.memberName}</span>
                <span style={{ color: c.color }}>{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
