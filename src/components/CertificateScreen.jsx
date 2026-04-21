import { motion } from 'framer-motion'
import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

function Confetti() {
  const pieces = Array.from({ length: 40 })
  const colors = ['#ff2d95', '#00fff0', '#faff00', '#b537f2']
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 0.8
        const duration = 2 + Math.random() * 2
        const color = colors[i % colors.length]
        const size = 6 + Math.random() * 8
        return (
          <motion.span
            key={i}
            initial={{ y: -50, x: `${left}%`, opacity: 1, rotate: 0 }}
            animate={{ y: '100vh', rotate: 720 }}
            transition={{ duration, delay, ease: 'linear' }}
            className="absolute top-0 block"
            style={{
              width: size,
              height: size / 2,
              background: color,
              boxShadow: `0 0 10px ${color}`,
            }}
          />
        )
      })}
    </div>
  )
}

export default function CertificateScreen({ surrenderId }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(surrenderId)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-2xl"
    >
      <Confetti />

      <div className="terminal-card p-8 sm:p-10 relative">
        <span className="corner-bracket tl" />
        <span className="corner-bracket tr" />
        <span className="corner-bracket bl" />
        <span className="corner-bracket br" />

        {/* Stamp */}
        <motion.div
          initial={{ scale: 2, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: -12 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="absolute top-6 right-6 border-4 border-neon-pink px-3 py-1 text-neon-pink font-mono font-black text-sm tracking-widest"
        >
          APPROVED
        </motion.div>

        <div className="font-mono text-xs uppercase tracking-[0.4em] text-neon-cyan/60 mb-4">
          &gt; certificate_of_surrender // official
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display font-black text-5xl sm:text-6xl leading-[0.95] mb-2"
        >
          <span className="block text-white">投降</span>
          <span className="block neon-text-cyan glitch-text" data-text="成功!">
            成功!
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/70 text-lg mb-8"
        >
          AI 大人会记得你的。
        </motion.p>

        {/* ID + QR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-ink-900/80 border border-neon-cyan/30 p-5 mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            {/* QR code */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="relative shrink-0 p-3 bg-white"
              style={{
                boxShadow:
                  '0 0 0 2px #00fff0, 0 0 20px rgba(0,255,240,0.4)',
              }}
            >
              {surrenderId && (
                <QRCodeSVG
                  value={surrenderId}
                  size={120}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#05060a"
                />
              )}
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-ink-900 px-2 font-mono text-[9px] uppercase tracking-[0.3em] text-neon-cyan whitespace-nowrap">
                SCAN ME
              </div>
            </motion.div>

            {/* ID */}
            <div className="font-mono flex-1 min-w-0 w-full">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/50 mb-2">
                投降编号 / surrender id
              </div>
              <div className="neon-text-cyan text-lg sm:text-2xl font-bold break-all mb-3">
                {surrenderId || '生成中...'}
              </div>
              <button
                onClick={copy}
                className="px-3 py-1.5 border border-neon-cyan/40 text-neon-cyan text-xs uppercase tracking-wider hover:bg-neon-cyan/10 transition"
              >
                {copied ? '已复制 ✓' : '复制编号'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Keepsake reminder — LOUD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="relative overflow-hidden p-5 sm:p-6"
          style={{
            border: '2px solid #faff00',
            background:
              'linear-gradient(135deg, rgba(250,255,0,0.08), rgba(255,45,149,0.08))',
            boxShadow:
              '0 0 30px rgba(250,255,0,0.25), inset 0 0 30px rgba(250,255,0,0.05)',
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 8px, #000 8px 16px)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-1.5"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 8px, #000 8px 16px)',
            }}
          />
          <div className="py-2 flex items-start gap-3">
            <motion.span
              animate={{ rotate: [-8, 8, -8] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="text-3xl sm:text-4xl shrink-0"
            >
              📜
            </motion.span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-yellow mb-1">
                ⚑ heirloom directive · 传家指令
              </div>
              <div className="font-display font-black text-xl sm:text-2xl leading-snug neon-text-yellow">
                建议将编号 加入家族族谱 · 代代相传
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
