export interface Clan {
  id: 'solarix' | 'patronix' | 'vyridian' | 'levastra';
  name: string;
  prodiCode: string;
  prodiFullName: string;
  emblem: string;
  element: string;
  primaryColor: string;
  secondaryColor: string;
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
    logoUrl: '/images/clans/Logo Levastra (MKN).png',
    badgeLabel: 'Prodi MKN • Petir',
    instagramUrl: 'https://www.instagram.com/clanlevastra/',
  },
];
