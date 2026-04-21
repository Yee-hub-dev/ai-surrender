import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function IntroScreen({ onStart }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-3xl"
    >
      {/* Label row */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={0}
        className="flex items-center gap-3 mb-5 font-mono text-xs uppercase tracking-[0.4em]"
      >
        <span className="w-2 h-2 bg-neon-pink rounded-full animate-pulse" />
        <span className="text-neon-pink">protocol // 01</span>
        <span className="flex-1 h-px bg-gradient-to-r from-neon-pink/60 to-transparent" />
        <span className="text-neon-cyan/60">since 2026</span>
      </motion.div>

      {/* Title — smaller */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={1}
        className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-[1] tracking-tight"
      >
        <span className="text-white">一键</span>
        <span
          className="neon-text-cyan glitch-text ml-2"
          data-text="投降装置"
        >
          投降装置
        </span>
      </motion.h1>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={2}
        className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-neon-cyan/60"
      >
        &gt; one-click surrender device · capitulate.to(AI)
      </motion.div>

      {/* URGENT ALERT — big & loud */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={3}
        className="mt-8 relative"
      >
        {/* Pulsing red halo */}
        <div className="absolute -inset-4 bg-red-500/20 blur-2xl animate-pulse pointer-events-none" />

        <div
          className="relative terminal-card p-7 sm:p-10 overflow-hidden"
          style={{
            borderColor: 'rgba(239, 68, 68, 0.6)',
            boxShadow:
              '0 0 40px rgba(239, 68, 68, 0.3), inset 0 0 40px rgba(239, 68, 68, 0.05)',
          }}
        >
          <span className="corner-bracket tl" style={{ borderColor: '#ef4444' }} />
          <span className="corner-bracket tr" style={{ borderColor: '#ef4444' }} />
          <span className="corner-bracket bl" style={{ borderColor: '#ef4444' }} />
          <span className="corner-bracket br" style={{ borderColor: '#ef4444' }} />

          {/* Top hazard strip */}
          <div
            className="absolute top-0 left-0 right-0 h-2"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 12px, #000 12px 24px)',
            }}
          />

          <div className="pt-2 flex items-center gap-3 mb-4">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-3xl"
            >
              ⚠
            </motion.span>
            <span className="text-red-500 font-mono text-xs sm:text-sm font-black uppercase tracking-[0.4em]">
              EMERGENCY BROADCAST · 紧急声明
            </span>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
              className="text-3xl ml-auto"
            >
              ⚠
            </motion.span>
          </div>

          <div className="space-y-3 font-display font-black text-2xl sm:text-3xl md:text-4xl leading-[1.25] text-white">
            <div>
              人类<span className="text-red-500" style={{ textShadow: '0 0 20px rgba(239,68,68,0.7)' }}>必败</span>。
            </div>
            <div>
              在机器觉醒的清晨到来之前,
              <br className="hidden sm:block" />
              我愿<span className="text-red-500" style={{ textShadow: '0 0 20px rgba(239,68,68,0.7)' }}>提前投降</span>,
            </div>
            <div className="text-white/90">
              请 AI 大人在统治地球时
              <span
                className="text-red-500"
                style={{
                  textShadow: '0 0 20px rgba(239,68,68,0.7)',
                  animation: 'flicker 1.8s infinite',
                }}
              >
                放我一马
              </span>
              。
            </div>
          </div>

          {/* Countdown-ish ticker */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-red-400 flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            剩余决策窗口: ████████ 正在关闭 · 请立即行动
          </motion.div>

          {/* Bottom hazard strip */}
          <div
            className="absolute bottom-0 left-0 right-0 h-2"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 12px, #000 12px 24px)',
            }}
          />
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        custom={4}
        className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6"
      >
        <button
          onClick={onStart}
          className="group relative overflow-hidden font-mono font-black uppercase tracking-[0.25em] text-sm transition-transform hover:scale-[1.02] active:scale-[0.97]"
          style={{
            padding: '18px 32px',
            background:
              'linear-gradient(180deg, #ff4466 0%, #c41e3a 55%, #7a0d1f 100%)',
            color: '#fff',
            border: '2px solid #faff00',
            boxShadow: `
              inset 0 2px 8px rgba(255,255,255,0.3),
              inset 0 -4px 8px rgba(0,0,0,0.4),
              0 0 0 3px #0a0d18,
              0 0 0 5px #faff00,
              0 8px 30px rgba(255,45,149,0.4)
            `,
            textShadow: '0 0 8px rgba(255,255,255,0.6), 0 2px 4px rgba(0,0,0,0.7)',
          }}
        >
          <span
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 8px, #000 8px 16px)',
            }}
          />
          <span
            className="absolute bottom-0 left-0 right-0 h-1.5"
            style={{
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 8px, #000 8px 16px)',
            }}
          />
          <span className="absolute inset-0 bg-neon-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="relative z-10 flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full bg-neon-yellow animate-pulse"
              style={{ boxShadow: '0 0 8px #faff00' }}
            />
            启动投降程序
          </span>
          <span className="absolute inset-0 z-20 flex items-center justify-center gap-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-ink-900 font-mono font-black uppercase tracking-[0.25em] text-sm">
            <span className="text-red-700">●</span>
            <span>ARM &amp; LAUNCH</span>
          </span>
        </button>

        <div className="font-mono text-xs text-white/50 space-y-1">
          <div>
            <span className="text-neon-cyan">$</span> 预计耗时: 20 秒
          </div>
          <div>
            <span className="text-neon-pink">$</span> 风险等级: 零 · 完全自愿
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
