import { motion } from 'framer-motion'
import type { Album } from '../types'
import ImageWithFallback from './ImageWithFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface AlbumCardProps {
  album: Album
  index?: number
}

export default function AlbumCard({ album, index = 0 }: AlbumCardProps) {
  const reduced = useReducedMotion()

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group rounded-2xl glass overflow-hidden card-hover"
    >
      <div className="aspect-square overflow-hidden relative">
        <ImageWithFallback
          src={album.cover}
          alt={`Couverture de ${album.title}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-bts-purple/0 group-hover:bg-bts-purple/20 transition-colors duration-300" />
        {album.era && (
          <span className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs bg-bts-dark/80 text-bts-purple-light">
            {album.era}
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs text-bts-purple-light font-medium">{album.type}</span>
          <time className="text-xs text-gray-500">{album.releaseDate}</time>
        </div>
        <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-gradient transition-all">
          {album.title}
        </h3>
        {album.koreanTitle && (
          <p className="text-gray-500 text-sm mb-2">{album.koreanTitle}</p>
        )}
        <p className="text-gray-400 text-sm line-clamp-2 mb-3">{album.description}</p>
        <div className="flex flex-wrap gap-1">
          {album.mainTracks.slice(0, 3).map((track) => (
            <span
              key={track}
              className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-gray-400"
            >
              {track}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
