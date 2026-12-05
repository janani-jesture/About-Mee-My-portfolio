import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/portfolio'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section section-dark" id="contact">
      <div className="container">
        <SectionHeading eyebrow="LET'S CONNECT" title="Have an idea? Let's talk." description="I welcome conversations about learning, collaboration, projects and opportunities." />
        <div className="contact-layout">
          <div className="contact-copy">
            <h3>Good things happen when curious minds connect.</h3>
            <p>Whether you would like to discuss a project, share an opportunity or simply connect, feel free to reach out.</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}><span><Mail size={18} /></span><div><small>EMAIL</small><strong>{profile.email}</strong></div><ArrowUpRight size={16} /></a>
            <a className="contact-detail" href={`tel:${profile.phone.replaceAll(' ', '')}`}><span><Phone size={18} /></span><div><small>PHONE</small><strong>{profile.phone}</strong></div><ArrowUpRight size={16} /></a>
            <div className="contact-detail"><span><MapPin size={18} /></span><div><small>LOCATION</small><strong>{profile.location}</strong></div></div>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            </div>
          </div>
          <motion.form className="contact-form" onSubmit={submit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3>Send a message</h3>
            <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" /></label>
            <label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me what you have in mind..." /></label>
            <button className="button button-primary form-submit" type="submit">Send message <Send size={16} /></button>
            <small className="form-note">This opens your email app with the message ready to send.</small>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
