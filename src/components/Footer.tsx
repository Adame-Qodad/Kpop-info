import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

const footerLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/histoire', label: 'Histoire' },
  { to: '/membres', label: 'Membres' },
  { to: '/kpop', label: 'K-pop' },
  { to: '/discographie', label: 'Discographie' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/bt21', label: 'BT21' },
]

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-bts-dark-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="font-display text-3xl font-bold text-gradient mb-4">BTS</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bangtan Sonyeondan (방탄소년단) — sept artistes qui ont révolutionné la K-pop et
              touché des millions de cœurs à travers le monde.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-bts-purple-light text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Crédits & sources</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Images : Wikimedia Commons, sources officielles et médias libres de droits.
              Informations vérifiées à partir de sources publiques fiables.
            </p>
            <p className="text-gray-500 text-xs leading-relaxed flex items-start gap-2">
              <Heart size={14} className="text-bts-pink shrink-0 mt-0.5" aria-hidden="true" />
              Projet de fan réalisé avec passion par ARMY, pour ARMY.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-xs max-w-3xl mx-auto leading-relaxed">
            Ce site est un projet de fan et n'est pas affilié officiellement à BIGHIT MUSIC, HYBE,
            BTS ou LINE FRIENDS.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {new Date().getFullYear()} — Projet fan BTS. Tous droits des contenus appartiennent à
            leurs propriétaires respectifs.
          </p>
        </div>
      </div>
    </footer>
  )
}
