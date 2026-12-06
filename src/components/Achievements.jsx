import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import CertificateModal, { CertificateCard } from './CertificateModal.jsx'

// mirrors original `Ds`
export default function Achievements({ profile }) {
  const [selected, setSelected] = useState(null)
  if (!profile || !profile.achievements || profile.achievements.length === 0) return null
  const { achievements } = profile
  const quad = [...achievements, ...achievements, ...achievements, ...achievements]

  return (
    <section className="section achievements-marquee-section" id="achievements">
      <div className="container-fluid">
        <motion.div className="achievements-header" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7 }}>
          <div className="achievements-tag-row"><span className="achievements-tag"><span className="tag-pulse-dot" />// CERTIFICATIONS &amp; CREDENTIALS</span></div>
          <h2 className="achievements-main-heading">ACHIEVEMENTS &amp; <span className="heading-accent">CERTIFICATES</span></h2>
          <p className="achievements-subheading">Verified digital certificates and technical accreditations. Click any card to preview credential status.</p>
        </motion.div>
        <div className="marquee-outer-container">
          <div className="marquee-fade-left" />
          <div className="marquee-fade-right" />
          <div className="marquee-track-right">
            {quad.map((a, i) => <CertificateCard key={`${a.id || i}-${i}`} achievement={a} onSelect={setSelected} recipientName={profile?.name} />)}
          </div>
        </div>
      </div>
      {selected && <CertificateModal certificate={selected} onClose={() => setSelected(null)} recipientName={profile?.name} />}
    </section>
  )
}

