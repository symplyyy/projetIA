import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Destinations from './components/Destinations'
import About from './components/About'
import Quiz from './components/Quiz'
import Reservation from './components/Reservation'
import ChatWidget from './components/ChatWidget'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-ink text-zinc-200 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Destinations />
        <Quiz />
        <Reservation />
        <About />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
