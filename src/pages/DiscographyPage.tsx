import { useState } from 'react'
import SEO from '../components/SEO'
import SectionTitle from '../components/SectionTitle'
import AlbumCard from '../components/AlbumCard'
import ImageWithFallback from '../components/ImageWithFallback'
import { albums, albumTypes, soloProjects } from '../data/albums'
import type { Album } from '../types'

export default function DiscographyPage() {
  const [filter, setFilter] = useState<string>('Tous')
  const [eraFilter, setEraFilter] = useState<string>('Tous')

  const eras = ['Tous', ...new Set(albums.map((a) => a.era).filter(Boolean))] as string[]

  const filtered: Album[] = albums.filter((album) => {
    const typeMatch = filter === 'Tous' || album.type === filter
    const eraMatch = eraFilter === 'Tous' || album.era === eraFilter
    return typeMatch && eraMatch
  })

  return (
    <>
      <SEO
        title="BTS — Discographie"
        description="Explorez la discographie complète de BTS : albums studio, EP, singles et projets solo des membres."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Musique"
          title="Discographie"
          description="De « 2 Cool 4 Skool » à « Proof », retrouvez tous les albums de BTS classés chronologiquement."
        />

        {/* Filtres type */}
        <div className="flex flex-wrap gap-2 justify-center mb-4" role="group" aria-label="Filtrer par type">
          {albumTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === type
                  ? 'bg-bts-purple text-white glow-purple-sm'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Filtres era */}
        <div className="flex flex-wrap gap-2 justify-center mb-10" role="group" aria-label="Filtrer par ère">
          {eras.map((era) => (
            <button
              key={era}
              type="button"
              onClick={() => setEraFilter(era)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                eraFilter === era
                  ? 'bg-bts-purple-light/20 text-bts-purple-light border border-bts-purple-light/30'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {era}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((album, i) => (
            <AlbumCard key={album.id} album={album} index={i} />
          ))}
        </div>
      </section>

      {/* Projets solo */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-bts-dark-card/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Solo"
            title="Projets solo des membres"
            description="Les albums et singles solo les plus marquants de chaque membre."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {soloProjects.map((project) => (
              <article key={project.id} className="glass rounded-2xl overflow-hidden card-hover">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={project.cover}
                    alt={`${project.title} — ${project.memberName}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs text-bts-purple-light">{project.memberName}</span>
                  <h3 className="font-display text-lg font-bold text-white mt-1">{project.title}</h3>
                  <p className="text-gray-500 text-xs mt-1">
                    {project.releaseDate} — {project.type}
                  </p>
                  <p className="text-gray-400 text-sm mt-2 line-clamp-2">{project.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
