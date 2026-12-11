export type Lang = 'sr' | 'en';

/** Fill these in and the footer shows them; empty values are simply left out. */
export const contact = {
  email: 'mihailob60@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/MihailoBozinovic' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mihailo-bozinovic/' },
  ] as { label: string; href: string }[],
};

export const homePath = (l: Lang) => (l === 'sr' ? '/' : '/en/');
export const studyPath = (l: Lang, slug: string) =>
  l === 'sr' ? `/projekti/${slug}/` : `/en/projects/${slug}/`;

export const ui = {
  sr: {
    title: 'Mihailo Božinović — Full-Stack developer, AI sistemi i automatizacija',
    role: 'Full-Stack developer. AI sistemi i automatizacija.',
    statement: 'Za klijente pravim softver koji vodi fabrike, salone i snimanje puteva, i AI koji radi uz njega.',
    say: 'Klijent od mene dobija ceo sistem, od baze do ekrana u hali. Zato radi kao celina: zakazuje, fakturiše, planira proizvodnju i sam piše izveštaje.',
    action: 'Javite se',
    visit: 'Poseti sajt',
    study: 'Cela studija',
    close: 'Zatvori',
    theme: 'Promeni temu',
    open: 'Otvori projekat',
    work: 'Projekti',
    client: 'Klijent',
    own: 'Sopstveni proizvod',
    next: 'Sledeći projekat',
    sketch: 'Vizualizacija',
    footer: 'Imate posao koji softver može da radi umesto vas?',
    steps: [
      'Kamera vozi putem. Sistem dobija snimak i GPS trag.',
      'Model u svakom kadru traži znakove. Poznaje 333 klase.',
      'Isti znak prati kroz kadrove i računa gde on zaista stoji.',
      'Svaki znak dobija mesto na mapi. GPU serveri se posle toga sami gase.',
    ],
  },
  en: {
    title: 'Mihailo Božinović — Full-Stack developer, AI systems and automation',
    role: 'Full-Stack developer. AI systems and automation.',
    statement:
      'For clients I build the software that runs factories, salons and road surveys, and the AI that works alongside it.',
    say: 'A client gets the whole system from me, from the database to the screen on the factory floor. So it works as one: it books, invoices, plans production and writes its own reports.',
    action: 'Get in touch',
    visit: 'Visit site',
    study: 'Full case study',
    close: 'Close',
    theme: 'Switch theme',
    open: 'Open project',
    work: 'Projects',
    client: 'Client',
    own: 'Own product',
    next: 'Next project',
    sketch: 'Visualization',
    footer: 'Have work that software could be doing for you?',
    steps: [
      'A camera drives the road. The system gets the footage and the GPS trace.',
      'The model looks for signs in every frame. It knows 333 classes.',
      'It tracks the same sign across frames and works out where it really stands.',
      'Every sign gets its place on the map. Then the GPU servers shut themselves down.',
    ],
  },
} as const;
