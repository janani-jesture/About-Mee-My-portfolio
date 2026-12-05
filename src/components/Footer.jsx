import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#home">JANANI<span>.</span></a>
        <p>Designed with intention. Built with curiosity.</p>
        <div className="footer-right">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Janani Palanivel. All rights reserved.</div>
    </footer>
  )
}
