import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { destinations } from '../data/destinations'
import Reveal from './Reveal'

export default function Reservation() {
  const [form, setForm] = useState({ name: '', email: '', destination: '', date: '', guests: 1 })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Nom requis'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide'
    if (!form.destination) e.destination = 'Choisissez une destination'
    if (!form.date) e.date = 'Date requise'
    else if (new Date(form.date) < new Date(new Date().toDateString()))
      e.date = 'La date doit être future'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const dest = destinations.find((d) => d.id === form.destination)

  return (
    <section id="reservation" className="relative py-24 px-6 bg-ink-soft/40">
      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-3">Réservation</p>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-zinc-50">
            Planifiez votre voyage
          </h2>
          <p className="mt-4 text-zinc-400">
            Sélectionnez votre époque et vos dates. Un conseiller vous recontacte sous 24h.
          </p>
        </Reveal>

        <Reveal>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-2xl p-10 text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-4" />
              <h3 className="font-display text-3xl text-zinc-50 mb-2">Réservation confirmée !</h3>
              <p className="text-zinc-300">
                Merci <span className="text-gold">{form.name}</span>. Votre voyage vers{' '}
                <span className="text-gold">{dest?.name}</span> le{' '}
                <span className="text-gold">{new Date(form.date).toLocaleDateString('fr-FR')}</span>{' '}
                pour {form.guests} voyageur(s) est pré-réservé.
              </p>
              <p className="text-zinc-400 text-sm mt-2">
                Une confirmation a été envoyée à {form.email}.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setForm({ name: '', email: '', destination: '', date: '', guests: 1 })
                }}
                className="mt-6 px-7 py-3 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-colors"
              >
                Nouvelle réservation
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="glass rounded-2xl p-8 md:p-10 space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Nom complet" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input"
                    placeholder="Jean Dupont"
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input"
                    placeholder="jean@exemple.fr"
                  />
                </Field>
              </div>

              <Field label="Destination" error={errors.destination}>
                <select
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  className="input"
                >
                  <option value="">— Choisir une époque —</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.emoji} {d.name} — {d.price}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Date de départ" error={errors.date}>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="input"
                  />
                </Field>
                <Field label="Voyageurs">
                  <input
                    type="number"
                    min="1"
                    max="8"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="input"
                  />
                </Field>
              </div>

              {dest && (
                <p className="text-sm text-zinc-400">
                  Estimation : <span className="text-gold font-semibold">{dest.price}</span> / voyageur ·{' '}
                  {dest.duration}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gold text-ink font-semibold hover:bg-gold-light transition-colors"
              >
                Confirmer ma réservation
              </button>
            </form>
          )}
        </Reveal>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: rgba(11,11,16,0.6);
          border: 1px solid #3f3f46;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: #e4e4e7;
          outline: none;
          transition: border-color .2s;
        }
        .input:focus { border-color: #c9a24b; }
        .input::placeholder { color: #71717a; }
        option { background: #15151d; }
      `}</style>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-sm text-zinc-300 mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-red-400 text-xs mt-1">{error}</span>}
    </label>
  )
}
