export interface Clan {
  id: 'solarix' | 'patronix' | 'vyridian' | 'levastra';
  name: string;
  prodiCode: string;
  prodiFullName: string;
  emblem: string;
  element: string;
  primaryColor: string;
  secondaryColor: string;
  borderColor: string;
  glowColor: string;
  glintDelay: string;
  logoUrl: string;
  badgeLabel: string;
  instagramUrl: string;
}

export const CLANS_DATA: Clan[] = [
  {
    id: 'solarix',
    name: 'Solarix',
    prodiCode: 'AP',
    prodiFullName: 'D4 Akuntansi Publik',
    emblem: 'Phoenix',
    element: 'Api',
    primaryColor: '#750504',
    secondaryColor: '#D5564C',
    borderColor: '#B91C1C',
    glowColor: 'rgba(220, 38, 38, 0.55)',
    glintDelay: '-3s',
    logoUrl: '/images/clans/Logo Solarix (AP).png',
    badgeLabel: 'Prodi AP • Api',
    instagramUrl: 'https://www.instagram.com/clansolarix/',
  },
  {
    id: 'patronix',
    name: 'Patronix',
    prodiCode: 'ASP',
    prodiFullName: 'D4 Akuntansi Sektor Publik',
    emblem: 'Roh Air',
    element: 'Air',
    primaryColor: '#0B375A',
    secondaryColor: '#4C91BA',
    borderColor: '#2563EB',
    glowColor: 'rgba(37, 99, 235, 0.55)',
    glintDelay: '-2s',
    logoUrl: '/images/clans/Logo Patronix(ASP) (1).png',
    badgeLabel: 'Prodi ASP • Air',
    instagramUrl: 'https://www.instagram.com/the.patronix/',
  },
  {
    id: 'vyridian',
    name: 'Vyridian',
    prodiCode: 'MAP',
    prodiFullName: 'D4 Manajemen Aset Publik',
    emblem: 'Ular',
    element: 'Tanah',
    primaryColor: '#364025',
    secondaryColor: '#83965B',
    borderColor: '#16A34A',
    glowColor: 'rgba(22, 163, 74, 0.55)',
    glintDelay: '-1s',
    logoUrl: '/images/clans/Logo Vyridian (MAP).png',
    badgeLabel: 'Prodi MAP • Tanah',
    instagramUrl: 'https://www.instagram.com/clan.vyridian/',
  },
  {
    id: 'levastra',
    name: 'Levastra',
    prodiCode: 'MKN',
    prodiFullName: 'D4 Manajemen Keuangan Negara',
    emblem: 'Singa',
    element: 'Petir',
    primaryColor: '#522900',
    secondaryColor: '#B5743C',
    borderColor: '#6B3410',
    glowColor: 'rgba(212, 175, 55, 0.6)',
    glintDelay: '0s',
    logoUrl: '/images/clans/Logo Levastra (MKN).png',
    badgeLabel: 'Prodi MKN • Petir',
    instagramUrl: 'https://www.instagram.com/clanlevastra/',
  },
];
