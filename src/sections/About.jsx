import { motion } from 'framer-motion'
import { Code2, Lightbulb, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { profile, education } from '../data/portfolio'

const values = [
  { icon: Code2, title: 'Build with purpose', text: 'Turn concepts into practical, thoughtful digital experiences.' },
  { icon: Lightbulb, title: 'Stay curious', text: 'Explore emerging technologies and keep learning through practice.' },
  { icon: Target, title: 'Keep improving', text: 'Approach challenges with patience, focus and a growth mindset.' },
]

export default function About() {
  return (
    <section className="section section-dark" id="about">
      <div className="container">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity is where it begins." description="A learner, a problem-solver and an aspiring developer building skills one project at a time." />
        <div className="about-layout">
          <motion.div className="about-copy" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="large-copy">{profile.summary}</p>
            <p>{profile.about}</p>
            <div className="education-mini">
              <span className="mini-icon"><Code2 size={20} /></span>
              <div><strong>{education.degree}</strong><small>{education.institution} · {education.period}</small></div>
            </div>
          </motion.div>
          <div className="value-list">
            {values.map(({ icon: Icon, title, text }, index) => (
              <motion.article className="value-card" key={title} initial={{ opacity: 0, x: 22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <span className="value-icon"><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
                <span className="value-index">0{index + 1}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
