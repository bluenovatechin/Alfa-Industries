import React, { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, X, ZoomIn, ShieldCheck } from 'lucide-react';
import { asset } from '../data/catalog';

const img = (c, small) => asset(`assets/certificates/${c.file}${small ? '-520' : ''}.webp`);
const pdf = (c) => asset(`assets/certificates/${c.file}.pdf`);

/** Full certificate on screen, with its details, the PDF and the issuer's check page */
export function CertificateViewer({ cert, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!cert) return undefined;
    const before = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      before?.focus?.();
    };
  }, [cert, onClose]);

  if (!cert) return null;
  return (
    <div className="cert-viewer" role="dialog" aria-modal="true" aria-labelledby="cert-viewer-title" onClick={onClose}>
      <div className="cert-viewer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cert-viewer-paper">
          <img src={img(cert)} alt={`${cert.name} certificate of Alfa Hardware Industries, ${cert.number}`} width="1240" height="1754" />
        </div>
        <div className="cert-viewer-info">
          <button ref={closeRef} type="button" className="cert-viewer-close" onClick={onClose} aria-label="Close certificate">
            <X size={20} />
          </button>
          <div className="eyebrow">Certificate</div>
          <h2 id="cert-viewer-title" className="cert-viewer-name">{cert.name}</h2>
          <p className="cert-viewer-title">{cert.title}</p>
          <dl className="cert-facts">
            <div><dt>Issued by</dt><dd>{cert.issuer}</dd></div>
            <div><dt>Certificate no.</dt><dd className="mono">{cert.number}</dd></div>
            <div><dt>Validity</dt><dd>{cert.validity}</dd></div>
            <div><dt>Covers</dt><dd>{cert.scope}</dd></div>
          </dl>
          <div className="cert-viewer-actions">
            <a href={pdf(cert)} target="_blank" rel="noreferrer" className="btn btn-brand">
              <Download size={16} /> Download PDF
            </a>
            <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              <ExternalLink size={16} /> Verify at {cert.verifyLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Certificates as framed sheets; clicking one opens it full size */
export function CertificateWall({ certs }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="cert-wall">
        {certs.map((c) => (
          <button key={c.id} type="button" className="cert-card" onClick={() => setOpen(c)} aria-label={`View ${c.name} certificate`}>
            <span className="cert-card-paper">
              <img src={img(c, true)} alt="" width="520" height="736" loading="lazy" decoding="async" />
              <span className="cert-card-zoom" aria-hidden="true"><ZoomIn size={18} /> View</span>
            </span>
            <span className="cert-card-body">
              <span className="cert-card-name">{c.name}</span>
              <span className="cert-card-title">{c.title}</span>
              <span className="cert-card-meta">{c.issuer}</span>
              <span className="cert-card-meta">{c.validity}</span>
            </span>
          </button>
        ))}
      </div>
      <CertificateViewer cert={open} onClose={() => setOpen(null)} />
    </>
  );
}

/** Compact strip on a range page: the certificates that name this range */
export function RangeCertificates({ certs, rangeName }) {
  const [open, setOpen] = useState(null);
  if (!certs.length) return null;
  return (
    <>
      {certs.map((c) => (
        <button key={c.id} type="button" className="cert-strip" onClick={() => setOpen(c)}>
          <span className="cert-strip-thumb">
            <img src={img(c, true)} alt="" width="520" height="736" loading="lazy" decoding="async" />
          </span>
          <span className="cert-strip-text">
            <span className="cert-strip-label"><ShieldCheck size={15} /> {c.name} tested</span>
            <span className="cert-strip-desc">{rangeName} · {c.title}</span>
          </span>
          <span className="cert-strip-cta">View certificate</span>
        </button>
      ))}
      <CertificateViewer cert={open} onClose={() => setOpen(null)} />
    </>
  );
}
