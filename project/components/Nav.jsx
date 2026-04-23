/* Nav — shared header */
function Nav({ current = 'home' }) {
  const links = [
    { id: 'home',        label: 'Home',         href: 'index.html' },
    { id: 'configurator',label: 'Ontwerp je sign', href: 'configurator.html' },
    { id: 'gallery',     label: 'Galerij',      href: 'gallery.html' },
    { id: 'how',         label: 'Hoe het werkt',href: 'how-it-works.html' },
    { id: 'about',       label: 'Over ons',     href: 'about.html' },
  ];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(10,10,11,.75)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--line)',
      padding: '14px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <a href="index.html" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          fontFamily: "'Great Vibes', cursive", fontSize: 28, color: '#fff',
          textShadow: '0 0 10px rgba(255,45,158,.85), 0 0 24px rgba(255,45,158,.5)',
          lineHeight: 1,
        }}>Neon</span>
        <span style={{ fontWeight: 800, letterSpacing: '0.15em', fontSize: 13 }}>ATELIER</span>
      </a>
      <nav style={{ display: 'flex', gap: 32 }}>
        {links.map(l => (
          <a key={l.id} href={l.href} style={{
            fontSize: 13, fontWeight: 500,
            color: l.id === current ? 'var(--text)' : 'var(--text-2)',
            borderBottom: l.id === current ? '1.5px solid var(--accent)' : '1.5px solid transparent',
            paddingBottom: 4,
          }}>{l.label}</a>
        ))}
      </nav>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <a href="gallery.html" style={{ fontSize: 13, color: 'var(--text-2)' }}>Inspiratie</a>
        <a href="configurator.html" className="pill-btn" style={{ padding: '10px 18px', fontSize: 13 }}>
          Ontwerp nu
        </a>
      </div>
    </header>
  );
}
window.Nav = Nav;

function Footer() {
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
      <FooterCol title="Shop" items={[['Configurator', 'configurator.html'], ['Galerij', 'gallery.html'], ['Cadeaubon', '#'], ['Sale', '#']]} />
      <FooterCol title="Help" items={[['FAQ', 'faq.html'], ['Verzending', 'shipping.html'], ['Retourneren', '#'], ['Contact', '#']]} />
      <FooterCol title="Over" items={[['Ons verhaal', 'about.html'], ['Hoe het werkt', 'how-it-works.html'], ['Pers', '#'], ['Duurzaamheid', '#']]} />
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
        {items.map(([l, h]) => <li key={l}><a href={h} style={{ fontSize: 13, color: 'var(--text-2)' }}>{l}</a></li>)}
      </ul>
    </div>
  );
}
window.Footer = Footer;
