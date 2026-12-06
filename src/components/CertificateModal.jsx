import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Award, ShieldCheck, Clock, CircleAlert, CircleCheck, ExternalLink, Maximize2 } from 'lucide-react'
import { normalizeCertificateUrl } from '../api'

// mirrors original `ws`
function WhitePaperCert({ title, recipientName = '' }) {
  return (
    <div className="white-paper-cert-frame">
      <div className="white-cert-border-inner">
        <div className="white-cert-header"><div className="white-cert-seal"><Award size={18} className="white-cert-award-icon" /></div><span className="white-cert-badge-text">OFFICIAL ACCREDITATION</span></div>
        <div className="white-cert-body"><span className="white-cert-subtitle">CERTIFICATE OF ACHIEVEMENT</span><h4 className="white-cert-title">{title}</h4><p className="white-cert-recipient">PRESENTED TO <strong>{recipientName}</strong></p></div>
        <div className="white-cert-footer"><div className="white-cert-sig"><span className="sig-text">{recipientName}</span><span className="sig-line" /><span className="sig-sub">Authorized Signature</span></div><div className="white-cert-verified-stamp"><CircleCheck size={12} color="#10b981" /><span>VERIFIED</span></div></div>
      </div>
    </div>
  )
}

// mirrors original `Cs`
function PendingCert({ title }) {
  return (
    <div className="pending-cert-frame">
      <div className="pending-cert-inner">
        <div className="pending-badge-row"><Clock size={20} className="pending-clock-icon" /></div>
        <span className="pending-tag-text">ISSUANCE IN PROGRESS</span>
        <h4 className="pending-cert-title">{title}</h4>
        <p className="pending-cert-notice">Digital Credential Pending â€” Will be available in 1-2 business days.</p>
      </div>
    </div>
  )
}

// mirrors original `Es`
function ModalCertPaper({ title, recipientName = '' }) {
  return (
    <div className="modal-hd-cert-paper">
      <div className="modal-cert-gold-border">
        <div className="modal-cert-header-seal"><div className="modal-cert-gold-badge"><Award size={24} /></div><span className="modal-cert-accreditation-tag">VERIFIED OFFICIAL ACCREDITATION</span></div>
        <div className="modal-cert-main-body"><span className="modal-cert-subtitle">CERTIFICATE OF ACHIEVEMENT</span><h3 className="modal-cert-title">{title}</h3><p className="modal-cert-presented-line">PROUDLY PRESENTED TO</p><h2 className="modal-cert-recipient-name">{recipientName}</h2></div>
        <div className="modal-cert-footer-row"><div className="modal-cert-signature-box"><span className="modal-sig-handwriting">{recipientName}</span><span className="modal-sig-line" /><span className="modal-sig-label">Authorized Verification</span></div><div className="modal-cert-stamp-badge"><CircleCheck size={14} color="#10b981" /><span>AUTHENTIC CREDENTIAL</span></div></div>
      </div>
    </div>
  )
}

// mirrors original `Is`
export default function CertificateModal({ certificate, onClose, recipientName = '' }) {
  if (!certificate) return null
  const { title, certificateUrl } = certificate
  const normalized = normalizeCertificateUrl(certificateUrl)
  const pending = !certificateUrl

  return (
    <AnimatePresence>
      <motion.div className="cert-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div className="cert-modal-content" initial={{ scale: 0.9, opacity: 0, y: 15 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 15 }} transition={{ type: 'spring', stiffness: 320, damping: 26 }} onClick={(e) => e.stopPropagation()}>
          <button className="cert-modal-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
          <div className="cert-modal-header">
            <div className={`cert-modal-tag ${pending ? 'pending' : ''}`}>{pending ? <Clock size={13} /> : <ShieldCheck size={13} />}{pending ? 'CERTIFICATE ISSUANCE PENDING (1-2 DAYS)' : 'VERIFIED OFFICIAL CERTIFICATE'}</div>
            <h3 className="cert-modal-title">{title}</h3>
          </div>

          <div className="cert-modal-body">
            {normalized ? <img src={normalized} alt={title} className="cert-modal-image" onError={(e) => { e.target.style.display = 'none'; if (e.target.nextSibling) e.target.nextSibling.style.display = 'block' }} /> : null}
            <div className="cert-modal-paper-wrapper" style={{ display: normalized ? 'none' : 'block', width: '100%' }}>
              {pending ? (
                <div className="modal-pending-box">
                  <Clock size={36} className="modal-pending-clock" />
                  <h4 className="modal-pending-title">Certificate Issuance Pending</h4>
                  <p className="modal-pending-desc">The official digital certificate for <strong>"{title}"</strong> is currently being processed and verified. It will be available here within 1-2 business days.</p>
                  <div className="modal-pending-status-badge"><CircleAlert size={13} /><span>Status: Expected in 1-2 Days</span></div>
                </div>
              ) : <ModalCertPaper title={title} recipientName={recipientName} />}
            </div>
          </div>

          <div className="cert-modal-footer">
            {certificateUrl ? (
              <a href={certificateUrl} target="_blank" rel="noopener noreferrer" className="cert-modal-link-btn"><span>Open Original Credential Link</span><ExternalLink size={15} /></a>
            ) : (
              <div className="cert-pending-footer-btn"><Clock size={14} /><span>Verification Pending (Available in 1-2 Days)</span></div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// mirrors original `As`
export function CertificateCard({ achievement, onSelect, recipientName = '' }) {
  const { title, certificateUrl } = achievement
  const normalized = normalizeCertificateUrl(certificateUrl)
  const pending = !certificateUrl
  const [imgError, setImgError] = useState(false)

  return (
    <div className={`certificate-card-item ${pending ? 'is-pending-card' : ''}`} onClick={() => onSelect(achievement)}>
      <div className="cert-card-shine" />
      <div className="cert-preview-wrapper">
        {normalized && !imgError ? <img src={normalized} alt={title} className="cert-thumbnail-img" onError={() => setImgError(true)} /> : pending ? <PendingCert title={title} /> : <WhitePaperCert title={title} recipientName={recipientName} />}
        <div className="cert-preview-hover-overlay"><span className="cert-zoom-btn"><Maximize2 size={13} /> {pending ? 'View Status' : 'Verify Certificate'}</span></div>
      </div>
      <div className="cert-card-body">
        <div className={`cert-badge-tag ${pending ? 'pending' : ''}`}>{pending ? <Clock size={11} /> : <ShieldCheck size={11} />}{pending ? 'PENDING (1-2 DAYS)' : 'VERIFIED ACCREDITATION'}</div>
        <h3 className="cert-title">{title}</h3>
        <div className="cert-card-footer">{pending ? <span className="cert-pending-action-badge"><Clock size={12} /><span>Pending (1-2 Days)</span></span> : <span className="cert-view-btn"><span>Verify Certificate</span><ExternalLink size={12} /></span>}</div>
      </div>
    </div>
  )
}


