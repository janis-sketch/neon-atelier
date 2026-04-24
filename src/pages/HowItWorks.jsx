import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import Tweaks from '../components/Tweaks.jsx';

const STEPS = [
  { n: '01', t: 'Ontwerp in de configurator',  d: 'Typ je tekst, kies uit 40+ lettertypes en 14 neonkleuren. Zie je ontwerp live oplichten in een sfeerkamer met realistische glow.', img: 'photo-1618221195710-dd6b41faaea6' },
  { n: '02', t: 'Digitale proef binnen 24u',   d: 'Ons team reviewt je ontwerp en stuurt een digitale proef met exacte afmetingen en kleurcodes. Geen akkoord? We passen aan tot het klopt.', img: 'photo-1497366216548-37526070297c' },
  { n: '03', t: 'Met de hand gebogen',         d: 'We buigen LED flex-neon rond een template op maat. 48 uur werk per bord. Elke bocht, elke hoek, met de hand.', img: 'photo-1565008576549-57569a49371c' },
  { n: '04', t: 'Test & QC',                   d: 'Elk bord draait 12 uur aan de muur in onze studio. Flikkert niks, piept niks, fouten zien we nu. Niet bij jou thuis.', img: 'photo-1504328345606-18bbc8c9d7d1' },
  { n: '05', t: 'Verzonden in houten kist',    d: 'Beschermend verpakt in een gerecyclede houten kist met ophangset, dimmer, afstandsbediening en installatiegids.', img: 'photo-1607344645866-009c320c5ab0' },
  { n: '06', t: 'Plug in & glow',              d: 'Binnen 10 werkdagen hangt het aan je muur. Je steekt de stekker erin. De kamer verandert. Simpel.', img: 'photo-1540518614846-7eded433c457' },
];

const FAQ = [
  ['Hoe lang duurt het totdat mijn neon thuis is?', 'Gemiddeld 10 werkdagen vanaf het moment dat je het ontwerp goedkeurt. Express levering (5-7 dagen) is beschikbaar voor € 19,95.'],
  ['Hoeveel stroom verbruikt een LED neon sign?', 'Een gemiddeld bord van 80cm verbruikt 15-30 watt. Dat is ongeveer € 5 per jaar als je hem 4 uur per dag aan hebt.'],
  ['Kan ik mijn eigen logo laten maken?', 'Ja. Upload je logo in de configurator of stuur het naar design@neonatelier.nl. We sturen binnen 24u een offerte met digitale proef.'],
  ['Wat zit er in het pakket?', 'Je bord, een transparante acryl montageplaat, schroeven en pluggen, de dimmer met afstandsbediening, een 3m stekker en de installatiehandleiding.'],
  ['Kan het buiten hangen?', 'Onze standaard borden zijn voor binnen. We maken ook IP67-waterdichte versies op aanvraag — stuur ons een bericht.'],
  ['Hoeveel garantie zit erop?', 'Twee jaar op de elektronica en het neon. In het eerste jaar halen we het zelfs gratis bij je op voor reparatie.'],
  ['Hoe hang ik het op?', 'De acryl achterplaat heeft gaatjes waardoor je schroeven steekt. We sturen een montagesjabloon mee zodat je precies weet waar je moet boren.'],
  ['Kan ik de kleur later veranderen?', 'Standaard borden zijn één kleur. Kies "Multi RGB" (+€60) om via de afstandsbediening tussen 16 kleuren te wisselen, inclusief animaties.'],
];

function FAQList() {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {FAQ.map(([q, a], i) => (
        <div key={i} style={{ borderBottom: '1px solid var(--line)' }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} style={{
            width: '100%', padding: '20px 0', background: 'transparent', border: 'none',
            color: 'var(--text)', fontSize: 15, fontWeight: 600, textAlign: 'left',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, cursor: 'pointer',
          }}>
            {q}
            <span style={{ fontSize: 18, color: 'var(--accent)', transition: 'transform .2s', transform: open === i ? 'rotate(45deg)' : 'rotate(0)', flexShrink: 0 }}>+</span>
          </button>
          {open === i && (
            <p style={{ margin: '0 0 20px', fontSize: 14, color: 'var(--text-2)', lineHeight: 1.65, maxWidth: 680 }}>{a}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <>
      <Nav />

      <section style={{ padding: '80px 40px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 14 }}>HOE HET WERKT</div>
          <h1 style={{ margin: 0, fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Van idee tot{' '}
            <em style={{ fontFamily: "'Great Vibes', cursive", fontStyle: 'normal', fontWeight: 400, color: '#fff', textShadow: '0 0 16px rgba(255,45,158,.7), 0 0 32px rgba(255,45,158,.4)' }}>licht</em>
            {' '}aan je muur.
          </h1>
          <p style={{ margin: '20px auto 0', fontSize: 16, color: 'var(--text-2)', maxWidth: 580, lineHeight: 1.55 }}>
            Zes stappen. Gemiddeld 10 werkdagen. Nul verrassingen.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 40px 80px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {STEPS.map((s, i) => (
            <div key={s.n} style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center',
              padding: '64px 0',
              borderBottom: i < STEPS.length - 1 ? '1px solid var(--line)' : 'none',
            }}>
              <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
                <div style={{ fontSize: 68, fontWeight: 200, color: 'var(--accent)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 16, fontStyle: 'italic' }}>{s.n}</div>
                <h2 style={{ margin: 0, fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{s.t}</h2>
                <p style={{ margin: '20px 0 0', fontSize: 15, color: 'var(--text-2)', lineHeight: 1.65, maxWidth: 480 }}>{s.d}</p>
              </div>
              <div style={{
                order: i % 2 === 1 ? 1 : 2,
                aspectRatio: '4/3', borderRadius: 20, overflow: 'hidden',
                backgroundImage: `url('https://images.unsplash.com/${s.img}?w=1000&q=80')`,
                backgroundSize: 'cover', backgroundPosition: 'center',
                position: 'relative',
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,.5))' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 40px', background: 'var(--surface)', borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 14 }}>FAQ</div>
            <h2 style={{ margin: 0, fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>Veelgestelde vragen</h2>
            <p style={{ margin: '16px 0 0', fontSize: 14, color: 'var(--text-2)', lineHeight: 1.6 }}>
              Staat je vraag er niet bij? Stuur ons een bericht — we reageren binnen 4u op werkdagen.
            </p>
            <a href="#" className="pill-btn ghost" style={{ marginTop: 20, display: 'inline-flex' }}>Contact →</a>
          </div>
          <FAQList />
        </div>
      </section>

      <section style={{ padding: '80px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <Link to="/configurator" className="pill-btn" style={{ padding: '20px 40px', fontSize: 15 }}>
            Begin met ontwerpen →
          </Link>
        </div>
      </section>

      <Footer />
      <Tweaks />
    </>
  );
}
