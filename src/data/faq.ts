export interface Question {
  q: string;
  /** HTML: links and code are allowed. */
  a: string;
}

export interface QuestionGroup {
  title: string;
  items: Question[];
}

// Answers follow the documentation of Laravel-MDM-Server (docs/*.md).
export const faq: QuestionGroup[] = [
  {
    title: 'Obecně',
    items: [
      {
        q: 'Co je HeimGuard?',
        a: 'Portál pro správu počítačů a serverů, který si spustíte na vlastním serveru. Na každém zařízení běží agent v PowerShellu, který hlásí stav (CPU, paměť, disky, aktualizace, služby, kontejnery Dockeru, zdraví disků) a přijímá příkazy z portálu: restart, vypnutí, Wake-on-LAN, instalaci aktualizací a nápravné skripty.',
      },
      {
        q: 'Pro koho je určený?',
        a: 'Pro správce menších sítí, firem a domácích laboratoří, kteří chtějí mít přehled o desítkách zařízení s Windows a Linuxem bez cloudové služby a bez složitého zavádění.',
      },
      {
        q: 'Kde najdu zdrojový kód?',
        a: 'Na GitHubu v repozitáři <a href="https://github.com/HeimGuard/Laravel-MDM-Server">HeimGuard/Laravel-MDM-Server</a>. Je tam server (Laravel), agent (<code>src/powershell/app.ps1</code>), Dockerfile i anglická dokumentace. Chyby a návrhy hlaste v <a href="https://github.com/HeimGuard/Laravel-MDM-Server/issues">Issues</a>.',
      },
      {
        q: 'V jakých jazycích je rozhraní?',
        a: 'V češtině, angličtině, němčině, španělštině, francouzštině a italštině. Jazyk prvního účtu je výchozí pro všechny ostatní, každý uživatel si ho může změnit v profilu. Logy, upozornění a notifikace zůstávají anglicky.',
      },
      {
        q: 'Funguje portál na telefonu?',
        a: 'Ano. Rozhraní se přizpůsobí šířce displeje a přes HTTPS ho můžete v Chrome, Edge nebo Safari nainstalovat jako aplikaci (PWA) volbou <em>Instalovat</em> nebo <em>Přidat na plochu</em>.',
      },
    ],
  },
  {
    title: 'Server',
    items: [
      {
        q: 'Co potřebuji ke spuštění serveru?',
        a: 'Docker s Docker Compose. Image <code>ghcr.io/heimguard/laravel-mdm-server</code> je pro <code>linux/amd64</code> i <code>linux/arm64</code> a v jednom kontejneru spouští web, WebSocket (Reverb), frontu úloh, plánovač a příjem syslogu. Bez Dockeru jde server nainstalovat i ručně (PHP 8.3+, Composer, Node.js), viz <a href="/navody/instalace-serveru">návod</a>.',
      },
      {
        q: 'Potřebuji databázový server?',
        a: 'Ne. Bez nastavení použije server SQLite ve svazku <code>storage</code>. Pro větší provoz je připravený <code>docker-compose.postgres.yml</code> a <code>docker-compose.mysql.yml</code>; při přechodu ze SQLite na PostgreSQL se data při startu zkopírují sama. Viz <a href="/navody/databaze">PostgreSQL a MySQL</a>.',
      },
      {
        q: 'Jaké porty musím otevřít?',
        a: 'Port <code>8000</code> pro web i WebSocket agentů (cesta <code>/app</code>). Volitelně port <code>514</code> (UDP a TCP) pro syslog z dalších zařízení; ten nechte jen uvnitř sítě, nemá TLS.',
      },
      {
        q: 'Musí být server dostupný z internetu?',
        a: 'Jen pokud se k němu mají připojit zařízení mimo vaši síť (notebooky na cestách). Pak ho dejte za TLS proxy s podporou WebSocketu, například Nginx Proxy Manager. Viz <a href="/navody/pristup-z-internetu">Přístup z internetu</a>.',
      },
      {
        q: 'Jak server aktualizuji?',
        a: '<code>docker compose pull &amp;&amp; docker compose up -d</code>. Migrace databáze proběhnou při startu kontejneru. Agenti potom v portálu nabídnou aktualizaci na stejnou verzi. Viz <a href="/navody/aktualizace">Aktualizace</a>.',
      },
      {
        q: 'Jak zálohovat?',
        a: 'Plánovač zálohy nedělá, zálohujete dvě věci: svazek <code>storage</code> (klíče aplikace, podpisový klíč serveru, SQLite) a u PostgreSQL nebo MySQL výpis databáze. Bez podpisového klíče <code>mdm-signing.key</code> by agenti nepřijali další příkazy. Viz <a href="/navody/zalohovani">Zálohování a obnova</a>.',
      },
      {
        q: 'Jak dlouho se drží historie?',
        a: 'Měření (CPU, paměť, disky, ping) podle nastavení <code>history_days</code> v Systém › Nastavení, výchozí je 30 dní. Dokončené příkazy 90 dní, události bezpečnostního skeneru 30 dní. Historie ukládá jen změny, takže roste pomalu.',
      },
    ],
  },
  {
    title: 'Agent a zařízení',
    items: [
      {
        q: 'Které systémy agent podporuje?',
        a: 'Windows s Windows PowerShell 5.1 nebo PowerShell 7 a Debian / Ubuntu s PowerShell 7. Zařízení bez agenta (tiskárny, NAS, switche, routery) sledujete pingem přes agenta ve stejné síti, jejich porty přes SNMP a logy přes syslog.',
      },
      {
        q: 'Jak moc agent zatěžuje počítač?',
        a: 'Běží s nižší prioritou (na Linuxu <code>Nice=10</code> a nečinná priorita I/O). CPU a paměť čte přímo ze systému každých 30 sekund, hlášení posílá každých 5 minut. Náročné kontroly aktualizací běží jednou za 6 hodin a S.M.A.R.T. jednou za hodinu v procesu s nejnižší prioritou; uspané disky nebudí.',
      },
      {
        q: 'Co když server nebo síť vypadne?',
        a: 'Agent si měření CPU a paměti (až den) a výsledky pingů uloží a pošle je, jakmile server znovu odpoví, takže v grafech nejsou mezery. Bez WebSocketu agent komunikuje přes HTTPS.',
      },
      {
        q: 'Jak je zabezpečená komunikace agenta se serverem?',
        a: 'Kromě HTTPS je každý požadavek podepsaný klíčem zařízení (RSA-3072, SHA-256) s časem a jednorázovou hodnotou a každá odpověď klíčem serveru. Zpráva přes WebSocket je jen podepsaný podnět, příkazy si agent vyzvedne přes podepsané API. Novou verzi agenta ověří podpisem před uložením.',
      },
      {
        q: 'Může server spustit na zařízení cokoli?',
        a: 'Ne. Agent přijme jen pevný seznam příkazů (vypnout, restartovat, aktualizace, probudit, synchronizovat, ping, sken sítě a portů, skripty); parametry kontroluje znovu na zařízení a nikdy je nespouští jako kód. Nápravné skripty běží jako SYSTEM / root, proto je spravují jen správci systému a na zařízení se dají vypnout parametrem <code>-DisableScripts</code>.',
      },
      {
        q: 'Jaká data agent posílá?',
        a: 'Stav zařízení (hardware, disky, sítě, služby, kontejnery, aktualizace) a bezpečnostní inventář (software, procesy, porty, nastavení). Bezpečnostní logy, které obsahují jména uživatelů, adresy a příkazy, jsou ve výchozím stavu vypnuté a posílají se jen ze zařízení, kde je zapnete.',
      },
      {
        q: 'Jak agenta odinstaluji?',
        a: 'Odstraněním naplánované úlohy <code>HeimGuard-Agent</code> (Windows) nebo služby <code>heimguard-agent</code> (Linux) a jejich složky. Přesné příkazy jsou v návodu <a href="/navody/odinstalace-agenta">Odinstalace agenta</a>.',
      },
    ],
  },
  {
    title: 'Uživatelé a integrace',
    items: [
      {
        q: 'Jsou v portálu role a oprávnění?',
        a: 'Role nejsou. Každý přihlášený uživatel je důvěryhodný operátor: vidí všechna zařízení a může na nich spouštět příkazy. Správci systému (proměnná <code>APP_SYSTEM_ADMINS</code>, jinak první uživatel) navíc spravují uživatele, nastavení systému, skripty a pravidla skeneru. Účet dávejte jen lidem, kterým to svěříte.',
      },
      {
        q: 'Jde HeimGuard napojit na jiné nástroje?',
        a: 'Ano, přes API jen pro čtení <code>/api/v1</code> s tokenem uživatele (Profil › API), třeba pro Home Assistant nebo vlastní skripty. API nevrací tokeny, klíče, hesla ani výstupy skriptů. Notifikace umí e-mail, ntfy, Discord, Telegram, Gotify, Slack, Pushover a webhook.',
      },
      {
        q: 'Používá HeimGuard umělou inteligenci?',
        a: 'Jen pokud ji nastavíte (<code>MDM_AI_PROVIDER</code>, <code>MDM_AI_API_KEY</code>; Claude nebo OpenAI). Pak umí navrhnout nápravný skript nebo parser logu a vysvětlit bezpečnostní nález. Posílá se jen text, o který jde, ne údaje o zařízeních. Bez nastavení jsou tyto funkce vypnuté.',
      },
    ],
  },
];
