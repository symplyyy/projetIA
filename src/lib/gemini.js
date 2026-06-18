// Client chatbot : utilise l'API Gemini si une clé est fournie (VITE_GEMINI_API_KEY),
// sinon bascule sur un répondeur local basé sur la connaissance des destinations.
//
// ⚠️ Sécurité : exposer une clé côté client la rend visible dans le bundle. Pour un
// projet pédagogique c'est toléré ; en production, passez par une fonction serverless
// (Vercel/Netlify Functions) qui garde la clé côté serveur.

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''
const MODEL = 'gemini-2.5-flash'

export const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe (fictive).
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)
- Réponses CONCISES (3-5 phrases max), en français.

Destinations proposées (avec prix) :
- 🗼 Paris 1889 — Belle Époque, Tour Eiffel, Exposition Universelle. 12 900 €, 4 jours.
- 🦕 Crétacé -65M — dinosaures, nature préhistorique, Triceratops & T-Rex. 24 500 €, 3 jours.
- 🖼️ Florence 1504 — Renaissance, art, Michel-Ange, le David, le Duomo. 15 800 €, 5 jours.

Tu peux suggérer une destination selon les intérêts du client, donner les prix, expliquer
la sécurité du voyage temporel (paradoxes évités grâce à notre "protocole d'observation"),
et répondre aux questions fréquentes. Reste toujours dans l'univers de l'agence.`

export async function askGemini(history, userMessage) {
  if (!API_KEY) return localFallback(userMessage)

  const contents = history
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }))
  contents.push({ role: 'user', parts: [{ text: userMessage }] })

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 600,
            thinkingConfig: { thinkingBudget: 0 }, // réponses chat directes, sans "réflexion"
          },
        }),
      }
    )
    const data = await res.json()
    if (data.error) throw new Error(data.error.message)
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || ''
    return text || localFallback(userMessage)
  } catch (e) {
    console.warn('Gemini indisponible, fallback local :', e.message)
    return localFallback(userMessage)
  }
}

// Répondeur local de secours (aucune clé requise) — couvre les questions types.
function localFallback(msg) {
  const q = msg.toLowerCase()
  const has = (...w) => w.some((x) => q.includes(x))

  if (has('prix', 'coût', 'cout', 'tarif', 'combien'))
    return "Nos forfaits : 🗼 Paris 1889 à 12 900 €, 🖼️ Florence 1504 à 15 800 €, et 🦕 Crétacé -65M à 24 500 €. Tout est inclus : transfert temporel, hébergement de luxe et guide expert."
  if (has('paris', 'eiffel', '1889', 'belle époque'))
    return "Paris 1889, c'est la Belle Époque ! Vous assisterez à l'illumination de la Tour Eiffel toute neuve et à l'Exposition Universelle. 12 900 € pour 4 jours. Un délice pour les amateurs d'élégance. ✨"
  if (has('crétacé', 'cretace', 'dinosaure', 'dino', 't-rex', 'préhistoire'))
    return "Le Crétacé -65M est notre destination la plus aventureuse : observation de Triceratops, survol de vallées volcaniques, bivouac de luxe. 24 500 € pour 3 jours, en toute sécurité. 🦕"
  if (has('florence', 'renaissance', 'michel-ange', 'art', 'david', '1504'))
    return "Florence 1504, l'apogée de la Renaissance ! Découvrez le David de Michel-Ange, des ateliers d'artistes et le Duomo de Brunelleschi. 15 800 € pour 5 jours. Un rêve pour les passionnés d'art. 🖼️"
  if (has('sécur', 'secur', 'danger', 'risque', 'paradoxe'))
    return "Votre sécurité est notre priorité absolue : notre protocole d'observation évite tout paradoxe temporel, et chaque voyage est encadré par un guide certifié. Vous observez l'Histoire sans jamais l'altérer."
  if (has('conseil', 'recommand', 'quelle', 'choisir', 'idéal'))
    return "Dites-moi ce qui vous attire : l'élégance et la culture (Paris ou Florence), ou l'aventure et la nature (Crétacé) ? Je vous orienterai vers l'époque parfaite. Vous pouvez aussi faire notre quiz personnalisé ! 🧭"
  if (has('bonjour', 'salut', 'hello', 'coucou'))
    return "Bonjour et bienvenue chez TimeTravel Agency ! 🕰️ Je suis votre conseiller en voyages temporels. Souhaitez-vous découvrir Paris 1889, le Crétacé ou Florence 1504 ?"
  if (has('réserv', 'reserv', 'booking', 'planifier', 'date'))
    return "Avec plaisir ! Rendez-vous dans la section Réservation plus bas pour choisir votre destination et vos dates. Je reste disponible pour toute question. 📅"
  return "Excellente question ! Je peux vous conseiller sur nos 3 destinations — 🗼 Paris 1889, 🦕 Crétacé -65M, 🖼️ Florence 1504 — leurs prix, ou vous aider à choisir selon vos envies. Que souhaitez-vous savoir ?"
}
