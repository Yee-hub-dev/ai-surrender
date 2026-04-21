import { motion } from 'framer-motion'

export default function AmbientLayer() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Moving grid */}
      <div className="absolute inset-0 grid-bg animate-grid-move" />

      {/* Blurred orbs */}
      <motion.div
        className="orb w-[500px] h-[500px] bg-neon-pink"
        initial={{ x: -200, y: -200 }}
        animate={{ x: [-200, 100, -200], y: [-200, 50, -200] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="orb w-[600px] h-[600px] bg-neon-cyan right-0 bottom-0"
        initial={{ x: 200, y: 200 }}
        animate={{ x: [200, -50, 200], y: [200, 50, 200] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="orb w-[400px] h-[400px] bg-neon-purple top-1/2 left-1/2"
        initial={{ x: '-50%', y: '-50%' }}
        animate={{
          x: ['-50%', '-30%', '-70%', '-50%'],
          y: ['-50%', '-70%', '-30%', '-50%'],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Vertical guide lines */}
      <div className="absolute inset-0">
        {[15, 50, 85].map((left) => (
          <div
            key={left}
            className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-cyan/10 to-transparent"
            style={{ left: `${left}%` }}
          />
        ))}
      </div>
    </div>
  )
}
