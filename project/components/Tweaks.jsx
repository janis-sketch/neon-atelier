/* Tweaks — floating panel controllable via the host toolbar */
const { useState: useTweakState, useEffect: useTweakEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#ff2d6f",
  "theme": "dark",
  "uiFont": "Manrope",
  "glow": 1,
  "density": "comfortable"
}/*EDITMODE-END*/;

const ACCENTS = [
  { id: '#ff2d6f', label: 'Hot Pink' },
  { id: '#ff6a1a', label: 'Orange' },
  { id: '#30d978', label: 'Mint' },
  { id: '#5cd1ff', label: 'Ice' },
  { id: '#a24bff', label: 'Violet' },
  { id: '#fff23a', label: 'Yellow' },
];

const UI_FONTS = ['Manrope', 'Space Grotesk', 'Inter', 'Georgia'];

function applyTweaks(t) {
  const r = document.documentElement;
  r.style.setProperty('--accent', t.accent);
  r.setAttribute('data-theme', t.theme);
  r.style.setProperty('--font-ui', `'${t.uiFont}', system-ui, sans-serif`);
  r.style.setProperty('--glow', t.glow);
  r.style.setProperty('--density', t.density);
}

function Tweaks() {
  const [open, setOpen] = useTweakState(false);
  const [t, setT]       = useTweakState(TWEAK_DEFAULTS);

  useTweakEffect(() => {
    applyTweaks(t);
  }, [t]);

  useTweakEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const update = (patch) => {
    const next = { ...t, ...patch };
    setT(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  if (!open) return null;

  return (
    <div style={{
      position: 'fixed', right: 16, bottom: 16, zIndex: 9999,
      width: 280, background: 'rgba(18,18,22,.96)', backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,.1)', borderRadius: 16,
      padding: 18, color: '#fff', fontFamily: 'var(--font-ui)',
      boxShadow: '0 20px 60px rgba(0,0,0,.6)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <strong style={{ fontSize: 13, letterSpacing: '.08em' }}>TWEAKS</strong>
        <button onClick={() => setOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 18 }}>×</button>
      </div>

      <TweakGroup label="Accentkleur">
        <div style={{ display: 'flex', gap: 6 }}>
          {ACCENTS.map(a => (
            <button key={a.id} onClick={() => update({ accent: a.id })} title={a.label} style={{
              width: 28, height: 28, borderRadius: '50%', background: a.id,
              border: t.accent === a.id ? '2px solid #fff' : '1px solid rgba(255,255,255,.15)',
              cursor: 'pointer',
            }} />
          ))}
        </div>
      </TweakGroup>

      <TweakGroup label="Thema">
        <div style={{ display: 'flex', gap: 6 }}>
          {['dark', 'light'].map(v => (
            <button key={v} onClick={() => update({ theme: v })} style={{
              flex: 1, padding: '8px 10px', fontSize: 12, fontWeight: 600,
              background: t.theme === v ? 'var(--accent)' : 'rgba(255,255,255,.05)',
              color: t.theme === v ? '#fff' : 'rgba(255,255,255,.6)',
              border: 'none', borderRadius: 8, cursor: 'pointer', textTransform: 'capitalize',
            }}>{v}</button>
          ))}
        </div>
      </TweakGroup>

      <TweakGroup label="UI lettertype">
        <select value={t.uiFont} onChange={e => update({ uiFont: e.target.value })} style={{
          width: '100%', padding: '8px 10px', fontSize: 12, background: 'rgba(255,255,255,.06)',
          color: '#fff', border: '1px solid rgba(255,255,255,.12)', borderRadius: 8,
        }}>
          {UI_FONTS.map(f => <option key={f} value={f} style={{ background: '#222' }}>{f}</option>)}
        </select>
      </TweakGroup>

      <TweakGroup label={`Glow intensiteit · ${t.glow}`}>
        <input type="range" min="0" max="2" step="0.1" value={t.glow}
          onChange={e => update({ glow: parseFloat(e.target.value) })}
          style={{ width: '100%', accentColor: 'var(--accent)' }} />
      </TweakGroup>

      <TweakGroup label="Dichtheid">
        <div style={{ display: 'flex', gap: 6 }}>
          {['compact', 'comfortable', 'spacious'].map(v => (
            <button key={v} onClick={() => update({ density: v })} style={{
              flex: 1, padding: '8px 6px', fontSize: 11, fontWeight: 600,
              background: t.density === v ? 'var(--accent)' : 'rgba(255,255,255,.05)',
              color: t.density === v ? '#fff' : 'rgba(255,255,255,.6)',
              border: 'none', borderRadius: 8, cursor: 'pointer', textTransform: 'capitalize',
            }}>{v}</button>
          ))}
        </div>
      </TweakGroup>
    </div>
  );
}

function TweakGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 10, letterSpacing: '.08em', color: 'rgba(255,255,255,.55)', marginBottom: 6, textTransform: 'uppercase' }}>{label}</div>
      {children}
    </div>
  );
}

window.Tweaks = Tweaks;
