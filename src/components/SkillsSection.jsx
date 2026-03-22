import { motion } from 'framer-motion'
import {
  FaChartLine,
  FaClock,
  FaCode,
  FaFlask,
  FaGitAlt,
  FaGithub,
  FaHandshake,
  FaJava,
  FaLightbulb,
  FaPython,
  FaReact,
  FaUsers,
} from 'react-icons/fa'
import {
  SiCplusplus,
  SiFastapi,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiScikitlearn,
} from 'react-icons/si'

const withIcon = (name, icon) => ({ name, icon })

const skillGroups = [
  {
    title: 'Programming',
    tone: 'border-blue-400/25 bg-blue-500/10',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-blue-200">
        <path d="M8 7L4 12L8 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 7L20 12L16 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    skills: [
      withIcon('Python', <FaPython className="text-[#4B8BBE]" />),
      withIcon('Java', <FaJava className="text-[#E76F00]" />),
      withIcon('C++', <SiCplusplus className="text-[#649AD2]" />),
    ],
  },
  {
    title: 'Libraries / Frameworks',
    tone: 'border-cyan-400/25 bg-cyan-500/10',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-cyan-200">
        <rect x="4" y="4" width="6" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <rect x="14" y="4" width="6" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <rect x="9" y="14" width="6" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
    skills: [
      withIcon('FastAPI', <SiFastapi className="text-[#009485]" />),
      withIcon('Flask', <FaFlask className="text-slate-100" />),
      withIcon('React', <FaReact className="text-[#61DAFB]" />),
      withIcon('Scikit-learn', <SiScikitlearn className="text-[#F89939]" />),
      withIcon('NumPy', <SiNumpy className="text-[#4D77CF]" />),
      withIcon('Pandas', <SiPandas className="text-[#A47FE3]" />),
      withIcon('Matplotlib', <SiPlotly className="text-[#7AB0CE]" />),
      withIcon('Seaborn', <FaChartLine className="text-[#7EC3D7]" />),
    ],
  },
  {
    title: 'Databases / Tools',
    tone: 'border-indigo-400/25 bg-indigo-500/10',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-blue-200">
        <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M5 6.5V16.5C5 18 8.1 19.3 12 19.3C15.9 19.3 19 18 19 16.5V6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
    skills: [
      withIcon('MySQL', <SiMysql className="text-[#4CA3D9]" />),
      withIcon('MongoDB', <SiMongodb className="text-[#00ED64]" />),
      withIcon('Git', <FaGitAlt className="text-[#F1502F]" />),
      withIcon('GitHub', <FaGithub className="text-slate-100" />),
      withIcon('VS Code', <FaCode className="text-[#22A6F2]" />),
      withIcon('Jupyter Notebook', <SiJupyter className="text-[#F37E1F]" />),
    ],
  },
  {
    title: 'Soft Skills',
    tone: 'border-slate-300/25 bg-slate-400/10',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 text-cyan-200">
        <circle cx="8" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 19C4.6 16.7 6.1 15.5 8 15.5C9.9 15.5 11.4 16.7 12.5 19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M11.5 19C12.6 16.7 14.1 15.5 16 15.5C17.9 15.5 19.4 16.7 20.5 19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    skills: [
      withIcon('Problem Solving', <FaLightbulb className="text-amber-300" />),
      withIcon('Team Leadership', <FaUsers className="text-cyan-200" />),
      withIcon('Analytical Thinking', <FaChartLine className="text-blue-200" />),
      withIcon('Team Collaboration', <FaHandshake className="text-cyan-300" />),
      withIcon('Time Management', <FaClock className="text-blue-300" />),
    ],
  },
]

const cardMotion = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const floatPatterns = [
  { x: [0, 8, -6, 0], y: [0, -10, 5, 0], rotate: [0, 2, -2, 0] },
  { x: [0, -9, 6, 0], y: [0, 7, -8, 0], rotate: [0, -2, 2, 0] },
  { x: [0, 6, -4, 0], y: [0, -7, 8, 0], rotate: [0, 1.5, -1.5, 0] },
  { x: [0, -7, 5, 0], y: [0, 9, -6, 0], rotate: [0, -1.5, 1.5, 0] },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="mt-20 scroll-mt-24">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">02 / Skills</p>
      <h2 className="mt-3 font-serif text-4xl text-text sm:text-5xl">Technical Stack</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
        Core technologies I use for ML workflows, full-stack development, and production-focused delivery.
      </p>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.1 }}
        className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        {skillGroups.map((group) => (
          <motion.article
            key={group.title}
            variants={cardMotion}
            className="pb-2"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <motion.span
                  animate={{ y: [0, -5, 0], scale: [1, 1.03, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className={`inline-flex h-[58px] w-[58px] items-center justify-center rounded-xl border shadow-[0_0_22px_rgba(47,121,255,0.2)] ${group.tone}`}
                >
                  <span className="text-[1.35rem]">{group.icon}</span>
                </motion.span>
                <h3 className="font-serif text-xl text-text">{group.title}</h3>
              </div>

              <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                {group.skills.length} Skills
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {group.skills.map((skill, index) => (
              <motion.span
                  key={skill.name}
                  animate={floatPatterns[index % floatPatterns.length]}
                  whileHover={{ scale: 1.08 }}
                  transition={{
                    duration: 4 + (index % 3) * 0.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.12,
                  }}
                  className="inline-flex flex-col items-center gap-2 px-2 py-1 font-mono text-[0.78rem] uppercase tracking-[0.08em] text-slate-200"
                >
                  <motion.span
                    aria-hidden="true"
                    animate={{ y: [0, -5, 0], rotate: [0, -3, 3, 0] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.12,
                    }}
                    className="inline-flex h-[58px] w-[58px] items-center justify-center text-[2rem] drop-shadow-[0_0_14px_rgba(111,179,255,0.45)]"
                  >
                    {skill.icon}
                  </motion.span>
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}