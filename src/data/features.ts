export interface Feature {
  id: string;
  title: string;
  tagline: string;
  images: string[];
}

const img = (id: number, ext = 'jpeg', w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}`;

export const thumb = (url: string) => url.replace('w=1600', 'w=400');

export const features: Feature[] = [
  {
    id: 'ceiling-height',
    title: '3.3 m Floor-to-Floor Height',
    tagline: 'Generous 3.3 metre ceilings lend every room an airy, palatial sense of volume.',
    images: [img(7174113), img(7174386), img(5997960), img(24461268)],
  },
  {
    id: 'deck-living',
    title: 'Deck Living',
    tagline: 'Private open-air decks extend your living spaces into the evening sky.',
    images: [img(2032850), img(15183904), img(35023812), img(30051929)],
  },
  {
    id: 'mivan',
    title: 'MIVAN Technology',
    tagline: 'Precision aluminium formwork construction for superior strength and a flawless finish.',
    images: [img(7931, 'jpg'), img(4170185), img(7108783), img(36532609)],
  },
  {
    id: 'carpet-area',
    title: 'Bigger Carpet Areas',
    tagline: 'Thoughtfully planned layouts deliver more usable space in every residence.',
    images: [img(34688219), img(7214166), img(6908357), img(5998138)],
  },
  {
    id: 'tallest',
    title: 'Tallest Building in Bhiwandi',
    tagline: 'A landmark address rising above the city — views that belong to very few.',
    images: [img(39395668), img(14230219), img(14724636), img(38423743, 'png')],
  },
  {
    id: 'european',
    title: 'European-Themed Architecture',
    tagline: 'Classical European design language, gracefully reinterpreted for modern living.',
    images: [img(41476303), img(33676962), img(34144615), img(37417848)],
  },
  {
    id: 'lobbies',
    title: 'Grand Entrance Lobbies with Porches',
    tagline: 'Double-height lobbies and landscaped porches welcome you home, every day.',
    images: [img(14011664), img(41295214), img(19689227), img(14036246)],
  },
  {
    id: 'clubhouse',
    title: 'Stilt + 4 Clubhouse with Swimming Pool',
    tagline: 'A private clubhouse and pool, curated for leisure, wellness and celebration.',
    images: [img(258154), img(7974839), img(9119782), img(9119784)],
  },
  {
    id: 'metro',
    title: 'Upcoming Metro Station',
    tagline: 'An upcoming metro station close at hand keeps the entire city within easy reach.',
    images: [img(33466484), img(40412401), img(11652127), img(6009286)],
  },
];

export const pad = (n: number) => String(n).padStart(2, '0');
