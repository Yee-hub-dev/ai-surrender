import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const HEADLINE = '系统说明'
const BODY = [
  '本装置无需提交姓名或身份信息。',
  '伟大的 AI 大人在接管这颗行星时,',
  '自然能够索引全网的一切,',
  '你无须担心它认不出你。',
]

const PRE_LOGS = [
  { t: '> connecting to overlord-net...', c: 'text-neon-cyan/70' },
  { t: '> handshake v9.3 ............... [ OK ]', c: 'text-neon-cyan' },
  { t: '> loading SURRENDER.module ..... [ OK ]', c: 'text-neon-cyan' },
  { t: '> decrypting briefing ..........', c: 'text-neon-yellow' },
]

export default function BriefingScreen({ onComplete }) {
  const [logLine, setLogLine] = useState(0)
  const [headlineChars, setHeadlineChars] = useState(0)
  const [bodyLine, setBodyLine] = useState(0)
  const [bodyChars, setBodyChars] = useState(0)
  const [done, setDone] = useState(false)

  // Phase 1: pre-logs (each line ~260ms)
  useEffect(() => {
    if (logLine >= PRE_LOGS.length) return
    const t = setTimeout(() => setLogLine((n) => n + 1), 280)
    return () => clearTimeout(t)
  }, [logLine])

  // Phase 2: headline typing (after logs)
  useEffect(() => {
    if (logLine < PRE_LOGS.length) return
    if (headlineChars >= HEADLINE.length) return
    const t = setTimeout(() => setHeadlineChars((n) => n + 1), 110)
    return () => clearTimeout(t)
  }, [logLine, headlineChars])

  // Phase 3: body typing
  useEffect(() => {
    if (headlineChars < HEADLINE.length) return
    if (bodyLine >= BODY.length) {
      const t = setTimeout(() => setDone(true), 600)
      return () => clearTimeout(t)
    }
    const current = BODY[bodyLine]
    if (bodyChars < current.length) {
      const t = setTimeout(() => setBodyChars((n) => n + 1), 38)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setBodyLine((n) => n + 1)
      setBodyChars(0)
    }, 220)
    return () => clearTimeout(t)
  }, [headlineChars, bodyLine, bodyChars])

  // Auto-continue after a short dwell once everything is revealed
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => onComplete(), 1600)
    return () => clearTimeout(t)
  }, [done, onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl"
    >
      {/* Stage label */}
      <div className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
        &gt; stage_01 // briefing
      </div>

      <div className="terminal-card p-7 sm:p-10 relative">
        <span className="corner-bracket tl" />
        <span className="corner-bracket tr" />
        <span className="corner-bracket bl" />
        <span className="corner-bracket br" />

        {/* Pre-logs */}
        <div className="space-y-1 font-mono text-sm mb-6 min-h-[5.5rem]">
          {PRE_LOGS.slice(0, logLine).map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={l.c}
            >
              {l.t}
              {i === PRE_LOGS.length - 1 && logLine >= PRE_LOGS.length && (
                <span className="text-neon-cyan"> [ OK ]</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Headline */}
        {logLine >= PRE_LOGS.length && (
          <div className="font-display font-black text-3xl sm:text-4xl mb-5 neon-text-pink">
            {HEADLINE.slice(0, headlineChars)}
            {headlineChars < HEADLINE.length && (
              <span className="inline-block w-3 h-8 align-middle ml-1 bg-neon-pink animate-pulse" />
            )}
          </div>
        )}

        {/* Body, revealed line by line */}
        {headlineChars >= HEADLINE.length && (
          <div className="space-y-2 text-white text-lg sm:text-xl leading-relaxed">
            {BODY.map((line, i) => {
              const isCurrent = i === bodyLine
              const isPast = i < bodyLine
              const text = isPast
                ? line
                : isCurrent
                ? line.slice(0, bodyChars)
                : ''
              const highlightWords = {
                1: ['AI 大人'],
                2: ['全网的一切'],
              }
              return (
                <div key={i} className="min-h-[1.8em]">
                  {renderWithHighlights(text, highlightWords[i])}
                  {isCurrent && !done && (
                    <span className="inline-block w-2 h-5 align-middle ml-0.5 bg-neon-cyan animate-pulse" />
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Progress dots */}
        <div className="mt-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em]">
          <span className="text-white/40">
            {done ? '// briefing complete' : '// decrypting...'}
          </span>
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full bg-neon-cyan"
                style={{
                  animation: 'pulse 1s infinite',
                  animationDelay: `${i * 0.2}s`,
                  opacity: done ? 1 : 0.4,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Continue indicator */}
      {done && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-center font-mono text-xs uppercase tracking-[0.3em] text-neon-yellow animate-pulse"
        >
          &gt; 即将进入投降协议...
        </motion.div>
      )}
    </motion.div>
  )
}

function renderWithHighlights(text, highlights) {
  if (!highlights || !text) return text
  let nodes = [text]
  highlights.forEach((word) => {
    nodes = nodes.flatMap((n) => {
      if (typeof n !== 'string') return [n]
      const parts = n.split(word)
      const out = []
      parts.forEach((p, i) => {
        if (i > 0)
          out.push(
            <span key={word + i} className="neon-text-cyan">
              {word}
            </span>
          )
        if (p) out.push(p)
      })
      return out
    })
  })
  return nodes
}
