import { motion } from 'framer-motion'

const cursorHeatmap = [
  [0.12, 0.18, 0.22, 0.28, 0.42, 0.48, 0.36, 0.26, 0.2, 0.16, 0.12, 0.08],
  [0.14, 0.2, 0.26, 0.38, 0.62, 0.74, 0.58, 0.34, 0.24, 0.18, 0.12, 0.1],
  [0.16, 0.22, 0.3, 0.54, 0.8, 0.92, 0.76, 0.42, 0.28, 0.2, 0.16, 0.11],
  [0.14, 0.24, 0.44, 0.68, 0.88, 0.95, 0.84, 0.6, 0.34, 0.22, 0.16, 0.12],
  [0.1, 0.18, 0.34, 0.56, 0.78, 0.9, 0.82, 0.58, 0.32, 0.2, 0.14, 0.1],
  [0.08, 0.14, 0.22, 0.36, 0.54, 0.68, 0.6, 0.42, 0.25, 0.16, 0.12, 0.08],
  [0.06, 0.1, 0.16, 0.22, 0.32, 0.38, 0.34, 0.26, 0.18, 0.12, 0.08, 0.06],
  [0.04, 0.08, 0.1, 0.14, 0.2, 0.26, 0.24, 0.18, 0.12, 0.08, 0.06, 0.04],
]

const keystrokeDynamics = [18, 26, 24, 31, 42, 58, 54, 49, 62, 78, 66, 52, 46, 58, 72, 64, 50, 38]

const neuralNodes = [
  { id: 'n1', x: 8, y: 18, size: 7 },
  { id: 'n2', x: 32, y: 32, size: 9 },
  { id: 'n3', x: 26, y: 70, size: 8 },
  { id: 'n4', x: 52, y: 22, size: 10 },
  { id: 'n5', x: 58, y: 58, size: 8 },
  { id: 'n6', x: 76, y: 38, size: 7 },
  { id: 'n7', x: 84, y: 72, size: 10 },
  { id: 'n8', x: 46, y: 84, size: 7 },
]

const neuralLinks = [
  ['n1', 'n2'],
  ['n1', 'n3'],
  ['n2', 'n4'],
  ['n2', 'n5'],
  ['n3', 'n5'],
  ['n3', 'n8'],
  ['n4', 'n6'],
  ['n4', 'n5'],
  ['n5', 'n7'],
  ['n6', 'n7'],
  ['n5', 'n8'],
]

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
}

export default function Hero() {
  const confidence = 94
  const confidenceAngle = Math.round((confidence / 100) * 360)
  const polylinePoints = keystrokeDynamics
    .map((value, index) => {
      const x = (index / (keystrokeDynamics.length - 1)) * 520
      const y = 160 - value * 1.7
      return `${x},${y}`
    })
    .join(' ')

  const nodeMap = Object.fromEntries(neuralNodes.map((node) => [node.id, node]))

  return (
    <section
      id="hero"
      className="dashboard-hero relative min-h-screen scroll-mt-28 overflow-hidden"
    >
      <div className="dashboard-atmosphere" aria-hidden="true" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 flex min-h-screen flex-col justify-center pb-10 pt-28"
      >
        <motion.p
          variants={itemVariants}
          className="font-mono text-xs uppercase tracking-[0.12em] text-accent/90 sm:text-sm"
        >
          // zero-trust security interface - behavioral biometric stream
        </motion.p>

        <motion.h1 variants={itemVariants} className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-text sm:text-5xl lg:text-6xl">
          Behavioral Biometric Authentication
        </motion.h1>

        <motion.p variants={itemVariants} className="mt-4 max-w-3xl text-sm text-muted sm:text-base">
          Real-time cognitive profile fusion across cursor trajectory, dwell-flight latency, and adaptive trust signals.
          <span className="hero-cursor" aria-hidden="true">
            _
          </span>
        </motion.p>

        <motion.div variants={itemVariants} className="mt-9 grid gap-5 lg:grid-cols-12">
          <div className="dashboard-panel dashboard-scanlines rounded-2xl border border-accent/30 bg-card/70 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">Live Session Telemetry</p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">session id: zx-7741-kr</p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_1fr]">
              <div className="rounded-xl border border-accent/20 bg-bg/70 p-4">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent/85">Cursor Movement Heatmap</p>
                <div className="mt-3 grid grid-cols-12 gap-1.5">
                  {cursorHeatmap.flatMap((row, rowIndex) =>
                    row.map((value, columnIndex) => (
                      <span
                        key={`${rowIndex}-${columnIndex}`}
                        className="dashboard-heat-cell"
                        style={{ '--intensity': value }}
                        aria-hidden="true"
                      />
                    )),
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-accent/20 bg-bg/70 p-4">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent/85">Zero-Trust Checks</p>
                <div className="mt-3 space-y-2.5 text-xs text-muted">
                  <p className="flex items-center justify-between rounded border border-accent/20 px-3 py-2">
                    <span>Geo-velocity anomaly</span>
                    <span className="font-mono text-accent">clear</span>
                  </p>
                  <p className="flex items-center justify-between rounded border border-accent/20 px-3 py-2">
                    <span>Behavioral drift engine</span>
                    <span className="font-mono text-accent">stable</span>
                  </p>
                  <p className="flex items-center justify-between rounded border border-accent/20 px-3 py-2">
                    <span>Device trust fingerprint</span>
                    <span className="font-mono text-accent">verified</span>
                  </p>
                  <p className="flex items-center justify-between rounded border border-red-500/30 px-3 py-2 text-red-300/90">
                    <span>Privileged action lock</span>
                    <span className="font-mono">armed</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-accent/20 bg-bg/70 p-4">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent/85">Keystroke Dynamics Graph</p>
              <div className="dashboard-chart mt-3">
                <svg viewBox="0 0 520 180" role="img" aria-label="Keystroke dynamics latency profile">
                  <polyline points={polylinePoints} className="dashboard-chart-glow" />
                  <polyline points={polylinePoints} className="dashboard-chart-line" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-4">
            <div className="dashboard-panel rounded-2xl border border-accent/35 bg-card/70 p-5">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent">Real-Time Confidence Score</p>
              <div className="mt-5 flex justify-center">
                <div
                  className="dashboard-meter"
                  style={{ '--confidence-angle': `${confidenceAngle}deg` }}
                  role="img"
                  aria-label={`Confidence score ${confidence}%`}
                >
                  <div className="dashboard-meter-inner">
                    <span className="font-mono text-4xl font-bold text-accent">{confidence}%</span>
                    <span className="mt-1 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-muted">trusted</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-panel rounded-2xl border border-accent/30 bg-card/70 p-5">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-accent">Neural Correlation Mesh</p>
              <div className="dashboard-network mt-3">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  {neuralLinks.map(([from, to]) => (
                    <line
                      key={`${from}-${to}`}
                      x1={nodeMap[from].x}
                      y1={nodeMap[from].y}
                      x2={nodeMap[to].x}
                      y2={nodeMap[to].y}
                      className="network-link"
                    />
                  ))}
                  {neuralNodes.map((node) => (
                    <circle key={node.id} cx={node.x} cy={node.y} r={node.size / 5} className="network-node" />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.a
          variants={itemVariants}
          href="#about"
          className="absolute bottom-10 right-2 flex flex-col items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.13em] text-muted transition-colors hover:text-accent sm:right-4"
        >
          <span className="h-14 w-px bg-accent" />
          <span style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        </motion.a>
      </motion.div>
    </section>
  )
}
