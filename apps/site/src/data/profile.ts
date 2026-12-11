import type { Lang } from '../i18n/ui';
export const person = {
  name: 'Acidiney Dias',
  email: 'hireme@acidineydias.dev',
  cv: 'https://www.icloud.com/iclouddrive/085LivXm9viWS4vaAp-R_twpg',
  url: 'https://acidineydias.dev',
  jobTitle: 'Senior Software Engineer',
  location: 'Portugal',
};

export const social = [
  { label: 'GitHub', href: 'https://github.com/acidiney' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/acidineydias' },
  { label: 'X', href: 'https://x.com/acidineydias' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCMjOcKmA1UjiimzRDNZ_uOQ' },
];

export const companies = [
  {
    id: 'tauview',
    name: 'TauView',
    link: { project: 'tauview' },
    chip: 'amber',
    logo: { src: '/logos/tauview.webp', invertInDark: false, wide: false, srcDark: null },
    about: {
      en: 'BODIVA shares, Angolan Treasury Bonds, order book depth, issuer filings and Tau AI in one place.',
      pt: 'Acções, Obrigações do Tesouro, livro de ordens, relatórios de empresas e Tau AI para acompanhar a BODIVA num só lugar.',
    },
    detail: {
      en: 'My own product. Live on the web, with iOS and Android apps in development.',
      pt: 'O meu próprio produto. Já disponível na web, com apps iOS e Android em desenvolvimento.',
    },
  },
  {
    id: 'aubay',
    name: 'Aubay',
    link: { url: 'https://aubay.pt' },
    chip: 'blue',
    logo: { src: '/logos/aubay.webp', invertInDark: false, wide: false, srcDark: null },
    about: {
      en: 'IT consulting group with teams across Europe.',
      pt: 'Grupo de consultoria em IT com equipas em vários países da Europa.',
    },
    detail: {
      en: 'Senior Software Engineer since 2025, on pre-sale tools for electric Mercedes-Benz cars.',
      pt: 'Engenheiro de Software Sénior desde 2025, em ferramentas de pré-venda para os elétricos da Mercedes-Benz.',
    },
  },
  {
    id: 'itgest',
    name: 'ITGest',
    link: { url: 'https://itgest.pt' },
    chip: 'rose',
    logo: { src: '/logos/itgest.png', invertInDark: true, wide: false, srcDark: null },
    about: {
      en: 'International technology and information systems company, focused on digital transformation projects across industries.',
      pt: 'Empresa internacional de tecnologia e sistemas de informação, especializada em projetos de transformação digital em várias indústrias.',
    },
    detail: {
      en: 'DevOps engineer and product owner in Angola, then senior developer in Portugal.',
      pt: 'Engenheiro DevOps e product owner em Angola, depois programador sénior em Portugal.',
    },
  },
  {
    id: 'paga-so',
    name: 'Paga Só',
    link: null,
    chip: 'green',
    logo: { src: '/logos/paga-so.webp', invertInDark: false, wide: true, srcDark: '/logos/paga-so-dark.webp' },
    about: {
      en: 'A payment gateway I started in 2016 as a high-school project, later renamed Kutena.',
      pt: 'Um gateway de pagamentos que comecei em 2016 como projeto do secundário, mais tarde rebatizado Kutena.',
    },
    detail: {
      en: 'My first product. In late 2020 it joined LISPA, the Banco Nacional de Angola’s fintech incubator.',
      pt: 'O meu primeiro produto. No final de 2020 entrou no LISPA, a incubadora de fintechs do Banco Nacional de Angola.',
    },
  },
  {
    id: 'kutena',
    name: 'Kutena',
    link: null,
    chip: 'rose',
    logo: { src: '/logos/kutena.webp', invertInDark: false, wide: true, srcDark: '/logos/kutena-dark.webp' },
    about: {
      en: 'The new name for Paga Só, the payment gateway I started in 2016.',
      pt: 'O novo nome do Paga Só, o gateway de pagamentos que comecei em 2016.',
    },
    detail: {
      en: 'Joined LISPA, the Banco Nacional de Angola’s fintech incubator, in late 2020.',
      pt: 'Entrou no LISPA, a incubadora de fintechs do Banco Nacional de Angola, no final de 2020.',
    },
  },
  {
    id: 'kianda-stream',
    name: 'Kianda Stream',
    link: { url: 'https://www.seedstarsworld.com/startup/37018/' },
    chip: 'blue',
    logo: { src: '/logos/kianda-stream.webp', invertInDark: false, wide: true, srcDark: null },
    about: {
      en: 'A music streaming service for African artists and bands, built as an alternative to Spotify.',
      pt: 'Um serviço de streaming de música para artistas e bandas africanos, criado como alternativa ao Spotify.',
    },
    detail: {
      en: 'Frontend developer.',
      pt: 'Programador frontend.',
    },
  },
  {
    id: 'digital-factory',
    name: 'Digital Factory',
    link: null,
    chip: 'rose',
    logo: { src: '/logos/digital-factory.webp', invertInDark: false, wide: true, srcDark: null },
    about: {
      en: 'Digital innovation and technology agency in Luanda, working with public and private companies across Angola.',
      pt: 'Agência de inovação digital e tecnologia em Luanda, que trabalha com empresas públicas e privadas em Angola.',
    },
    detail: {
      en: 'Led the frontend team.',
      pt: 'Liderei a equipa de frontend.',
    },
  },
] as const;

export type CompanyId = (typeof companies)[number]['id'];

const company = (id: string) => companies.find((candidate) => candidate.id === id) ?? fail(`No company has the id "${id}".`);
const companyLogo = (id: CompanyId) => company(id).logo;

export const experience = [
  { company: 'Aubay', client: 'Mercedes-Benz', role: 'Senior Software Engineer', url: 'https://aubay.pt', logo: companyLogo('aubay'), start: 2025, end: null },
  { company: 'ITGest Portugal', client: null, role: 'Senior Software Developer', url: 'https://itgest.pt', logo: companyLogo('itgest'), start: 2024, end: 2025 },
  { company: 'ITGest Angola', client: null, role: 'DevOps Eng. & Product Owner', url: 'https://itgest.co.ao', logo: companyLogo('itgest'), start: 2022, end: 2024 },
] as const;

export const currentJob = experience.find((job) => job.end === null) ?? fail('No current job in experience.');

export function withCompanies(text: string, lang: Lang): string {
  return text.replace(/\{\{([a-z-]+)\}\}/g, (_, id: string) => {
    const { name, link, chip } = company(id);
    const attributes = `class="chip chip--${chip}" data-card="${id}" aria-describedby="card-${id}"`;
    if (!link) return `<span ${attributes} tabindex="0">${name}</span>`;
    const href = 'project' in link ? projectPath(link.project, lang) : link.url;
    return `<a ${attributes} href="${href}">${name}</a>`;
  });
}

function projectPath(slug: string, lang: Lang): string {
  if (!projects.some((project) => project.slug === slug)) fail(`No project has the slug "${slug}".`);
  return `/${lang}/projects/${slug}/`;
}

function fail(message: string): never {
  throw new Error(message);
}

import { projects } from './projects';
export { projects };
