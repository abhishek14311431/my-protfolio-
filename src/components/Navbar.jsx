import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about')
  const items = useMemo(() => navItems, [])

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.2, 0.35, 0.5, 0.7],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [items])

  const handleNavClick = (event, id) => {
    event.preventDefault()
    const section = document.getElementById(id)

    if (!section) {
      return
    }

    const y = section.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top: y, behavior: 'smooth' })
    setActiveSection(id)
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
      className="nav-shell fixed inset-x-0 top-0 z-[9990]"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
        <a
          href="#about"
          onClick={(event) => handleNavClick(event, 'about')}
          className="font-serif text-base uppercase tracking-[0.12em] text-accent"
        >
          Abhishek, S
        </a>

        <div className="flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-muted">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-center gap-2">
              <a
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                className={`transition-colors hover:text-accent ${
                  activeSection === item.id ? 'text-accent' : 'text-muted'
                }`}
              >
                {item.label}
              </a>
              {index < items.length - 1 && <span className="text-muted/40">·</span>}
            </div>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
