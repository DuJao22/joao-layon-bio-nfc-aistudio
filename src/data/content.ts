export const BRAND = {
  owner: 'JOÃO LAYON',
  studio: 'LAYON DEV',
  tagline: 'Sistemas, automações e produtos digitais com IA',
  instagramUrl: 'https://www.instagram.com/layon.dev/',
  instagramHandle: '@layon.dev',
  closingText: 'Encostou o cartão, chegou aqui. Me chama no Instagram @layon.dev',
} as const;

/**
 * Coloque aqui a URL ou caminho público de um arquivo MP4 (ex.: "/robo-em-acao.mp4")
 * quando quiser ativar o vídeo no capítulo 02. Enquanto estiver vazio, o espaço
 * exibe o poster em gradiente com a legenda "robô em ação" sem quebrar o layout.
 */
export const ROBOT_VIDEO_URL = '';
export const ROBOT_VIDEO_POSTER = '/src/assets/images/video_poster_robo_1798798173808.jpg';

export interface DemoItem {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  image: string;
  imageAlt: string;
  accent: string;
}

export const STORE_SERVICE = {
  title: 'Loja Digital + Cartão Fidelidade',
  description:
    'Vitrine ou cardápio personalizado para loja de roupas, hamburgueria e adega.',
  price: 'R$ 100',
  priceNote: 'único',
};

export const STORE_DEMOS: DemoItem[] = [
  {
    id: 'vitrine-roupas',
    title: 'Vitrine de roupas',
    category: 'Moda e vestuário',
    description: 'Catálogo visual pensado para abrir rápido no celular e mostrar cada peça com clareza.',
    url: 'https://layon-vitrine-roupas-demo.vercel.app',
    image: '/src/assets/images/demo_vitrine_roupas_1798798171681.jpg',
    imageAlt: 'Vitrine minimalista de roupas escuras e claras em showroom iluminado',
    accent: 'rgba(167, 139, 250, 0.24)',
  },
  {
    id: 'cardapio-digital',
    title: 'Cardápio digital',
    category: 'Hamburgueria e delivery',
    description: 'Itens organizados por categoria com leitura direta para o cliente escolher pelo celular.',
    url: 'https://layon-cardapio-digital-demo.vercel.app',
    image: '/src/assets/images/demo_cardapio_digital_1798798173775.jpg',
    imageAlt: 'Hambúrguer artesanal servido em prato escuro com iluminação âmbar',
    accent: 'rgba(245, 158, 11, 0.24)',
  },
  {
    id: 'mega-adega',
    title: 'Mega página de adega',
    category: 'Adega e bebidas',
    description: 'Página completa reunindo catálogo de bebidas e apresentação marcante da marca.',
    url: 'https://adega-copao-mega.vercel.app',
    image: '/src/assets/images/demo_adega_mega_1798798172918.jpg',
    imageAlt: 'Interior contemporâneo de adega com garrafas iluminadas em tom âmbar e violeta',
    accent: 'rgba(34, 211, 238, 0.22)',
  },
];

export const LAYON_WORK = {
  title: 'Layon Work',
  subtitle: 'Plataforma de diárias',
  description:
    'Empresa publica a diária, freelancer clica EU VOU e a empresa confirma.',
  steps: [
    { number: '01', label: 'Empresa publica' },
    { number: '02', label: 'Freelancer clica EU VOU' },
    { number: '03', label: 'Empresa confirma' },
  ],
  url: 'https://layon-work-como-funciona.vercel.app',
  ctaLabel: 'Ver como funciona',
};

export interface CourseItem {
  id: string;
  title: string;
  description: string;
  price: string;
  url: string;
  accent: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'micro-saas-24h',
    title: 'Micro SaaS 24 Horas',
    description: 'Crie e publique seu Micro SaaS em 24 horas.',
    price: 'R$ 39,90',
    url: 'https://lp-curso-saas.vercel.app/',
    accent: 'rgba(34, 211, 238, 0.24)',
  },
  {
    id: 'fabrica-canais-ia',
    title: 'Fábrica de Canais com IA',
    description: 'Canais automáticos.',
    price: 'R$ 19,97',
    url: 'https://fabrica-canais-vendas-joao.vercel.app',
    accent: 'rgba(167, 139, 250, 0.26)',
  },
];

export interface LabProject {
  id: string;
  title: string;
  description: string;
  url: string;
  span: string;
  accent: string;
  domain: string;
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'beauty-network',
    title: 'Beauty Network',
    description: 'Projeto no ar focado no universo de salão feminino.',
    url: 'https://beauty-salao-feminino-822u.onrender.com',
    span: 'md:col-span-2',
    accent: 'rgba(167, 139, 250, 0.22)',
    domain: 'Beleza e serviços',
  },
  {
    id: 'promptmaster',
    title: 'PromptMaster',
    description: 'Página dedicada a prompts organizados para uso prático.',
    url: 'https://pagina-prompts.vercel.app',
    span: 'md:col-span-1',
    accent: 'rgba(34, 211, 238, 0.22)',
    domain: 'Prompts e IA',
  },
  {
    id: 'slideai',
    title: 'SlideAI',
    description: 'Criação de apresentações apoiada por inteligência artificial.',
    url: 'https://slide-creator-beta.vercel.app',
    span: 'md:col-span-1',
    accent: 'rgba(245, 158, 11, 0.2)',
    domain: 'Apresentações',
  },
  {
    id: 'jogos-do-joao',
    title: 'Jogos do João',
    description: 'Experiências interativas e jogos publicados na web.',
    url: 'https://jogos-do-joao.vercel.app',
    span: 'md:col-span-1',
    accent: 'rgba(34, 211, 238, 0.2)',
    domain: 'Jogos web',
  },
  {
    id: 'todos-links',
    title: 'Todos os canais e sistemas',
    description: 'Central com todos os links, canais e sistemas publicados.',
    url: 'https://joao-layon-links.vercel.app',
    span: 'md:col-span-1',
    accent: 'rgba(167, 139, 250, 0.24)',
    domain: 'Hub completo',
  },
];

export const CHAPTER_NAV = [
  { id: 'servicos', label: 'Lojas' },
  { id: 'layon-work', label: 'Work' },
  { id: 'formacoes', label: 'Formações' },
  { id: 'laboratorio', label: 'Laboratório' },
] as const;
