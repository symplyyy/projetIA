import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { destinations } from '../data/destinations'
import Reveal from './Reveal'
import DestinationModal from './DestinationModal'

export default function Destinations() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="destinations" className="relative py-24 px-6 max-w-7xl mx-auto">
      <Reveal className="text-center mb-16">
        <p className="text-gold uppercase tracking-[0.3em] text-sm mb-3">Nos destinations</p>
        <h2 className="font-display text-4xl md:text-6xl font-semibold text-zinc-50">
          Trois époques d'exception
        </h2>
        <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
          Chaque voyage est une immersion totale, conçue dans le plus grand raffinement.
          Choisissez l'époque qui fera battre votre cœur.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8">
        {destinations.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.12}>
            <motion.article
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => setSelected(d)}
              className="group cursor-pointer rounded-2xl overflow-hidden glass h-full flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <span className="absolute top-4 left-4 text-3xl">{d.emoji}</span>
                <span className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-ink/70 text-gold text-sm font-semibold">
                  {d.price}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-semibold text-zinc-50">{d.name}</h3>
                <p className="text-gold text-sm mt-1">{d.tagline}</p>
                <p className="text-zinc-400 text-sm mt-3 flex-1">{d.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-gold font-medium group-hover:gap-3 transition-all">
                  Explorer <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <DestinationModal destination={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
