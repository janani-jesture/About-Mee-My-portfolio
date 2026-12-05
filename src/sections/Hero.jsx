import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <div className="availability"><span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Janani<br /><span>Palanivel.</span></h1>
          <h2>{profile.role}<span className="typing-cursor">|</span></h2>
          <p className="hero-description">{profile.headline} I am a final-year Computer Science Engineering student exploring Python, AI and Data Science.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={19} /></a>
            <span className="social-divider" />
            <span className="location"><MapPin size={15} /> Chennai, India</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.88, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-monogram"><span>J</span><i>.</i></div>
          <div className="floating-card card-code"><span className="card-dot" /> &lt;build /&gt;</div>
          <div className="floating-card card-label">LEARN <b>·</b> CREATE <b>·</b> GROW</div>
          <div className="hero-art-caption">CURIOUS MIND. CREATIVE BUILDER.</div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  )
}
