import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';
import { NEON_SCENES, NEON_COLORS, NEON_SIZES } from '../data/index.js';

const ITEMS = [
  { text: 'hello\ngorgeous', font: 'kaushan',    color: 'pink',       size: 'm', scene: 0, tag: 'home',     price: 265 },
  { text: 'dream',           font: 'great-vibes', color: 'ice',        size: 's', scene: 3, tag: 'mood',     price: 185 },
  { text: 'OPEN',            font: 'monoton',     color: 'red',        size: 's', scene: 4, tag: 'business', price: 195 },
  { text: 'home\nsweet',     font: 'pacifico',    color: 'soft-white', size: 'm', scene: 1, tag: 'home',     price: 245 },
  { text: 'stay\nwild',      font: 'dancing',     color: 'hot-pink',   size: 'l', scene: 5, tag: 'mood',     price: 325 },
  { text: 'love',            font: 'allura',      color: 'peachy',     size: 's', scene: 6, tag: 'wedding',  price: 175 },
  { text: 'hustle',          font: 'monoton',     color: 'yellow',     size: 'm', scene: 2, tag: 'office',   price: 255 },
  { text: 'mr & mrs',        font: 'great-vibes', color: 'warm-white', size: 'l', scene: 7, tag: 'wedding',  price: 295 },
  { text: 'BAR',             font: 'audiowide',   color: 'purple',     size: 's', scene: 3, tag: 'business', price: 185 },
  { text: 'good\nvibes',     font: 'kaushan',     color: 'green',      size: 'm', scene: 8, tag: 'mood',     price: 235 },
  { text: 'babe',            font: 'cookie',      color: 'pink',       size: 's', scene: 1, tag: 'home',     price: 165 },
  { text: 'hey\ncutie',      font: 'pacifico',    color: 'hot-pink',   size: 's', scene: 1, tag: 'home',     price: 175 },
  { text: 'ENERGY',          font: 'bungee',      color: 'orange',     size: 'm', scene: 5, tag: 'office',   price: 275 },
  { text: 'forever',         font: 'italianno',   color: 'warm-white', size: 'm', scene: 7, tag: 'wedding',  price: 235 },
  { text: 'breathe',         font: 'caveat',      color: 'ice',        size: 's', scene: 2, tag: 'mood',     price: 185 },
  { text: 'Pizza',           font: 'shrikhand',   color: 'red',        size: 's', scene: 4, tag: 'business', price: 195 },
];

const TAGS = [
  { id: 'all',      label: 'Alles' },
  { id: 'home',     label: 'Woonkamer' },
  { id: 'mood',     label: 'Mood' },
  { id: 'wedding',  label: 'Bruiloft' },
  { id: 'business', label: 'Business' },
  { id: 'office',   label: 'Kantoor' },
];

function Tile({ item }) {
  const scene   = NEON_SCENES[item.scene] || NEON_SCENES[0];
  const color   = NEON_COLORS.find(c => c.id === item.color);
  const sizeObj = NEON_SIZES.find(s => s.id === item.size);
  const [hover, setHover] = useState(false);

  return (
    <Link to="/configurator"
       onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
       style={{
         position: 'relative', aspectRatio: '4/5', borderRadius: 16, overflow: 'hidden',
         background: '#000', border: '1px solid var(--line)', display: 'block',
         transition: 'transform .3s',
         transform: hover ? 'translateY(-4px)' : 'translateY(0)',
       }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('${scene.url}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: `brightness(${hover ? 0.6 : 0.5})`, transition: 'filter .3s',
      }} />
      <div style={{
        position: 'absolute', inset: 0, mixBlendMode: 'screen',
        background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(${color.rgb}, ${hover ? .45 : .32}), transparent 70%)`,
        transition: 'background .3s',
      }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <NeonText text={item.text} color={item.color} font={item.font} size={56} glowIntensity={hover ? 1.15 : 0.95} />
      </div>
      <div style={{ position: 'absolute', top: 14, left: 14 }}>
        <span style={{ fontSize: 10, background: 'rgba(0,0,0,.55)', color: '#fff', padding: '4px 10px', borderRadius: 999, backdropFilter: 'blur(6px)', letterSpacing: '.05em', textTransform: 'uppercase' }}>
          {TAGS.find(t => t.id === item.tag)?.label}
        </span>
      </div>
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '40px 16px 16px',
        background: 'linear-gradient(180deg, transparent, rgba(0,0,0,.85))',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{sizeObj.label} · {sizeObj.width}cm</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.6)' }}>{color.label}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>€ {item.price}</span>
          <span style={{
            fontSize: 11, fontWeight: 700, background: 'var(--accent)', color: '#fff',
            padding: '5px 10px', borderRadius: 999, opacity: hover ? 1 : 0.8, transition: 'opacity .2s',
          }}>Remix →</span>
        </div>
      </div>
    </Link>
  );
}

export default function Gallery() {
  const [tag, setTag] = useState('all');
  const filtered = tag === 'all' ? ITEMS : ITEMS.filter(i => i.tag === tag);

  return (
    <>
      <Nav />
      <section style={{ padding: '64px 40px 32px' }}>
        <div className="wrap">
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 48px' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 10 }}>GALERIJ</div>
            <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: '-0.02em' }}>Inspiratie</h1>
            <p style={{ margin: '16px auto 0', fontSize: 16, color: 'var(--text-2)', maxWidth: 560, lineHeight: 1.5 }}>
              Elk ontwerp is een remix-kandidaat. Klik om met dezelfde tekst, kleur en maat te starten in de configurator — verander alles.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
            {TAGS.map(t => (
              <button key={t.id} onClick={() => setTag(t.id)} style={{
                padding: '10px 18px', borderRadius: 999,
                background: tag === t.id ? 'var(--accent)' : 'var(--card)',
                color: tag === t.id ? '#fff' : 'var(--text-2)',
                border: tag === t.id ? '1px solid var(--accent)' : '1px solid var(--line)',
                fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all .15s',
              }}>
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {filtered.map((item, i) => <Tile key={i} item={item} />)}
          </div>
        </div>
      </section>
      <Footer />
      <Tweaks />
    </>
  );
}
