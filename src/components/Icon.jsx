export default function Icon({ name, size = 16, stroke = 1.5 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'home':       return <svg {...common}><path d="M3 10l9-7 9 7"/><path d="M5 9v11h14V9"/></svg>;
    case 'power':      return <svg {...common}><path d="M12 2v10"/><path d="M5.64 6.64A9 9 0 1 0 18.36 6.64"/></svg>;
    case 'ruler':      return <svg {...common}><path d="M2 17L17 2l5 5L7 22z"/><path d="M6 13l1.5 1.5M10 9l1.5 1.5M14 5l1.5 1.5"/></svg>;
    case 'reset':      return <svg {...common}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/></svg>;
    case 'upload':     return <svg {...common}><path d="M12 3v14"/><path d="M5 10l7-7 7 7"/><path d="M5 21h14"/></svg>;
    case 'check':      return <svg {...common}><path d="M5 12l5 5L20 6"/></svg>;
    case 'align-left':   return <svg {...common}><path d="M3 6h12M3 12h18M3 18h10"/></svg>;
    case 'align-center': return <svg {...common}><path d="M6 6h12M3 12h18M5 18h14"/></svg>;
    case 'align-right':  return <svg {...common}><path d="M9 6h12M3 12h18M11 18h10"/></svg>;
    default: return null;
  }
}
