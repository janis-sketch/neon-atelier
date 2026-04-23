/* NeonText — realistic CSS neon sign rendering
   Props:
   - text: string
   - color: color id from NEON_COLORS
   - font: font id from NEON_FONTS
   - size: number (font-size in px, default 120)
   - glowIntensity: number, 0-2 default 1
   - on: boolean (power state)
*/
const NeonText = ({ text, color, font, size = 120, glowIntensity = 1, on = true, align = 'center', maxLines = 3 }) => {
  const colorObj = window.NEON_COLORS.find(c => c.id === color) || window.NEON_COLORS[0];
  const fontObj  = window.NEON_FONTS.find(f => f.id === font)   || window.NEON_FONTS[0];
  const rgb = colorObj.rgb;
  const g = on ? glowIntensity : 0;

  const lines = (text || '').split('\n').slice(0, maxLines);

  const neonStyle = {
    fontFamily: fontObj.family,
    fontSize: `${size}px`,
    lineHeight: 1.05,
    color: on ? '#fff' : '#2a2820',
    textAlign: align,
    fontStyle: fontObj.italic ? 'italic' : 'normal',
    fontWeight: 400,
    whiteSpace: 'pre',
    textShadow: on ? `
      0 0 ${2 * g}px rgba(255,255,255,.95),
      0 0 ${6 * g}px rgba(${rgb},.95),
      0 0 ${14 * g}px rgba(${rgb},.85),
      0 0 ${28 * g}px rgba(${rgb},.7),
      0 0 ${56 * g}px rgba(${rgb},.55)
    ` : 'none',
    filter: on ? `drop-shadow(0 0 ${8*g}px rgba(${rgb},.6)) drop-shadow(0 0 ${24*g}px rgba(${rgb},.4))` : 'none',
    transition: 'text-shadow .25s, color .25s, filter .25s',
    animation: on ? 'neon-flicker 7s infinite' : 'none',
    userSelect: 'none',
    pointerEvents: 'none',
  };

  return (
    <div className="neon-wrap" style={{ position: 'relative', display: 'inline-block' }}>
      <div className="neon-text" style={neonStyle}>
        {lines.length ? lines.map((l, i) => <div key={i}>{l || '\u00A0'}</div>) : '\u00A0'}
      </div>
    </div>
  );
};

window.NeonText = NeonText;
