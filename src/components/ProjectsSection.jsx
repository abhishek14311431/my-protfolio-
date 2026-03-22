import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

const projects = [
  {
    number: '01',
    date: 'Jan 2026',
    title: 'AI-Driven Continuous Behavioral Authentication',
    description:
      'Behavioral biometrics system for continuous identity verification using live interaction telemetry.',
    highlights: [
      'Real-time cursor/keyboard data modeling',
      'Random Forest classifier tuned for adaptive session trust',
      '2-6 second unauthorized access detection',
    ],
    tags: ['Python', 'Scikit-learn', 'Random Forest', 'Behavioral Biometrics', 'Real-Time Systems'],
    accuracy: '92-97%',
    githubUrl: 'https://github.com/abhishek14311431/AI-Driven-Continuous-Behavioral-Authentication-System',
  },
  {
    number: '02',
    date: 'Oct 2025',
    title: 'AI-Driven Construction Cost Estimation',
    description:
      'Predictive estimation platform that delivers explainable construction cost forecasts across project tiers.',
    highlights: [
      'Tier-based modeling (Basic/Classic/Premium/Luxury)',
      'XAI layer for transparent cost justification',
      'Automated PDF report generation for stakeholder-ready outputs',
    ],
    tags: ['Python', 'FastAPI', 'React', 'Random Forest', 'XAI'],
    accuracy: 'R² 0.92',
    githubUrl: 'https://github.com/abhishek14311431/AI-DRIVEN-CONSTRUCTION-COST-ESTIMATION',
  },
  {
    number: '03',
    date: 'Aug 2025',
    title: 'Air and Water Quality Monitoring Dashboard',
    description:
      'Monitoring platform for environmental metrics with live sensor status and trend visualization.',
    highlights: [
      'Integrated AQI, PM2.5, pH, and turbidity streams',
      'Alert pipeline for threshold and anomaly breaches',
      'Node-level diagnostics for latency and device health',
    ],
    tags: ['IoT', 'Data Visualization', 'Monitoring', 'Analytics'],
    accuracy: 'Live Alerts',
    githubUrl: 'https://github.com/abhishek14311431/Air-and-Water-Quality-monitoring',
  },
  {
    number: '04',
    date: 'Jun 2025',
    title: 'British Action RFQ System',
    description:
      'Enterprise-focused RFQ management platform for vendor quotation tracking, status handling, and workflow visibility.',
    highlights: [
      'Vendor quote lifecycle handling with clear status flow',
      'Structured procurement workflow and dashboard views',
      'Built for business-grade request and quotation operations',
    ],
    tags: ['React', 'RFQ', 'Procurement', 'Dashboard'],
    accuracy: 'Workflow Ready',
    githubUrl: 'https://github.com/abhishek14311431/BRISTISH-ACTION-RFQ-SYSTEM',
  },
  {
    number: '05',
    date: 'May 2025',
    title: 'Ecommerce Platform',
    description:
      'End-to-end ecommerce project focused on product discovery, catalog handling, and user purchase flows.',
    highlights: [
      'Modern storefront and browsing experience',
      'Category and product-level organization for scale',
      'Core shopping flow implementation for practical usability',
    ],
    tags: ['Ecommerce', 'React', 'Frontend', 'Product UI'],
    accuracy: 'Production Style',
    githubUrl: 'https://github.com/abhishek14311431/ecommerce-platfrom-',
  },
]

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="mt-20 scroll-mt-24">
      <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-accent">02 / Projects</p>
      <h2 className="mt-3 font-serif text-4xl text-text sm:text-5xl">What I&apos;ve Built</h2>

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-10 grid gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.div key={project.title} variants={cardVariants}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
