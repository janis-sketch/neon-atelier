/* ——— Shared data: fonts, colors, scenes, pricing ——— */

// 40 fonts for the neon sign configurator
window.NEON_FONTS = [
  { id: 'dancing',       name: 'Nuoro',         family: "'Dancing Script', cursive" },
  { id: 'great-vibes',   name: 'Istanbul',      family: "'Great Vibes', cursive" },
  { id: 'allura',        name: 'Tokyo',         family: "'Allura', cursive" },
  { id: 'satisfy',       name: 'San Francisco', family: "'Satisfy', cursive" },
  { id: 'sacramento',    name: 'Bucharest',     family: "'Sacramento', cursive" },
  { id: 'pacifico',      name: 'Los Angeles',   family: "'Pacifico', cursive" },
  { id: 'kaushan',       name: 'Barcelona',     family: "'Kaushan Script', cursive" },
  { id: 'caveat',        name: 'Havana',        family: "'Caveat', cursive" },
  { id: 'marker',        name: 'Berlin',        family: "'Permanent Marker', cursive" },
  { id: 'rock-salt',     name: 'Moscow',        family: "'Rock Salt', cursive" },
  { id: 'monoton',       name: 'Miami',         family: "'Monoton', cursive" },
  { id: 'audiowide',     name: 'Sydney',        family: "'Audiowide', cursive" },
  { id: 'bungee',        name: 'Lisbon',        family: "'Bungee', cursive" },
  { id: 'bungee-shade',  name: 'Shanghai',      family: "'Bungee Shade', cursive" },
  { id: 'bungee-inline', name: 'Singapore',     family: "'Bungee Inline', cursive" },
  { id: 'shrikhand',     name: 'New York',      family: "'Shrikhand', cursive" },
  { id: 'alfa-slab',     name: 'Vienna',        family: "'Alfa Slab One', serif" },
  { id: 'staatliches',   name: 'Bangkok',       family: "'Staatliches', sans-serif" },
  { id: 'righteous',     name: 'Amsterdam',     family: "'Righteous', sans-serif" },
  { id: 'fredoka',       name: 'Rio',           family: "'Fredoka', sans-serif" },
  { id: 'lobster',       name: 'Buenos Aires',  family: "'Lobster', cursive" },
  { id: 'yellowtail',    name: 'Rome',          family: "'Yellowtail', cursive" },
  { id: 'cookie',        name: 'Prague',        family: "'Cookie', cursive" },
  { id: 'parisienne',    name: 'Parijs',        family: "'Parisienne', cursive" },
  { id: 'tangerine',     name: 'Cairo',         family: "'Tangerine', cursive" },
  { id: 'pinyon',        name: 'Valencia',      family: "'Pinyon Script', cursive" },
  { id: 'homemade',      name: 'Oslo',          family: "'Homemade Apple', cursive" },
  { id: 'saint-delafield',name: 'Kyoto',        family: "'Mrs Saint Delafield', cursive" },
  { id: 'herr-von',      name: 'Marrakech',     family: "'Herr Von Muellerhoff', cursive" },
  { id: 'italianno',     name: 'Milaan',        family: "'Italianno', cursive" },
  { id: 'mr-dafoe',      name: 'Seoul',         family: "'Mr Dafoe', cursive" },
  { id: 'shadows',       name: 'Toronto',       family: "'Shadows Into Light', cursive" },
  { id: 'indie',         name: 'Dublin',        family: "'Indie Flower', cursive" },
  { id: 'amatic',        name: 'Athene',        family: "'Amatic SC', sans-serif" },
  { id: 'bebas',         name: 'Madrid',        family: "'Bebas Neue', sans-serif" },
  { id: 'anton',         name: 'Chicago',       family: "'Anton', sans-serif" },
  { id: 'press-start',   name: 'Arcade',        family: "'Press Start 2P', monospace" },
  { id: 'faster',        name: 'Monaco',        family: "'Faster One', cursive" },
  { id: 'rubik-glitch',  name: 'Reykjavik',     family: "'Rubik Glitch', cursive" },
  { id: 'italic-ui',     name: 'Utrecht',       family: "Georgia, serif", italic: true },
];

// Neon colors — each with core, rgb for glow, and a label
window.NEON_COLORS = [
  { id: 'warm-white',  label: 'White',       core: '#ffffff', rgb: '255, 244, 209', price: 0 },
  { id: 'soft-white',  label: 'Warm White',  core: '#fff2c9', rgb: '255, 230, 170', price: 0 },
  { id: 'yellow',      label: 'Yellow',      core: '#fffadf', rgb: '255, 230, 60',  price: 0 },
  { id: 'soft-orange', label: 'Soft Orange', core: '#ffe7cc', rgb: '255, 180, 114', price: 0 },
  { id: 'orange',      label: 'Orange',      core: '#ffd9b8', rgb: '255, 122, 26',  price: 0 },
  { id: 'red',         label: 'Red',         core: '#ffd0d3', rgb: '255, 40, 46',   price: 0 },
  { id: 'peachy',      label: 'Peachy Pink', core: '#ffe3eb', rgb: '255, 154, 176', price: 0 },
  { id: 'hot-pink',    label: 'Hot Pink',    core: '#ffd4ea', rgb: '255, 45, 158',  price: 0 },
  { id: 'pink',        label: 'Pink',        core: '#ffd9ee', rgb: '255, 96, 197',  price: 0 },
  { id: 'purple',      label: 'Purple',      core: '#e7d6ff', rgb: '162, 75, 255',  price: 0 },
  { id: 'blue',        label: 'Blue',        core: '#cedaff', rgb: '46, 107, 255',  price: 0 },
  { id: 'ice',         label: 'Ice Blue',    core: '#d8f0ff', rgb: '92, 209, 255',  price: 0 },
  { id: 'green',       label: 'Green',       core: '#d3ffde', rgb: '48, 255, 125',  price: 0 },
  { id: 'rgb',         label: 'Multi RGB',   core: '#ffffff', rgb: '255, 45, 158',  price: 60, multi: true },
];

// Background scenes — dark interior Unsplash photos
window.NEON_SCENES = [
  { id: 'living-dark',  label: 'Woonkamer',  url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80&auto=format&fit=crop' },
  { id: 'bedroom',      label: 'Slaapkamer', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1600&q=80&auto=format&fit=crop' },
  { id: 'office',       label: 'Kantoor',    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80&auto=format&fit=crop' },
  { id: 'bar',          label: 'Bar',        url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1600&q=80&auto=format&fit=crop' },
  { id: 'cafe',         label: 'Café',       url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=80&auto=format&fit=crop' },
  { id: 'gym',          label: 'Sportschool',url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80&auto=format&fit=crop' },
  { id: 'salon',        label: 'Salon',      url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80&auto=format&fit=crop' },
  { id: 'brick',        label: 'Bakstenen muur', url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1600&q=80&auto=format&fit=crop' },
  { id: 'studio',       label: 'Studio',     url: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1600&q=80&auto=format&fit=crop' },
];

// Backing shapes
window.NEON_SHAPES = [
  { id: 'cut',       label: 'Op maat',     desc: 'Volgt de vorm van je tekst', price: 0 },
  { id: 'rect',      label: 'Rechthoek',   desc: 'Rechthoekige achtergrondplaat', price: 25 },
  { id: 'rounded',   label: 'Afgerond',    desc: 'Rechthoek met ronde hoeken',    price: 30 },
  { id: 'circle',    label: 'Cirkel',      desc: 'Ronde achtergrondplaat',        price: 35 },
  { id: 'cloud',     label: 'Wolk',        desc: 'Wolkvormige achtergrond',       price: 45 },
];

// Size options (width in cm) with price multipliers
window.NEON_SIZES = [
  { id: 'xs',  label: 'XS',  width: 40,  price: 0.7 },
  { id: 's',   label: 'S',   width: 60,  price: 1.0 },
  { id: 'm',   label: 'M',   width: 80,  price: 1.35 },
  { id: 'l',   label: 'L',   width: 100, price: 1.75 },
  { id: 'xl',  label: 'XL',  width: 120, price: 2.25 },
  { id: 'xxl', label: 'XXL', width: 150, price: 2.9 },
];

// Power / dimmer
window.NEON_POWER = [
  { id: 'eu',  label: 'EU stekker',    desc: 'Standaard NL/EU adapter met dimmer', price: 0 },
  { id: 'usb', label: 'USB-C',         desc: 'Voor kleine formaten, mobile use',   price: 0 },
  { id: 'battery', label: 'Oplaadbaar', desc: 'Tot 8u op accu, oplaadbaar',        price: 35 },
  { id: 'hardwire',label: 'Vaste aansluiting', desc: 'Direct op 230V, voor pro installatie', price: 20 },
];

// Base price calculation
window.calcPrice = function(opts) {
  const {size, color, shape, power, letters, font} = opts;
  const sizeObj = NEON_SIZES.find(s => s.id === size) || NEON_SIZES[1];
  const colorObj = NEON_COLORS.find(c => c.id === color) || NEON_COLORS[0];
  const shapeObj = NEON_SHAPES.find(s => s.id === shape) || NEON_SHAPES[0];
  const powerObj = NEON_POWER.find(p => p.id === power) || NEON_POWER[0];
  const base = 175;
  const letterCost = Math.max(0, (letters || 8) - 5) * 8;
  const total = (base + letterCost) * sizeObj.price + colorObj.price + shapeObj.price + powerObj.price;
  return Math.round(total);
};
