---
title: Upozornění a notifikace
description: Chytrá upozornění, pravidla a kanály pro notifikace (e-mail, ntfy, Discord, Telegram a další).
order: 8
group: Funkce
source: docs/alerts.md
---

## Chytrá upozornění

Chytrá upozornění ukazují, co na zařízení vyžaduje pozornost, spolu s akcí, která to vyřeší: čekající restart, novější agent, aktualizace, málo místa na disku, zdraví disku, selhané služby a nápravy, bezpečnostní nálezy, neúspěšné probuzení, změněná adresa, selhané příkazy a chyby z logu agenta.

Upozornění jde skrýt; znovu se ukáže, až řekne něco jiného (například víc aktualizací) nebo zmizí a vrátí se. Widget **Chytrá upozornění** na nástěnce je ukazuje pro všechna zařízení s jedním tlačítkem pro všechna zařízení, která akci mohou provést.

Zařízení bez signálu 90 sekund je offline.

## Kam posílat notifikace

V hlavní nabídce **Upozornění** si každý uživatel nastaví vlastní kanály. Každý má tlačítko **Test**.

- **E-mail**: použije nastavení `MAIL_*` serveru.
- **Push a webhooky** ve formátu [Shoutrrr](https://containrrr.dev/shoutrrr/):

| Služba | Adresa |
|---|---|
| ntfy | `ntfy://ntfy.sh/tema`, `ntfy://uzivatel:heslo@ntfy.example.com/tema` |
| Discord | `discord://token@webhookid` (z adresy webhooku) |
| Telegram | `telegram://bottoken@telegram?chats=@kanal,123456789` |
| Gotify | `gotify://gotify.example.com/AppToken` |
| Slack | `slack://hook:T000-B000-XXXX@webhook` |
| Pushover | `pushover://shoutrrr:apiToken@userKey` |
| Webhook | `generic://example.com/hook` (JSON POST s `title` a `message`) |

Parametr `?disabletls=yes` pošle notifikaci po obyčejném HTTP, třeba na vlastní ntfy nebo Gotify ve vaší síti.

## Pravidla

Pravidlo je podmínka na zařízení (všechna, [štítky](/navody/zarizeni-bez-agenta#štítky) nebo vybraná) a určuje, kam se posílá (výchozí jsou všechny kanály).

| Upozornění | Kdy |
|---|---|
| Stav | Zařízení je offline nejméně *n* minut |
| Vytížení CPU | Průměr za posledních *n* minut je nad prahem (%) |
| Paměť | Průměr je nad prahem (%), nebo volná paměť pod velikostí (GB) |
| Disk | Disk je plnější než práh (%), nebo má méně volného místa než velikost (GB) |
| Zdraví disku | Disk hlásí varování nebo chybu S.M.A.R.T. |
| Služby | Služba selhala, nebo kontejner je nezdravý, mrtvý nebo se restartuje |
| Nápravy | Poslední běh nápravného skriptu selhal |
| Bezpečnostní nálezy | Skener našel nález vysoké nebo kritické závažnosti, který nikdo nepotvrdil |
| Nové zařízení | Zařízení se zaregistrovalo nebo bylo přidáno pro ping |
| Neznámé zařízení | Agent vidí v síti zařízení, které portál nezná |
| Vystavená služba | Sken portů našel vystavenou nebo slabou službu na hostiteli mimo spravovaná zařízení |
| Změna adresy | Zařízení s MAC adresou má jinou IP adresu (DHCP) |

Disk a paměť se přepínají mezi **%** a **GB**: procenta se hodí na disky stejné velikosti, velikost na velké disky (10 % ze 4 TB je pořád 400 GB).

Zvonek na zařízení zapne upozornění jen pro toto zařízení, s posuvníkem pro práh a minuty.

## Jak se notifikace posílají

Plánovač kontroluje pravidla každou minutu. Když pravidlo na zařízení začne platit, přijde jedna notifikace a upozornění je na záložce **Právě aktivní**. Když přestane platit, přijde druhá i s tím, jak dlouho trvalo. Mezi tím se nic znovu neposílá. Záložka **Historie** drží posledních 100 upozornění.
