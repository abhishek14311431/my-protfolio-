import { motion } from 'framer-motion'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/abhishek14311431' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhishek-s-yadav1825' },
  { label: 'Phone', href: 'tel:+918867142526', displayText: '+91-8867142526' },
]

const headingVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function ContactSection() {
  const heading1 = "Let's Build"
  const heading2 = "Something."

  return (
    <section
      id="contact"
      className="relative mt-32 scroll-mt-24 py-16"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 50%, rgba(184, 255, 60, 0.04), rgba(184, 255, 60, 0) 55%)',
      }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center sm:px-10 lg:px-14">
        <motion.div variants={headingVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
          <h2 className="font-serif text-text" style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 1.1 }}>
            <motion.span className="inline-block">
              {heading1.split('').map((char, i) => (
                <motion.span key={`h1-${i}`} variants={letterVariants}>
                  {char}
                </motion.span>
              ))}
            </motion.span>
            <br />
            <motion.span className="italic text-accent">
              {heading2.split('').map((char, i) => (
                <motion.span key={`h2-${i}`} variants={letterVariants}>
                  {char}
                </motion.span>
              ))}
            </motion.span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted"
        >
          Open to internships, collabs, and full-time roles.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          data-cursor-grow
          href="mailto:abhishekyadavv4567@gmail.com"
          className="contact-email mt-10 text-lg font-semibold text-text underline underline-offset-4 transition-colors hover:text-accent sm:text-2xl"
        >
          abhishekyadavv4567@gmail.com
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              data-cursor-grow
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="social-pill rounded-full border border-white/30 px-5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-text transition-all hover:border-accent hover:text-accent"
            >
              {link.displayText || link.label}
            </a>
          ))}
          <a
            data-cursor-grow
            href="/resume.png"
            target="_blank"
            rel="noreferrer"
            className="social-pill rounded-full border border-accent/60 bg-accent/5 px-5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent font-medium shadow-[0_0_15px_rgba(184,255,60,0.15)] transition-all hover:bg-accent hover:text-slate-950 hover:shadow-[0_0_20px_rgba(184,255,60,0.3)]"
          >
            View Resume
          </a>
          <a
            data-cursor-grow
            href="/resume.png"
            download="Abhishek_S_Resume.png"
            className="social-pill rounded-full border border-accent/60 bg-accent/5 px-5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent font-medium shadow-[0_0_15px_rgba(184,255,60,0.15)] transition-all hover:bg-accent hover:text-slate-950 hover:shadow-[0_0_20px_rgba(184,255,60,0.3)]"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}
