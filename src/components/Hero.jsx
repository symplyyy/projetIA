import { motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      {/* Vidéo de fond (le teaser du projet 1) */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/paris.jpg"
      >
        <source src="/media/teaser.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-gold text-sm mb-6"
        >
          <Sparkles className="w-4 h-4" />
          Agence de voyage temporel de luxe
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-zinc-50 leading-tight max-w-4xl"
        >
          Le temps est votre <span className="text-gradient-gold">destination</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-6 text-lg md:text-xl text-zinc-300 max-w-2xl"
        >
          Trois époques d'exception. Un voyage hors du temps. Vivez l'Histoire de l'intérieur,
          avec le raffinement d'une agence de luxe.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#destinations"
            className="px-8 py-3.5 rounded-full bg-gold text-ink font-semibold hover:bg-gold-light transition-colors"
          >
            Découvrir les destinations
          </a>
          <a
            href="#quiz"
            className="px-8 py-3.5 rounded-full border border-gold/50 text-gold font-semibold hover:bg-gold/10 transition-colors"
          >
            Trouver mon époque idéale
          </a>
        </motion.div>
      </div>

      <a
        href="#destinations"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gold/70 hover:text-gold"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </a>
    </section>
  )
}
