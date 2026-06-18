import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { destinations } from '../data/destinations'
import Reveal from './Reveal'

// Chaque réponse ajoute des points à une destination (paris / cretace / florence)
const questions = [
  {
    q: 'Quel type d\'expérience recherchez-vous ?',
    options: [
      { label: 'Culturelle et artistique', score: { florence: 2, paris: 1 } },
      { label: 'Aventure et nature', score: { cretace: 2 } },
      { label: 'Élégance et raffinement', score: { paris: 2, florence: 1 } },
    ],
  },
  {
    q: 'Votre période préférée ?',
    options: [
      { label: 'Histoire moderne (XIXe-XXe)', score: { paris: 2 } },
      { label: 'Temps anciens et origines', score: { cretace: 2 } },
      { label: 'Renaissance et classicisme', score: { florence: 2 } },
    ],
  },
  {
    q: 'Vous préférez :',
    options: [
      { label: "L'effervescence urbaine", score: { paris: 2 } },
      { label: 'La nature sauvage', score: { cretace: 2 } },
      { label: "L'art et l'architecture", score: { florence: 2 } },
    ],
  },
  {
    q: 'Votre activité idéale :',
    options: [
      { label: 'Visiter des monuments', score: { paris: 1, florence: 1 } },
      { label: 'Observer la faune', score: { cretace: 2 } },
      { label: 'Explorer des musées', score: { florence: 2 } },
    ],
  },
]

const reasons = {
  paris: "Votre goût pour l'élégance et l'effervescence vous mènera tout droit à la Belle Époque.",
  cretace: "Votre soif d'aventure et de nature sauvage appelle un voyage aux origines du monde.",
  florence: "Votre passion pour l'art et la beauté trouvera son apogée au cœur de la Renaissance.",
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [scores, setScores] = useState({ paris: 0, cretace: 0, florence: 0 })
  const [result, setResult] = useState(null)

  const answer = (option) => {
    const next = { ...scores }
    Object.entries(option.score).forEach(([k, v]) => (next[k] += v))
    setScores(next)
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      const winner = Object.entries(next).sort((a, b) => b[1] - a[1])[0][0]
      setResult(destinations.find((d) => d.id === winner))
    }
  }

  const reset = () => {
    setStep(0)
    setScores({ paris: 0, cretace: 0, florence: 0 })
    setResult(null)
  }

  return (
    <section id="quiz" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-3">Personnalisation</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-zinc-50">
            Quelle époque est faite pour vous ?
          </h2>
          <p className="mt-4 text-zinc-400">
            Répondez à 4 questions, notre IA vous recommande votre destination idéale.
          </p>
        </Reveal>

        <div className="glass rounded-2xl p-8 md:p-10 min-h-[320px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex justify-between items-center mb-2 text-sm text-zinc-400">
                  <span>Question {step + 1} / {questions.length}</span>
                </div>
                <div className="h-1.5 bg-zinc-700 rounded-full mb-8 overflow-hidden">
                  <motion.div
                    className="h-full bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                  />
                </div>
                <h3 className="font-display text-2xl text-zinc-50 mb-6">{questions[step].q}</h3>
                <div className="flex flex-col gap-3">
                  {questions[step].options.map((o) => (
                    <button
                      key={o.label}
                      onClick={() => answer(o)}
                      className="text-left px-5 py-4 rounded-xl border border-zinc-700 hover:border-gold hover:bg-gold/10 transition-all text-zinc-200"
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <p className="text-gold uppercase tracking-widest text-sm mb-2">Votre destination idéale</p>
                <div className="text-5xl mb-3">{result.emoji}</div>
                <h3 className="font-display text-4xl font-semibold text-zinc-50">{result.name}</h3>
                <p className="text-gold mt-1">{result.tagline}</p>
                <p className="text-zinc-300 mt-4 max-w-md mx-auto">{reasons[result.id]}</p>
                <div className="flex flex-wrap gap-4 justify-center mt-8">
                  <a
                    href="#reservation"
                    className="px-7 py-3 rounded-full bg-gold text-ink font-semibold hover:bg-gold-light transition-colors"
                  >
                    Réserver {result.name}
                  </a>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" /> Recommencer
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
