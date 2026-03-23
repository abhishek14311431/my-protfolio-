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
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">01 / About Me</p>
                <h1 className="mt-4 font-['Space_Grotesk'] text-4xl leading-tight text-text sm:text-5xl">
                  Abhishek S
                </h1>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-blue-300">
                  CSE AI AND ML Specialization
                </p>

                <div className="mt-8 space-y-5 text-[0.825rem] leading-[1.7] text-muted sm:text-sm">
                  <p>
                    I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with a strong foundation in Python, C++, and Data Structures & Algorithms. I am passionate about problem-solving and continuously work towards building efficient and scalable solutions aligned with modern industry demands.
                  </p>
                  
                  <p>
                    My interests extend to backend development and ethical hacking, where I focus on strengthening system-level understanding and security awareness. I am particularly driven to create impactful technology solutions, especially those that can support visually impaired individuals and empower traditional sectors like handloom workers.
                  </p>

                  <p>
                    Alongside my technical journey, I also have experience as a teacher, which has enhanced my ability to simplify complex concepts and communicate ideas effectively. This combination of technical and teaching skills enables me to approach challenges with both clarity and depth.
                  </p>

                  <p>
                    I am committed to continuous learning and actively prepare for technical interviews, coding challenges, and real-world projects. My goal is to leverage my skills in Artificial Intelligence and software development to build innovative products and contribute meaningfully to the tech industry.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="flex items-center gap-2 rounded-lg border border-blue-400/30 bg-blue-500/10 px-5 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-blue-100 transition hover:bg-blue-500/20"
                  >
                    View Projects ↗
                  </a>
                  <a
                    href="#contact"
                    className="flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/5 px-5 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent transition hover:bg-accent hover:text-slate-950"
                  >
                    Connect ✉
                  </a>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 p-2 shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                  {showProfileImage ? (
                    <img
                      src="/profile.jpg"
                      alt="Portrait of Abhishek"
                      onError={() => setShowProfileImage(false)}
                      className="h-[480px] w-full rounded-xl object-cover object-top shadow-inner sm:h-[520px]"
                    />
                  ) : (
                    <div className="flex h-[480px] w-full items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 via-slate-800 to-slate-900 sm:h-[520px]">
                      <div className="text-center">
                        <p className="font-mono text-xs uppercase tracking-[0.12em] text-blue-200/80">📸 Photo Missing</p>
                      </div>
                    </div>
                  )}
                </div>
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
