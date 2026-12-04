# HeimGuard: prezentační web

Web portálu [HeimGuard](https://github.com/HeimGuard/Laravel-MDM-Server) (správa Windows a Linuxu na vlastním serveru):
úvod, funkce, návody v češtině a časté otázky. Statický web v [Astro](https://astro.build), bez frameworku na straně
prohlížeče; JavaScript je jen u přepínače vzhledu a tlačítek pro kopírování.

## Vývoj

Node.js 22.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + statický web do dist/
npm run preview   # náhled sestaveného webu
```

`SITE_URL` (například `https://heimguard.example`) při sestavení doplní kanonické odkazy a Open Graph.

Hotový build `dist/` není v gitu. Stáhnete ho jako artefakt `dist` z GitHub Actions (workflow `Build`, záložka Actions u posledního běhu), nebo ho sestavíte lokálně: `npm ci && npm run build` (Node 22).

Výsledek v `dist/` je čistě statický: nasadíte ho na libovolný statický hosting (nginx, GitHub Pages, Cloudflare Pages, …).

## Struktura

| Cesta | Obsah |
|---|---|
| `src/pages/` | Stránky: `index` (úvod), `funkce`, `faq`, `navody/` (seznam a detail návodu), `404` |
| `src/content/guides/*.md` | Návody v Markdownu (frontmatter: `title`, `description`, `order`, `group`, `source`) |
| `src/data/features.ts` | Funkce (úvod i stránka Funkce) |
| `src/data/faq.ts` | Časté otázky |
| `src/data/site.ts` | Odkazy na repozitář a navigace |
| `src/assets/screenshots/` | Snímky portálu z `docs/screenshots` repozitáře serveru (Astro z nich dělá AVIF a WebP) |
| `src/styles/tokens.css` | Tokeny z [design systému](https://github.com/HeimGuard/design-system), beze změny |

## Pravidla obsahu

- Obsah vychází z dokumentace serveru (`docs/*.md` v Laravel-MDM-Server); návod v poli `source` odkazuje na anglický dokument, ze kterého vychází. Když se změní chování serveru, upravte i návod.
- Barvy, typografie, mezery a zaoblení jen přes proměnné z `tokens.css` (`var(--surface)`), nikdy hex. Zelená (`brand`) jen pro logo, primární tlačítko, aktivní položku navigace a stav v pořádku.
- Tmavé téma je výchozí, světlé je alternativa (přepínač v hlavičce). Terminálové plochy zůstávají tmavé v obou.
- Texty: vykání, věcně, bez vykřičníků, emoji a superlativů; nadpisy jako věty bez tečky. Název vždy `HeimGuard`.
- Ikony z Lucide (`@lucide/astro`), tloušťka čáry 1,75. Obrázky jen skutečné snímky produktu.
- Fonty IBM Plex jsou hostované s webem (`@fontsource`), nic se nenačítá z Google Fonts.

Nový návod: soubor v `src/content/guides/` s frontmatterem; pořadí určuje `order`, skupinu `group` (`Začínáme`, `Provoz`, `Funkce`).
