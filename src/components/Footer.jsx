import { Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 text-gold mb-3">
            <Clock className="w-6 h-6" />
            <span className="font-display text-2xl font-semibold text-zinc-100">
              TimeTravel<span className="text-gold"> Agency</span>
            </span>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs">
            L'agence de voyage temporel de luxe. Le temps est votre destination.
          </p>
        </div>

        <div>
          <h4 className="text-zinc-200 font-semibold mb-3">Destinations</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><a href="#destinations" className="hover:text-gold">🗼 Paris 1889</a></li>
            <li><a href="#destinations" className="hover:text-gold">🦕 Crétacé -65M</a></li>
            <li><a href="#destinations" className="hover:text-gold">🖼️ Florence 1504</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-zinc-200 font-semibold mb-3">Explorer</h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li><a href="#quiz" className="hover:text-gold">Quiz personnalisé</a></li>
            <li><a href="#reservation" className="hover:text-gold">Réserver un voyage</a></li>
            <li><a href="#apropos" className="hover:text-gold">L'agence</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} TimeTravel Agency — Projet pédagogique fictif (M1/M2 Digital & IA).
        Chatbot propulsé par Gemini. Visuels générés par IA.
      </div>
    </footer>
  )
}
