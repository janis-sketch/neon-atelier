import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';
import { NEON_SCENES, NEON_COLORS, NEON_SIZES, NEON_FONTS, NEON_SHAPES, NEON_POWER, calcPrice } from '../data/index.js';

const STEPS = ['intro', 'text', 'font', 'color', 'size', 'shape', 'power', 'scene', 'done'];

function StepTitle({ eyebrow, title, sub }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 10 }}>{eyebrow}</div>
      <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{title}</h1>
      {sub && <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--text-2)', lineHeight: 1.55 }}>{sub}</p>}
    </div>
  );
}

function Intro() {
  return (
    <div>
      <StepTitle eyebrow="WELKOM" title="Laten we iets moois maken." sub="Acht simpele stappen. Tien minuten werk. Dan hangt jouw eigen neon-sign binnen 10 dagen aan de muur." />
      <ul style={{ padding: 0, margin: '0 0 24px', listStyle: 'none', display: 'grid', gap: 12 }}>
        {['Typ je tekst of zin', 'Kies uit 40+ lettertypes', 'Selecteer een neonkleur', 'Bepaal formaat & vorm', 'Pas de achtergrond aan'].map(i => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14 }}>
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--accent)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>✓</span>
            {i}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 12, color: 'var(--text-3)' }}>Geen account nodig. Je kunt op elk moment terug.</p>
    </div>
  );
}

function TextStep({ text, setText }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 1 — TEKST" title="Wat moet het licht zeggen?" sub="Een woord, twee woorden, of een kleine zin. Max 60 tekens en 3 regels." />
      <textarea value={text} onChange={e => setText(e.target.value.slice(0, 60))} placeholder="Your text" autoFocus style={{
        width: '100%', padding: 20, background: 'var(--card)', color: 'var(--text)',
        border: '1px solid var(--line)', borderRadius: 14, fontSize: 22, fontFamily: 'inherit',
        resize: 'none', outline: 'none', minHeight: 120, boxSizing: 'border-box',
      }} />
      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 8, textAlign: 'right' }}>{text.length}/60</div>
      <div style={{ marginTop: 24, padding: 16, background: 'var(--card)', borderRadius: 12, border: '1px dashed var(--line)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Of liever een logo / eigen ontwerp?</div>
        <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Upload je bestand en we sturen binnen 24u een offerte.</div>
        <button className="pill-btn ghost" style={{ marginTop: 10, fontSize: 12, padding: '8px 14px' }}>Bestand uploaden</button>
      </div>
    </div>
  );
}

function FontStep({ font, setFont }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 2 — LETTERTYPE" title="Welk handschrift past bij je?" sub="Scroll door 40 opties. Je ziet het live oplichten in de preview." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, maxHeight: 440, overflowY: 'auto', paddingRight: 4 }}>
        {NEON_FONTS.map(f => (
          <button key={f.id} onClick={() => setFont(f.id)} style={{
            padding: '20px 14px', borderRadius: 12,
            background: font === f.id ? 'var(--card-2)' : 'var(--card)',
            border: font === f.id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            color: 'var(--text)', fontFamily: f.family, fontSize: 22, cursor: 'pointer',
            fontStyle: f.italic ? 'italic' : 'normal', whiteSpace: 'nowrap', overflow: 'hidden',
          }}>{f.name}</button>
        ))}
      </div>
    </div>
  );
}

function ColorStep({ color, setColor }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 3 — KLEUR" title="Welk licht wil je?" sub="Van warm wit tot kleurrijk RGB. Elke kleur voelt anders in een ruimte." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {NEON_COLORS.map(c => (
          <button key={c.id} onClick={() => setColor(c.id)} style={{
            padding: '14px 10px 12px', borderRadius: 14,
            background: color === c.id ? 'var(--card-2)' : 'var(--card)',
            border: color === c.id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            color: 'var(--text)', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <span style={{
              width: 40, height: 40, borderRadius: '50%', display: 'block',
              background: c.multi ? 'conic-gradient(from 180deg, #ff2d6f, #ffaa00, #30ff7d, #5cd1ff, #a24bff, #ff2d6f)' : c.core,
              boxShadow: `0 0 20px rgba(${c.rgb}, .6)`,
            }} />
            <span style={{ fontSize: 11, fontWeight: 600 }}>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SizeStep({ size, setSize }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 4 — FORMAAT" title="Hoe groot?" sub="Tip: boven een bed past meestal M of L. Boven een bureau S of M." />
      <div style={{ display: 'grid', gap: 8 }}>
        {NEON_SIZES.map(s => {
          const p = Math.round(175 * s.price);
          return (
            <button key={s.id} onClick={() => setSize(s.id)} style={{
              padding: '18px 20px', borderRadius: 14,
              background: size === s.id ? 'var(--card-2)' : 'var(--card)',
              border: size === s.id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
              color: 'var(--text)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span style={{ fontSize: 22, fontWeight: 800 }}>{s.label}</span>
                <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{s.width} cm breed</span>
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-3)' }}>vanaf € {p}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ShapeStep({ shape, setShape }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 5 — ACHTERGROND" title="Wat is de vorm van de plaat?" sub="Op maat volgt precies je tekst. Rechthoek/cirkel/wolk geeft meer presence." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {NEON_SHAPES.map(s => (
          <button key={s.id} onClick={() => setShape(s.id)} style={{
            padding: '20px', borderRadius: 14, textAlign: 'left',
            background: shape === s.id ? 'var(--card-2)' : 'var(--card)',
            border: shape === s.id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            color: 'var(--text)', cursor: 'pointer',
          }}>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 6, lineHeight: 1.4 }}>{s.desc}</div>
            {s.price > 0 && <div style={{ fontSize: 11, color: 'var(--accent)', marginTop: 8, fontWeight: 600 }}>+ € {s.price}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

function PowerStep({ power, setPower }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 6 — VOEDING" title="Hoe moet hij stroom krijgen?" sub="Standaard krijg je een dimmer en afstandsbediening gratis." />
      <div style={{ display: 'grid', gap: 8 }}>
        {NEON_POWER.map(p => (
          <button key={p.id} onClick={() => setPower(p.id)} style={{
            padding: '18px 20px', borderRadius: 14,
            background: power === p.id ? 'var(--card-2)' : 'var(--card)',
            border: power === p.id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
            color: 'var(--text)', cursor: 'pointer', textAlign: 'left',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{p.label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>{p.desc}</div>
            </div>
            {p.price > 0 && <span style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>+ € {p.price}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function SceneStep({ scene, setScene }) {
  return (
    <div>
      <StepTitle eyebrow="STAP 7 — OMGEVING" title="Hoe ziet het eruit bij je thuis?" sub="Puur voor de preview. Kies een sfeer die lijkt op jouw ruimte." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {NEON_SCENES.map(s => (
          <button key={s.id} onClick={() => setScene(s.id)} style={{
            aspectRatio: '4/3', padding: 0, borderRadius: 12, overflow: 'hidden',
            border: scene === s.id ? '2px solid var(--accent)' : '2px solid transparent',
            cursor: 'pointer', background: '#000', position: 'relative',
          }}>
            <img src={s.url} alt={s.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: 6, left: 8, color: '#fff', fontSize: 10, fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,.7)' }}>{s.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Done({ text, price }) {
  return (
    <div>
      <StepTitle eyebrow="KLAAR" title="Ziet er prachtig uit." sub={`"${text.replace('\n', ' ')}" — binnen 10 werkdagen bij je thuis.`} />
      <div style={{ padding: 20, background: 'var(--card)', borderRadius: 14, border: '1px solid var(--line)' }}>
        <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 10 }}>Totaal incl. verzending en dimmer:</div>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>€ {price}</div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4 }}>25% oprichtingskorting · excl. BTW</div>
      </div>
    </div>
  );
}

export default function ConfiguratorWizard() {
  const [stepIdx, setStepIdx] = useState(0);
  const [text, setText]       = useState('Your text');
  const [font, setFont]       = useState('dancing');
  const [color, setColor]     = useState('soft-white');
  const [size, setSize]       = useState('s');
  const [shape, setShape]     = useState('cut');
  const [power, setPower]     = useState('eu');
  const [scene, setScene]     = useState('living-dark');
  const navigate              = useNavigate();

  const step     = STEPS[stepIdx];
  const sceneObj = NEON_SCENES.find(s => s.id === scene);
  const colorObj = NEON_COLORS.find(c => c.id === color);
  const price    = calcPrice({ size, color, shape, power, letters: text.length });

  const next = () => setStepIdx(i => Math.min(STEPS.length - 1, i + 1));
  const back = () => setStepIdx(i => Math.max(0, i - 1));

  return (
    <div style={{ height: '100vh', display: 'grid', gridTemplateColumns: '1fr 520px', overflow: 'hidden', background: '#000' }}>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('${sceneObj.url}')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(.55) saturate(.9)', transition: 'background-image .4s',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,.5) 95%)' }} />
        <div style={{
          position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none',
          background: `radial-gradient(ellipse 60% 40% at 50% 42%, rgba(${colorObj.rgb}, .28), transparent 65%)`,
          transition: 'background .4s',
        }} />

        <Link to="/configurator" style={{
          position: 'absolute', top: 20, left: 20, zIndex: 10,
          padding: '10px 16px', borderRadius: 999, background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)',
          color: '#fff', fontSize: 12, fontWeight: 600, border: '1px solid rgba(255,255,255,.1)',
        }}>← Classic layout</Link>

        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 60 }}>
          <NeonText text={text} color={color} font={font} size={100} glowIntensity={1.1} />
        </div>

        <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, color: '#fff', fontSize: 12 }}>
          <div style={{ background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)', padding: '10px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,.1)' }}>
            {NEON_SIZES.find(s => s.id === size).label} · {colorObj.label} · {NEON_FONTS.find(f => f.id === font).name}
          </div>
          <div style={{ background: 'rgba(20,20,24,.7)', backdropFilter: 'blur(12px)', padding: '10px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,.1)', fontWeight: 700 }}>
            € {price}
          </div>
        </div>
      </div>

      <aside style={{ background: 'var(--surface)', borderLeft: '1px solid var(--line)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 32px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-3)', marginBottom: 10, fontWeight: 600, letterSpacing: '.05em' }}>
            <span>STAP {Math.min(stepIdx + 1, STEPS.length - 1)} / {STEPS.length - 1}</span>
            <span>{Math.round((stepIdx / (STEPS.length - 1)) * 100)}%</span>
          </div>
          <div style={{ height: 4, background: 'var(--card)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: `${(stepIdx / (STEPS.length - 1)) * 100}%`, height: '100%', background: 'var(--accent)', transition: 'width .3s' }} />
          </div>
        </div>

        <div key={step} style={{ flex: 1, padding: 40, overflowY: 'auto', animation: 'fadeUp .35s ease-out' }}>
          {step === 'intro' && <Intro />}
          {step === 'text'  && <TextStep  text={text}   setText={setText} />}
          {step === 'font'  && <FontStep  font={font}   setFont={setFont} />}
          {step === 'color' && <ColorStep color={color} setColor={setColor} />}
          {step === 'size'  && <SizeStep  size={size}   setSize={setSize} />}
          {step === 'shape' && <ShapeStep shape={shape} setShape={setShape} />}
          {step === 'power' && <PowerStep power={power} setPower={setPower} />}
          {step === 'scene' && <SceneStep scene={scene} setScene={setScene} />}
          {step === 'done'  && <Done text={text} price={price} />}
        </div>

        <div style={{ padding: '20px 32px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
          <button onClick={back} disabled={stepIdx === 0} className="pill-btn ghost" style={{ opacity: stepIdx === 0 ? 0.3 : 1 }}>
            ← Terug
          </button>
          {stepIdx < STEPS.length - 1 ? (
            <button onClick={next} className="pill-btn">
              {stepIdx === 0 ? 'Laten we beginnen →' : 'Volgende →'}
            </button>
          ) : (
            <button onClick={() => navigate('/afrekenen')} className="pill-btn">
              Afrekenen · € {price}
            </button>
          )}
        </div>
      </aside>
      <Tweaks />
    </div>
  );
}
