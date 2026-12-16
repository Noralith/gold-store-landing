
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

import Hero from './components/sections/Hero'
import Benefits from './components/sections/Benefits'
import Features from './components/sections/Features'
import Collaboration from './components/sections/Collaboration'
import About from './components/sections/About'

function App() {
  return (
    <div id="home">

      <Header />

      <main>
        <Hero />
        <Benefits />
        <Features />
        <Collaboration />
        <About />
      </main>

      <Footer />

    </div>
  )
}

export default App
