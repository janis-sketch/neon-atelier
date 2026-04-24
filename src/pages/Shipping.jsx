import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import Tweaks from '../components/Tweaks.jsx';

export default function Shipping() {
  return (
    <>
      <Nav />

      <section style={{ padding: '64px 40px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 12 }}>VERZENDING & LEVERING</div>
          <h1 style={{ margin: 0, fontSize: 'clamp(40px, 5vw, 60px)', fontWeight: 800, letterSpacing: '-0.02em' }}>Van studio naar muur in 10 dagen.</h1>
        </div>
      </section>

      <section style={{ padding: '0 40px 64px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { t: 'Standaard',   p: 'Gratis',   d: '10-12 werkdagen · PostNL Tracked', extra: 'Inclusief boven €150' },
            { t: 'Express',     p: '€ 19,95',  d: '5-7 werkdagen · DPD Prio',         extra: 'Incl. zaterdag' },
            { t: 'White-glove', p: '€ 49,00',  d: '7-10 werkdagen · We hangen het op', extra: 'Binnen Randstad' },
          ].map(x => (
            <div key={x.t} style={{ padding: 28, background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{x.t}</div>
              <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', margin: '8px 0 12px' }}>{x.p}</div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.55 }}>{x.d}</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--line)' }}>{x.extra}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '64px 40px', background: 'var(--surface)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Internationale verzending</h2>
            <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.65, marginTop: 14 }}>
              We verzenden naar heel Europa. Prijzen vanaf € 24,95. Buiten de EU zijn er mogelijk invoerrechten.
            </p>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20, fontSize: 13 }}>
              <tbody>
                {[['België','€ 12,95','3-4 dagen'],['Duitsland','€ 14,95','3-5 dagen'],['Frankrijk','€ 19,95','4-6 dagen'],['VK','€ 24,95','5-7 dagen'],['Rest EU','€ 24,95','5-8 dagen']].map(r => (
                  <tr key={r[0]} style={{ borderBottom: '1px solid var(--line)' }}>
                    <td style={{ padding: '10px 0', color: 'var(--text)' }}>{r[0]}</td>
                    <td style={{ padding: '10px 0', color: 'var(--text-2)' }}>{r[1]}</td>
                    <td style={{ padding: '10px 0', color: 'var(--text-3)', textAlign: 'right' }}>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Zo verpakken we</h2>
            <p style={{ fontSize: 14, color: 'var(--text-2)', lineHeight: 1.65, marginTop: 14 }}>
              Elk bord gaat in een custom gesneden houten kist met gerecyclede schuimbescherming. De kist is stapelbaar, herbruikbaar, en heeft een QR-code met installatievideo.
            </p>
            <ul style={{ padding: 0, margin: '18px 0 0', listStyle: 'none', display: 'grid', gap: 10 }}>
              {['Houten kist — FSC gecertificeerd','Dimmer + afstandsbediening','3m stroomkabel','Ophangset met schroeven','Montagesjabloon op papier','Installatiehandleiding in NL/EN'].map(x => (
                <li key={x} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text)' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--accent)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, flexShrink: 0 }}>✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ padding: '64px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <Link to="/configurator" className="pill-btn" style={{ padding: '18px 32px', fontSize: 14 }}>Begin je ontwerp →</Link>
        </div>
      </section>

      <Footer />
      <Tweaks />
    </>
  );
}
