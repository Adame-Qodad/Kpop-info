import { motion } from 'framer-motion'
import type { TimelineEvent } from '../types'
import ImageWithFallback from './ImageWithFallback'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface TimelineProps {
  events: TimelineEvent[]
}

export default function Timeline({ events }: TimelineProps) {
  const reduced = useReducedMotion()

  return (
    <div className="relative max-w-4xl mx-auto">
      <div
        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-bts-purple via-bts-purple-light to-bts-pink md:-translate-x-1/2"
        aria-hidden="true"
      />

      <div className="space-y-12">
        {events.map((event, index) => {
          const isLeft = index % 2 === 0

          return (
            <motion.div
              key={event.id}
              initial={reduced ? false : { opacity: 0, x: isLeft ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative flex flex-col md:flex-row items-start gap-6 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="hidden md:block md:w-1/2" />

              <div
                className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 border-bts-purple-light bg-bts-dark md:-translate-x-1/2 z-10 ${
                  event.highlight ? 'glow-purple-sm bg-bts-purple' : ''
                }`}
                aria-hidden="true"
              />

              <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                <article
                  className={`rounded-2xl glass p-6 card-hover ${
                    event.highlight ? 'border-bts-purple/30 glow-purple-sm' : ''
                  }`}
                >
                  <time className="text-bts-purple-light text-sm font-semibold">{event.date}</time>
                  <h3 className="font-display text-xl font-bold text-white mt-2 mb-3">
                    {event.title}
                  </h3>
                  {event.image && (
                    <div className="rounded-xl overflow-hidden mb-4 aspect-video">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <p className="text-gray-400 text-sm leading-relaxed">{event.description}</p>
                </article>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
