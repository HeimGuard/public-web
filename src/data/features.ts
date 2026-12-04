import type { ImageMetadata } from 'astro';
import deviceDrives from '../assets/screenshots/device-drives.png';
import notifications from '../assets/screenshots/notifications.png';
import networks from '../assets/screenshots/networks.png';
import ping from '../assets/screenshots/ping.png';
import dashboard from '../assets/screenshots/dashboard.png';
import enrolment from '../assets/screenshots/enrolment.png';
import devicePorts from '../assets/screenshots/device-ports.png';
import { docs } from './site';

export type FeatureIcon =
  | 'activity'
  | 'refresh'
  | 'power'
  | 'bell'
  | 'network'
  | 'shield'
  | 'script'
  | 'router'
  | 'dashboard';

export interface Feature {
  id: string;
  icon: FeatureIcon;
  title: string;
  short: string;
  details: string[];
  shot?: { src: ImageMetadata; alt: string };
  guide?: string;
  doc: string;
}

// Every statement here is taken from the documentation of the server (Laravel-MDM-Server/docs).
export const features: Feature[] = [
  {
    id: 'monitoring',
    icon: 'activity',
    title: 'Monitoring stavu',
    short: 'Vytížení CPU a paměti každých 30 sekund, disky, sítě, baterie, služby, kontejnery Dockeru a zdraví disků.',
    details: [
      'Grafy CPU a paměti s historií; jak dlouho se drží, určuje jedno nastavení (výchozí 30 dní).',
      'Disky a jejich zaplnění, síťová rozhraní, baterie, čekající restart, typ zařízení (server, notebook, desktop) a příznak virtuálního stroje.',
      'Automatické služby Windows a jednotky systemd, kontejnery Dockeru: selhaná služba nebo zastavený kontejner je v portálu do 30 sekund.',
      'Zdraví disků (S.M.A.R.T.) jednou za hodinu; uspané disky na Linuxu agent nebudí.',
      'Když server není dostupný, agent si měření schová a pošle je později, takže v grafech nejsou mezery.',
    ],
    shot: { src: deviceDrives, alt: 'Disky zařízení v portálu HeimGuard' },
    doc: docs('docs/agent.md'),
  },
  {
    id: 'aktualizace',
    icon: 'refresh',
    title: 'Aktualizace',
    short: 'Windows Update, winget, apt, flatpak, snap a moduly PowerShellu. Instalujete je z portálu, všechny najednou nebo jednotlivě.',
    details: [
      'Dostupné aktualizace agent zjišťuje každých 6 hodin v procesu s nízkou prioritou.',
      'U apt jsou označené postupně vydávané (phased) a zadržené (held back) balíčky.',
      'Novější PowerShell 7 se instaluje z GitHubu s kontrolou SHA-256; když se nespustí, vrátí se předchozí verze.',
      'Aktualizace, která opravuje známé zranitelnosti, má v seznamu červený štít a v popisku seznam CVE.',
      'Průběh instalace se ukazuje v procentech tam, kde ho systém hlásí (apt, Windows Update).',
    ],
    guide: '/navody/aktualizace',
    doc: docs('docs/agent.md'),
  },
  {
    id: 'prikazy',
    icon: 'power',
    title: 'Příkazy na dálku',
    short: 'Restart, vypnutí, probuzení přes Wake-on-LAN a instalace aktualizací. Příkaz dorazí na zařízení hned přes WebSocket.',
    details: [
      'Každý příkaz má v portálu stav: čeká na zařízení, převzatý, běží, hotovo nebo selhal s důvodem.',
      'Dvojklik, dva uživatelé ani akce pro všechna zařízení nespustí stejný příkaz dvakrát.',
      'Wake-on-LAN odešle jiný agent ve stejné síti, například NAS nebo Raspberry Pi, které běží stále.',
      'Bez WebSocketu se příkaz doručí s dalším pravidelným hlášením agenta.',
      'Agent provede jen pevně daný seznam příkazů; cokoli jiného odmítne.',
    ],
    doc: docs('docs/devices.md'),
  },
  {
    id: 'upozorneni',
    icon: 'bell',
    title: 'Upozornění',
    short: 'Pravidla pro výpadek, CPU, paměť, disky, služby a bezpečnostní nálezy. Notifikace e-mailem, do ntfy, Discordu, Telegramu a dalších.',
    details: [
      'Chytrá upozornění ukazují, co na zařízení vyžaduje pozornost, spolu s akcí, která to vyřeší.',
      'Pravidlo platí pro všechna zařízení, pro štítky nebo pro vybraná zařízení.',
      'Jedna notifikace, když pravidlo začne platit, druhá, když přestane, i s délkou trvání.',
      'Kanály: e-mail, ntfy, Discord, Telegram, Gotify, Slack, Pushover a obecný webhook.',
      'Chyby, které agent zapíše do svého logu, se v portálu ukážou jako upozornění zařízení.',
    ],
    shot: { src: notifications, alt: 'Nastavení notifikací a pravidel upozornění' },
    guide: '/navody/upozorneni',
    doc: docs('docs/alerts.md'),
  },
  {
    id: 'site',
    icon: 'network',
    title: 'Síťová mapa',
    short: 'Mapa veřejných adres, bran, sítí a zařízení sestavená z hlášení agentů. Neznámá zařízení v síti se objeví sama.',
    details: [
      'Shora dolů: internet, veřejné adresy lokalit, brány, sítě a zařízení.',
      'Porty switchů a routerů přes SNMP v1 a v2c nebo přes webové rozhraní TP-Link Easy Smart; kabely se kreslí od portu.',
      'Neznámá zařízení z ARP tabulky agentů (pasivně, do sítě se nic neposílá); jedním kliknutím je přidáte nebo ignorujete.',
      'Volitelně sken sítě a otevřených portů, který na zařízení povolíte v jeho konfiguraci.',
    ],
    shot: { src: networks, alt: 'Síťová mapa s branami, sítěmi a zařízeními' },
    doc: docs('docs/networks.md'),
  },
  {
    id: 'zabezpeceni',
    icon: 'shield',
    title: 'Bezpečnostní skener',
    short: 'Software, otevřené porty a nastavení každého zařízení porovnané s pravidly pro známé zranitelnosti. Volitelně logy a syslog.',
    details: [
      'Inventář softwaru (včetně softwaru v běžících kontejnerech Dockeru), procesů, portů, položek po startu a správců.',
      'Vestavěná pravidla pro CVE a detekce, volitelně doplňovaná z feedu; v portálu je upravíte nebo přidáte vlastní.',
      'Nález má závažnost podle nejhoršího CVE a říká, co s ním dělat: aktualizace je k dispozici, oprava zatím není, …',
      'Bezpečnostní logy jsou volitelné a ve výchozím stavu vypnuté, protože obsahují jména uživatelů a příkazy.',
      'Syslog z routerů, firewallů a serverů bez agenta (RFC 3164 a 5424) na portu 514.',
    ],
    guide: '/navody/bezpecnostni-skener',
    doc: docs('docs/security-scanner.md'),
  },
  {
    id: 'skripty',
    icon: 'script',
    title: 'Nápravné skripty',
    short: 'Detekční a nápravné skripty v PowerShellu ve stylu Intune. Spouštíte je ručně, podle plánu nebo z upozornění.',
    details: [
      'Detekce končí kódem 0 (v pořádku) nebo 1 (je třeba náprava); náprava běží jen po výsledku 1.',
      'Skript cílí na Windows, Linux nebo obojí a na štítky zařízení, s časovým limitem do jedné hodiny.',
      'Režim ruční nápravy: skript jen zjišťuje a o nápravě rozhodujete tlačítkem Napravit.',
      'Před uložením se kontroluje syntaxe. Volitelně napíše návrh skriptu AI (Claude nebo OpenAI) podle vašeho popisu.',
      'Skripty spravují jen správci systému; na zařízení je lze úplně vypnout.',
    ],
    doc: docs('docs/remediation-scripts.md'),
  },
  {
    id: 'bez-agenta',
    icon: 'router',
    title: 'Zařízení bez agenta',
    short: 'Tiskárny, NAS, switche a routery sledujete pingem přes agenta ve stejné síti, s přehledem odezvy a dostupnosti.',
    details: [
      'Ping každých 30 sekund z agenta v síti zařízení; zařízení za routerem pingnou agenti lokality.',
      'Posledních 50 pingů, odezva, dostupnost za 24 hodin a 30 dní a graf odezvy.',
      'Porty přes SNMP nebo TP-Link, Wake-on-LAN podle MAC adresy.',
      'Když zařízení dostane od DHCP jinou adresu, portál to pozná podle MAC a nabídne novou adresu.',
    ],
    shot: { src: ping, alt: 'Detail zařízení sledovaného pingem' },
    guide: '/navody/zarizeni-bez-agenta',
    doc: docs('docs/devices.md'),
  },
  {
    id: 'nastenky',
    icon: 'dashboard',
    title: 'Nástěnky, aplikace a API',
    short: 'Vlastní nástěnky s widgety, instalace portálu jako aplikace do telefonu a API jen pro čtení, třeba pro Home Assistant.',
    details: [
      'Každý uživatel si skládá vlastní nástěnky a může je sdílet; widgety Zařízení, Chytrá upozornění a Bezpečnostní nálezy.',
      'Portál jde nainstalovat jako aplikace (PWA) v Chrome, Edge nebo Safari přes HTTPS.',
      'API jen pro čtení (/api/v1) s tokenem uživatele: zařízení, měření, inventář, události, nálezy a upozornění, bez tajných údajů.',
      'Rozhraní v češtině, angličtině, němčině, španělštině, francouzštině a italštině.',
    ],
    shot: { src: dashboard, alt: 'Nástěnka s přehledem zařízení' },
    guide: '/navody/api',
    doc: docs('docs/dashboard.md'),
  },
];

export const extraShots = { enrolment, devicePorts };
