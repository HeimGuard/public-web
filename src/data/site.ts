export const repo = 'https://github.com/HeimGuard/Laravel-MDM-Server';
export const docs = (path: string) => `${repo}/blob/master/${path}`;

export const links = {
  repo,
  issues: `${repo}/issues`,
  changelog: docs('src/laravel/CHANGELOG.md'),
  docs: `${repo}/tree/master/docs`,
  image: 'https://github.com/HeimGuard/Laravel-MDM-Server/pkgs/container/laravel-mdm-server',
};

export const nav = [
  { href: '/funkce', label: 'Funkce' },
  { href: '/navody', label: 'Návody' },
  { href: '/faq', label: 'FAQ' },
];
