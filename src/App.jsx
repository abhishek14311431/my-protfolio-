import { useState } from 'react'
import { motion } from 'framer-motion'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import ExperienceSection from './components/ExperienceSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ParticleStarField from './components/ParticleStarField'
import ProjectsSection from './components/ProjectsSection'
import RecognitionSection from './components/RecognitionSection'
import SkillsSection from './components/SkillsSection'

export default function App() {
  const [showProfileImage, setShowProfileImage] = useState(true)

  return (
    <>
      <ParticleStarField />
      <Navbar />

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-14 pt-28 sm:px-10 sm:pt-32 lg:px-14">
        <section id="about" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-950/60 p-6 sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">01 / About</p>
                <h1 className="mt-4 font-['Space_Grotesk'] text-4xl leading-tight text-text sm:text-5xl">
                  Abhishek S
                </h1>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-blue-300">
                  AI Engineer • Full-Stack Developer
                </p>

                <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  I design and deploy production-grade AI systems with emphasis on reliability, scalability, and user experience. 
                  From behavioral authentication models to predictive analytics, I bridge the gap between cutting-edge ML research and real-world applications.
                </p>

                <div className="mt-7 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-blue-300">✦</span>
                    Expertise in ML pipelines, data engineering, and full-stack delivery
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-blue-300">✦</span>
                    Python, React, FastAPI, TensorFlow/PyTorch, SQL & NoSQL
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-blue-300">✦</span>
                    Built systems handling 10K+ daily transactions with 99.5% uptime
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  <article className="group rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 transition hover:border-blue-400/30 hover:bg-slate-950/70">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">Experience</p>
                    <p className="mt-2 text-lg font-semibold text-text">2+ Years</p>
                    <p className="text-xs text-muted">In AI/ML Engineering</p>
                  </article>
                  <article className="group rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 transition hover:border-cyan-400/30 hover:bg-slate-950/70">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">Projects</p>
                    <p className="mt-2 text-lg font-semibold text-text">12+</p>
                    <p className="text-xs text-muted">ML & Full-stack Apps</p>
                  </article>
                  <article className="group rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 transition hover:border-purple-400/30 hover:bg-slate-950/70">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">Passion</p>
                    <p className="mt-2 text-lg font-semibold text-text">Innovation</p>
                    <p className="text-xs text-muted">Building AI Solutions</p>
                  </article>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="rounded-lg border border-blue-300/40 bg-blue-500/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-blue-100 transition hover:bg-blue-500/25 hover:border-blue-300/60"
                  >
                    Explore Projects
                  </a>
                  <a
                    href="#contact"
                    className="rounded-lg border border-cyan-300/40 bg-cyan-400/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-cyan-100 transition hover:bg-cyan-400/25 hover:border-cyan-300/60"
                  >
                    Get In Touch
                  </a>
                  <a
                    href="#skills"
                    className="rounded-lg border border-purple-300/40 bg-purple-400/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-purple-100 transition hover:bg-purple-400/25 hover:border-purple-300/60"
                  >
                    View Skills
                  </a>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                  {showProfileImage ? (
                    <img
                      src="/profile.jpg"
                      alt="Portrait of Abhishek"
                      onError={() => setShowProfileImage(false)}
                      className="h-[380px] w-full rounded-xl object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-[380px] w-full items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 via-slate-800 to-slate-900">
                      <div className="text-center">
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-blue-200/80">📸 Add Your Photo</p>
                        <p className="mt-2 text-sm text-slate-300">Place image at public/profile.jpg</p>
                      </div>
                    </div>
                  )}
                </div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-4 -left-3 rounded-lg border border-white/15 bg-slate-950/95 px-3 py-2 backdrop-blur"
                >
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-blue-100/80">Open to Opportunities</p>
                  <p className="mt-1 text-sm font-medium text-text">ML Engineer • AI Engineer</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <RecognitionSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
