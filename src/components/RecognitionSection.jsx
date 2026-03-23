import { motion } from 'framer-motion'

const certifications = [
  {
    logo: '/cert-logos/oracle.svg',
    name: 'AI Foundations Associate',
    issuer: 'Oracle',
    date: 'Oct 2025',
    type: 'AI',
    credentialId: '54780D3E5B8F39A9CF7A66503A84CA5A09227260D237F4C8165E385C10CE68B8',
    verifyUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=54780D3E5B8F39A9CF7A66503A84CA5A09227260D237F4C8165E385C10CE68B8',
  },
  {
    logo: '/cert-logos/hackerrank.svg',
    name: 'Software Engineer Intern',
    issuer: 'HackerRank',
    date: 'Mar 22, 2026',
    type: 'Internship',
    credentialId: 'D830B6C54599',
    verifyUrl: '/certificates/hackerrank-intern.png',
  },
  {
    logo: '/cert-logos/house-of-edtech.svg',
    name: '30 Day Python Using AI',
    issuer: 'AI For Techies',
    date: 'Dec 29, 2025',
    type: 'Python + AI',
    credentialId: 'Verified',
    verifyUrl: '/certificates/ai-for-techies.png',
  },
  {
    logo: '/cert-logos/house-of-edtech.svg',
    name: 'Data Structures & Algorithms',
    issuer: 'CSE Pathshala',
    date: 'Jul 2025',
    type: 'DSA',
    credentialId: 'CP-20250607-RDASP-001',
    verifyUrl: '/certificates/cse-pathshala.jpg',
  },
  {
    logo: '/cert-logos/hackerrank.svg',
    name: 'Python (Basic)',
    issuer: 'HackerRank',
    date: 'Mar 17, 2026',
    type: 'Programming',
    credentialId: 'AB4A84A04511',
    verifyUrl: '/certificates/hackerrank-basic.png',
  },
  {
    logo: '/cert-logos/coursera.svg',
    name: 'Crash Course on Python',
    issuer: 'Google (Coursera)',
    date: 'Feb 13, 2024',
    type: 'Python',
    credentialId: 'KE7ZC52K297Y',
    verifyUrl: '/certificates/coursera-python.jpg',
  },
]

const achievements = [
  'Recognized as "Best Performer" during On-Site Engineer internship at Mantha Architects — September 2025',
  'Successfully earned the "Software Engineer Intern" professional certification from HackerRank — March 2026',
  'Achieved the "Python (Basic)" skill certification from HackerRank — March 2026',
  'Awarded certificate of excellence in online competitive programming challenges — November 2024',
  'Completed 100+ hours of hands-on ML and Data Science projects — July 2024',
  'Awarded first place in inter-college aptitude competition — January 2023',
]

const codingPlatforms = [
  {
    icon: '💻',
    platform: 'LeetCode',
    stat: '167 Solved (80E, 74M, 13H)',
    badge: 'Competitive Programmer',
  },
  {
    icon: '⚡',
    platform: 'HackerRank',
    stat: '5-Star Rating (3-Star Silver Medal)',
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
          className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {certifications.map((cert) => (
            <motion.article
              key={cert.name}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="recognition-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-sm transition-all hover:border-accent/40 hover:bg-slate-900/60"
            >
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/5 blur-2xl group-hover:bg-accent/10" />
              
              <div className="flex items-start justify-between gap-3 relative z-10">
                <img
                  src={cert.logo}
                  alt={`${cert.issuer} logo`}
                  className="h-10 w-24 rounded-md border border-white/5 bg-white/5 object-contain p-1.5"
                />
                <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent">
                  {cert.type}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-text relative z-10">{cert.name}</h3>
              <div className="mt-auto pt-4 relative z-10">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-accent/80">{cert.issuer}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">{cert.date}</p>
                </div>
                <p className="mt-2 break-words font-mono text-[0.62rem] uppercase tracking-[0.08em] text-blue-200/50">
                   {cert.credentialId}
                </p>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-accent/20 bg-accent/5 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-accent font-bold transition-all hover:bg-accent hover:text-slate-950"
                  >
                    View Certificate 
                    <span className="text-sm">↗</span>
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div id="achievements" className="mt-10 scroll-mt-24">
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
                    className="overflow-hidden rounded-2xl border border-white/10 bg-surface/70 p-5 shadow-inner"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl" aria-hidden="true">
                          {platform.icon}
                        </span>
                        <div>
                          <p className="font-serif text-lg text-text">{platform.platform}</p>
                          <p className="flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-accent/80">
                             {platform.stat}
                             {platform.platform === 'HackerRank' && (
                               <span className="inline-flex items-center text-slate-400 group-hover:text-slate-200" title="3-Star Silver Medal">
                                 🥈
                               </span>
                             )}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-muted">
                        {platform.badge}
                      </span>
                    </div>

                    {platform.platform === 'HackerRank' && (
                      <div className="mt-8 space-y-5">
                        <div className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent/60">
                          <span className="text-sm">🎗️</span>
                          My Badges
                        </div>
                        
                        <div className="flex flex-wrap justify-center gap-6 py-2">
                          {/* Silver Python Badge */}
                          <motion.div
                            initial={{ y: 0 }}
                            animate={{ y: [-5, 5, -5] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative flex h-32 w-28 items-center justify-center"
                          >
                            <svg viewBox="0 0 100 115.5" className="absolute inset-0 h-full w-full drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                              <path
                                d="M50 0 L100 28.87 L100 86.6 L50 115.47 L0 86.6 L0 28.87 Z"
                                fill="#f1f5f9"
                              />
                            </svg>
                            <div className="relative z-10 flex flex-col items-center text-[#27313c]">
                              <span className="mb-1 font-serif text-3xl font-black italic tracking-tighter">HR</span>
                              <span className="mt-1 font-sans text-[0.65rem] font-black uppercase tracking-[0.05em]">Python</span>
                              <div className="mt-0.5 flex gap-0.5 text-[#27313c]">
                                <span>★</span><span>★</span><span>★</span>
                              </div>
                            </div>
                          </motion.div>

                          {/* Bronze DSA Badge */}
                          <motion.div
                            initial={{ y: 0 }}
                            animate={{ y: [5, -5, 5] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="relative flex h-32 w-28 items-center justify-center"
                          >
                            <svg viewBox="0 0 100 115.5" className="absolute inset-0 h-full w-full drop-shadow-[0_0_15px_rgba(217,119,6,0.1)]">
                              <path
                                d="M50 0 L100 28.87 L100 86.6 L50 115.47 L0 86.6 L0 28.87 Z"
                                fill="#d97706"
                              />
                            </svg>
                            <div className="relative z-10 flex flex-col items-center text-white">
                              <span className="mb-1 font-serif text-3xl font-black italic tracking-tighter">HR</span>
                              <span className="mt-1 font-sans text-[0.65rem] font-black uppercase tracking-[0.05em] text-center px-2">DSA</span>
                              <div className="mt-0.5 flex gap-0.5 text-white">
                                <span>★</span><span>★</span><span>★</span>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    )}

                    {platform.platform === 'LeetCode' && (
                      <div className="mt-6 space-y-3.5">
                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[0.6rem] uppercase tracking-wider text-green-400/90">
                            <span>Easy Solved</span>
                            <span>80</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '45%' }}
                              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                              className="h-full bg-gradient-to-r from-green-500/50 to-green-400"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[0.6rem] uppercase tracking-wider text-yellow-400/90">
                            <span>Medium Solved</span>
                            <span>74</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '40%' }}
                              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                              className="h-full bg-gradient-to-r from-yellow-500/50 to-yellow-400"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between font-mono text-[0.6rem] uppercase tracking-wider text-red-400/90">
                            <span>Hard Solved</span>
                            <span>13</span>
                          </div>
                          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: '15%' }}
                              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                              className="h-full bg-gradient-to-r from-red-500/50 to-red-400"
                            />
                          </div>
                        </div>
                      </div>
                    )}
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
