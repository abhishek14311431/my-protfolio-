import { motion } from 'framer-motion'

const educationData = [
  {
    degree: 'B.Tech in AI and ML',
    institution: 'Lovely Professional University',
    grade: 'CGPA: 6.97',
    year: 'Since 2023',
  },
  {
    degree: 'Pre-University (Science)',
    institution: 'Expert PU College, Valachil',
    grade: '89.4%',
    year: 'Jun 2023',
  },
  {
    degree: 'Secondary School (10th)',
    institution: 'Jain Public School, Chintamani',
    grade: '83.8%',
    year: 'Mar 2021',
  },
]

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function EducationSection() {
  return (
    <section id="education" className="mt-20 scroll-mt-24">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">05 / Education</p>
      <h2 className="mt-3 font-serif text-4xl text-text sm:text-5xl">My Academic Path</h2>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mt-10"
      >
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-accent to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <ul className="space-y-8 md:space-y-10">
          {educationData.map((edu, index) => {
            const isLeft = index % 2 === 0

            return (
              <motion.li
                key={edu.degree}
                variants={fadeUp}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.05 }}
                className="relative md:grid md:grid-cols-2 md:gap-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-bg bg-accent md:left-1/2"
                />

                <div className={`pl-10 md:pl-0 ${isLeft ? 'md:pr-10' : 'md:col-start-2 md:pl-10'}`}>
                  <article className="education-card rounded-[14px] border border-white/10 bg-card p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-accent">{edu.year}</p>
                    <h3 className="mt-3 font-serif text-lg text-text">{edu.degree}</h3>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-accent">{edu.institution}</p>
                    <p className="mt-3 font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">{edu.grade}</p>
                  </article>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}
