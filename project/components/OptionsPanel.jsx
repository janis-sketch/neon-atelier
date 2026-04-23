/* OptionsPanel — the right-side step-by-step configuration panel */

const { useState: usePanelState, useRef: usePanelRef } = React;

function OptionsPanel({ state, setters }) {
  const Icon = window.ConfigIcon;
  const price = window.calcPrice({
    size: state.size, color: state.color, shape: state.shape,
    power: state.power, letters: state.text.length, font: state.font
  });
  const basePrice = Math.round(price / 0.75);

  return (
    <aside style={{
      width: 420, flexShrink: 0,
      background: 'var(--surface)',
      borderLeft: '1px solid var(--line)',
      display: 'flex', flexDirection: 'column',
      maxHeight: '100vh',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 24px 16px', borderBottom: '1px solid var(--line)',
      }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Neon Sign laten maken</h2>
        <a href="#" style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>Scrollen ↓</a>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px 100px' }}>
        <Step n={1} title="TYPE EEN TEKST">
          <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5 }}>
            Maak in een paar eenvoudige stappen je eigen prachtige custom Neon-sign op maat.
          </p>
          <TextEditor state={state} setters={setters} />
        </Step>

        <Step n={2} title="SELECTEER LETTERTYPE">
          <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--text-3)', lineHeight: 1.5 }}>
            Kies uit meer dan 40 lettertypes. Prijzen kunnen variëren afhankelijk van de benodigde hoeveelheid LED-neon.
          </p>
          <FontGrid state={state} setters={setters} />
        </Step>

        <Step n={3} title="SELECTEER KLEUR">
          <ColorGrid state={state} setters={setters} />
        </Step>

        <Step n={4} title="SELECTEER FORMAAT">
          <SizeGrid state={state} setters={setters} />
        </Step>

        <Step n={5} title="ACHTERGROND">
          <ShapeGrid state={state} setters={setters} />
        </Step>

        <Step n={6} title="VOEDING & DIMMER">
          <PowerGrid state={state} setters={setters} />
        </Step>
      </div>

      {/* Sticky price + CTA */}
      <div style={{
        borderTop: '1px solid var(--line)',
        padding: '16px 24px',
        background: 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'color-mix(in oklab, var(--accent) 18%, transparent)', padding: '4px 8px', borderRadius: 4 }}>
            25% KORTING
          </span>
          <span style={{ fontSize: 13, color: 'var(--text-3)', textDecoration: 'line-through' }}>
            € {basePrice.toFixed(2).replace('.', ',')}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em' }}>
            € {price.toFixed(2).replace('.', ',')}
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>exclusief BTW</span>
        </div>
        <button className="pill-btn" style={{ width: '100%', padding: '16px', fontSize: 14, letterSpacing: '.06em' }}
          onClick={() => { window.location.href = 'checkout.html'; }}>
          VOLTOOI MIJN ONTWERP
        </button>
        <p style={{ margin: '10px 0 0', textAlign: 'center', fontSize: 11, color: 'var(--text-3)' }}>
          Gratis afstandsbediening & Dimmer bij elke Neon Sign
        </p>
      </div>
    </aside>
  );
}

function Step({ n, title, children }) {
  return (
    <section style={{ marginBottom: 28 }}>
      <h3 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, letterSpacing: '.08em', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-ink)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 800,
        }}>{n}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function TextEditor({ state, setters }) {
  const { text, align } = state;
  const Icon = window.ConfigIcon;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px', gap: 10 }}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 10,
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <textarea
          value={text}
          onChange={e => setters.setText(e.target.value.slice(0, 60))}
          placeholder="Your text"
          rows={3}
          style={{
            flex: 1, border: 'none', outline: 'none', resize: 'none',
            background: 'transparent', color: 'var(--text)', padding: '14px',
            fontSize: 15, fontFamily: 'var(--font-ui)', lineHeight: 1.3,
          }}
        />
        <div style={{ display: 'flex', borderTop: '1px solid var(--line)' }}>
          {[
            ['align-left', 'left'],
            ['align-center', 'center'],
            ['align-right', 'right'],
          ].map(([icon, v]) => (
            <button key={v} onClick={() => setters.setAlign(v)} style={{
              flex: 1, padding: '10px', background: align === v ? 'var(--card-2)' : 'transparent',
              color: align === v ? 'var(--text)' : 'var(--text-3)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name={icon} size={16} />
            </button>
          ))}
        </div>
      </div>
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--line)', borderRadius: 10,
        padding: 12, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center', alignItems: 'center', textAlign: 'center',
      }}>
        <div style={{ fontSize: 11, color: 'var(--text-2)', lineHeight: 1.3 }}>
          Of jouw eigen logo?
        </div>
        <button className="pill-btn" style={{ width: '100%', padding: '8px 10px', fontSize: 11 }}>
          Offerte aanvragen
        </button>
      </div>
    </div>
  );
}

function FontGrid({ state, setters }) {
  return (
    <div style={{
      maxHeight: 240, overflowY: 'auto',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6,
      paddingRight: 4,
    }}>
      {window.NEON_FONTS.map(f => {
        const active = f.id === state.font;
        return (
          <button key={f.id} onClick={() => setters.setFont(f.id)} style={{
            aspectRatio: '1.4 / 1',
            background: active ? 'var(--card-2)' : 'var(--card)',
            border: active ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            borderRadius: 8, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 4, color: 'var(--text)',
            fontFamily: f.family, fontSize: 15, lineHeight: 1,
            fontStyle: f.italic ? 'italic' : 'normal',
            transition: 'all .15s',
            overflow: 'hidden', whiteSpace: 'nowrap',
          }} title={f.name}>
            {f.name}
          </button>
        );
      })}
    </div>
  );
}

function ColorGrid({ state, setters }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
      {window.NEON_COLORS.map(c => {
        const active = c.id === state.color;
        const bg = c.multi ? 'conic-gradient(from 180deg, #ff2d6f, #ffaa00, #30ff7d, #5cd1ff, #a24bff, #ff2d6f)' : c.core;
        return (
          <div key={c.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <button onClick={() => setters.setColor(c.id)} style={{
              width: '100%', aspectRatio: '1', borderRadius: 10,
              border: active ? '2px solid var(--accent)' : '1px solid var(--line)',
              background: bg, padding: 0, cursor: 'pointer', position: 'relative',
              boxShadow: active ? `0 0 0 3px color-mix(in oklab, var(--accent) 20%, transparent)` : 'none',
            }} title={c.label}>
              {active && <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontSize: 12 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6"/></svg>
              </span>}
            </button>
            <div style={{ fontSize: 9, color: 'var(--text-3)', textAlign: 'center', lineHeight: 1.1 }}>
              {c.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SizeGrid({ state, setters }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
      {window.NEON_SIZES.map(s => {
        const active = s.id === state.size;
        return (
          <button key={s.id} onClick={() => setters.setSize(s.id)} style={{
            padding: '12px 8px',
            background: active ? 'var(--card-2)' : 'var(--card)',
            border: active ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            borderRadius: 10, cursor: 'pointer',
            color: 'var(--text)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{s.label}</span>
            <span style={{ fontSize: 10, color: 'var(--text-3)' }}>{s.width} cm breed</span>
          </button>
        );
      })}
    </div>
  );
}

function ShapeGrid({ state, setters }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
      {window.NEON_SHAPES.map(s => {
        const active = s.id === state.shape;
        return (
          <button key={s.id} onClick={() => setters.setShape(s.id)} style={{
            padding: '10px 4px',
            background: active ? 'var(--card-2)' : 'var(--card)',
            border: active ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            borderRadius: 10, cursor: 'pointer', color: 'var(--text)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          }} title={s.desc}>
            <ShapeGlyph id={s.id} />
            <span style={{ fontSize: 10, fontWeight: 600 }}>{s.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function ShapeGlyph({ id }) {
  const common = { width: 28, height: 20, stroke: 'currentColor', fill: 'none', strokeWidth: 1.5 };
  if (id === 'cut') return <svg {...common} viewBox="0 0 28 20"><path d="M3 12 Q 6 4, 10 8 T 18 10 T 26 6" /></svg>;
  if (id === 'rect') return <svg {...common} viewBox="0 0 28 20"><rect x="3" y="4" width="22" height="12" rx="1" /></svg>;
  if (id === 'rounded') return <svg {...common} viewBox="0 0 28 20"><rect x="3" y="4" width="22" height="12" rx="4" /></svg>;
  if (id === 'circle') return <svg {...common} viewBox="0 0 28 20"><ellipse cx="14" cy="10" rx="11" ry="7" /></svg>;
  if (id === 'cloud') return <svg {...common} viewBox="0 0 28 20"><path d="M6 14 Q 2 12, 5 9 Q 4 5, 9 6 Q 10 2, 15 4 Q 20 2, 21 7 Q 26 7, 24 12 Q 26 16, 20 15 Q 14 18, 10 15 Q 5 17, 6 14 Z" /></svg>;
  return null;
}

function PowerGrid({ state, setters }) {
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      {window.NEON_POWER.map(p => {
        const active = p.id === state.power;
        return (
          <button key={p.id} onClick={() => setters.setPower(p.id)} style={{
            padding: '10px 14px', textAlign: 'left',
            background: active ? 'var(--card-2)' : 'var(--card)',
            border: active ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            borderRadius: 10, cursor: 'pointer', color: 'var(--text)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10,
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{p.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{p.desc}</div>
            </div>
            {p.price > 0 && <div style={{ fontSize: 11, color: 'var(--text-2)', whiteSpace: 'nowrap' }}>+ €{p.price}</div>}
          </button>
        );
      })}
    </div>
  );
}

window.OptionsPanel = OptionsPanel;
