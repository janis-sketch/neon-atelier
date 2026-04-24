import { Link, useLocation } from 'react-router-dom';

const LINKS = [
  { id: 'home',        label: 'Home',            to: '/' },
  { id: 'configurator',label: 'Ontwerp je sign', to: '/configurator' },
  { id: 'gallery',     label: 'Galerij',         to: '/galerij' },
  { id: 'how',         label: 'Hoe het werkt',   to: '/hoe-het-werkt' },
  { id: 'about',       label: 'Over ons',        to: '/over-ons' },
];

export function Nav() {
  const loc = useLocation();

  const current = loc.pathname === '/' ? 'home'
    : loc.pathname.startsWith('/configurator') ? 'configurator'
    : loc.pathname.startsWith('/galerij') ? 'gallery'
    : loc.pathname.startsWith('/hoe') ? 'how'
    : loc.pathname.startsWith('/over') ? 'about'
    : '';

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(10,10,11,.75)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--line)',
      padding: '14px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          fontFamily: "'Great Vibes', cursive", fontSize: 28, color: '#fff',
          textShadow: '0 0 10px rgba(255,45,158,.85), 0 0 24px rgba(255,45,158,.5)',
          lineHeight: 1,
        }}>Neon</span>
        <span style={{ fontWeight: 800, letterSpacing: '0.15em', fontSize: 13 }}>ATELIER</span>
      </Link>
      <nav style={{ display: 'flex', gap: 32 }}>
        {LINKS.map(l => (
          <Link key={l.id} to={l.to} style={{
            fontSize: 13, fontWeight: 500,
            color: l.id === current ? 'var(--text)' : 'var(--text-2)',
            borderBottom: l.id === current ? '1.5px solid var(--accent)' : '1.5px solid transparent',
            paddingBottom: 4,
          }}>{l.label}</Link>
        ))}
      </nav>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <Link to="/galerij" style={{ fontSize: 13, color: 'var(--text-2)' }}>Inspiratie</Link>
        <Link to="/configurator" className="pill-btn" style={{ padding: '10px 18px', fontSize: 13 }}>
          Ontwerp nu
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--line)',
      padding: '64px 40px 40px',
      background: 'var(--surface)',
      display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 48,
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <span style={{
            fontFamily: "'Great Vibes', cursive", fontSize: 32, color: '#fff',
            textShadow: '0 0 12px rgba(255,45,158,.85), 0 0 26px rgba(255,45,158,.5)', lineHeight: 1,
          }}>Neon</span>
          <span style={{ fontWeight: 800, letterSpacing: '.15em', fontSize: 14 }}>ATELIER</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-3)', lineHeight: 1.6, maxWidth: 320 }}>
          Handgemaakte LED neon-signs, ontworpen in Amsterdam. Elk bord is op maat gebouwd voor jouw ruimte.
        </p>
      </div>
      <FooterCol title="Shop" items={[['Configurator', '/configurator'], ['Galerij', '/galerij'], ['Cadeaubon', '#'], ['Sale', '#']]} />
      <FooterCol title="Help" items={[['FAQ', '/hoe-het-werkt'], ['Verzending', '/verzending'], ['Retourneren', '#'], ['Contact', '#']]} />
      <FooterCol title="Over" items={[['Ons verhaal', '/over-ons'], ['Hoe het werkt', '/hoe-het-werkt'], ['Pers', '#'], ['Duurzaamheid', '#']]} />
      <FooterCol title="Volg ons" items={[['Instagram', '#'], ['TikTok', '#'], ['Pinterest', '#'], ['Nieuwsbrief', '#']]} />
      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-3)', paddingTop: 24, borderTop: '1px solid var(--line)', marginTop: 24 }}>
        <span>© 2026 Neon Atelier B.V. — KvK 12345678</span>
        <span>Made with ♥ in Amsterdam</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }) {
  return (
    <div>
      <h4 style={{ margin: '0 0 14px', fontSize: 12, fontWeight: 700, letterSpacing: '.1em' }}>{title.toUpperCase()}</h4>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(([l, h]) => (
          <li key={l}>
            {h.startsWith('/') ? (
              <Link to={h} style={{ fontSize: 13, color: 'var(--text-2)' }}>{l}</Link>
            ) : (
              <a href={h} style={{ fontSize: 13, color: 'var(--text-2)' }}>{l}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
