import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, X, ZoomIn, ShieldCheck } from 'lucide-react';
import { asset } from '../data/catalog';

const img = (c, small) => asset(`assets/certificates/${c.file}${small ? '-520' : ''}.webp`);
const pdf = (c) => asset(`assets/certificates/${c.file}.pdf`);

/** Full certificate on screen, with its details, the PDF and the issuer's check page */
export function CertificateViewer({ cert, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const pressedOutsideRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!cert || !dialog) return undefined;

    if (!dialog.open) {
      dialog.showModal();
    }
    dialog.scrollTop = 0;
    dialog.querySelectorAll('.cert-viewer-paper, .cert-viewer-info').forEach((el) => {
      el.scrollTop = 0;
    });
    closeRef.current?.focus({ preventScroll: true });

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const onPointerUp = (e) => {
      if (pressedOutsideRef.current && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    const onNativeClose = () => {
      dialog.returnValue = '';
      onCloseRef.current?.();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    dialog.addEventListener('close', onNativeClose);

    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
      dialog.removeEventListener('close', onNativeClose);
      if (dialog.open) dialog.close();
    };
  }, [cert]);

  if (!cert || typeof document === 'undefined') return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className="cert-viewer"
      aria-labelledby="cert-viewer-title"
    >
      <div className="cert-viewer-topbar">
        <span className="cert-viewer-topbar-label">{cert.name}</span>
        <button
          ref={closeRef}
          type="button"
          className="cert-viewer-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close certificate"
        >
          <X size={20} />
        </button>
      </div>

      <div className="cert-viewer-panel">
        <div className="cert-viewer-paper">
          <img
            src={img(cert)}
            alt={`${cert.name} certificate of Alfa Hardware Industries, ${cert.number}`}
            width="1240"
            height="1754"
            decoding="async"
          />
        </div>
        <div className="cert-viewer-info">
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
    </dialog>,
    document.body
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
