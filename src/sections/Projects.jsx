import { motion } from 'framer-motion'
import { ArrowUpRight, MapPinned, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { projects, profile } from '../data/portfolio'

export default function Projects() {
  return (
    <section className="section section-dark" id="projects">
      <div className="container">
        <SectionHeading eyebrow="SELECTED WORK" title="Ideas brought to life." description="A look at the work I have explored through technology, data and problem-solving." />
        <div className="project-list">
          {projects.map((project, index) => (
            <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="project-visual">
                <div className="project-visual-grid" />
                <div className="project-map-icon"><MapPinned size={72} strokeWidth={1} /></div>
                <span className="project-visual-label">DATA · LAND · INSIGHT</span>
              </div>
              <div className="project-info">
                <div className="project-meta"><span>{project.number} / FEATURED PROJECT</span><span className="project-status"><Sparkles size={13} /> {project.status}</span></div>
                <h3>{project.title}</h3>
                <p className="project-type">{project.type}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16} /></a>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="more-work"><span>MORE PROJECTS ARE IN THE WORKS.</span><a href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  )
}
