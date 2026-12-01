// ─────────────────────────────────────────────────────────────
//  Todo o conteúdo da "edição" mora aqui. Edite e o site muda.
// ─────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL
const img = (p) => `${base}${p}`

export const profile = {
  firstName: 'gyovanna',
  fullName: 'Gyovanna Blaustein',
  issue: 'edição 01',
  year: '2026',
  role: 'Desenvolvedora front-end',
  disciplines: ['front-end', '3D', 'visão computacional', 'UI'],

  avatar: img('img/avatar.webp'),
  avatarWink: img('img/avatar-wink.webp'),
  thinking: img('img/boneca-pensando.webp'),
  apps: img('img/boneca-apps.jpg'),
  cinema: img('img/boneca-cinema.jpg'),
  portrait: img('img/gyovanna.jpg'),
  cafe: img('img/boneca-cafe.jpg'),
  doll: img('img/boneca-sentada.webp'),

  coverLines: {
    left: [
      { kicker: 'matéria de capa', text: 'A desenvolvedora que ensinou o navegador a reconhecer rostos.' },
      { kicker: 'nesta edição', text: 'Os sites dela no ar, os clientes e o laboratório @blausteinlabs.' },
    ],
    right: [
      { kicker: 'perfil', text: 'Estética editorial com engenharia de verdade por trás.' },
      { kicker: 'bastidores', text: 'Por que todo site dela tem algo em 3D.' },
    ],
  },

  stats: [
    { value: '2025', label: 'em TI desde' },
    { value: '5', label: 'projetos no ar' },
    { value: '1', label: 'formação técnica' },
    { value: '12', label: 'ferramentas' },
  ],

  letter: {
    hello: 'oi, eu sou a gyovanna.',
    paragraphs: [
      'Não acredito em tecnologia fria nem em design vazio. Minha assinatura está na interseção entre direção estética e engenharia real: cada interface que eu construo precisa funcionar bem e também ter personalidade.',
      'Sempre fui uma criança curiosa. Em 2025 comecei a estudar TI no técnico do SENAI, e essa curiosidade virou código. Em 2026 comecei a trabalhar na área. Meu TCC ensina o navegador a reconhecer rostos em tempo real, e foi ali que eu descobri o que mais gosto de fazer: pegar algo complexo e transformar numa experiência simples, bonita e rápida.',
    ],
    quote: 'Cada projeto é pensado para ter fluidez, propósito e personalidade própria.',
    meta: [
      { label: 'função', value: 'Desenvolvedora front-end' },
      { label: 'foco', value: '3D, UI e visão computacional' },
      { label: 'ferramentas', value: 'React, Figma, SQL Server' },
      { label: 'status', value: 'Aberta a oportunidades' },
    ],
  },

  projects: [
    {
      id: 'tcc',
      kicker: 'TCC · visão computacional',
      name: 'prévia do tcc',
      year: '2026',
      url: 'https://gyblaustein.github.io/reconhecimento-facial/',
      image: img('projetos/tcc.jpg'),
      mobile: img('projetos/tcc-mobile.jpg'),
      text: 'Sistema de presença com reconhecimento facial: a apresentação interativa do conceito, do problema à solução, com protótipos que rodam direto no navegador.',
      tags: ['React', '3D', 'Visão computacional'],
    },
    {
      id: 'gah',
      kicker: 'jogos web',
      name: 'gah jogos',
      year: '2025',
      url: 'https://gyblaustein.github.io/gah-jogos/',
      image: img('projetos/gah.jpg'),
      mobile: img('projetos/gah-mobile.jpg'),
      text: 'Um arcade de jogos web: o jogador escolhe um personagem e entra num catálogo de jogos rápidos e responsivos, com a lógica escrita do zero.',
      tags: ['JavaScript', '60 FPS'],
    },
  ],

  // Sites feitos para clientes: aparecem ao vivo em notebook e celular.
  clients: [
    {
      id: 'gaby',
      client: 'Gaby Blaustein',
      field: 'Publicitária e estrategista UGC',
      kind: 'colaboração',
      year: '2025',
      url: 'https://portifolio-gaby.vercel.app/',
      image: img('projetos/gaby.jpg'),
      mobile: img('projetos/gaby-mobile.jpg'),
      title: 'autenticidade que converte',
      text: 'Portfólio da Gaby: uma identidade digital modular, com tipografia editorial, micro-interações e um caminho direto do primeiro olhar até a conversa no WhatsApp.',
      delivered: ['Identidade visual do site', 'Seções de formatos e portfólio', 'Contato direto pelo WhatsApp'],
      tags: ['React', 'Branding'],
      tone: { bg: '#f6eeeb', ink: '#2b2220', accent: '#b98a86' },
    },
    {
      id: 'marianna',
      client: 'Dra. Marianna Mármora',
      field: 'Médica nutróloga',
      kind: 'cliente real',
      year: '2025',
      url: 'https://portfolio-dra-mariana-49ki.vercel.app/',
      image: img('projetos/mariana.jpg'),
      mobile: img('projetos/mariana-mobile.jpg'),
      title: 'confiança em cada clique',
      text: 'Site da Dra. Marianna: apresentação, áreas de atuação, como funciona a consulta e o e-book, tudo pensado para transmitir confiança e levar ao agendamento.',
      delivered: ['Site institucional completo', 'Página do e-book', 'Agendamento a um clique'],
      tags: ['React', '99 Lighthouse'],
      tone: { bg: '#eef6f3', ink: '#0f3b37', accent: '#135c55' },
    },
  ],

  // @blausteinlabs: posts reais do Instagram (carrosséis). Arquivos em public/lab/.
  lab: {
    handle: 'blausteinlabs',
    url: 'https://www.instagram.com/blausteinlabs/',
    logo: img('lab/logo.png'),
    avatar: img('lab/logo-sq.jpg'),
    bio: 'Código, web design e tech news. O outro stein ;)',
    // Destaques (stories 9:16), em círculos acima dos posts
    stories: [
      {
        id: 'oi',
        label: 'boas-vindas',
        kind: 'story',
        title: 'boas-vindas ao blaustein labs',
        story: true,
        cover: img('lab/story-boas-vindas.jpg'),
        slides: [{ type: 'video', src: img('lab/story-boas-vindas.mp4'), poster: img('lab/story-boas-vindas.jpg') }],
      },
      {
        id: 'stack',
        label: 'stack',
        kind: 'story',
        title: 'as ferramentas que eu uso pra criar',
        story: true,
        cover: img('lab/story-stack.jpg'),
        slides: [{ type: 'image', src: img('lab/story-stack.jpg') }],
      },
    ],
    posts: [
      {
        id: 'sobre',
        kind: 'sobre mim',
        title: 'quem está por trás do blaustein',
        slides: [1, 2, 3, 4, 5, 6].map((n) => ({ type: 'image', src: img(`lab/sobre-0${n}.jpg`) })),
      },
      {
        id: 'news',
        kind: 'tech news · semana 47',
        title: 'a semana mais caótica da tecnologia',
        slides: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ type: 'image', src: img(`lab/news-0${n}.jpg`) })),
      },
      {
        id: 'motion',
        kind: 'prompts',
        title: '4 prompts que viram motion graphics no Claude',
        slides: [
          { type: 'image', src: img('lab/motion-01.jpg') },
          ...[2, 3, 4, 5].map((n) => ({ type: 'video', src: img(`lab/motion-0${n}.mp4`), poster: img(`lab/motion-0${n}.jpg`) })),
          { type: 'image', src: img('lab/motion-06.jpg') },
          { type: 'image', src: img('lab/motion-07.jpg') },
        ],
      },
    ],
  },

  tools: [
    { id: 'react', name: 'React', logo: img('tools/react.svg'), what: 'Biblioteca para interfaces reativas.', how: 'O motor dos meus sites, inclusive este.' },
    { id: 'js', name: 'JavaScript', logo: img('tools/javascript.svg'), what: 'A linguagem nativa da web.', how: 'Lógica de jogos, cálculos 3D e interações.' },
    { id: 'ts', name: 'TypeScript', logo: img('tools/typescript.svg'), what: 'JavaScript com tipagem.', how: 'Código mais seguro e fácil de escalar.' },
    { id: 'tensorflow', name: 'TensorFlow', logo: img('tools/tensorflow.svg'), what: 'Biblioteca de inteligência artificial e machine learning.', how: 'Junto com a Face API, é a base do reconhecimento facial do meu TCC.' },
    { id: 'css', name: 'CSS', logo: img('tools/css3.svg'), what: 'A linguagem de estilo da web.', how: 'Cartões, transições espaciais e cenas 3D.' },
    { id: 'tailwind', name: 'Tailwind', logo: img('tools/tailwindcss.svg'), what: 'CSS utilitário.', how: 'Design systems rápidos e consistentes.' },
    { id: 'figma', name: 'Figma', logo: img('tools/figma.svg'), what: 'Design de interfaces e protótipos.', how: 'O meu favorito: onde todo projeto começa antes do código.' },
    { id: 'sql', name: 'SQL Server', logo: img('tools/microsoftsqlserver.svg'), what: 'Banco de dados relacional.', how: 'Onde os dados dos sistemas ficam guardados e organizados.' },
    { id: 'git', name: 'Git e GitHub', logo: img('tools/git.svg'), what: 'Controle de versão distribuído.', how: 'Versionamento e publicação pelo GitHub Pages.' },
    { id: 'vercel', name: 'Vercel', logo: img('tools/vercel.svg'), what: 'Plataforma de deploy.', how: 'Os sites de clientes, do código ao ar em segundos.' },
    { id: 'canva', name: 'Canva', logo: img('tools/canva.svg'), what: 'Design gráfico rápido.', how: 'Posts, apresentações e peças do @blausteinlabs.' },
    { id: 'capcut', name: 'CapCut', logo: img('tools/capcut.png'), what: 'Edição de vídeo.', how: 'Os vídeos e reels dos meus conteúdos.' },
  ],

  // Trajetória: só fatos confirmados. O currículo completo está no LinkedIn.

  /* Projetos de design no Figma (telas exportadas dos arquivos dela). */
  figma: {
    glow: {
      name: 'GlowCare',
      kind: 'E-commerce de skincare',
      text: 'Loja de cuidados com a pele com catálogo, filtros por tipo de pele e necessidade, kits com desconto, cupons e cadastro de membro. Fiz primeiro o wireframe em baixa fidelidade e depois a versão final, para computador e celular.',
      url: 'https://www.figma.com/design/fPCAUP3aguybZfd4RBC0aI/Sin-t%C3%ADtulo',
      screens: [
        { id: 'catalogo', label: 'Catálogo', alta: img('figma/glow-catalogo-alta.webp'), baixa: img('figma/glow-catalogo-baixa.webp'), ratio: '1159 / 1000' },
        { id: 'ofertas', label: 'Ofertas', alta: img('figma/glow-ofertas-alta.webp'), baixa: img('figma/glow-ofertas-baixa.webp'), ratio: '1159 / 1000' },
        { id: 'sobre', label: 'Sobre', alta: img('figma/glow-sobre-alta.webp'), baixa: img('figma/glow-sobre-baixa.webp'), ratio: '1159 / 1000' },
        { id: 'mobile', label: 'Celular', alta: img('figma/glow-mobile-alta.webp'), baixa: img('figma/glow-mobile-baixa.webp'), ratio: '440 / 900', mobile: true },
      ],
    },
    others: [
      {
        id: 'ristorante',
        name: 'Ristorante',
        kind: 'Site de restaurante italiano · alta fidelidade',
        text: 'Página inicial com pratos em destaque e carrinho, página de serviços por faixa de preço com formulário de contato e a versão para celular.',
        url: 'https://www.figma.com/design/MLP4e0EwZygRjAu2ATTqi0/Ristorante?node-id=0-1',
        images: [img('figma/rist-home.webp'), img('figma/rist-servicos.webp')],
        phone: img('figma/rist-mobile.webp'),
      },
      {
        id: 'habga',
        name: 'HABGA',
        kind: 'Protótipo do TCC · do Figma ao código',
        text: 'O design da apresentação do sistema de presença com reconhecimento facial, desenhado no Figma para computador e celular antes de virar o site do TCC.',
        url: 'https://www.figma.com/proto/MyMpmIPQ10uTOMiRZHtUF5/Sin-t%C3%ADtulo?node-id=7-2',
        live: 'https://gyblaustein.github.io/reconhecimento-facial/',
        tall: img('figma/habga-desktop.webp'),
      },
    ],
  },

  /* Certificações: copiadas do LinkedIn, sem acrescentar nada. */
  certificates: [
    { title: 'Claude with the Anthropic API', issuer: 'Anthropic', date: 'mar. 2026', area: 'ia', note: 'Como transformar um chat em sistemas inteligentes e robustos: a base para construir aplicações de IA profissionais.' },
    { title: 'AI Fluency: Framework & Foundations', issuer: 'Anthropic', date: 'mar. 2026', area: 'ia', note: 'Conceitos, frameworks e aplicação estratégica da inteligência artificial.' },
    { title: 'Claude 101', issuer: 'Anthropic', date: 'mar. 2026', area: 'ia', note: 'Criação de prompts, produtividade, geração de conteúdo e uso prático da IA no dia a dia.' },
    { title: 'Microsoft Office Specialist: PowerPoint Associate (Office 2019)', issuer: 'Microsoft', date: 'mar. 2026', area: 'dados', note: 'Válida até mar. 2031.', url: 'https://www.credly.com/badges/e841a2dc-27df-4691-85bd-4591603f106a' },
    { title: 'Fundamentos de Orientação a Objetos', issuer: 'TIC em Trilhas', date: 'mar. 2026', area: 'prog' },
    { title: 'MTA: Introduction to Programming Using Python', issuer: 'MTA', date: 'nov. 2025', area: 'prog', note: 'Válida até nov. 2031.' },
    { title: 'Fluência: Fundamentos da Inteligência Artificial', issuer: 'SENAI São Paulo', date: 'jun. 2025', area: 'ia' },
    { title: 'Microsoft Power BI', issuer: 'SENAI São Paulo', date: 'mai. 2025', area: 'dados' },
    { title: 'Excel Básico', issuer: 'SENAI São Paulo', date: 'mai. 2025', area: 'dados' },
    { title: 'Ética na Inteligência Artificial', issuer: 'SENAI São Paulo', date: 'abr. 2025', area: 'ia' },
    { title: 'Por Dentro da Segurança Cibernética', issuer: 'SENAI São Paulo', date: 'abr. 2025', area: 'outras' },
    { title: 'Desvendando a Descarbonização', issuer: 'SENAI São Paulo', date: 'abr. 2025', area: 'outras' },
    { title: 'Competência Transversal: Segurança no Trabalho', issuer: 'SENAI São Paulo', date: 'abr. 2025', area: 'outras' },
    { title: 'Fundamentos do Python 1', issuer: 'SENAI São Paulo', date: 'jan. 2025', area: 'prog' },
  ],

  education: [
    {
      period: '2025',
      title: 'Comecei a estudar TI',
      place: 'Curso técnico · SENAI',
      text: 'Onde a curiosidade de criança virou código: o primeiro contato com programação e com o desenvolvimento de sistemas.',
    },
    {
      period: '2025',
      title: 'Primeiros sites para clientes',
      place: 'Gaby Blaustein e Dra. Marianna Mármora',
      text: 'Portfólio de uma criadora UGC e o site de uma médica nutróloga, do design no Figma até o ar na Vercel.',
    },
    {
      period: '2026',
      title: 'Comecei a trabalhar na área',
      place: 'Social media e criadora de conteúdo de IA',
      text: 'Hoje trabalho como social media e crio conteúdos sobre inteligência artificial.',
    },
    {
      period: '2026',
      title: 'TCC: presença com reconhecimento facial',
      place: 'SENAI',
      text: 'Um sistema de chamada em que o navegador reconhece o rosto do aluno, apresentado num site interativo.',
    },
    {
      period: '2026',
      title: 'Certificações em IA pela Anthropic',
      place: 'Claude 101 · AI Fluency · Claude with the Anthropic API',
      text: 'Do uso de prompts no dia a dia até a construção de aplicações de IA com a API do Claude.',
    },
  ],

  contact: {
    email: 'gyblaustein@gmail.com',
    whatsapp: { label: '(11) 98826-1247', href: 'https://wa.me/5511988261247' },
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gyovanna-blaustein-029610338/' },
      { label: 'Instagram', href: 'https://www.instagram.com/gy_blaustein/' },
      { label: 'GitHub', href: 'https://github.com/gyblaustein' },
    ],
  },
}
