import React from 'react';
import { href } from '../lib/router';

export default function PageHeader({ crumbs = [], eyebrow, title, lead, aside, range, visual, children }) {
  return (
    <section className="page-header" data-range={range}>
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <span>
            <a href={href('/')}>
              <span>Home</span>
            </a>
          </span>
          {crumbs.map((c, i) => (
            <React.Fragment key={c.label}>
              <span aria-hidden="true">/</span>
              <span>
                {c.path && i < crumbs.length - 1 ? (
                  <a href={href(c.path)}>
                    <span>{c.label}</span>
                  </a>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </span>
            </React.Fragment>
          ))}
        </nav>
        <div className="page-header-row">
          <div className="page-header-text">
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            <h1 className="page-title">{title}</h1>
            {lead && <p className="page-lead">{lead}</p>}
            {children}
          </div>
          {aside && <div className="page-header-aside">{aside}</div>}
        </div>
        {visual && (
          <span className="page-header-visual" aria-hidden="true">
            <img src={visual} alt="" width="450" height="311" decoding="async" />
          </span>
        )}
      </div>
    </section>
  );
}
