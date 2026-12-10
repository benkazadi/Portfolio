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

// Interactive tactics. `solution` holds every accepted first move (SAN);
// `line` is the full continuation played back after a correct answer.
export const puzzles = [
  {
    id: 'fork', title: 'Knight fork', goal: 'White to move and win the rook.',
    fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
    solution: ['Nc7+'], line: ['Nc7+', 'Kd7', 'Nxa8'],
    hint: 'A knight can attack the king and the rook from one square.',
    idea: 'A fork is one piece attacking two targets at once. Knights fork best because their attack pattern is easy to miss.',
    explain: 'Nc7+ checks the king on e8 and hits the rook on a8 at the same time. The king has to move, so the rook is lost.',
  },
  {
    id: 'backrank', title: 'Back-rank mate', goal: 'White to move and mate in one.',
    fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
    solution: ['Re8#'], line: ['Re8#'],
    hint: 'The black king is boxed in by its own pawns. Which file is free?',
    idea: 'A castled king can become a prisoner of its own pawns. A rook or queen that reaches the back rank then delivers mate.',
    explain: 'Re8# slides along the back rank. The f7, g7 and h7 pawns take away every flight square, and nothing can block the check.',
  },
  {
    id: 'double', title: 'Double check', goal: 'White to move and win the queen.',
    fen: '8/4q1k1/8/8/3N4/8/1B6/6K1 w - - 0 1',
    solution: ['Nf5+'], line: ['Nf5+', 'Kg6', 'Nxe7'],
    hint: 'Move the knight so it both uncovers the bishop and attacks the queen.',
    idea: 'Double check means two pieces give check at once. The king must move, because blocking or capturing only stops one check.',
    explain: 'Nf5+ uncovers the bishop on b2 and lands on a square that attacks the queen. Because it is double check, Black has no time to save the queen.',
  },
  {
    id: 'skewer', title: 'Skewer the queen', goal: 'White to move and win the queen.',
    fen: '4q3/4k3/8/8/8/8/8/R5K1 w - - 0 1',
    solution: ['Re1+'], line: ['Re1+', 'Kf6', 'Rxe8'],
    hint: 'Line the rook up with the king, with the queen sitting behind it.',
    idea: 'A skewer is the reverse of a pin: the more valuable piece is in front. Check the king and take what stands behind it.',
    explain: 'Re1+ attacks the king along the e-file. The king must step aside, exposing the queen on e8, and Rxe8 collects it.',
  },
  {
    id: 'queenskewer', title: 'Queen skewer', goal: 'White to move and win the rook.',
    fen: '7r/6k1/8/7p/8/8/7Q/6K1 w - - 0 1',
    solution: ['Qe5+'], line: ['Qe5+', 'Kg6', 'Qxh8'],
    hint: 'Find the diagonal that checks the king and points at the rook.',
    idea: 'Diagonals are highways for the queen and bishop. A check along one can force the king off the line of a second target.',
    explain: 'Qe5+ checks along the a1–h8 diagonal. Once the king leaves g7, the same diagonal reaches the rook on h8, so Qxh8 wins it.',
  },
]

// Public-domain works kept as a reference shelf.
export const art = [
  { title: 'The Great Wave off Kanagawa', artist: 'Katsushika Hokusai', year: '1831', medium: 'Woodblock print',
    note: 'Motion held still: the curl of the wave against a quiet mountain.',
    src: '/art/great-wave.jpg', credit: 'https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg' },
  { title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer', year: '1665', medium: 'Oil on canvas',
    note: 'One highlight does almost all the work. A lesson in restraint.',
    src: '/art/girl-pearl-earring.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring.jpg' },
  { title: 'The Starry Night', artist: 'Vincent van Gogh', year: '1889', medium: 'Oil on canvas',
    note: 'Sky and village share one rhythm. Colour carrying motion.',
    src: '/art/starry-night.jpg', credit: 'https://commons.wikimedia.org/wiki/File:VanGogh-starry_night.jpg' },
  { title: 'Wanderer above the Sea of Fog', artist: 'Caspar David Friedrich', year: '1818', medium: 'Oil on canvas',
    note: 'Scale through silhouette: the figure small, the world enormous.',
    src: '/art/wanderer.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg' },
  { title: 'The Kiss', artist: 'Gustav Klimt', year: '1907–08', medium: 'Oil and gold leaf on canvas',
    note: 'Pattern doing the job of light. Gold as a material, not a colour.',
    src: '/art/the-kiss.jpg', credit: 'https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg' },
  { title: 'Mona Lisa', artist: 'Leonardo da Vinci', year: 'c. 1503–1519', medium: 'Oil on poplar panel',
    note: 'Soft edges and patient glazing. The background recedes in layers.',
    src: '/art/mona-lisa.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg' },
]

export const writing = [
  { title: 'Why I stopped using global state for server data', date: '2025-09', read: '6 min', href: '#' },
  { title: 'A field guide to keyboard accessibility', date: '2025-03', read: '9 min', href: '#' },
  { title: 'Designing a job scheduler you can reason about', date: '2024-11', read: '12 min', href: '#' },
]
