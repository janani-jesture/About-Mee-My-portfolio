import { motion } from 'framer-motion'
import { Braces, Database, Globe2, BrainCircuit, GitBranch } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { skills } from '../data/portfolio'

const groups = [
  { name: 'Programming', icon: Braces, items: skills.filter(s => s.category === 'Programming') },
  { name: 'Web development', icon: Globe2, items: skills.filter(s => s.category === 'Web') },
  { name: 'Databases', icon: Database, items: skills.filter(s => s.category === 'Database') },
  { name: 'Areas of interest', icon: BrainCircuit, items: skills.filter(s => s.category === 'Areas of interest') },
  { name: 'Tools & platforms', icon: GitBranch, items: skills.filter(s => s.category === 'Tools & platforms') },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading eyebrow="MY TOOLKIT" title="Skills in progress. Mindset in motion." description="Technologies and areas I am learning, practising and building with." />
        <div className="skill-groups">
          {groups.map(({ name, icon: Icon, items }, index) => (
            <motion.article className="skill-group" key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <div className="skill-group-title"><span><Icon size={19} /></span><h3>{name}</h3></div>
              <div className="skill-tags">{items.map(skill => <span className="skill-tag" key={skill.name}>{skill.name}</span>)}</div>
            </motion.article>
          ))}
        </div>
        <p className="skill-note">I value strong fundamentals and continuous improvement over simply collecting tools.</p>
      </div>
    </section>
  )
}
