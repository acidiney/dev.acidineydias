import type { Lang } from '../i18n/ui';

export type ProjectImage = {
  file: string;
  alt: Record<Lang, string>;
};

export type GalleryItem = {
  caption: Record<Lang, string>;
  screen?: ProjectImage;
  phones?: [ProjectImage, ProjectImage];
};

export type ProjectStory = {
  oneLiner: string;
  pitch: string;
  problem: string[];
  built: string[];
  now: string[];
};

export type Project = {
  slug: string;
  name: string;
  key: string;
  feature: boolean;
  published: boolean;
  year?: number;
  stack?: string[];
  tooling?: string[];
  links?: { live?: string; source?: string };
  accent?: string;
  cover?: ProjectImage;
  phone?: ProjectImage;
  gallery?: GalleryItem[];
  story?: Record<Lang, ProjectStory>;
};

export const projects: Project[] = [
  {
    slug: 'tauview',
    name: 'TauView',
    key: 't',
    feature: true,
    published: true,
    year: 2026,
    stack: ['Go', 'Nuxt', 'Vue', 'TypeScript', 'TimescaleDB', 'Valkey', 'SwiftUI', 'Jetpack Compose', 'Railway'],
    tooling: ['Swift', 'Kotlin', 'Vitest', 'Docker', 'GitHub', 'Cloudflare'],
    links: { live: 'https://tauview.app' },
    accent: '#22c55e',
    cover: {
      file: 'tauview/home.webp',
      alt: {
        en: 'TauView home: BODIVA indices, a PIN-protected portfolio, market news and the session summary.',
        pt: 'Início da TauView: índices da BODIVA, carteira protegida por PIN, notícias do mercado e o resumo da sessão.',
      },
    },
    phone: {
      file: 'tauview/phone-markets.png',
      alt: {
        en: 'Preview of the TauView mobile app, in development: the markets list with bonds and shares.',
        pt: 'Prévia da app móvel da TauView, em desenvolvimento: a lista de mercados com obrigações e acções.',
      },
    },
    gallery: [
      {
        caption: { en: 'Market heatmap', pt: 'Mapa do mercado' },
        screen: {
          file: 'tauview/heatmap.webp',
          alt: {
            en: 'Heatmap of the session, with treasury bonds, shares and funds sized and coloured by price change.',
            pt: 'Mapa de calor da sessão, com obrigações do Tesouro, acções e fundos dimensionados e coloridos pela variação do preço.',
          },
        },
      },
      {
        caption: { en: 'Charts and research', pt: 'Gráficos e pesquisa' },
        screen: {
          file: 'tauview/instrument.webp',
          alt: {
            en: 'BAI share page with price chart, ratios, dividend history and the order book.',
            pt: 'Página da acção do BAI com gráfico de preço, rácios, histórico de dividendos e livro de ordens.',
          },
        },
      },
      {
        caption: { en: 'Tau AI', pt: 'Tau AI' },
        screen: {
          file: 'tauview/tau-ai.webp',
          alt: {
            en: 'A Tau AI conversation explaining a news story, with related indicators and numbered sources.',
            pt: 'Uma conversa com o Tau AI a explicar uma notícia, com indicadores relacionados e fontes numeradas.',
          },
        },
      },
      {
        caption: { en: 'Daily recaps', pt: 'Resumos diários' },
        screen: {
          file: 'tauview/daily-recap.webp',
          alt: {
            en: 'The daily recap of a BODIVA session, with an audio player, the day’s figures and the IGAB over the last 60 sessions.',
            pt: 'O resumo diário de uma sessão da BODIVA, com leitor de áudio, os números do dia e o IGAB nas últimas 60 sessões.',
          },
        },
      },
      {
        caption: { en: 'Financial calendar', pt: 'Calendário financeiro' },
        screen: {
          file: 'tauview/calendar.webp',
          alt: {
            en: 'Financial calendar for December, with results, dividends, coupons and maturities, marked confirmed or estimated.',
            pt: 'Calendário financeiro de dezembro, com resultados, dividendos, cupões e maturidades, marcados como confirmados ou estimados.',
          },
        },
      },
      {
        caption: { en: 'News and research', pt: 'Notícias e pesquisa' },
        screen: {
          file: 'tauview/news.webp',
          alt: {
            en: 'News from Angolan and international sources, tagged with the assets they mention.',
            pt: 'Notícias de fontes angolanas e internacionais, marcadas com os activos que mencionam.',
          },
        },
      },
      {
        caption: { en: 'Compare assets', pt: 'Comparar activos' },
        screen: {
          file: 'tauview/compare.webp',
          alt: {
            en: 'BAI and BCGA compared side by side: price over a year and the latest session.',
            pt: 'BAI e BCGA lado a lado: o preço ao longo de um ano e a última sessão.',
          },
        },
      },
      {
        caption: { en: 'Financial results', pt: 'Resultados financeiros' },
        screen: {
          file: 'tauview/financials.webp',
          alt: {
            en: 'Five years of a bank’s income statement, each figure linked to the report it came from.',
            pt: 'Cinco anos da demonstração de resultados de um banco, cada valor ligado ao relatório de onde veio.',
          },
        },
      },
      {
        caption: { en: 'Mobile app preview · in development', pt: 'Prévia da app móvel · em desenvolvimento' },
        phones: [
          {
            file: 'tauview/phone-home.png',
            alt: {
              en: 'TauView mobile home: BODIVA indices, the locked portfolio, the session recap and your holdings.',
              pt: 'Início da app móvel da TauView: índices da BODIVA, a carteira bloqueada, o resumo da sessão e os teus títulos.',
            },
          },
          {
            file: 'tauview/phone-markets.png',
            alt: {
              en: 'TauView mobile markets list with bonds and shares, prices and daily change.',
              pt: 'Lista de mercados da app móvel da TauView, com obrigações e acções, preços e variação do dia.',
            },
          },
        ],
      },
    ],
    story: {
      en: {
        oneLiner: 'Investing starts with understanding.',
        pitch: 'BODIVA shares, Angolan Treasury Bonds (OT-NR, OT-TX, BT), order book depth, issuer filings, and Tau AI in one place.',
        problem: [
          'When I started investing in Angola, the information was scattered across books, banks, newspapers, conversations and searches online. Bonds were shown at face value, and a bond with a face value of 100,000 doesn’t necessarily mean it’s worth 100,000 today.',
          'I was the person holding a quote sheet without understanding half of what I was looking at.',
        ],
        built: [
          'TauView was never meant to be a project of its own. It was a module I needed for another project. The feedback was so positive that I launched it separately, and as it grew I stopped working on the other project to focus on it.',
          'Shares, funds and bonds in one heatmap. Price histories, financial results and documents, so you can move from charts to research without leaving the platform. A terminal with price history, technical indicators and drawing tools. Tau AI, with answers grounded in data and linked sources. And the market day, explained: read or listen to the session recap.',
        ],
        now: ['BODIVA, its companies, and the data that matters, live in your browser and mobile web today. Native iOS and Android apps are in development.'],
      },
      pt: {
        oneLiner: 'Investir começa por entender.',
        pitch: 'Acções, Obrigações do Tesouro (OT-NR, OT-TX, BT), livro de ordens, relatórios de empresas e Tau AI para acompanhar a BODIVA num só lugar.',
        problem: [
          'Quando comecei a investir, tinha de juntar pedaços de informação espalhados em livros, bancos, jornais, conversas e pesquisas na internet. Os títulos eram apresentados pelo seu valor nominal, e um título com valor nominal de 100 mil não significa necessariamente que hoje vale 100 mil.',
          'Eu era a pessoa com um papel de cotações na mão sem perceber metade do que estava a olhar.',
        ],
        built: [
          'A TauView nunca foi pensada para ser um projecto por si só. Era apenas um módulo que eu precisava para outro projecto. O feedback foi tão positivo que decidi lançá-lo separadamente e, à medida que foi crescendo, acabei por parar o desenvolvimento do outro projecto para me focar nela.',
          'Acções, fundos e obrigações num mapa de calor. Históricos de preços, resultados e documentos, para passar do gráfico à pesquisa sem sair da plataforma. Um terminal com histórico de preços, indicadores técnicos e ferramentas de desenho. O Tau AI, com respostas apoiadas em dados e ligações às fontes. E o dia de mercado, explicado: leia ou ouça o resumo da sessão.',
        ],
        now: ['A BODIVA, as empresas e a informação que importa, já disponíveis no navegador e em web mobile. As apps nativas para iOS e Android estão em desenvolvimento.'],
      },
    },
  },
  {
    slug: 'hito',
    name: 'Hito',
    key: 'h',
    feature: false,
    published: false,
    year: 2026,
    stack: ['Rust', 'Axum', 'SQLite', 'React', 'TypeScript', 'Tauri', 'Docker'],
    tooling: ['GitHub'],
    links: { source: 'https://github.com/acidiney/hitoapp' },
    accent: '#6f86ff',
    cover: {
      file: 'hito/discover.webp',
      alt: {
        en: 'Hito’s Discover page: an artist radio built from your library and the genres you own.',
        pt: 'A página Descobrir do Hito: uma rádio de artista feita a partir da tua biblioteca e os géneros que tens.',
      },
    },
    phone: {
      file: 'hito/mobile-discover.webp',
      alt: {
        en: 'Discover on a phone, installed from the browser as a web app.',
        pt: 'Descobrir no telemóvel, instalado a partir do browser como aplicação web.',
      },
    },
    gallery: [
      {
        caption: { en: 'Plugins', pt: 'Plugins' },
        screen: {
          file: 'hito/plugins.webp',
          alt: {
            en: 'The Plugins page: which plugin powers search, playback, playlists and lyrics, and the order sources are tried in.',
            pt: 'A página de plugins: que plugin trata da pesquisa, reprodução, playlists e letras, e a ordem em que as fontes são tentadas.',
          },
        },
      },
      {
        caption: { en: 'Followed playlists', pt: 'Playlists seguidas' },
        screen: {
          file: 'hito/playlist.webp',
          alt: {
            en: 'A playlist followed from Spotify, checked every day, with tracks marked ready once Hito finds a source.',
            pt: 'Uma playlist seguida do Spotify, verificada todos os dias, com as faixas marcadas como prontas quando o Hito encontra uma fonte.',
          },
        },
      },
      {
        caption: { en: 'Synced lyrics', pt: 'Letras sincronizadas' },
        screen: {
          file: 'hito/now-playing-lyrics.png',
          alt: {
            en: 'Now playing with synced lyrics from LRCLIB, the next track, the source in use and playback speed.',
            pt: 'A tocar agora com letras sincronizadas do LRCLIB, a faixa seguinte, a fonte em uso e a velocidade de reprodução.',
          },
        },
      },
      {
        caption: { en: 'Now playing', pt: 'A tocar agora' },
        screen: {
          file: 'hito/now-playing.webp',
          alt: {
            en: 'Now playing in full screen, with tabs for the queue, lyrics and source.',
            pt: 'A tocar agora em ecrã inteiro, com separadores para a fila, as letras e a fonte.',
          },
        },
      },
      {
        caption: { en: 'On a phone', pt: 'No telemóvel' },
        phones: [
          {
            file: 'hito/phone-setup.png',
            alt: {
              en: 'Choosing where Hito keeps its library: on this phone, or on a Hito server.',
              pt: 'A escolher onde o Hito guarda a biblioteca: neste telemóvel ou num servidor Hito.',
            },
          },
          {
            file: 'hito/phone-search.png',
            alt: {
              en: 'Search on a phone, showing results from YouTube when nothing in the library matches.',
              pt: 'Pesquisa no telemóvel, com resultados do YouTube quando nada na biblioteca corresponde.',
            },
          },
        ],
      },
    ],
    story: {
      en: {
        oneLiner: 'One player for every music source.',
        pitch: 'A self-hosted music player with an open plugin system: it plays the music in your folders, and plugins add the rest.',
        problem: [
          'Music lives in too many places: files on a disk, playlists on Spotify, songs that only exist on YouTube, lyrics somewhere else. Every app plays its own corner of it.',
          'I wanted one player for all of it, running on my own server, where I decide which sources it uses.',
        ],
        built: [
          'A Rust server owns the library: accounts, catalog, playlists, indexing and SQLite. A React app draws it, and the Tauri desktop app embeds the same core and plays audio natively in Rust.',
          'Plugins are separate HTTP services that describe what they can do: search, playback, playlists, track details, covers, lyrics. Hito never downloads or runs plugin code, each account approves a plugin’s capabilities before connecting, and when one source fails Hito tries the next.',
          'The hard part is identity. A recording keeps its identity when its tags change, because the indexer stores file checksums apart from stable recording IDs and audio evidence. Artists are matched by tags, ISRCs and provider links, never by name alone, so a similar title never merges two recordings.',
        ],
        now: ['Open source under AGPL-3.0 and in active development. It runs as a local or home-server build in Docker and installs on a phone as a web app. Desktop apps and installers come next.'],
      },
      pt: {
        oneLiner: 'Um leitor para todas as fontes de música.',
        pitch: 'Um leitor de música auto-alojado com um sistema de plugins aberto: toca a música das tuas pastas, e os plugins acrescentam o resto.',
        problem: [
          'A música está em demasiados sítios: ficheiros num disco, playlists no Spotify, músicas que só existem no YouTube, letras noutro lado. Cada aplicação toca o seu canto.',
          'Eu queria um só leitor para tudo isto, no meu próprio servidor, onde sou eu a decidir que fontes usa.',
        ],
        built: [
          'Um servidor em Rust gere a biblioteca: contas, catálogo, playlists, indexação e SQLite. Uma aplicação React desenha-a, e a aplicação de computador em Tauri usa o mesmo núcleo e toca o áudio nativamente em Rust.',
          'Os plugins são serviços HTTP separados que descrevem o que sabem fazer: pesquisa, reprodução, playlists, detalhes das faixas, capas e letras. O Hito nunca descarrega nem executa código de plugins, cada conta aprova as capacidades de um plugin antes de o ligar, e quando uma fonte falha o Hito tenta a seguinte.',
          'A parte difícil é a identidade. Uma gravação mantém a identidade quando as etiquetas mudam, porque o indexador guarda os checksums dos ficheiros separados dos IDs estáveis das gravações e das provas de áudio. Os artistas são reconhecidos por etiquetas, ISRCs e ligações dos fornecedores, nunca só pelo nome, por isso um título parecido nunca junta duas gravações.',
        ],
        now: ['Open source sob a licença AGPL-3.0 e em desenvolvimento ativo. Corre localmente ou num servidor caseiro em Docker e instala-se no telemóvel como aplicação web. As aplicações de computador e os instaladores vêm a seguir.'],
      },
    },
  },
  {
    slug: 'fidibeki',
    name: 'Fidibeki',
    key: 'f',
    feature: false,
    published: false,
    year: 2026,
    stack: ['Go', 'PostgreSQL', 'Redis', 'Nuxt', 'Vue', 'TypeScript', 'React Native'],
    tooling: ['Vitest', 'Docker', 'GitHub', 'Cloudflare'],
    links: { live: 'https://fidibeki.com', source: 'https://github.com/fidibeki/app.fidibeki' },
    accent: '#178a6b',
    cover: {
      file: 'fidibeki/overview.webp',
      alt: {
        en: 'The Fidibeki overview: feedback received, open issues, satisfaction, and the open feedback that needs attention.',
        pt: 'A visão geral do Fidibeki: feedback recebido, problemas abertos, satisfação e o feedback aberto que precisa de atenção.',
      },
    },
    gallery: [
      {
        caption: { en: 'Landing page', pt: 'Página inicial' },
        screen: {
          file: 'fidibeki/landing.webp',
          alt: {
            en: 'The Fidibeki landing page: “What could be better?”, with an interactive example of the feedback box.',
            pt: 'A página inicial do Fidibeki: “What could be better?”, com um exemplo interativo da caixa de feedback.',
          },
        },
      },
      {
        caption: { en: 'Website conversations', pt: 'Conversas no site' },
        screen: {
          file: 'fidibeki/conversations.webp',
          alt: {
            en: 'The website conversations section: “Meet your users. Right where they are.”',
            pt: 'A secção de conversas no site: “Meet your users. Right where they are.”',
          },
        },
      },
      {
        caption: { en: 'Feedback with context', pt: 'Feedback com contexto' },
        screen: {
          file: 'fidibeki/feedback-card.webp',
          alt: {
            en: 'Example feedback, “The button disappears on my phone.”, sent with a screenshot and a 12-second recording.',
            pt: 'Exemplo de feedback, “The button disappears on my phone.”, enviado com uma captura de ecrã e uma gravação de 12 segundos.',
          },
        },
      },
      {
        caption: { en: 'The follow-through', pt: 'O seguimento' },
        screen: {
          file: 'fidibeki/resolved-update.webp',
          alt: {
            en: 'Example update from the team once the issue is resolved: “It’s fixed. Thanks for flagging it.”',
            pt: 'Exemplo de atualização da equipa quando o problema fica resolvido: “It’s fixed. Thanks for flagging it.”',
          },
        },
      },
      {
        caption: { en: 'Issue triage', pt: 'Triagem de problemas' },
        screen: {
          file: 'fidibeki/issue.webp',
          alt: {
            en: 'An issue with its status, priority, internal comments, linked feedback and the update sent to the reporter.',
            pt: 'Um problema com o estado, a prioridade, os comentários internos, o feedback ligado e a atualização enviada a quem o reportou.',
          },
        },
      },
      {
        caption: { en: 'Widget analytics', pt: 'Análise do widget' },
        screen: {
          file: 'fidibeki/analytics.webp',
          alt: {
            en: 'The widget funnel: impressions, interaction, completion and submit rates, with the daily trend.',
            pt: 'O funil do widget: impressões, taxas de interação, conclusão e envio, com a tendência diária.',
          },
        },
      },
      {
        caption: { en: 'Integrations', pt: 'Integrações' },
        screen: {
          file: 'fidibeki/slack-message.webp',
          alt: {
            en: 'New feedback posted to a Slack channel, with tabs for Teams, Jira, Linear and webhooks.',
            pt: 'Feedback novo publicado num canal do Slack, com separadores para Teams, Jira, Linear e webhooks.',
          },
        },
      },
    ],
    story: {
      en: {
        oneLiner: 'Product feedback that finishes the job.',
        pitch: 'Open-source infrastructure for collecting, triaging, and closing the loop on product feedback.',
        problem: [
          'Feedback usually arrives without context: a sentence with no page, no element and no screenshot, followed by a round of questions before anyone can act on it.',
          'And once it’s fixed, the person who reported it rarely hears back.',
        ],
        built: [
          'Collect feedback with context, decide what to work on, and let people know what changed.',
          'A widget sits on the edge of the page. People point at the element, snap the page and send it, with an optional screenshot, recording or session replay. A React Native SDK does the same in mobile apps.',
          'In the workspace, feedback lands in queues, gets an AI analysis, and is turned into tracked issues. When an issue closes, the people who reported it and opted in get an update.',
          'Behind it is a Go API with PostgreSQL row-level security for each workspace, Redis job queues, S3 storage, and Nuxt apps for the workspace, the back office and the marketing site.',
        ],
        now: ['Open source under AGPL-3.0 and in active development.'],
      },
      pt: {
        oneLiner: 'Feedback de produto que leva o trabalho até ao fim.',
        pitch: 'Infraestrutura open source para recolher, fazer a triagem e fechar o ciclo do feedback de produto.',
        problem: [
          'O feedback costuma chegar sem contexto: uma frase sem página, sem elemento e sem captura de ecrã, seguida de uma ronda de perguntas antes de alguém poder agir.',
          'E depois de resolvido, quem o reportou raramente fica a saber.',
        ],
        built: [
          'Recolha feedback com contexto, decida o que fazer e informe as pessoas sobre o que mudou.',
          'Um widget fica na margem da página. As pessoas apontam para o elemento, captam a página e enviam, com captura de ecrã, gravação ou repetição da sessão opcionais. Um SDK em React Native faz o mesmo nas aplicações móveis.',
          'No espaço de trabalho, o feedback entra em filas, recebe uma análise por IA e passa a problemas acompanhados. Quando um problema fecha, quem o reportou e aceitou receber notícias recebe uma atualização.',
          'Por trás está uma API em Go com segurança ao nível da linha do PostgreSQL para cada espaço de trabalho, filas de tarefas em Redis, armazenamento S3 e aplicações Nuxt para o espaço de trabalho, o back office e o site.',
        ],
        now: ['Open source sob a licença AGPL-3.0 e em desenvolvimento ativo.'],
      },
    },
  },
];
