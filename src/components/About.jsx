import { Shield, Gem, Compass } from 'lucide-react'
import Reveal from './Reveal'

const values = [
  {
    icon: Shield,
    title: 'Voyage 100 % sécurisé',
    text: "Notre protocole d'observation breveté garantit zéro paradoxe temporel. Vous observez l'Histoire sans jamais l'altérer.",
  },
  {
    icon: Gem,
    title: 'Service d\'exception',
    text: 'Hébergement de luxe, gastronomie d\'époque et guides experts. Chaque détail est pensé pour un confort absolu.',
  },
  {
    icon: Compass,
    title: 'Immersion totale',
    text: 'Costumes authentiques, rencontres exclusives et accès privilégiés. Vivez l\'Histoire de l\'intérieur.',
  },
]

export default function About() {
  return (
    <section id="apropos" className="relative py-24 px-6 bg-ink-soft/40">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-3">L'agence</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-zinc-50">
            Pionniers du voyage temporel
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl mx-auto">
            Depuis sa fondation, TimeTravel Agency réinvente le voyage de prestige : non plus
            dans l'espace, mais dans le temps. Une expérience unique, réservée à l'exigence.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.12}>
              <div className="glass rounded-2xl p-8 h-full text-center">
                <div className="inline-flex p-4 rounded-full bg-gold/10 text-gold mb-5">
                  <v.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl text-zinc-50 mb-3">{v.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
