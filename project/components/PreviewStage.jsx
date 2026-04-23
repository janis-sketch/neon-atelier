/* Configurator — main neon sign customization page
   Left: preview scene with neon sign
   Right: step-by-step options panel (text, font, color, size, shape, power, scene)
*/

const { useState, useEffect, useMemo, useRef } = React;

// ——— Tiny icon set
const Icon = ({ name, size = 16, stroke = 1.5 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'home':      return <svg {...common}><path d="M3 10l9-7 9 7"/><path d="M5 9v11h14V9"/></svg>;
    case 'power':     return <svg {...common}><path d="M12 2v10"/><path d="M5.64 6.64A9 9 0 1 0 18.36 6.64"/></svg>;
    case 'ruler':     return <svg {...common}><path d="M2 17L17 2l5 5L7 22z"/><path d="M6 13l1.5 1.5M10 9l1.5 1.5M14 5l1.5 1.5"/></svg>;
    case 'bolt':      return <svg {...common}><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>;
    case 'chev-down': return <svg {...common}><path d="M6 9l6 6 6-6"/></svg>;
    case 'chev-right':return <svg {...common}><path d="M9 6l6 6-6 6"/></svg>;
    case 'reset':     return <svg {...common}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/></svg>;
    case 'upload':    return <svg {...common}><path d="M12 3v14"/><path d="M5 10l7-7 7 7"/><path d="M5 21h14"/></svg>;
    case 'check':     return <svg {...common}><path d="M5 12l5 5L20 6"/></svg>;
    case 'plus':      return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case 'minus':     return <svg {...common}><path d="M5 12h14"/></svg>;
    case 'align-left':  return <svg {...common}><path d="M3 6h12M3 12h18M3 18h10"/></svg>;
    case 'align-center':return <svg {...common}><path d="M6 6h12M3 12h18M5 18h14"/></svg>;
    case 'align-right': return <svg {...common}><path d="M9 6h12M3 12h18M11 18h10"/></svg>;
    case 'cart':      return <svg {...common}><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 3h3l2.5 12h10L21 7H6"/></svg>;
    case 'sparkle':   return <svg {...common}><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>;
    default: return null;
  }
};

// ——— Top toolbar with scene controls
function SceneToolbar({ neonOn, setNeonOn, showMeasure, setShowMeasure, onReset }) {
  return (
    <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <a href="index.html" className="pill-btn" style={{ padding: '10px 16px', fontSize: 12, background: 'var(--accent)' }}>
        <Icon name="home" size={14} /> Homepagina
      </a>
      <div style={{ background: 'rgba(20,20,24,.78)', backdropFilter: 'blur(12px)', borderRadius: 12, border: '1px solid rgba(255,255,255,.08)', padding: 10, width: 170 }}>
        <ToggleRow label="Neon Effect" checked={neonOn} onChange={setNeonOn} />
        <ToggleRow label="Maat Helper" checked={showMeasure} onChange={setShowMeasure} />
        <button onClick={onReset} style={{ marginTop: 8, width: '100%', padding: '6px 10px', fontSize: 11, fontWeight: 600, background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,.15)', borderRadius: 8, cursor: 'pointer' }}>
          Reset
        </button>
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, color: '#e8e6e2', padding: '4px 0', cursor: 'pointer' }}>
      <span>{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: 32, height: 18, borderRadius: 999,
          background: checked ? 'var(--accent)' : 'rgba(255,255,255,.15)',
          border: 'none', position: 'relative', cursor: 'pointer', padding: 0,
          transition: 'background .2s',
        }}
      >
        <span style={{
          position: 'absolute', top: 2, left: checked ? 16 : 2,
          width: 14, height: 14, borderRadius: '50%', background: '#fff',
          transition: 'left .2s',
        }} />
      </button>
    </label>
  );
}

// ——— Preview stage: neon sign in a room
function PreviewStage({ state, setters }) {
  const { text, font, color, size, shape, scene, neonOn, showMeasure, align } = state;
  const { setNeonOn, setShowMeasure, onReset } = setters;

  const sceneObj = window.NEON_SCENES.find(s => s.id === scene) || window.NEON_SCENES[0];
  const sizeObj  = window.NEON_SIZES.find(s => s.id === size)   || window.NEON_SIZES[1];
  const colorObj = window.NEON_COLORS.find(c => c.id === color) || window.NEON_COLORS[0];

  // Calculate font size based on neon width
  const previewWidth = sizeObj.width;
  const neonFontSize = Math.round(previewWidth * 1.5); // will be scaled via container

  // approximate height (cm) from text line count
  const lines = text.split('\n').filter(Boolean);
  const previewHeight = Math.max(15, Math.min(60, lines.length * 20 + 10));

  const priceNum = window.calcPrice({ size, color, shape, power: state.power, letters: text.length, font });

  return (
    <div style={{ position: 'relative', flex: 1, minWidth: 0, background: '#0a0a0b', overflow: 'hidden' }}>
      {/* Background photo */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('${sceneObj.url}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(0.55) saturate(0.9)',
      }} />
      {/* Dark vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,.5) 90%)' }} />

      {/* Ambient color glow from neon */}
      {neonOn && (
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse 60% 40% at 50% 45%, rgba(${colorObj.rgb}, .22), transparent 65%)`,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
        }} />
      )}

      <SceneToolbar neonOn={neonOn} setNeonOn={setNeonOn} showMeasure={showMeasure} setShowMeasure={setShowMeasure} onReset={onReset} />

      {/* Top center hint */}
      <div style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', color: '#e8e6e2', fontSize: 12, background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(6px)', padding: '6px 14px', borderRadius: 999, border: '1px solid rgba(255,255,255,.1)' }}>
        Klik op een woord om het aan te passen
      </div>

      {/* Top right price */}
      <div style={{ position: 'absolute', top: 24, right: 24, color: '#fff', fontSize: 22, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,.6)' }}>
        € {priceNum.toFixed(2).replace('.', ',')}
      </div>

      {/* Neon placed centered-ish (like reference) */}
      <div style={{ position: 'absolute', left: '50%', top: '48%', transform: 'translate(-50%, -50%)', textAlign: align }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          {/* Backing shape (if not cut) */}
          {shape !== 'cut' && <BackingShape shape={shape} color={colorObj} on={neonOn} />}
          <NeonText text={text} color={color} font={font} size={Math.min(140, neonFontSize / 1.2)} glowIntensity={neonOn ? 1 : 0} on={neonOn} align={align} />

          {/* Measure overlays */}
          {showMeasure && (
            <>
              {/* Height on left */}
              <div style={{ position: 'absolute', left: -42, top: 0, bottom: 0, display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                <div style={{ width: 1, height: '100%', background: 'rgba(255,255,255,.4)' }} />
                <div style={{ position: 'absolute', top: -6, left: -4, width: 10, height: 1, background: 'rgba(255,255,255,.5)' }} />
                <div style={{ position: 'absolute', bottom: -6, left: -4, width: 10, height: 1, background: 'rgba(255,255,255,.5)' }} />
                <div style={{ position: 'absolute', left: -30, top: '50%', transform: 'translateY(-50%) rotate(-90deg)', color: '#fff', fontSize: 11, whiteSpace: 'nowrap', letterSpacing: '.05em' }}>
                  {previewHeight} cm
                </div>
              </div>
              {/* Width on bottom */}
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: -36, display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                <div style={{ height: 1, width: '100%', background: 'rgba(255,255,255,.4)' }} />
                <div style={{ position: 'absolute', left: 0, bottom: -4, width: 1, height: 10, background: 'rgba(255,255,255,.5)' }} />
                <div style={{ position: 'absolute', right: 0, bottom: -4, width: 1, height: 10, background: 'rgba(255,255,255,.5)' }} />
                <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: -22, color: '#fff', fontSize: 11, letterSpacing: '.05em', whiteSpace: 'nowrap' }}>
                  {previewWidth} cm
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom-left scene thumbnails */}
      <div style={{ position: 'absolute', left: 16, bottom: 16, display: 'flex', gap: 6, maxWidth: 'calc(60% - 32px)', overflowX: 'auto', paddingBottom: 4 }}>
        {window.NEON_SCENES.map(s => (
          <button key={s.id} onClick={() => setters.setScene(s.id)} style={{
            width: 90, height: 56, flexShrink: 0, borderRadius: 8,
            border: s.id === scene ? '2px solid var(--accent)' : '2px solid transparent',
            padding: 0, cursor: 'pointer', overflow: 'hidden', background: '#000',
            outline: 'none',
          }}>
            <img src={s.url} alt={s.label} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: s.id === scene ? 1 : 0.7 }} />
          </button>
        ))}
      </div>

      {/* Bottom-right CTAs */}
      <div style={{ position: 'absolute', right: 16, bottom: 16, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        <button className="pill-btn" style={{ fontSize: 12, padding: '10px 18px' }}>
          Offerte aanvragen voor dit ontwerp
        </button>
        <button className="pill-btn ghost" style={{ fontSize: 12, padding: '10px 18px', background: 'rgba(10,10,11,.6)', color: '#fff', borderColor: 'var(--accent)' }}>
          <Icon name="upload" size={12} /> Bestand of Logo uploaden
        </button>
      </div>
    </div>
  );
}

function BackingShape({ shape, color, on }) {
  const base = {
    position: 'absolute', inset: -16,
    background: 'rgba(10,10,11,.85)',
    border: '1px solid rgba(255,255,255,.06)',
    zIndex: -1,
    boxShadow: on ? `0 0 30px rgba(${color.rgb}, .25)` : 'none',
  };
  if (shape === 'rect')    return <div style={{ ...base, borderRadius: 4 }} />;
  if (shape === 'rounded') return <div style={{ ...base, borderRadius: 16 }} />;
  if (shape === 'circle')  return <div style={{ ...base, inset: -40, borderRadius: '50%' }} />;
  if (shape === 'cloud')   return <div style={{ ...base, inset: -32, borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }} />;
  return null;
}

window.PreviewStage = PreviewStage;
window.ConfigIcon = Icon;
