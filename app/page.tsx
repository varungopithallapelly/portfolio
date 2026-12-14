import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Achievements from '@/components/Achievements'
import TalkToAI from '@/components/TalkToAI'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import GitHubWidget from '@/components/GitHubWidget'
import Skills from '@/components/Skills'
import Beyond from '@/components/Beyond'
import Contact, { Footer } from '@/components/Contact'
import VapiWidget from '@/components/VapiWidget'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Achievements />
        <TalkToAI />
        <Experience />
        <Projects />
        <GitHubWidget />
        <Skills />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <VapiWidget />
    </>
  )
}
