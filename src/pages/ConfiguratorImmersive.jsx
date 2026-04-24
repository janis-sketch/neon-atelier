import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';
import { NEON_SCENES, NEON_COLORS, NEON_SIZES, NEON_FONTS, NEON_SHAPES, NEON_POWER, calcPrice } from '../data/index.js';

const ICONS = {
  text:  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6V5h16v1M9 19h6M12 5v14"/></svg>,
  font:  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l4-14 4 14M6 15h4M14 8l3 12M13 13h6M20 20l-1-4"/></svg>,
  color: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1 0 2-1 2-2s-1-2 0-3 3 0 4-1a7 7 0 0 0 3-5c0-4-4-7-9-7z"/><circle cx="8" cy="12" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="10" r="1"/></svg>,
  size:  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17h18M6 14v6M18 14v6M6 8l6-5 6 5M12 3v14"/></svg>,
  shape: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><circle cx="17" cy="7" r="4"/><path d="M3 15l5 6 5-6z"/></svg>,
  scene: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M4 17l5-5 4 4 3-3 4 4"/></svg>,
  power: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v10M5.64 6.64A9 9 0 1 0 18.36 6.64"/></svg>,
};

function TextTray({ text, setText }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 10, letterSpacing: '.08em', color: 'rgba(255,255,255,.55)', marginBottom: 8, textTransform: 'uppercase' }}>Jouw tekst</label>
      <textarea value={text} onChange={e => setText(e.target.value.slice(0, 60))} rows={2} style={{
        width: '100%', padding: 14, background: 'rgba(255,255,255,.04)', color: '#fff',
        border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, fontSize: 18, fontFamily: 'inherit',
        resize: 'none', outline: 'none',
      }} />
    </div>
  );
}

function FontTray({ font, setFont }) {
  return (
    <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '2px 0' }}>
      {NEON_FONTS.map(f => (
        <button key={f.id} onClick={() => setFont(f.id)} style={{
          flexShrink: 0, padding: '12px 20px', borderRadius: 12,
          background: font === f.id ? 'var(--accent)' : 'rgba(255,255,255,.04)',
          color: font === f.id ? '#fff' : '#e8e6e2',
          border: font === f.id ? 'none' : '1px solid rgba(255,255,255,.08)',
          fontFamily: f.family, fontSize: 20, cursor: 'pointer', whiteSpace: 'nowrap',
        }}>{f.name}</button>
      ))}
    </div>
  );
}

function ColorTray({ color, setColor }) {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
      {NEON_COLORS.map(c => (
        <button key={c.id} onClick={() => setColor(c.id)} title={c.label} style={{
          width: 48, height: 48, borderRadius: '50%',
          background: c.multi ? 'conic-gradient(from 180deg, #ff2d6f, #ffaa00, #30ff7d, #5cd1ff, #a24bff, #ff2d6f)' : c.core,
          border: color === c.id ? '2px solid #fff' : '1px solid rgba(255,255,255,.1)',
          boxShadow: color === c.id ? '0 0 0 3px var(--accent)' : 'none',
          cursor: 'pointer', padding: 0,
        }} />
      ))}
    </div>
  );
}

function SizeTray({ size, setSize }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
      {NEON_SIZES.map(s => (
        <button key={s.id} onClick={() => setSize(s.id)} style={{
          flex: 1, padding: '14px 10px',
          background: size === s.id ? 'var(--accent)' : 'rgba(255,255,255,.04)',
          color: size === s.id ? '#fff' : '#e8e6e2',
          border: size === s.id ? 'none' : '1px solid rgba(255,255,255,.08)',
          borderRadius: 12, cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{s.label}</div>
          <div style={{ fontSize: 10, opacity: .7, marginTop: 2 }}>{s.width}cm</div>
        </button>
      ))}
    </div>
  );
}

function ShapeTray({ shape, setShape }) {
  return (
    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
      {NEON_SHAPES.map(s => (
        <button key={s.id} onClick={() => setShape(s.id)} style={{
          flex: 1, padding: '16px 10px',
          background: shape === s.id ? 'var(--accent)' : 'rgba(255,255,255,.04)',
          color: shape === s.id ? '#fff' : '#e8e6e2',
          border: shape === s.id ? 'none' : '1px solid rgba(255,255,255,.08)',
          borderRadius: 12, cursor: 'pointer', fontSize: 12, fontWeight: 600,
        }}>{s.label}</button>
      ))}
    </div>
  );
}

function SceneTray({ scene, setScene }) {
  return (
    <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
      {NEON_SCENES.map(s => (
        <button key={s.id} onClick={() => setScene(s.id)} style={{
          flexShrink: 0, width: 110, height: 68, padding: 0,
          border: scene === s.id ? '2px solid var(--accent)' : '2px solid transparent',
          borderRadius: 10, overflow: 'hidden', cursor: 'pointer', background: '#000',
        }}>
          <img src={s.url} alt={s.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </button>
      ))}
    </div>
  );
}

function PowerTray({ power, setPower }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
      {NEON_POWER.map(p => (
        <button key={p.id} onClick={() => setPower(p.id)} style={{
          padding: '12px',
          background: power === p.id ? 'var(--accent)' : 'rgba(255,255,255,.04)',
          color: power === p.id ? '#fff' : '#e8e6e2',
          border: power === p.id ? 'none' : '1px solid rgba(255,255,255,.08)',
          borderRadius: 12, cursor: 'pointer', textAlign: 'left',
        }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>{p.label}</div>
          <div style={{ fontSize: 10, opacity: .7, marginTop: 4 }}>{p.desc}</div>
        </button>
      ))}
    </div>
  );
}

export default function ConfiguratorImmersive() {
  const [text, setText]     = useState('Your text');
  const [font, setFont]     = useState('dancing');
  const [color, setColor]   = useState('soft-white');
  const [size, setSize]     = useState('s');
  const [shape, setShape]   = useState('cut');
  const [power, setPower]   = useState('eu');
  const [scene, setScene]   = useState('living-dark');
  const [neonOn, setNeonOn] = useState(true);
  const [tool, setTool]     = useState('text');
  const navigate = useNavigate();

  const sceneObj  = NEON_SCENES.find(s => s.id === scene) || NEON_SCENES[0];
  const colorObj  = NEON_COLORS.find(c => c.id === color);
  const sizeObj   = NEON_SIZES.find(s => s.id === size);
  const price     = calcPrice({ size, color, shape, power, letters: text.length });

  return (
    <div style={{ height: '100vh', position: 'relative', overflow: 'hidden', background: '#000' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('${sceneObj.url}')`, backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(.55) saturate(.9)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,.5) 95%)' }} />
      {neonOn && <div style={{
        position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none',
        background: `radial-gradient(ellipse 60% 40% at 50% 42%, rgba(${colorObj.rgb}, .28), transparent 65%)`,
      }} />}

      <div style={{ position: 'absolute', top: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
        <Link to="/configurator" style={{
          padding: '10px 18px', borderRadius: 999, background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)',
          color: '#fff', fontSize: 12, fontWeight: 600, border: '1px solid rgba(255,255,255,.1)',
          display: 'inline-flex', alignItems: 'center', gap: 8,
        }}>← Classic layout</Link>
        <div style={{ background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)', padding: '10px 18px', borderRadius: 999, border: '1px solid rgba(255,255,255,.1)', color: '#fff', fontSize: 12, fontWeight: 600 }}>
          {sizeObj.width}×{Math.round(sizeObj.width * 0.5)} cm · <span style={{ color: 'var(--accent)' }}>€ {price}</span>
        </div>
        <button onClick={() => setNeonOn(!neonOn)} style={{
          padding: '10px 14px', borderRadius: 999, background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)',
          color: neonOn ? 'var(--accent)' : '#fff', fontSize: 12, fontWeight: 600, border: '1px solid rgba(255,255,255,.1)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', gap: 8,
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v10M5.64 6.64A9 9 0 1 0 18.36 6.64"/></svg>
          {neonOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <NeonText text={text} color={color} font={font} size={110} glowIntensity={neonOn ? 1.1 : 0} on={neonOn} />
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none' }}>
        <div style={{
          pointerEvents: 'auto',
          background: 'rgba(18,18,22,.85)', backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,.08)', borderRadius: 20,
          padding: 20, marginBottom: 14, maxWidth: 760, width: 'calc(100% - 48px)',
          boxShadow: '0 20px 60px rgba(0,0,0,.5)',
        }}>
          {tool === 'text'  && <TextTray  text={text}   setText={setText} />}
          {tool === 'font'  && <FontTray  font={font}   setFont={setFont} />}
          {tool === 'color' && <ColorTray color={color} setColor={setColor} />}
          {tool === 'size'  && <SizeTray  size={size}   setSize={setSize} />}
          {tool === 'shape' && <ShapeTray shape={shape} setShape={setShape} />}
          {tool === 'scene' && <SceneTray scene={scene} setScene={setScene} />}
          {tool === 'power' && <PowerTray power={power} setPower={setPower} />}
        </div>

        <div style={{
          pointerEvents: 'auto',
          display: 'flex', gap: 6,
          background: 'rgba(18,18,22,.85)', backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,.08)', borderRadius: 20,
          padding: 10, marginBottom: 16,
          boxShadow: '0 20px 60px rgba(0,0,0,.5)',
        }}>
          {[['text','Tekst'],['font','Font'],['color','Kleur'],['size','Maat'],['shape','Vorm'],['scene','Scene'],['power','Voeding']].map(([id, label]) => (
            <button key={id} onClick={() => setTool(id)} style={{
              padding: '10px 14px',
              background: tool === id ? 'var(--accent)' : 'transparent',
              color: tool === id ? '#fff' : '#e8e6e2',
              border: 'none', borderRadius: 12, cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 56,
              transition: 'background .15s',
            }}>
              {ICONS[id]}
              <span style={{ fontSize: 10, fontWeight: 600 }}>{label}</span>
            </button>
          ))}
          <div style={{ width: 1, background: 'rgba(255,255,255,.1)', margin: '0 4px' }} />
          <button onClick={() => navigate('/afrekenen')} style={{
            padding: '10px 20px', background: 'var(--accent)', color: '#fff', border: 'none',
            borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 13,
            display: 'inline-flex', alignItems: 'center', gap: 6,
          }}>Bestel · €{price}</button>
        </div>
      </div>

      <Tweaks />
    </div>
  );
}
