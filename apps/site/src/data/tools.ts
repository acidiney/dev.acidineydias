import type { Key } from '../i18n/ui';
import { projects } from './projects';
import toolSprite from '../../public/icons/tools.svg?raw';

export interface Tool {
  name: string;
  icon: string | null;
  monogram: string;
  brandOnLight: string;
  brandOnDark: string;
  description: { en: string; pt: string };
  url: string;
  usedIn?: string[];
}

export interface ToolCategory {
  key: Key;
  tools: Tool[];
}

export interface ToolGroup {
  id: 'build' | 'ship' | 'desk' | 'play';
  key: Key;
  categories: ToolCategory[];
}

const groups: ToolGroup[] = [
  {
    id: 'build',
    key: 'stack.build',
    categories: [
      {
        key: 'stack.languages',
        tools: [
          { name: 'TypeScript', icon: 'typescript', monogram: 'TY', brandOnLight: '#3178C6', brandOnDark: '#3178C6', description: { en: 'JavaScript with types.', pt: 'JavaScript com tipos.' }, url: 'https://www.typescriptlang.org' },
          { name: 'Go', icon: 'go', monogram: 'GO', brandOnLight: '#00ADD8', brandOnDark: '#00ADD8', description: { en: 'Compiled language for fast services and CLIs.', pt: 'Linguagem compilada para serviços e CLIs rápidos.' }, url: 'https://go.dev' },
          { name: 'Rust', icon: 'rust', monogram: 'RS', brandOnLight: '#000000', brandOnDark: 'var(--fg)', description: { en: 'Systems language with memory safety and no garbage collector.', pt: 'Linguagem de sistemas com segurança de memória e sem garbage collector.' }, url: 'https://www.rust-lang.org' },
          { name: 'Swift', icon: 'swift', monogram: 'SW', brandOnLight: '#F05138', brandOnDark: '#F05138', description: { en: 'Apple’s language for iOS and macOS apps.', pt: 'A linguagem da Apple para aplicações iOS e macOS.' }, url: 'https://www.swift.org' },
          { name: 'Kotlin', icon: 'kotlin', monogram: 'KO', brandOnLight: '#7F52FF', brandOnDark: '#7F52FF', description: { en: 'Modern JVM language, and Android’s default.', pt: 'Linguagem moderna para a JVM e padrão no Android.' }, url: 'https://kotlinlang.org' },
          { name: 'Python', icon: 'python', monogram: 'PY', brandOnLight: '#3776AB', brandOnDark: '#3776AB', description: { en: 'General-purpose language for data and scripting.', pt: 'Linguagem versátil para dados e scripts.' }, url: 'https://www.python.org' },
        ],
      },
      {
        key: 'stack.frontend',
        tools: [
          { name: 'Vue', icon: 'vuedotjs', monogram: 'VU', brandOnLight: '#4FC08D', brandOnDark: '#4FC08D', description: { en: 'Progressive framework for building interfaces.', pt: 'Framework progressiva para construir interfaces.' }, url: 'https://vuejs.org' },
          { name: 'Nuxt', icon: 'nuxt', monogram: 'NU', brandOnLight: '#00DC82', brandOnDark: '#00DC82', description: { en: 'Vue framework for server-rendered apps and sites.', pt: 'Framework Vue para aplicações e sites renderizados no servidor.' }, url: 'https://nuxt.com' },
          { name: 'Svelte', icon: 'svelte', monogram: 'SV', brandOnLight: '#FF3E00', brandOnDark: '#FF3E00', description: { en: 'Compiler-first UI for small, fast pages.', pt: 'Interfaces compiladas para páginas pequenas e rápidas.' }, url: 'https://svelte.dev' },
        ],
      },
      {
        key: 'stack.mobile',
        tools: [
          { name: 'SwiftUI', icon: 'swift', monogram: 'SU', brandOnLight: '#F05138', brandOnDark: '#F05138', description: { en: 'Declarative UI for native iOS apps.', pt: 'Interface declarativa para aplicações iOS nativas.' }, url: 'https://developer.apple.com/swiftui/' },
          { name: 'Jetpack Compose', icon: 'jetpackcompose', monogram: 'JC', brandOnLight: '#4285F4', brandOnDark: '#4285F4', description: { en: 'Declarative UI for native Android apps.', pt: 'Interface declarativa para aplicações Android nativas.' }, url: 'https://developer.android.com/compose' },
          { name: 'Tauri', icon: 'tauri', monogram: 'TA', brandOnLight: '#24C8D8', brandOnDark: '#24C8D8', description: { en: 'Small desktop apps with a Rust core and a web interface.', pt: 'Aplicações de computador leves com núcleo em Rust e interface web.' }, url: 'https://tauri.app' },
        ],
      },
      {
        key: 'stack.backend',
        tools: [
          { name: 'Node.js', icon: 'nodedotjs', monogram: 'NO', brandOnLight: '#5FA04E', brandOnDark: '#5FA04E', description: { en: 'JavaScript on the server: APIs, workers, tooling.', pt: 'JavaScript no servidor: APIs, workers e ferramentas.' }, url: 'https://nodejs.org' },
          { name: 'Axum', icon: 'axum', monogram: 'AX', brandOnLight: 'var(--fg)', brandOnDark: 'var(--fg)', description: { en: 'Rust web framework built on Tokio.', pt: 'Framework web em Rust construída sobre o Tokio.' }, url: 'https://github.com/tokio-rs/axum' },
        ],
      },
      {
        key: 'stack.data',
        tools: [
          { name: 'PostgreSQL', icon: 'postgresql', monogram: 'PO', brandOnLight: '#4169E1', brandOnDark: '#4169E1', description: { en: 'Open-source relational database.', pt: 'Base de dados relacional open source.' }, url: 'https://www.postgresql.org' },
          { name: 'TimescaleDB', icon: 'timescale', monogram: 'TS', brandOnLight: '#C58A00', brandOnDark: '#FDB515', description: { en: 'PostgreSQL for time-series data.', pt: 'PostgreSQL para séries temporais.' }, url: 'https://www.timescale.com' },
          { name: 'SQLite', icon: 'sqlite', monogram: 'SQ', brandOnLight: '#003B57', brandOnDark: 'var(--fg)', description: { en: 'Embedded database in a single file.', pt: 'Base de dados embutida num só ficheiro.' }, url: 'https://sqlite.org' },
          { name: 'Redis', icon: 'redis', monogram: 'RE', brandOnLight: '#FF4438', brandOnDark: '#FF4438', description: { en: 'In-memory store for queues, caches and sessions.', pt: 'Armazenamento em memória para filas, caches e sessões.' }, url: 'https://redis.io' },
          { name: 'Valkey', icon: 'valkey', monogram: 'VK', brandOnLight: '#123678', brandOnDark: '#7B9BE6', description: { en: 'Open-source fork of Redis.', pt: 'Fork open source do Redis.' }, url: 'https://valkey.io' },
          { name: 'MongoDB', icon: 'mongodb', monogram: 'MO', brandOnLight: '#47A248', brandOnDark: '#47A248', description: { en: 'Document store for flexible, fast-changing data.', pt: 'Base de documentos para dados flexíveis e em mudança.' }, url: 'https://www.mongodb.com' },
          { name: 'Vitest', icon: 'vitest', monogram: 'VI', brandOnLight: '#6E9F18', brandOnDark: '#00FF74', description: { en: 'Fast unit tests for Vite and TypeScript projects.', pt: 'Testes unitários rápidos para projetos Vite e TypeScript.' }, url: 'https://vitest.dev' },
        ],
      },
    ],
  },
  {
    id: 'ship',
    key: 'stack.ship',
    categories: [
      {
        key: 'stack.devops',
        tools: [
          { name: 'Docker', icon: 'docker', monogram: 'DO', brandOnLight: '#2496ED', brandOnDark: '#2496ED', description: { en: 'Same environment from laptop to production.', pt: 'O mesmo ambiente do portátil à produção.' }, url: 'https://www.docker.com' },
          { name: 'GitHub', icon: 'github', monogram: 'GI', brandOnLight: '#181717', brandOnDark: 'var(--fg)', description: { en: 'Code, reviews and Actions.', pt: 'Código, revisões e Actions.' }, url: 'https://github.com' },
          { name: 'GitLab', icon: 'gitlab', monogram: 'GI', brandOnLight: '#FC6D26', brandOnDark: '#FC6D26', description: { en: 'Repos, CI and pipelines in one place.', pt: 'Repositórios, CI e pipelines num só lugar.' }, url: 'https://gitlab.com' },
        ],
      },
      {
        key: 'stack.cloud',
        tools: [
          { name: 'Railway', icon: 'railway', monogram: 'RW', brandOnLight: '#0B0D0E', brandOnDark: 'var(--fg)', description: { en: 'Hosting for apps, workers, cron jobs and databases.', pt: 'Alojamento para aplicações, workers, tarefas agendadas e bases de dados.' }, url: 'https://railway.com' },
          { name: 'Cloudflare', icon: 'cloudflare', monogram: 'CL', brandOnLight: '#F38020', brandOnDark: '#F38020', description: { en: 'DNS, CDN and edge functions.', pt: 'DNS, CDN e funções no edge.' }, url: 'https://www.cloudflare.com' },
          { name: 'AWS', icon: 'aws', monogram: 'AWS', brandOnLight: '#232F3E', brandOnDark: '#FF9900', description: { en: 'Compute, storage and managed services.', pt: 'Computação, armazenamento e serviços geridos.' }, url: 'https://aws.amazon.com' },
          { name: 'Nginx', icon: 'nginx', monogram: 'NG', brandOnLight: '#009639', brandOnDark: '#009639', description: { en: 'Reverse proxy and static file server.', pt: 'Proxy reverso e servidor de ficheiros estáticos.' }, url: 'https://nginx.org' },
        ],
      },
    ],
  },
  {
    id: 'desk',
    key: 'stack.desk',
    categories: [
      {
        key: 'stack.editors',
        tools: [
          { name: 'VS Code', icon: 'vscode', monogram: 'VS', brandOnLight: '#007ACC', brandOnDark: '#1F9CF0', description: { en: 'Lightweight, extensible code editor.', pt: 'Editor de código leve e extensível.' }, url: 'https://code.visualstudio.com' },
          { name: 'Vim', icon: 'vim', monogram: 'VI', brandOnLight: '#019733', brandOnDark: '#019733', description: { en: 'Modal text editor for the terminal.', pt: 'Editor de texto modal para o terminal.' }, url: 'https://www.vim.org' },
          { name: 'JetBrains', icon: 'jetbrains', monogram: 'JE', brandOnLight: '#000000', brandOnDark: 'var(--fg)', description: { en: 'Full IDEs for Kotlin, PHP and more.', pt: 'IDEs completos para Kotlin, PHP e mais.' }, url: 'https://www.jetbrains.com' },
        ],
      },
      {
        key: 'stack.designOs',
        tools: [
          { name: 'Figma', icon: 'figma', monogram: 'FI', brandOnLight: '#F24E1E', brandOnDark: '#F24E1E', description: { en: 'Collaborative interface design.', pt: 'Design de interfaces colaborativo.' }, url: 'https://www.figma.com' },
          { name: 'macOS', icon: 'macos', monogram: 'MA', brandOnLight: '#000000', brandOnDark: 'var(--fg)', description: { en: 'Apple’s desktop operating system.', pt: 'O sistema operativo de secretária da Apple.' }, url: 'https://www.apple.com/macos' },
          { name: 'Arch Linux', icon: 'archlinux', monogram: 'AR', brandOnLight: '#1793D1', brandOnDark: '#1793D1', description: { en: 'Minimal, rolling-release Linux.', pt: 'Linux minimalista e em atualização contínua.' }, url: 'https://archlinux.org' },
        ],
      },
    ],
  },
  {
    id: 'play',
    key: 'stack.play',
    categories: [
      {
        key: 'stack.gaming',
        tools: [
          { name: 'Steam', icon: 'steam', monogram: 'ST', brandOnLight: '#000000', brandOnDark: 'var(--fg)', description: { en: 'Where my game library lives.', pt: 'Onde vive a minha biblioteca de jogos.' }, url: 'https://store.steampowered.com' },
          { name: 'GeForce NOW', icon: 'nvidia', monogram: 'GN', brandOnLight: '#76B900', brandOnDark: '#76B900', description: { en: 'Cloud gaming, so games run on NVIDIA’s hardware.', pt: 'Jogos na cloud, a correr no hardware da NVIDIA.' }, url: 'https://www.nvidia.com/geforce-now/' },
        ],
      },
    ],
  },
];

const projectOnlyStack = ['React', 'React Native'];
const featuredToolNames = ['TypeScript', 'Go', 'Rust', 'Vue', 'Nuxt', 'PostgreSQL', 'Docker', 'Kotlin', 'Swift'];

const projectsUsing = (name: string) =>
  projects
    .filter((project) => [...(project.stack ?? []), ...(project.tooling ?? [])].includes(name))
    .map((project) => project.name);

export const toolGroups: ToolGroup[] = groups.map((group) => ({
  ...group,
  categories: group.categories.map((category) => ({
    ...category,
    tools: category.tools.map((tool) => {
      const usedIn = projectsUsing(tool.name);
      return usedIn.length > 0 ? { ...tool, usedIn } : tool;
    }),
  })),
}));

const allTools = toolGroups.flatMap((group) => group.categories.flatMap((category) => category.tools));
const toolNames = new Set(allTools.map((tool) => tool.name));

for (const project of projects) {
  for (const name of project.stack ?? []) {
    if (!toolNames.has(name) && !projectOnlyStack.includes(name)) throw new Error(`${project.name} lists "${name}" in its stack, but no tool has that name.`);
  }
  for (const name of project.tooling ?? []) {
    if (!toolNames.has(name)) throw new Error(`${project.name} lists "${name}" in its tooling, but no tool has that name.`);
  }
}

for (const tool of allTools) {
  if (tool.icon && !toolSprite.includes(`<symbol id="${tool.icon}"`)) throw new Error(`${tool.name} uses the icon "${tool.icon}", which is missing from public/icons/tools.svg.`);
}

export const featuredTools = featuredToolNames.map((name) => {
  const tool = allTools.find((candidate) => candidate.name === name);
  if (!tool?.icon) throw new Error(`The featured tool "${name}" does not exist or has no icon.`);
  return tool;
});
