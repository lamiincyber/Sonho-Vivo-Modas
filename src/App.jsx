import Header from './components/Header'
import Hero from './components/Hero'
import Collection from './components/Collection'
import About from './components/About'
import Features from './components/Features'
import Instagram from './components/Instagram'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collection />
        <About />
        <Features />
        <Instagram />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
