import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';

export default function About() {
  return (
    <>
      <Nav />

      <section style={{ padding: 0, position: 'relative', minHeight: 500, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `url('https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1600&q=80') center/cover`,
          filter: 'brightness(.4)',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(255,45,158,.18), transparent 60%)', mixBlendMode: 'screen' }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '80px 40px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 16 }}>OVER ONS</div>
          <h1 style={{ margin: 0, fontSize: 'clamp(44px, 6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, maxWidth: 900 }}>
            Wij buigen{' '}
            <em style={{ fontFamily: "'Great Vibes', cursive", fontStyle: 'normal', fontWeight: 400, fontSize: '1.1em', color: '#fff', textShadow: '0 0 18px rgba(255,45,158,.7), 0 0 40px rgba(255,45,158,.4)' }}>licht</em>
            <br/>voor een leven.
          </h1>
          <p style={{ margin: '24px 0 0', fontSize: 17, color: 'var(--text-2)', maxWidth: 620, lineHeight: 1.55 }}>
            Vier glaskunstenaars. Eén studio in Amsterdam-Noord. Sinds 2019 maken we LED-neon die net zo persoonlijk is als het moment dat erachter zit.
          </p>
        </div>
      </section>

      <section style={{ padding: '32px 40px', borderBottom: '1px solid var(--line)', background: 'var(--surface)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40 }}>
          {[['8.400+','Signs gemaakt'],['48u','Per bord in de studio'],['4.9★','Uit 1.247 reviews'],['2 jr','Garantie op alles']].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>{n}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 16 }}>ONS VERHAAL</div>
            <h2 style={{ margin: 0, fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>Begonnen op een keukentafel.</h2>
            <div style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.65, marginTop: 20 }}>
              <p>In 2019 wilde Thomas een verjaardagscadeau maken voor z'n zus. Een echt neonbord was te duur, te fragiel, te industrieel. De oplossing — LED flex-neon — bestond wel, maar niemand in Nederland maakte er iets moois mee.</p>
              <p>Wat begon met een bocht-machine op de keukentafel is uitgegroeid tot een studio van vier mensen. We maken alles met de hand. Elk bord krijgt 48 uur aandacht. Elk bord is anders.</p>
              <p>We geloven dat licht iets bijzonders doet met een ruimte. En dat iedereen z'n eigen woorden verdient, oplichtend aan de muur.</p>
            </div>
          </div>
          <div style={{ aspectRatio: '4/5', borderRadius: 20, overflow: 'hidden', position: 'relative', background: '#000' }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200') center/cover`,
              filter: 'brightness(.55)',
            }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(255,45,158,.3), transparent 65%)', mixBlendMode: 'screen' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <NeonText text={'made\nwith love'} color="hot-pink" font="kaushan" size={60} glowIntensity={1.05} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 40px', background: 'var(--surface)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ maxWidth: 720 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 16 }}>WAAR WE VOOR STAAN</div>
            <h2 style={{ margin: 0, fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>Vier dingen. Niet meer.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 48 }}>
            {[
              ['Handwerk', 'Elke bocht wordt met de hand gezet. Nooit door een machine. Dat voel je.'],
              ['Eerlijk', 'Geen verborgen kosten. Prijzen zijn inclusief dimmer, afstandsbediening en verzending binnen NL.'],
              ['Duurzaam', 'LED-neon verbruikt 10x minder dan glas. Verpakking is gerecycled. We repareren gratis in het eerste jaar.'],
              ['Snel', 'Max. 10 werkdagen van idee tot deurmat. Geen uitzonderingen.'],
            ].map(([t, d]) => (
              <div key={t} style={{ padding: 28, background: 'var(--card)', borderRadius: 14, border: '1px solid var(--line)' }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>{t}</h3>
                <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <h2 style={{ margin: 0, fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em' }}>Het team</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 32 }}>
            {[
              ['Thomas B.', 'Oprichter · Buiger',   'photo-1507003211169-0a1dd7228f2d'],
              ['Eva van D.','Designer · Ontwerp',    'photo-1494790108377-be9c29b29330'],
              ['Jasper M.', 'Elektro · Techniek',   'photo-1531123897727-8f129e1688ce'],
              ['Nadia L.',  'Customer happiness',   'photo-1438761681033-6461ffad8d80'],
            ].map(([name, role, img]) => (
              <div key={name}>
                <div style={{
                  aspectRatio: '3/4', borderRadius: 14, overflow: 'hidden',
                  background: `url('https://images.unsplash.com/${img}?w=500&q=80') center/cover`,
                  marginBottom: 14,
                }} />
                <div style={{ fontSize: 15, fontWeight: 700 }}>{name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 40px', background: 'var(--surface)', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <h2 style={{ margin: 0, fontSize: 44, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>Ontwerp jouw verhaal.</h2>
          <p style={{ fontSize: 15, color: 'var(--text-2)', marginTop: 16 }}>Binnen 10 werkdagen hangt het aan je muur.</p>
          <Link to="/configurator" className="pill-btn" style={{ marginTop: 24, padding: '18px 32px', fontSize: 14, display: 'inline-flex' }}>Begin met ontwerpen →</Link>
        </div>
      </section>

      <Footer />
      <Tweaks />
    </>
  );
}
