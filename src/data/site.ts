import type { IconName } from './icons';

export const site = {
  name: 'Kolpa Engine',
  company: 'FireWave Interactive',
  url: 'https://firewaveinteractive.com',
  title: 'Kolpa Engine - 3D game engine for solo devs and small indie teams',
  description:
    'Kolpa is a 3D game engine for solo developers and small indie teams making desktop games with large streaming worlds.',
  themeColor: '#000000',
  ogImage: '/og.jpg?v=2',
  docsUrl: 'https://docs.firewaveinteractive.com/kolpa-engine/#/',
  docsFeaturesUrl: 'https://docs.firewaveinteractive.com/kolpa-engine/#/getting_started/features',
  docsFaqUrl: 'https://docs.firewaveinteractive.com/kolpa-engine/#/getting_started/faq',
  discordUrl: 'https://discord.gg/PppEgBdss4',
  email: 'contact@firewaveinteractive.com',
} as const;

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
] as const;

export const resources = [
  { label: 'Documentation', href: site.docsUrl },
  { label: 'Features', href: site.docsFeaturesUrl },
  { label: 'FAQ', href: site.docsFaqUrl },
  { label: 'Kolpa Engine on GitHub', href: 'https://github.com/kolpa-engine' },
  { label: 'FireWave on GitHub', href: 'https://github.com/firewave-interactive' },
] as const;

export const socials: ReadonlyArray<{ label: string; href: string; icon: IconName; rel?: string }> = [
  { label: 'X / Twitter', href: 'https://x.com/GabrielAplok', icon: 'x' },
  { label: 'YouTube', href: 'https://youtube.com/@GabrielAplok', icon: 'youtube' },
  {
    label: 'GitHub',
    href: 'https://github.com/gabriel-aplok',
    icon: 'github',
    rel: 'me noopener noreferrer',
  },
  { label: 'Discord', href: site.discordUrl, icon: 'discord' },
];

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}/#organization`,
      name: site.company,
      url: `${site.url}/`,
      logo: `${site.url}/firewave-logo.png`,
      sameAs: [
        'https://github.com/firewave-interactive',
        'https://github.com/kolpa-engine',
        'https://github.com/gabriel-aplok',
        'https://x.com/GabrielAplok',
        'https://youtube.com/@GabrielAplok',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { '@id': `${site.url}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      name: site.name,
      applicationCategory: 'GameApplication',
      operatingSystem: 'Windows, Linux',
      url: `${site.url}/`,
      image: `${site.url}/og.jpg`,
      description: site.description,
      publisher: { '@id': `${site.url}/#organization` },
    },
  ],
};
