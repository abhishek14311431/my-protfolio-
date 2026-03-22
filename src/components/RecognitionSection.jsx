import { motion } from 'framer-motion'

const certifications = [
  {
    icon: '🏆',
    name: 'AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Oct 2025',
    type: 'AI',
  },
  {
    icon: '🐍',
    name: 'Python with DSA',
    issuer: 'CSE Patashala',
    date: 'Jul 2025',
    type: 'Programming',
  },
  {
    icon: '📜',
    name: 'Python Crash Course',
    issuer: 'Coursera',
    date: 'Feb 2023',
    type: 'Course',
  },
]

const achievements = [
  '"Best Performer" at Mantha Architects on-site engineering internship — Sep 2025',
  'Certificate of excellence in online competitive programming — Nov 2024',
  'Completed 100+ hours of hands-on ML and Data Science projects — Jul 2024',
  '1st place in inter-college aptitude competition — Jan 2023',
]

const codingPlatforms = [
  {
    icon: '💻',
    platform: 'LeetCode',
    stat: '400+ problems solved',
    badge: 'Competitive Programmer',
  },
  {
    icon: '⚡',
    platform: 'HackerRank',
    stat: '5-star rating',
    badge: 'Problem Solver',
  },
]

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function RecognitionSection() {
  return (
    <section id="certifications" className="mt-20 scroll-mt-24">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">05 / Certifications</p>

      <div className="mt-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl text-text sm:text-5xl">Certifications</h2>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            Add more by appending items in data
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="rfq-table-scroll mt-7 flex gap-4 overflow-x-auto pb-2"
        >
          {certifications.map((cert) => (
            <motion.article
              key={cert.name}
              variants={fadeUp}
              className="recognition-card min-w-[260px] rounded-2xl border border-white/10 bg-card p-5 sm:min-w-[290px]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xl" aria-hidden="true">
                  {cert.icon}
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                  {cert.type}
                </span>
              </div>

              <h3 className="mt-4 text-base font-medium leading-snug text-text">{cert.name}</h3>
              <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-accent">{cert.issuer}</p>
              <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">{cert.date}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10">
          <h2 className="font-serif text-4xl text-text sm:text-5xl">Achievements & Platforms</h2>
          
          <div className="mt-7 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-lg text-text">Achievements</h3>
              <motion.ul
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-4 space-y-3"
              >
                {achievements.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUp}
                    className="recognition-achievement rounded-2xl border border-white/10 bg-surface/70 p-4 text-sm leading-relaxed text-text/90"
                  >
                    <span className="mr-2 text-accent" aria-hidden="true">
                      🏆
                    </span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <div>
              <h3 className="font-serif text-lg text-text">Coding Platforms</h3>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="mt-4 space-y-3"
              >
                {codingPlatforms.map((platform) => (
                  <motion.div
                    key={platform.platform}
                    variants={fadeUp}
                    className="rounded-2xl border border-white/10 bg-surface/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg" aria-hidden="true">
                          {platform.icon}
                        </span>
                        <div>
                          <p className="font-medium text-text">{platform.platform}</p>
                          <p className="text-sm text-accent/80">{platform.stat}</p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted">
                        {platform.badge}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
