import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Nav, Footer } from '../components/Nav.jsx';
import NeonText from '../components/NeonText.jsx';
import Tweaks from '../components/Tweaks.jsx';
import { NEON_SCENES, calcPrice } from '../data/index.js';

function Field({ label, type = 'text', value, onChange, placeholder, full, required }) {
  const [focused, setFocused] = useState(false);
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, gridColumn: full ? '1 / -1' : 'auto' }}>
      <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.05em', color: 'var(--text-2)', textTransform: 'uppercase' }}>
        {label}{required && <span style={{ color: 'var(--accent)' }}> *</span>}
      </span>
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          padding: '12px 14px', background: 'var(--card)',
          border: `1px solid ${focused ? 'var(--accent)' : 'var(--line)'}`,
          borderRadius: 10, color: 'var(--text)', fontSize: 14, outline: 'none',
          transition: 'border-color .15s',
        }}
      />
    </label>
  );
}

function StepHeader({ n, title, done, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
      <span style={{
        width: 28, height: 28, borderRadius: '50%',
        background: done || active ? 'var(--accent)' : 'var(--card)',
        border: done || active ? 'none' : '1px solid var(--line)',
        color: '#fff', fontSize: 12, fontWeight: 700,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {done ? '✓' : n}
      </span>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{title}</h2>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: 'var(--text-2)' }}>{label}</span>
      <span style={{ fontWeight: 500 }}>{value}</span>
    </div>
  );
}

export default function Checkout() {
  const [step, setStep]       = useState(1);
  const [shipping, setShipping] = useState('standard');
  const [payment, setPayment]   = useState('ideal');

  const cart = { text: 'hello\ngorgeous', font: 'kaushan', color: 'pink', size: 'm', shape: 'cut', power: 'eu', scene: 0 };
  const price = calcPrice({ size: cart.size, color: cart.color, shape: cart.shape, power: cart.power, letters: 15 });
  const shippingCost = shipping === 'standard' ? 0 : shipping === 'express' ? 19.95 : 49;
  const vat   = Math.round(price * 0.21 * 100) / 100;
  const total = price + vat + shippingCost;

  return (
    <>
      <Nav />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 40px' }}>
        <div style={{ marginBottom: 32 }}>
          <Link to="/configurator" style={{ fontSize: 12, color: 'var(--text-3)' }}>← Terug naar configurator</Link>
          <h1 style={{ margin: '12px 0 0', fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>Afrekenen</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 48 }}>
          <div>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: 28, marginBottom: 16 }}>
              <StepHeader n={1} title="Contact" active={step === 1} done={step > 1} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Field label="Voornaam" placeholder="Sanne" required />
                <Field label="Achternaam" placeholder="de Vries" required />
                <Field label="E-mail" type="email" placeholder="sanne@voorbeeld.nl" full required />
                <Field label="Telefoon" type="tel" placeholder="+31 6 ..." full />
              </div>
            </div>

            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: 28, marginBottom: 16 }}>
              <StepHeader n={2} title="Verzendadres" active={step === 2} done={step > 2} />
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12 }}>
                <Field label="Straat" placeholder="Herengracht" full />
                <Field label="Huisnummer" placeholder="42" />
                <Field label="Toevoeging" placeholder="A" />
                <Field label="Postcode" placeholder="1015 BS" />
                <Field label="Stad" placeholder="Amsterdam" />
                <Field label="Land" placeholder="Nederland" />
              </div>
            </div>

            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: 28, marginBottom: 16 }}>
              <StepHeader n={3} title="Verzendmethode" active />
              <div style={{ display: 'grid', gap: 8 }}>
                {[
                  ['standard', 'Standaard verzending', '10-12 werkdagen · Gratis', 0],
                  ['express',  'Express',              '5-7 werkdagen · € 19,95',  19.95],
                  ['white',    'White-glove installatie', 'We komen het ophangen · € 49,00', 49],
                ].map(([id, t, d]) => (
                  <label key={id} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 16px',
                    border: shipping === id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: 10, cursor: 'pointer',
                    background: shipping === id ? 'var(--card-2)' : 'var(--card)',
                  }}>
                    <input type="radio" checked={shipping === id} onChange={() => setShipping(id)} style={{ accentColor: 'var(--accent)' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{t}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{d}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: 28 }}>
              <StepHeader n={4} title="Betaalmethode" active />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {[['ideal','iDEAL'],['card','Credit card'],['apple','Apple Pay'],['klarna','Klarna · later']].map(([id, t]) => (
                  <button key={id} onClick={() => setPayment(id)} style={{
                    padding: '14px 10px', borderRadius: 10,
                    border: payment === id ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                    background: payment === id ? 'var(--card-2)' : 'var(--card)',
                    color: 'var(--text)', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  }}>{t}</button>
                ))}
              </div>
            </div>
          </div>

          <aside>
            <div style={{ position: 'sticky', top: 100, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 16, padding: 24 }}>
              <h3 style={{ margin: '0 0 20px', fontSize: 14, fontWeight: 700, letterSpacing: '.06em' }}>JOUW BESTELLING</h3>

              <div style={{ display: 'flex', gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid var(--line)' }}>
                <div style={{
                  width: 100, height: 100, borderRadius: 10, flexShrink: 0,
                  backgroundImage: `url('${NEON_SCENES[cart.scene].url}')`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                  position: 'relative', overflow: 'hidden', background: '#000',
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.4)' }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <NeonText text={cart.text} color={cart.color} font={cart.font} size={18} glowIntensity={.85} />
                  </div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>Custom neon sign</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.5 }}>
                    "{cart.text.replace('\n', ' ')}"<br/>
                    80cm · Pink · Op maat<br/>
                    EU stekker met dimmer
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 8, fontSize: 13, marginBottom: 16 }}>
                <Row label="Subtotaal" value={`€ ${price.toFixed(2).replace('.', ',')}`} />
                <Row label="Verzending" value={shippingCost === 0 ? 'Gratis' : `€ ${shippingCost.toFixed(2).replace('.', ',')}`} />
                <Row label="BTW (21%)" value={`€ ${vat.toFixed(2).replace('.', ',')}`} />
              </div>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Totaal</span>
                <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>€ {total.toFixed(2).replace('.', ',')}</span>
              </div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                <input placeholder="Kortingscode" style={{
                  flex: 1, padding: '10px 12px', background: 'var(--card)',
                  border: '1px solid var(--line)', borderRadius: 10, color: 'var(--text)', fontSize: 13, outline: 'none',
                }} />
                <button className="pill-btn ghost" style={{ padding: '10px 16px', fontSize: 12 }}>Toepassen</button>
              </div>

              <button className="pill-btn" style={{ width: '100%', padding: 16, fontSize: 14 }}>
                Bestellen & betalen met {payment === 'ideal' ? 'iDEAL' : payment === 'card' ? 'kaart' : payment === 'apple' ? 'Apple Pay' : 'Klarna'}
              </button>

              <div style={{ marginTop: 20, display: 'flex', gap: 14, alignItems: 'center', fontSize: 11, color: 'var(--text-3)' }}>
                <span>🔒 Veilig betalen</span>
                <span>•</span>
                <span>14 dagen bedenktijd</span>
                <span>•</span>
                <span>2 jr garantie</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
      <Tweaks />
    </>
  );
}
