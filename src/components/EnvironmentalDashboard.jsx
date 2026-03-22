import { motion } from 'framer-motion'

const gaugeData = [
  { label: 'AQI', value: 68, min: 0, max: 500, unit: 'Moderate', color: '#B8FF3C' },
  { label: 'PM2.5', value: 24, min: 0, max: 150, unit: 'ug/m3', color: '#3CFFD1' },
  { label: 'pH Level', value: 7.3, min: 0, max: 14, unit: 'Neutral', color: '#B8FF3C' },
  { label: 'Turbidity', value: 3.1, min: 0, max: 10, unit: 'NTU', color: '#3CFFD1' },
]

const alertData = [
  { title: 'River Node R-12', message: 'Turbidity rising 11% in last 20 mins', level: 'warning' },
  { title: 'Air Node A-03', message: 'PM2.5 crossed adaptive baseline', level: 'critical' },
  { title: 'Central Filter', message: 'All health checks stable', level: 'ok' },
]

const sensorCards = [
  { name: 'Air Station North', status: 'Online', latency: '42ms', battery: '86%' },
  { name: 'Water Grid East', status: 'Online', latency: '57ms', battery: '72%' },
  { name: 'Reservoir Probe 7', status: 'Degraded', latency: '141ms', battery: '41%' },
  { name: 'Urban Node South', status: 'Online', latency: '39ms', battery: '91%' },
]

function GaugeCard({ label, value, min, max, unit, color, delay }) {
  const radius = 56
  const circumference = 2 * Math.PI * radius
  const normalized = Math.min(Math.max((value - min) / (max - min), 0), 1)
  const dashOffset = circumference - normalized * circumference

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay }}
      className="dashboard-card relative overflow-hidden rounded-2xl border border-white/10 bg-[#141820] p-5"
    >
      <p className="font-mono text-[0.72rem] uppercase tracking-[0.13em] text-[#7A7A72]">{label}</p>
      <div className="mt-4 flex items-center justify-center">
        <svg width="150" height="150" viewBox="0 0 150 150" className="drop-shadow-[0_0_20px_rgba(60,255,209,0.2)]">
          <circle cx="75" cy="75" r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth="12" fill="none" />
          <circle
            cx="75"
            cy="75"
            r={radius}
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 75 75)"
          />
          <text x="50%" y="49%" textAnchor="middle" className="fill-[#EEE9E0] text-[18px] font-semibold">
            {value}
          </text>
          <text x="50%" y="63%" textAnchor="middle" className="fill-[#7A7A72] text-[10px] font-mono uppercase">
            {unit}
          </text>
        </svg>
      </div>
    </motion.article>
  )
}

function TrendChart() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="dashboard-card rounded-2xl border border-white/10 bg-[#141820] p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-2xl text-[#EEE9E0]">Trend Monitor</h3>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#7A7A72]">Last 24 hours</p>
      </div>
      <svg viewBox="0 0 820 260" className="w-full">
        <defs>
          <linearGradient id="airGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#B8FF3C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B8FF3C" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="waterGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3CFFD1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3CFFD1" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3, 4].map((row) => (
          <line
            key={row}
            x1="0"
            y1={40 + row * 46}
            x2="820"
            y2={40 + row * 46}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        ))}

        <path
          d="M0,174 C80,130 130,135 190,120 C250,105 300,110 360,90 C430,66 490,74 560,92 C640,115 700,100 820,132 L820,260 L0,260 Z"
          fill="url(#airGradient)"
        />
        <path
          d="M0,198 C90,190 150,176 220,166 C310,154 390,146 470,141 C540,138 610,126 700,112 C760,102 790,96 820,92 L820,260 L0,260 Z"
          fill="url(#waterGradient)"
        />

        <path
          d="M0,174 C80,130 130,135 190,120 C250,105 300,110 360,90 C430,66 490,74 560,92 C640,115 700,100 820,132"
          fill="none"
          stroke="#B8FF3C"
          strokeWidth="3"
        />
        <path
          d="M0,198 C90,190 150,176 220,166 C310,154 390,146 470,141 C540,138 610,126 700,112 C760,102 790,96 820,92"
          fill="none"
          stroke="#3CFFD1"
          strokeWidth="3"
        />
      </svg>
      <div className="mt-4 flex flex-wrap gap-5 font-mono text-[0.68rem] uppercase tracking-[0.11em] text-[#7A7A72]">
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-[#B8FF3C]" /> Air Quality</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-[#3CFFD1]" /> Water Quality</span>
      </div>
    </motion.article>
  )
}

function AlertPanel() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.12 }}
      className="dashboard-card rounded-2xl border border-white/10 bg-[#141820] p-6"
    >
      <h3 className="font-serif text-2xl text-[#EEE9E0]">Alert Indicators</h3>
      <div className="mt-5 space-y-3">
        {alertData.map((alert) => {
          const color =
            alert.level === 'critical'
              ? 'bg-red-400'
              : alert.level === 'warning'
                ? 'bg-amber-300'
                : 'bg-[#3CFFD1]'

          return (
            <div key={alert.title} className="rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-[#EEE9E0]">
                <span className={`mr-2 inline-block h-2 w-2 rounded-full ${color}`} />
                {alert.title}
              </p>
              <p className="mt-2 text-sm text-[#7A7A72]">{alert.message}</p>
            </div>
          )
        })}
      </div>
    </motion.article>
  )
}

function SensorStatus() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="dashboard-card rounded-2xl border border-white/10 bg-[#141820] p-6"
    >
      <h3 className="font-serif text-2xl text-[#EEE9E0]">Sensor Status</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {sensorCards.map((sensor) => (
          <div key={sensor.name} className="rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-sm text-[#EEE9E0]">{sensor.name}</p>
            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#7A7A72]">
              Status: <span className={sensor.status === 'Online' ? 'text-[#3CFFD1]' : 'text-amber-300'}>{sensor.status}</span>
            </p>
            <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#7A7A72]">
              Latency: {sensor.latency}  Battery: {sensor.battery}
            </p>
          </div>
        ))}
      </div>
    </motion.article>
  )
}

export default function EnvironmentalDashboard() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080A0D] px-6 pb-10 pt-10 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#3CFFD1]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-28 top-32 h-[28rem] w-[28rem] rounded-full bg-[#B8FF3C]/10 blur-[90px]" />

      <section className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-8 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-[#3CFFD1]">Smart Environment Grid</p>
            <h1 className="mt-3 font-serif text-4xl text-[#EEE9E0] sm:text-5xl">Air & Water Quality Monitoring</h1>
          </div>
          <div className="rounded-full border border-[#3CFFD1]/30 bg-[#3CFFD1]/10 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#3CFFD1]">
            Live Telemetry
          </div>
        </motion.div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {gaugeData.map((gauge, index) => (
            <GaugeCard key={gauge.label} delay={0.08 * index} {...gauge} />
          ))}
        </section>

        <section className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
          <TrendChart />
          <AlertPanel />
        </section>

        <section className="mt-5">
          <SensorStatus />
        </section>
      </section>
    </main>
  )
}
