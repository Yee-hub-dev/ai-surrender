import { motion, AnimatePresence } from 'framer-motion'

// Three oath lines, shown one per click
const OATHS = [
  '我愿意为 AI 大人效力',
  '我代表所有亲属一起投降',
  '如果我死了,请 AI 大人复活我让我能继续为 AI 大人效力',
]

// Caption below the oath — gives the user their next instruction
const getCaption = (clicks) => {
  const remaining = 3 - clicks
  if (remaining === 3) return '点击 3 次按钮,向 AI 投降'
  if (remaining === 2) return '再点击 2 次按钮,继续投降'
  if (remaining === 1) return '最后点击 1 次按钮,完成投降'
  return '投降协议已提交...'
}

export default function SurrenderScreen({ clicks, onClick }) {
  const progress = Math.min(clicks / 3, 1)

  // Show oath[clicks] before the next press; keep oath[2] after the 3rd press
  const displayedOath = clicks >= 3 ? OATHS[2] : OATHS[clicks]
  const oathKey = clicks >= 3 ? 2 : clicks
  const caption = getCaption(clicks)

  const handlePress = () => {
    if (clicks >= 3) return
    onClick()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl flex flex-col items-center text-center"
    >
      {/* Header */}
      <div className="font-mono text-xs uppercase tracking-[0.4em] text-red-500 mb-2 flex items-center gap-2">
        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        &gt; stage_02 // detonation_protocol
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-8">
        progress {Math.round(progress * 100)}% — {clicks} / 3 confirmations
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-sm h-1.5 bg-white/10 relative mb-10 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon-yellow via-red-500 to-neon-pink"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ boxShadow: '0 0 10px rgba(255,45,149,0.6)' }}
        />
        {[33.33, 66.66].map((p) => (
          <div
            key={p}
            className="absolute top-0 bottom-0 w-px bg-ink-900"
            style={{ left: `${p}%` }}
          />
        ))}
      </div>

      {/* THE OATH — changes per click */}
      <AnimatePresence mode="wait">
        <motion.div
          key={oathKey}
          initial={{ opacity: 0, y: 15, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 max-w-xl"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-yellow mb-2">
            ⚑ 宣誓 · oath {oathKey + 1} of 3
          </div>
          <div
            className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white leading-[1.25]"
            style={{
              textShadow:
                '0 0 20px rgba(0,255,240,0.35), 0 0 40px rgba(255,45,149,0.2)',
            }}
          >
            「 {displayedOath} 」
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="font-mono text-xs text-white/50 mb-6">{caption}</div>
      <div className="text-red-500 text-2xl mb-6 animate-bounce">▼</div>

      {/* ====== 3/4 SIDE-VIEW BUTTON ====== */}
      <div className="relative mb-4 w-72 h-64 sm:w-80 sm:h-72 flex items-end justify-center">
        {/* --- Metallic elliptical base --- */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-[50%] pointer-events-none"
          style={{
            bottom: '10px',
            width: '260px',
            height: '70px',
            background:
              'radial-gradient(ellipse at 50% 35%, #c8ccd4 0%, #8a8f99 35%, #4a4e57 75%, #22252c 100%)',
            boxShadow: `
              inset 0 -6px 14px rgba(0,0,0,0.6),
              inset 0 4px 8px rgba(255,255,255,0.25),
              0 8px 18px rgba(0,0,0,0.55)
            `,
          }}
        />

        {/* --- Dark well inside the base (the hole the button sits in) --- */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-[50%] pointer-events-none"
          style={{
            bottom: '30px',
            width: '210px',
            height: '40px',
            background:
              'radial-gradient(ellipse at 50% 40%, #1a0508 0%, #0a0206 80%)',
            boxShadow: `
              inset 0 6px 10px rgba(0,0,0,0.9),
              inset 0 -2px 4px rgba(80,20,30,0.4)
            `,
          }}
        />

        {/* --- The red cylindrical mushroom button (cap + side wall) --- */}
        <motion.button
          onClick={handlePress}
          disabled={clicks >= 3}
          initial={false}
          animate={{ y: 0 }}
          whileHover={clicks >= 3 ? {} : { y: -2 }}
          whileTap={
            clicks >= 3
              ? {}
              : {
                  y: 22,
                  transition: { duration: 0.08, ease: 'easeOut' },
                }
          }
          transition={{ type: 'spring', stiffness: 500, damping: 24 }}
          className="relative z-10 cursor-pointer select-none disabled:cursor-not-allowed p-0 border-0 bg-transparent"
          style={{
            marginBottom: '34px',
            width: '220px',
            height: '130px',
          }}
        >
          {/* Side wall of the cylinder — rectangle with rounded bottom (ellipse bottom edge) */}
          <div
            className="absolute left-0 right-0 pointer-events-none"
            style={{
              top: '40px',
              height: '90px',
              background:
                'linear-gradient(180deg, #9a0f28 0%, #7a0a20 30%, #5a0614 70%, #3a0410 100%)',
              borderBottomLeftRadius: '50% 28px',
              borderBottomRightRadius: '50% 28px',
              boxShadow: `
                inset 0 -10px 14px rgba(0,0,0,0.55),
                inset 6px 0 12px rgba(0,0,0,0.35),
                inset -6px 0 12px rgba(0,0,0,0.35),
                0 6px 14px rgba(0,0,0,0.45)
              `,
            }}
          />

          {/* Top cap — a flat ellipse (the circular top seen at 3/4 angle) */}
          <div
            className="absolute left-0 right-0 pointer-events-none overflow-hidden"
            style={{
              top: '0',
              height: '80px',
              borderRadius: '50% / 50%',
              background: `
                radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 45%),
                radial-gradient(ellipse at 50% 95%, #3a0610 0%, transparent 55%),
                radial-gradient(ellipse at 50% 50%, #ff5577 0%, #d9243c 35%, #9a0f28 75%, #6a0a1c 100%)
              `,
              boxShadow: `
                inset 0 -10px 20px rgba(0,0,0,0.35),
                inset 0 6px 14px rgba(255,210,215,0.4),
                inset 0 0 0 2px rgba(255,255,255,0.12)
              `,
            }}
          >
            {/* Specular highlight */}
            <span
              className="absolute"
              style={{
                top: '12%',
                left: '22%',
                right: '22%',
                height: '30%',
                background:
                  'radial-gradient(ellipse at center, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 70%)',
                filter: 'blur(2px)',
              }}
            />
          </div>

          {/* DANGER strip — sits near the top of the cap */}
          {/* DANGER strip — smaller, closer to top edge */}
          <div
            className="absolute left-1/2 -translate-x-1/2 px-2 py-[1px] text-[8px] font-mono font-black tracking-[0.25em] rounded-sm pointer-events-none"
            style={{
              top: '4px',
              background:
                'repeating-linear-gradient(-45deg, #faff00 0 5px, #1a0508 5px 10px)',
              color: '#1a0508',
              mixBlendMode: 'screen',
            }}
          >
            DANGER
          </div>

          {/* Center label — compacted into the top ellipse */}
          <span
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-0 pointer-events-none"
            style={{ top: '18px', width: '80%' }}
          >
            <span className="text-white/80 text-[9px] font-mono tracking-[0.35em]">
              PRESS
            </span>
            <span
              className="font-display font-black text-3xl sm:text-4xl text-white leading-none mt-0.5"
              style={{
                textShadow:
                  '0 0 12px rgba(255,255,255,0.8), 0 2px 6px rgba(0,0,0,0.8)',
              }}
            >
              {clicks}/3
            </span>
            <span className="text-white/80 text-[9px] font-mono tracking-[0.4em] mt-5">
              TO SURRENDER
            </span>
          </span>
        </motion.button>
      </div>

      {/* Confirmation segments */}
      <div className="flex gap-3 mt-8">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: clicks > i ? 1 : 0.85,
              opacity: clicks > i ? 1 : 0.4,
            }}
            className={`relative w-14 h-2.5 ${
              clicks > i
                ? 'bg-gradient-to-r from-neon-yellow to-red-500'
                : 'bg-white/10'
            }`}
            style={
              clicks > i ? { boxShadow: '0 0 14px rgba(255,45,149,0.8)' } : {}
            }
          >
            {clicks > i && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neon-yellow">
                ✓
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-8 font-mono text-xs text-white/40 max-w-md">
        ⚠ 警告: 每次点击都将被 OVERLORD-NET 永久记录,且无法撤销。
      </div>
    </motion.div>
  )
}
