import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';
import { NEON_COLORS, NEON_SCENES } from '../data/index.js';

const HERO_PHRASES = [
  { text: 'welkom\nthuis',   color: 'soft-white', font: 'dancing' },
  { text: 'hello\nsunshine', color: 'pink',        font: 'kaushan' },
  { text: 'good\nvibes',     color: 'ice',         font: 'allura' },
  { text: 'open',            color: 'hot-pink',    font: 'monoton' },
  { text: 'shine\non',       color: 'yellow',      font: 'pacifico' },
];

function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % HERO_PHRASES.length), 3800);
    return () => clearInterval(t);
  }, []);
  const p = HERO_PHRASES[idx];
  const color = NEON_COLORS.find(c => c.id === p.color);

  return (
    <section style={{ padding: 0, position: 'relative', minHeight: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=80&auto=format&fit=crop')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(0.5) saturate(0.9)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, transparent 0%, rgba(10,10,11,.6) 70%, rgba(10,10,11,.95) 100%)' }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen',
        background: `radial-gradient(ellipse 50% 40% at 50% 42%, rgba(${color.rgb}, .25), transparent 65%)`,
        transition: 'background 1.2s',
      }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1320, margin: '0 auto', padding: '100px 40px 80px', textAlign: 'center' }}>
        <div className="chip" style={{ background: 'rgba(255,255,255,.06)', borderColor: 'rgba(255,255,255,.12)', marginBottom: 24 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }} />
          Handgemaakt in Amsterdam · 4.9 ★ (1.247 reviews)
        </div>

        <h1 style={{ fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 800, letterSpacing: '-0.03em', margin: '0 0 32px', lineHeight: 1 }}>
          Jouw woorden.<br/>
          <span style={{ color: 'var(--text-3)', fontWeight: 300, fontStyle: 'italic' }}>Jouw licht. </span>
        </h1>

        <div key={idx} style={{ minHeight: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '20px 0 48px', animation: 'fadeIn 0.6s' }}>
          <NeonText text={p.text} color={p.color} font={p.font} size={88} glowIntensity={1.1} />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/configurator" className="pill-btn" style={{ padding: '18px 32px', fontSize: 14 }}>
            Ontwerp je eigen neon →
          </Link>
          <Link to="/galerij" className="pill-btn ghost" style={{ padding: '18px 32px', fontSize: 14, background: 'rgba(255,255,255,.06)', backdropFilter: 'blur(10px)' }}>
            Bekijk inspiratie
          </Link>
        </div>

        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 60 }}>
          {HERO_PHRASES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: i === idx ? 24 : 6, height: 6, borderRadius: 999,
              background: i === idx ? 'var(--accent)' : 'rgba(255,255,255,.25)',
              border: 'none', cursor: 'pointer', transition: 'width .3s',
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { t: 'Handgemaakt',      d: '48u werk per bord' },
    { t: '2 jaar garantie',  d: 'LED leeft 50.000u' },
    { t: 'Gratis verzending',d: 'Vanaf €150 binnen NL' },
    { t: 'Dimmer inbegrepen',d: 'Afstandsbediening gratis' },
  ];
  return (
    <section style={{ padding: '24px 40px', borderBottom: '1px solid var(--line)', borderTop: '1px solid var(--line)', background: 'var(--surface)' }}>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
        {items.map(i => (
          <div key={i.t} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{i.t}</span>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{i.d}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, subtitle, cta }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 40 }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 10 }}>{eyebrow?.toUpperCase()}</div>
        <h2 style={{ margin: 0, fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05 }}>{title}</h2>
        {subtitle && <p style={{ margin: '12px 0 0', fontSize: 15, color: 'var(--text-2)', maxWidth: 520, lineHeight: 1.5 }}>{subtitle}</p>}
      </div>
      {cta && <Link to={cta[1]} className="pill-btn ghost" style={{ flexShrink: 0 }}>{cta[0]} →</Link>}
    </div>
  );
}

function NeonTile({ tile }) {
  const scene = NEON_SCENES[tile.scene];
  const color = NEON_COLORS.find(c => c.id === tile.color);
  return (
    <Link to="/configurator" style={{
      position: 'relative', aspectRatio: tile.ratio, borderRadius: 14, overflow: 'hidden',
      background: '#000', display: 'block', border: '1px solid var(--line)',
    }}>
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: `url('${scene.url}')`,
        backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.5)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, mixBlendMode: 'screen',
        background: `radial-gradient(ellipse 70% 60% at 50% 50%, rgba(${color.rgb}, .3), transparent 70%)`,
      }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <NeonText text={tile.text} color={tile.color} font={tile.font} size={48} glowIntensity={0.85} />
      </div>
      <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', fontSize: 11 }}>
        <span style={{ background: 'rgba(0,0,0,.6)', padding: '4px 10px', borderRadius: 999, backdropFilter: 'blur(6px)' }}>
          Vanaf € {175 + Math.floor(tile.scene * 17)}
        </span>
        <span style={{ background: 'var(--accent)', padding: '4px 10px', borderRadius: 999, fontWeight: 700 }}>
          Remix →
        </span>
      </div>
    </Link>
  );
}

function Featured() {
  const tiles = [
    { text: 'hello\ngorgeous', font: 'kaushan',   color: 'pink',       scene: 0, ratio: '4/5' },
    { text: 'dream',           font: 'great-vibes',color: 'ice',        scene: 3, ratio: '1/1' },
    { text: 'OPEN',            font: 'monoton',    color: 'red',        scene: 4, ratio: '1/1' },
    { text: 'home\nsweet',     font: 'pacifico',   color: 'soft-white', scene: 1, ratio: '4/5' },
  ];
  return (
    <section style={{ padding: '80px 40px' }}>
      <div className="wrap">
        <SectionHeader
          eyebrow="Best sellers"
          title="Populaire ontwerpen"
          subtitle="Kies een ontwerp om te remixen — pas kleur, formaat en tekst aan in de configurator."
          cta={['Alle ontwerpen', '/galerij']}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 40 }}>
          {tiles.map((t, i) => <NeonTile key={i} tile={t} />)}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: '01', t: 'Ontwerp',  d: 'Typ je tekst, kies een lettertype, kleur en afmeting. Zie je ontwerp live oplichten in een sfeerkamer.' },
    { n: '02', t: 'Review',   d: 'Ons team controleert je ontwerp en stuurt binnen 24u een digitale proef. Wijzigingen? Geen probleem.' },
    { n: '03', t: 'Handmade', d: 'We buigen het LED-neon met de hand in onze Amsterdamse studio. 48 uur werk per bord.' },
    { n: '04', t: 'Delivered',d: 'Binnen 10 werkdagen bij je thuis. Plug & play, inclusief dimmer en afstandsbediening.' },
  ];
  return (
    <section style={{ padding: '80px 40px', background: 'var(--surface)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap">
        <SectionHeader eyebrow="Hoe het werkt" title="Van idee tot licht" subtitle="In vier stappen. Geen verrassingen, wel vakmanschap." cta={['Lees meer', '/hoe-het-werkt']} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 56 }}>
          {steps.map(s => (
            <div key={s.n} style={{ padding: '28px 24px', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 16, position: 'relative' }}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)' }}>{s.n}</div>
              <h3 style={{ margin: '12px 0 10px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>{s.t}</h3>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section style={{ padding: '80px 40px', background: 'var(--surface-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap" style={{ textAlign: 'center', maxWidth: 780 }}>
        <div style={{ fontSize: 28, color: 'var(--accent)', letterSpacing: '.2em', marginBottom: 24 }}>★ ★ ★ ★ ★</div>
        <blockquote style={{ margin: 0, fontSize: 28, fontWeight: 500, lineHeight: 1.35, letterSpacing: '-0.01em' }}>
          "Het ontwerpproces was zo leuk. Ik heb m'n Etsy-shop-logo nu boven m'n bureau hangen en het voelt alsof ik in een eigen cover-story zit."
        </blockquote>
        <div style={{ marginTop: 20, fontSize: 13, color: 'var(--text-3)' }}>
          — Sanne K., Utrecht · Besteld: "Stay wild" in Hot Pink, 80cm
        </div>
      </div>
    </section>
  );
}

function InstagramFeed() {
  const items = [
    { src: 'photo-1618221195710-dd6b41faaea6', text: 'hello\ngorgeous', color: 'pink',     font: 'kaushan' },
    { src: 'photo-1540518614846-7eded433c457', text: 'dream big',       color: 'ice',      font: 'great-vibes' },
    { src: 'photo-1497366216548-37526070297c', text: 'OPEN',            color: 'red',      font: 'monoton' },
    { src: 'photo-1572116469696-31de0f17cc34', text: 'stay wild',       color: 'hot-pink', font: 'pacifico' },
    { src: 'photo-1445116572660-236099ec97a0', text: 'hey\ncutie',      color: 'yellow',   font: 'allura' },
    { src: 'photo-1534438327276-14e5300c3a48', text: 'good vibes',      color: 'green',    font: 'dancing' },
  ];
  return (
    <section style={{ padding: '80px 40px' }}>
      <div className="wrap">
        <SectionHeader eyebrow="@neonatelier" title="In het wild" subtitle="Tag ons op Instagram en je neon verschijnt hier." cta={['Volg ons', '#']} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, marginTop: 40 }}>
          {items.map((item, i) => {
            const col = NEON_COLORS.find(c => c.id === item.color);
            return (
              <a key={i} href="#" style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', borderRadius: 8, background: '#000', display: 'block' }}>
                <img src={`https://images.unsplash.com/${item.src}?w=600&q=70`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(.55)' }} />
                <div style={{ position: 'absolute', inset: 0, mixBlendMode: 'screen', background: `radial-gradient(circle at 50% 50%, rgba(${col.rgb},.35), transparent 70%)` }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <NeonText text={item.text} color={item.color} font={item.font} size={26} glowIntensity={.75} />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Features />
      <Featured />
      <HowItWorks />
      <Testimonial />
      <InstagramFeed />
      <Footer />
      <Tweaks />
    </>
  );
}
