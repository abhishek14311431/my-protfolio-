import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

const projects = [
  {
    number: '01',
    date: 'Jan 2026',
    title: 'AI-Driven Continuous Behavioral Authentication',
    description:
      'Behavioral biometrics system for continuous identity verification using live interaction telemetry. Real-time cursor and keyboard dynamics analyze user patterns.',
    image: 'https://images.unsplash.com/photo-1555097462-c2dfc014620d?w=800&h=400&fit=crop',
    highlights: [
      'Real-time cursor/keyboard data modeling',
      'Random Forest classifier with 92-97% accuracy',
      '2-6 second unauthorized access detection',
    ],
    tags: ['Python', 'Scikit-learn', 'Random Forest', 'Behavioral Auth'],
    accuracy: '92-97%',
    githubUrl: 'https://github.com/abhishek14311431/AI-Driven-Continuous-Behavioral-Authentication-System',
  },
  {
    number: '02',
    date: 'Oct 2025',
    title: 'AI-Driven Construction Cost Estimation',
    description:
      'Predictive estimation platform delivering explainable cost forecasts using machine learning across multiple project tiers with XAI integration.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop',
    highlights: [
      'Tier-based pricing (Basic/Classic/Premium/Luxury)',
      'XAI layer for transparent cost justification',
      'Automated PDF report generation',
    ],
    tags: ['Python', 'FastAPI', 'React', 'XAI'],
    accuracy: 'R² 0.92',
    githubUrl: 'https://github.com/abhishek14311431/AI-DRIVEN-CONSTRUCTION-COST-ESTIMATION',
  },
  {
    number: '03',
    date: 'Aug 2025',
    title: 'Air & Water Quality Monitoring Dashboard',
    description:
      'Real-time environmental monitoring platform with live sensor integration, anomaly detection, and alert systems for air and water quality metrics.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=400&fit=crop',
    highlights: [
      'Integrated AQI, PM2.5, pH, and turbidity tracking',
      'Real-time alert pipeline for threshold breaches',
      'Node-level diagnostics and health monitoring',
    ],
    tags: ['IoT', 'Data Visualization', 'Analytics', 'Real-Time'],
    accuracy: 'Live Alerts',
    githubUrl: 'https://github.com/abhishek14311431/Air-and-Water-Quality-monitoring',
  },
  {
    number: '04',
    date: 'Jun 2025',
    title: 'Enterprise RFQ Management System',
    description:
      'Comprehensive Request for Quotation platform enabling seamless vendor management, automated quotation workflows, and procurement visibility.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop',
    highlights: [
      'End-to-end vendor quote lifecycle management',
      'Structured procurement workflow automation',
      'Executive-ready dashboard and reporting',
    ],
    tags: ['React', 'RFQ', 'Procurement', 'Dashboard'],
    accuracy: 'Enterprise Ready',
    githubUrl: 'https://github.com/abhishek14311431/BRISTISH-ACTION-RFQ-SYSTEM',
  },
  {
    number: '05',
    date: 'May 2025',
    title: 'Full-Stack Ecommerce Platform',
    description:
      'Modern ecommerce marketplace with intuitive product discovery, dynamic catalog management, and optimized checkout flows for enterprise-level scale.',
    image: 'https://images.unsplash.com/photo-1555636222-cff2045dd1f7?w=800&h=400&fit=crop',
    highlights: [
      'Responsive storefront with advanced search',
      'Multi-tier product categorization and filtering',
      'Streamlined shopping and payment workflows',
    ],
    tags: ['React', 'Ecommerce', 'Full-Stack', 'UI/UX'],
    accuracy: 'Production Ready',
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
        className="mt-10 grid gap-6 md:grid-cols-3 lg:grid-cols-3"
      >
        {projects.slice(0, 3).map((project) => (
          <motion.div key={project.title} variants={cardVariants}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-2 md:place-items-center"
      >
        {projects.slice(3, 5).map((project) => (
          <motion.div key={project.title} variants={cardVariants} className="w-full">
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
