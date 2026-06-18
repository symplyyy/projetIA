import { AnimatePresence, motion } from 'framer-motion'
import { X, Check, Clock, Tag } from 'lucide-react'

export default function DestinationModal({ destination, onClose }) {
  return (
    <AnimatePresence>
      {destination && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-ink-soft border border-gold/20"
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-ink/60 text-zinc-200 hover:text-gold"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72">
              <img src={destination.image} alt={destination.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6">
                <span className="text-4xl">{destination.emoji}</span>
                <h3 className="font-display text-4xl font-semibold text-zinc-50">{destination.name}</h3>
                <p className="text-gold">{destination.tagline}</p>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
                  <Tag className="w-4 h-4 text-gold" /> {destination.price}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
                  <Clock className="w-4 h-4 text-gold" /> {destination.duration}
                </span>
              </div>

              <p className="text-zinc-300 leading-relaxed">{destination.description}</p>

              <h4 className="font-display text-2xl text-gold mt-8 mb-4">Temps forts du voyage</h4>
              <ul className="space-y-3">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-zinc-300">
                    <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href="#reservation"
                onClick={onClose}
                className="mt-8 inline-block px-8 py-3.5 rounded-full bg-gold text-ink font-semibold hover:bg-gold-light transition-colors"
              >
                Réserver cette époque
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
