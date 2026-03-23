import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Mantha Architects',
    role: 'Site Engineer Intern',
    date: 'Jun 2025 - Sep 2025',
    badge: 'Best Performer Award',
    points: [
      'Engineered a sophisticated hybrid AI-driven cost estimation system by integrating rule-based logic with Random Forest regression models to improve budget forecasting accuracy for residential projects.',
      'Spearheaded the daily on-site operational management and detailed cost tracking across diverse architectural phases including interior finishing, exterior landscaping, and core structural development.',
      'Precision-interpreted complex structural and architectural blueprints to ensure 100% adherence to technical specifications during the field execution of residential and commercial renovation projects.',
      'Served as a strategic technical liaison between contractors and clients, managing procurement schedules and ensuring timely delivery of high-profile project milestones within strict financial constraints.',
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section id="internship" className="mt-20 scroll-mt-24">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">04 / Internship</p>
      <h2 className="mt-3 font-serif text-4xl text-text sm:text-5xl">Internship</h2>

      <div className="relative mt-10 pl-7 sm:pl-10">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-accent to-transparent"
        />

        <ul>
          {experiences.map((item, index) => (
            <motion.li
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: index * 0.08 }}
              className="relative pb-10"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-2 h-3.5 w-3.5 rounded-full border-2 border-bg bg-accent sm:-left-[43px]"
              />

              <div className="border-b border-white/10 pb-8 last:border-b-0">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                    {item.date}
                  </p>
                  <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-accent">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-[1.8rem] leading-tight text-text">{item.role}</h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {item.company}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-text/90">
                      <span className="mt-[1px] text-accent">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <motion.a
                  href="/certificates/mantha-architects.jpg"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/5 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-accent transition-all hover:bg-accent hover:text-slate-950"
                >
                  View Internship Certificate ↗
                </motion.a>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
