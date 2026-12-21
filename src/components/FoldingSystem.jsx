import React from 'react';
import { href } from '../lib/router';
import { getProducts, decode, productPath } from '../data/catalog';
import { FOLDING_SYSTEM as SYSTEM } from '../data/foldingSystem';

// Panel edges in the front view: start panel, then three folding panels
const EDGES = [52, 124, 222, 320, 418];
const FOLDING = [[124, 222], [222, 320], [320, 418]];

function HDim({ x1, x2, y, label }) {
  return (
    <g>
      <path className="fd-dim" d={`M${x1} ${y}H${x2}M${x1} ${y - 4}v8M${x2} ${y - 4}v8`} />
      <text x={(x1 + x2) / 2} y={y - 6} textAnchor="middle">{label}</text>
    </g>
  );
}

function VDim({ x, y1, y2, label, side = 'right', rotate = false }) {
  const mid = (y1 + y2) / 2;
  const tx = side === 'right' ? x + 6 : x - 6;
  return (
    <g>
      <path className="fd-dim" d={`M${x} ${y1}V${y2}M${x - 4} ${y1}h8M${x - 4} ${y2}h8`} />
      {rotate ? (
        <text transform={`translate(${x + 14} ${mid}) rotate(-90)`} textAnchor="middle">{label}</text>
      ) : (
        <text x={tx} y={mid + 4} textAnchor={side === 'right' ? 'start' : 'end'}>{label}</text>
      )}
    </g>
  );
}

function FrontView() {
  return (
    <svg viewBox="0 0 440 318" role="img" aria-label="Front view: top track AGSF-T-1 between two walls, wall hinge AGSF-01 on the start panel, hinges AGSF-02 between panels, roller AGSF-03 at the top and lock AGSF-04 at the bottom of each folding panel. Gaps are 4 mm.">
      <text x="140" y="14" textAnchor="middle">Tough ceiling</text>
      <text x="418" y="14" textAnchor="end">AGSF-T-1</text>
      <path className="fd-dim" d="M396 18v23" />
      <path className="fd-wall" d="M40 24H430V36H40zM40 36H50V300H40zM420 36H430V300H420z" />
      <path className="fd-metal" d="M50 41H420V46H50z" />
      <path className="fd-glass" d="M52 48H418V296H52z" />
      {EDGES.slice(1, 4).map((x) => <path key={x} className="fd-gap" d={`M${x} 48V296`} />)}
      {[74, 256].map((y) => (
        <g key={y} className="fd-metal">
          <path d={`M50 ${y}h9v14h-9z`} />
          {EDGES.slice(1, 4).map((x) => <path key={x} d={`M${x - 9} ${y}h18v14h-18z`} />)}
        </g>
      ))}
      {FOLDING.map(([a, b]) => {
        const c = (a + b) / 2;
        return (
          <g key={a} className="fd-metal">
            <path d={`M${c - 7} 46h14v20h-14zM${c - 7} 276h14v20h-14z`} />
          </g>
        );
      })}
      <text x="2" y="85">Wall</text>
      <path className="fd-dim" d="M34 81h5" />
      <text x="56" y="104">AGSF-01</text>
      <text x="130" y="104">AGSF-02</text>
      <text x="271" y="82" textAnchor="middle">AGSF-03</text>
      <text x="369" y="268" textAnchor="middle">AGSF-04</text>
      {[88, 173, 271, 369].map((x, i) => (
        <g key={x}>
          <path className="fd-dim" d={`M${EDGES[i]} 172H${EDGES[i + 1]}M${EDGES[i]} 168v8M${EDGES[i + 1]} 168v8`} />
          <text x={x} y="190" textAnchor="middle">{i === 0 ? 'Start' : 'Folding'}</text>
        </g>
      ))}
      <text x="235" y="160" textAnchor="middle" className="fd-on-glass">4 mm gap at every joint</text>
      <path className="fd-gap" d="M50 300H420" />
    </svg>
  );
}

function SectionView() {
  return (
    <svg viewBox="0 0 250 330" role="img" aria-label="Section, in mm: track 45 wide and 42 high, 10 between track and glass, 80 high clamps, glass 10 to 12 thick, 10 between glass and floor. Glass height is total height minus 62.">
      <path className="fd-dim" d="M20 30H236" />
      <HDim x1={52} x2={98} y={18} label="45" />
      <path className="fd-wall" d="M52 30H98V73H82V68H93V35H57V68H68V73H52z" />
      <path className="fd-metal" d="M64 42H86V62H64zM72 62H78V83H72z" />
      <path className="fd-glass" d="M70 83H80V304H70z" />
      <path className="fd-metal" d="M65 83H70V133H65zM80 83H85V133H80zM65 254H70V304H65zM80 254H85V304H80zM85 290H91V304H85zM86 304H89V314H86z" />
      <VDim x={48} y1={83} y2={133} label="80" side="left" />
      <VDim x={120} y1={30} y2={73} label="42" />
      <VDim x={120} y1={73} y2={83} label="10" />
      <VDim x={152} y1={30} y2={83} label="52" />
      <VDim x={120} y1={254} y2={304} label="80" />
      <VDim x={120} y1={304} y2={314} />
      <text x="120" y="327" textAnchor="middle">10</text>
      <path className="fd-dim" d="M91 195H82M66 195H58" />
      <text x="95" y="199">10–12</text>
      <VDim x={186} y1={83} y2={304} label="Glass = TH − 62" rotate />
      <VDim x={222} y1={30} y2={314} label="TH" rotate />
      <path className="fd-dim" d="M20 314H236" />
    </svg>
  );
}

function PlanView() {
  const y = 62;
  const zig = `M54 ${y}L82 20L138 104L194 20L250 104`;
  return (
    <svg viewBox="0 0 440 124" role="img" aria-label="Top view: the panels fold in a zigzag on both sides of the track, half outside and half inside.">
      <path className="fd-wall" d="M40 44H50V80H40zM420 44H430V80H420z" />
      <path className="fd-metal" d={`M50 ${y - 3}H420V${y + 3}H50z`} />
      <path className="fd-plan-edge" d={zig} />
      <path className="fd-plan" d={zig} />
      <g className="fd-metal">
        <circle cx="54" cy={y} r="4" />
        <circle cx="82" cy="20" r="4" />
        <circle cx="138" cy="104" r="4" />
        <circle cx="194" cy="20" r="4" />
        <circle cx="110" cy={y} r="4" />
        <circle cx="166" cy={y} r="4" />
        <circle cx="222" cy={y} r="4" />
      </g>
      <path className="fd-dim" d="M120 26h24m-6 -4l6 4l-6 4M232 26h24m-6 -4l6 4l-6 4" />
      <text x="330" y="48" textAnchor="middle">Outside</text>
      <text x="330" y="86" textAnchor="middle">Inside</text>
    </svg>
  );
}

export default function FoldingSystem({ openProduct }) {
  const parts = SYSTEM.parts.map((code) => getProducts().find((p) => p.code === code)).filter(Boolean);

  return (
    <section className="section section-tint" id="center-folding-system" aria-labelledby="folding-title">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="section-title" id="folding-title">{SYSTEM.title}</h2>
            <p className="section-lead">{SYSTEM.lead}</p>
          </div>
        </div>

        <div className="folding-drawings">
          <div className="folding-stack">
            <figure>
              <FrontView />
              <figcaption>Front view</figcaption>
            </figure>
            <figure>
              <PlanView />
              <figcaption>Top view, panels folding</figcaption>
            </figure>
          </div>
          <figure>
            <SectionView />
            <figcaption>Section (mm)</figcaption>
          </figure>
        </div>

        <div className="folding-data">
          <div>
            <h3 className="folding-heading">Panel sizes</h3>
            <dl className="spec-table">
              {SYSTEM.limits.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
              {SYSTEM.panels.map(([name, detail, width]) => (
                <div key={name}><dt>{name}</dt><dd>{width}<span className="folding-note">{detail}</span></dd></div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="folding-heading">Calculation of glass weight</h3>
            <table className="folding-table">
              <thead>
                <tr><th scope="col">Glass thickness</th><th scope="col">Approx. weight per sq. ft.</th></tr>
              </thead>
              <tbody>
                {SYSTEM.glassWeights.map(([t, w]) => (
                  <tr key={t}><td>{t}</td><td>{w}</td></tr>
                ))}
              </tbody>
            </table>

            <h3 className="folding-heading folding-heading-next">Features</h3>
            <ul className="feature-list">
              {SYSTEM.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="folding-heading">Parts in this system</h3>
            <ul className="folding-parts">
              {parts.map((p) => (
                <li key={p.code}>
                  <a
                    href={href(productPath(p))}
                    onClick={(e) => {
                      if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        openProduct(p.code);
                      }
                    }}
                  >
                    <span className="code">{p.code}</span> {decode(p.title)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
