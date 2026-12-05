import { GraduationCap, CalendarDays, MapPin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { education, profile } from '../data/portfolio'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading eyebrow="THE FOUNDATION" title="Learning today. Building tomorrow." description="The academic foundation behind my journey in technology." />
        <div className="education-card">
          <div className="education-symbol"><GraduationCap size={34} /></div>
          <div className="education-details">
            <span className="eyebrow">2023 — 2027</span>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <div className="education-facts">
              <span><CalendarDays size={15} /> {education.status}</span>
              <span><MapPin size={15} /> {profile.location}</span>
            </div>
          </div>
          <span className="education-year">2027</span>
        </div>
      </div>
    </section>
  )
}
