---
title: Zálohování a obnova
description: Co zálohovat, jak to udělat a jak data obnovit. Jak dlouho se drží historie.
order: 5
group: Provoz
source: docs/server.md
---

## Co zálohovat

Plánovač zálohy nedělá a **Systém › Záloha** v image Dockeru nefunguje. Zálohujete dvě věci:

1. **Svazek `storage`**: `secrets.env` (`APP_KEY` a klíče Reverbu), podpisový klíč serveru `mdm-signing.key`, nahrané soubory a při použití SQLite i databázi `database.sqlite`.
2. **Databázi**, pokud to není SQLite: výpis PostgreSQL (`pg_dump`) nebo MySQL (`mysqldump`).

> Bez klíče `mdm-signing.key` agenti nepřijmou další aktualizace ani příkazy a bylo by potřeba je znovu připojit. Zálohu svazku `storage` proto nevynechávejte.

## Záloha se SQLite

Aplikaci zastavte, aby se soubor nezapisoval, a zkopírujte celý svazek. Jméno svazku zjistíte příkazem `docker volume ls`.

```bash
docker compose stop
docker run --rm -v <projekt>_storage:/data -v "$PWD":/backup alpine tar czf /backup/storage.tgz -C /data .
docker compose start
```

## Záloha s PostgreSQL

Kromě kopie svazku `storage` (viz výše) uložte výpis databáze:

```bash
docker compose -f docker-compose.postgres.yml exec -T database pg_dump -U mdm -Fc mdm > mdm.dump
```

## Obnova

Zastavte aplikaci a soubory vraťte do prázdného svazku `storage`:

```bash
docker run --rm -v <projekt>_storage:/data -v "$PWD":/backup alpine tar xzf /backup/storage.tgz -C /data
```

Se SQLite je to vše, aplikaci spusťte. S PostgreSQL spusťte nejdřív databázi, obnovte výpis a pak aplikaci:

```bash
docker compose -f docker-compose.postgres.yml exec -T database pg_restore -U mdm -d mdm --clean --if-exists < mdm.dump
```

Obnovujte do stejné nebo novější verze image, než ze které záloha pochází: migrace jdou jen dopředu.

## Jak dlouho se data drží

Plánovač jednou denně maže stará data:

| Data | Doba |
|---|---|
| Měření: CPU, paměť, disky, baterie, ping | `history_days` v Systém › Nastavení, výchozí 30 dní |
| Dokončené příkazy zařízení | 90 dní |
| Události bezpečnostního skeneru | 30 dní |
| Neznámá zařízení v síti | 30 dní od posledního výskytu, ignorovaná 180 dní |

Historie ukládá jen změny (hodnota, která se nezměnila, nepřidá záznam), takže databáze roste pomalu.
