export const profile = {
  name: 'Ben Kazadi',
  initials: 'Xero',
  role: 'Web Developer',
  timeZone: 'Africa/Lusaka',
  city: 'Kitwe',
  available: true,
  availability: 'Open to select projects from January',
  statement: 'I build interfaces that stay fast and legible as they grow, and the backends and tooling underneath them.',
  email: 'kazadiben@proton.me',
  socials: [
    {label: 'Instagram', href: 'https://www.instagram.com/xero.codes'},
    { label: 'GitHub', href: 'https://github.com/benkazadi' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-kazadi-305359386' },
    { label: 'Read.cv', href: 'https://read.cv/' },
  ],
  stack: ['React', 'Express', 'Node', 'Postgres', 'C++', 'Docker', 'Python', 'CSS', 'Linux', 'Javaz'],
}

export const accents = [
  { name: 'Green', hue: 152 }
]

export const about = {
  statement:
    'I always loved creating. The thought of conjuring something that has value out of thin air always amazed me. It is this love for creation that got me into programming, writing, drawing and playing piano.',
  photo: '/me.png',
  caption: 'Portrait',
}

// kind picks the preview wireframe: table | chart | cli | kit | api
export const domains = ['Frontend', 'Backend', 'Full Stack']
export const projects = [
  { id: 'p1', title: 'Acadaily', year: 2026, domain: 'Full Stack', kind: 'table',
    summary: 'A planner built around how university students actually live: terms, classes, deadlines, and the gaps in between.',
    notes: 'General-purpose tools (Google Calendar, Notion, to-do apps) treat a student\'s week like anyone else\'s. Acadaily understands the academic structure: terms, courses, recurring classes, and weighted deadlines, and builds the planning experience around them.',
    stack: ['React', 'CSS', 'Node', 'Express', 'Postgres'], demo: null, repo: 'https://github.com/benkazadi/Acadaily' },
  { id: 'p2', title: 'Sovereign', year: 2026, domain: 'Full Stack', kind: 'api',
    summary: 'A real-time multiplayer geopolitical strategy game where players represent competing nations fighting for global dominance.',
    notes: 'Enter a shared 15 × 15 battlefield, expand your influence, accumulate military action points and eliminate rival nations. Form alliances, negotiate treaties, coordinate attacks, exchange resources and manipulate your opponents.',
    stack: ['Node', 'MySQL', 'Docker', 'React', 'CSS', 'Express'], demo: 'https://sovereign-2s3h.onrender.com/', repo: 'https://github.com/benkazadi/Sovereign' },
  { id: 'p3', title: 'WarpShare', year: 2026, domain: 'Frontend', kind: 'cli',
    summary: 'Instant file sharing CLI tool (Local Wi-Fi & Remote Internet)',
    notes: 'WarpShare lets someone share files directly from their own device and give another person a link to browse, download, and work with those files immediately.',
    stack: ['Python', 'Shell', 'HTML', 'CSS', 'Javascript'], demo: 'https://www.dconco.tech/tools/warpshare', repo: 'https://github.com/hallofcodes/WarpShare' },
  { id: 'p4', title: 'Folio', year: 2026, domain: 'Frontend', kind: 'kit',
    summary: 'Wallpaper download web page',
    notes: 'Minimal design, responsive pages.',
    stack: ['React', 'Javascript', 'CSS'], demo: null, repo: 'https://github.com/benkazadi/folio' },
  { id: 'p5', title: 'Xonar Quants', year: 2026, domain: 'Backend', kind: 'chart',
    summary: 'A platform for market analysis and trading insights',
    notes: 'Xonar Quants focuses on quantitative thinking, market structure, disciplined execution and trader education',
    stack: ['Python', 'Node', 'Postgres', 'Linux/CLI'], demo: null, repo: 'https://github.com/benkazadi/XonarEnterprises' },
]

// `used` lists project ids from the index above.
export const skills = {
  Frontend: [
    { name: 'React', used: ['p1', 'p4'], note: 'Composition over configuration; state lives as close to where it changes as possible.' },
    { name: 'TypeScript', used: ['p1', 'p4'], note: 'Discriminated unions that make impossible UI states unrepresentable.' },
    { name: 'CSS', used: ['p4'], note: 'Tokens, container queries and as little JS-driven layout as possible.' },
    { name: 'Web Workers', used: ['p1'], note: 'Heavy diffing off the main thread keeps input under 16ms.' },
  ],
  Backend: [
    { name: 'Node', used: ['p2', 'p5'], note: 'Streams and bounded queues before reaching for a framework.' },
    { name: 'Postgres', used: ['p2', 'p5'], note: 'Advisory locks, partial indexes and boring, reliable migrations.' },
  ],
  Systems: [
    { name: 'Docker', used: ['p2', 'p3'], note: 'Small layered images and reproducible local parity.' },
    { name: 'Linux/CLI', used: ['p3', 'p5'], note: 'Shell tooling that removes repetitive steps for the whole team.' },
    { name: 'Python', used: ['p3'], note: 'For tools that need to start fast and be easy to ship.' },
  ],
}

export const piano = {
  intro: 'One octave. Click, drag across the keys, or focus the strip and play A W S E D F T G Y H U J K.',
  learning: [
    { piece: 'Gymnopédie No. 1', composer: 'Erik Satie' },
    { piece: 'Nocturne in E-flat, Op. 9 No. 2', composer: 'Frédéric Chopin' },
    { piece: 'Clair de Lune', composer: 'Claude Debussy' },
    { piece: 'Ode to Joy', composer: 'Ludwig van Beethoven', bpm: 112,
      tune: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2' },
    { piece: 'Twinkle, Twinkle, Little Star', composer: 'Traditional', bpm: 108,
      tune: 'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2' },
    { piece: 'Frère Jacques', composer: 'Traditional (simplified)', bpm: 120,
      tune: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G4 C4:2' },
  ],
}

export const chess = {
  title: 'Légal’s Mate',
  note: 'Give up the queen to drag the defender out of position, then finish with a minor-piece mate.',
  pgn: '1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5#',
  comments: { 9: 'The bait: take the knight and the queen goes.', 10: 'Check pulls the king forward.', 12: 'Mate. Bishop and two knights are enough.' },
}

const plate = (bg, a, b, shape) => {
  const s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><rect width='400' height='500' fill='${bg}'/>${shape(a, b)}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(s)}`
}
// Replace each `src` with your own image path (e.g. '/art/study-01.jpg').
export const art = [
  { title: 'Study in two circles', medium: 'Gouache on paper', year: 2025, note: 'Warm-up from a sketchbook, fifteen minutes.',
    src: plate('#d8d4c8', '#2f5d57', '#b8553a', (a, b) => `<circle cx='160' cy='230' r='110' fill='${a}'/><circle cx='250' cy='290' r='80' fill='${b}' opacity='.9'/>`) },
  { title: 'Horizon, loose', medium: 'Ink wash', year: 2025, note: 'Single pass, no pencil underdrawing.',
    src: plate('#e6e3da', '#2b2d33', '#8f9aa3', (a, b) => `<rect y='300' width='400' height='200' fill='${b}'/><rect y='280' width='400' height='6' fill='${a}'/><circle cx='290' cy='170' r='40' fill='${a}'/>`) },
  { title: 'Stairwell', medium: 'Charcoal', year: 2024, note: 'Value study of a stairwell at noon.',
    src: plate('#cfcbc0', '#25262a', '#6f7378', (a, b) => `<path d='M40 460 L40 360 L120 360 L120 280 L200 280 L200 200 L280 200 L280 120 L360 120 L360 460Z' fill='${a}'/><path d='M360 120 L360 460 L300 460 L300 140Z' fill='${b}'/>`) },
  { title: 'Fragments', medium: 'Collage and pencil', year: 2024, note: 'Torn paper, graphite and one stubborn line.',
    src: plate('#dad6cb', '#9c3d2a', '#3a4a60', (a, b) => `<rect x='70' y='90' width='150' height='190' fill='${a}'/><rect x='170' y='200' width='170' height='210' fill='${b}' opacity='.9'/><line x1='40' y1='60' x2='360' y2='450' stroke='#222' stroke-width='3'/>`) },
  { title: 'Night market', medium: 'Gouache', year: 2023, note: 'Colour-key study, three hues only.',
    src: plate('#1f2a33', '#e0a53c', '#4e8f86', (a, b) => `<rect x='50' y='260' width='300' height='180' fill='${b}'/><circle cx='120' cy='180' r='36' fill='${a}'/><circle cx='220' cy='150' r='26' fill='${a}' opacity='.8'/><circle cx='300' cy='200' r='30' fill='${a}' opacity='.6'/>`) },
]

export const writing = [
  { title: 'Why I stopped using global state for server data', date: '2025-09', read: '6 min', href: '#' },
  { title: 'A field guide to keyboard accessibility', date: '2025-03', read: '9 min', href: '#' },
  { title: 'Designing a job scheduler you can reason about', date: '2024-11', read: '12 min', href: '#' },
]
