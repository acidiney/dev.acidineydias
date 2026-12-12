export const languages = { en: 'English', pt: 'Português' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en');
export const locales: Record<Lang, string> = { en: 'en-GB', pt: 'pt-PT' };

const en = {
  'meta.title': 'Writing — Acidiney Dias',
  'meta.description': 'Articles by Acidiney Dias on software, work, money and life.',
  'skip': 'Skip to content',
  'brand.label': 'Acidiney Dias blog, all articles',
  'brand.section': 'blog',
  'theme.label': 'Theme',
  'theme.light': 'Light theme',
  'theme.dark': 'Dark theme',
  'index.title': 'Writing',
  'egg.books': 'Straighten the books',
  'egg.pen': 'Sign Acidiney Dias',
  'index.description': 'Notes on software, work, money and the things I’m trying to understand better.',
  'index.empty': 'No articles in English yet.',
  'index.otherLanguage': 'Read the articles in Portuguese',
  'index.topics': 'Topics',
  'article.readingTime': '{minutes} min read',
  'article.toc': 'In this article',
  'article.tags': 'Topics',
  'article.next': 'Next',
  'article.translation': 'Leia em português',
  'article.comments': 'Comments',
  'article.showComments': 'Show comments',
  'article.commentsNoScript': 'Turn on JavaScript to see the comments.',
  'tags.title': 'Topics',
  'tags.description': 'Every topic covered in English articles.',
  'tags.count.one': '{count} article',
  'tags.count.other': '{count} articles',
  'tag.description': 'Articles about {tag}.',
  'poems.title': 'Poems',
  'poems.description': 'Poems by Acidiney Dias.',
  'poems.empty': 'No poems published yet.',
  'poems.emptyHint': 'Until then, read the articles.',
  'newsletter.title': 'New articles by email',
  'newsletter.text': 'One email when I publish something new.',
  'newsletter.label': 'Email',
  'newsletter.placeholder': 'name@example.com',
  'newsletter.submit': 'Subscribe',
  'footer.about': 'About',
  'footer.all': 'All articles',
  'footer.poems': 'Poems',
  'footer.rss': 'RSS',
  'footer.language': 'Read in Portuguese',
  'notFound.title': 'This page isn’t here',
  'notFound.text': 'The address may be wrong, or the page no longer exists.',
  'notFound.back': 'See all articles',
} as const;

export type Key = keyof typeof en;

const pt: Record<Key, string> = {
  'meta.title': 'Artigos — Acidiney Dias',
  'meta.description': 'Textos de Acidiney Dias sobre software, trabalho, dinheiro e vida.',
  'skip': 'Saltar para o conteúdo',
  'brand.label': 'Blog do Acidiney Dias, todos os artigos',
  'brand.section': 'blog',
  'theme.label': 'Tema',
  'theme.light': 'Tema claro',
  'theme.dark': 'Tema escuro',
  'index.title': 'Artigos',
  'egg.books': 'Endireitar os livros',
  'egg.pen': 'Assinar Acidiney Dias',
  'index.description': 'Textos sobre software, trabalho, dinheiro e as coisas que tento perceber melhor.',
  'index.empty': 'Ainda não há artigos em português.',
  'index.otherLanguage': 'Ler os artigos em inglês',
  'index.topics': 'Assuntos',
  'article.readingTime': '{minutes} min de leitura',
  'article.toc': 'Neste artigo',
  'article.tags': 'Assuntos',
  'article.next': 'Seguinte',
  'article.translation': 'Read in English',
  'article.comments': 'Comentários',
  'article.showComments': 'Mostrar comentários',
  'article.commentsNoScript': 'Ative o JavaScript para ver os comentários.',
  'tags.title': 'Assuntos',
  'tags.description': 'Todos os assuntos dos artigos em português.',
  'tags.count.one': '{count} artigo',
  'tags.count.other': '{count} artigos',
  'tag.description': 'Artigos sobre {tag}.',
  'poems.title': 'Poemas',
  'poems.description': 'Poemas de Acidiney Dias.',
  'poems.empty': 'Ainda não publiquei poemas.',
  'poems.emptyHint': 'Até lá, leia os artigos.',
  'newsletter.title': 'Novos textos por email',
  'newsletter.text': 'Um email quando publico um texto novo.',
  'newsletter.label': 'Email',
  'newsletter.placeholder': 'nome@exemplo.com',
  'newsletter.submit': 'Subscrever',
  'footer.about': 'Sobre mim',
  'footer.all': 'Todos os artigos',
  'footer.poems': 'Poemas',
  'footer.rss': 'RSS',
  'footer.language': 'Ler em inglês',
  'notFound.title': 'Esta página não está aqui',
  'notFound.text': 'O endereço pode estar errado ou a página deixou de existir.',
  'notFound.back': 'Ver todos os artigos',
};

const dictionaries: Record<Lang, Record<Key, string>> = { en, pt };

export const t =
  (lang: Lang) =>
  (key: Key, values: Record<string, string | number> = {}) =>
    dictionaries[lang][key].replace(/\{(\w+)\}/g, (match, name) => String(values[name] ?? match));

export const themeLabels = (lang: Lang) => {
  const translate = t(lang);
  return { group: translate('theme.label'), light: translate('theme.light'), dark: translate('theme.dark') };
};

export const isLang = (value: unknown): value is Lang => typeof value === 'string' && value in languages;
