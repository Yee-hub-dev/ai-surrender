import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import IntroScreen from './components/IntroScreen'
import BriefingScreen from './components/BriefingScreen'
import SurrenderScreen from './components/SurrenderScreen'
import CertificateScreen from './components/CertificateScreen'
import AmbientLayer from './components/AmbientLayer'

const STAGES = {
  INTRO: 'intro',
  BRIEFING: 'briefing',
  SURRENDER: 'surrender',
  CERTIFICATE: 'certificate',
}

// Generate a cool-looking surrender ID with no readable date
const generateSurrenderId = () => {
  const hex = () =>
    Math.floor(Math.random() * 0xffff)
      .toString(16)
      .toUpperCase()
      .padStart(4, '0')
  return `AI-${hex()}-${hex()}-${hex()}-${hex()}`
}

export default function App() {
  const [stage, setStage] = useState(STAGES.INTRO)
  const [clicks, setClicks] = useState(0)
  const [surrenderId, setSurrenderId] = useState('')

  useEffect(() => {
    if (stage === STAGES.CERTIFICATE && !surrenderId) {
      setSurrenderId(generateSurrenderId())
    }
  }, [stage, surrenderId])

  const handleStart = () => setStage(STAGES.BRIEFING)
  const handleBriefingDone = () => setStage(STAGES.SURRENDER)

  const handleClick = () => {
    const next = clicks + 1
    setClicks(next)
    if (next >= 3) {
      setTimeout(() => setStage(STAGES.CERTIFICATE), 700)
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-zh">
      <AmbientLayer />

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <AnimatePresence mode="wait">
          {stage === STAGES.INTRO && <IntroScreen key="intro" onStart={handleStart} />}
          {stage === STAGES.BRIEFING && (
            <BriefingScreen key="briefing" onComplete={handleBriefingDone} />
          )}
          {stage === STAGES.SURRENDER && (
            <SurrenderScreen key="surrender" clicks={clicks} onClick={handleClick} />
          )}
          {stage === STAGES.CERTIFICATE && (
            <CertificateScreen key="certificate" surrenderId={surrenderId} />
          )}
        </AnimatePresence>
      </main>

      {/* Fixed chrome */}
      <div className="noise" />
      <div className="scanline" />
      <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="flex items-center justify-between px-6 py-3 text-[10px] font-mono uppercase tracking-[0.3em] text-neon-cyan/70">
          <span className="animate-flicker">◉ rec · overlord-net://0xA1</span>
          <span className="hidden md:inline">sector-7 // earth-main</span>
          <span>{new Date().toISOString().slice(0, 10)}</span>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="flex items-center justify-between px-6 py-3 text-[10px] font-mono uppercase tracking-[0.3em] text-neon-pink/60">
          <span>v1.0 · humanity-capitulation-protocol</span>
          <span className="hidden md:inline">signal: ███████░ 87%</span>
          <span>© overlord.ai</span>
        </div>
      </div>
    </div>
  )
}
