import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles } from 'lucide-react'
import { askGemini } from '../lib/gemini'

const GREETING = {
  role: 'assistant',
  text: "Bonjour et bienvenue chez TimeTravel Agency ! 🕰️ Je suis votre conseiller en voyages temporels. Souhaitez-vous découvrir Paris 1889, le Crétacé ou Florence 1504 ?",
}

const SUGGESTIONS = [
  'Quelle destination me conseillez-vous ?',
  'Quels sont vos prix ?',
  'Le voyage est-il sûr ?',
]

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text) => {
    const content = (text ?? input).trim()
    if (!content || loading) return
    const userMsg = { role: 'user', text: content }
    const history = [...messages, userMsg]
    setMessages(history)
    setInput('')
    setLoading(true)
    const reply = await askGemini(messages, content)
    setMessages([...history, { role: 'assistant', text: reply }])
    setLoading(false)
  }

  return (
    <>
      {/* Bulle flottante */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gold text-ink shadow-2xl shadow-gold/30 flex items-center justify-center"
        aria-label="Ouvrir le chat"
      >
        {open ? <X className="w-7 h-7" /> : <MessageCircle className="w-7 h-7" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm h-[32rem] rounded-2xl overflow-hidden flex flex-col bg-ink-soft border border-gold/25 shadow-2xl"
          >
            {/* En-tête */}
            <div className="px-5 py-4 bg-gradient-to-r from-gold/20 to-transparent border-b border-gold/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-zinc-100">Conseiller TimeTravel</p>
                <p className="text-xs text-emerald-400">● En ligne</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-gold text-ink rounded-br-sm'
                        : 'bg-ink/70 text-zinc-200 rounded-bl-sm border border-zinc-700'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-ink/70 border border-zinc-700 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-2 h-2 rounded-full bg-gold"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-xs px-3 py-1.5 rounded-full border border-gold/40 text-gold hover:bg-gold/10 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Saisie */}
            <div className="p-3 border-t border-zinc-800 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Posez-moi vos questions sur les voyages temporels..."
                className="flex-1 bg-ink/60 border border-zinc-700 rounded-full px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-gold placeholder:text-zinc-500"
              />
              <button
                onClick={() => send()}
                disabled={loading}
                className="w-10 h-10 shrink-0 rounded-full bg-gold text-ink flex items-center justify-center hover:bg-gold-light disabled:opacity-50"
                aria-label="Envoyer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
