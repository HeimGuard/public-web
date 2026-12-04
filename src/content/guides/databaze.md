---
title: PostgreSQL a MySQL
description: Provoz s PostgreSQL nebo MySQL místo SQLite a přenos existujících dat.
order: 6
group: Provoz
source: docs/server.md
---

## Kdy přejít

SQLite ve svazku `storage` stačí pro začátek a menší počet zařízení. Pro větší provoz nebo pokud už databázový server máte, použijte PostgreSQL nebo MySQL. Repozitář obsahuje hotové soubory `docker-compose.postgres.yml` a `docker-compose.mysql.yml`.

## PostgreSQL

Stáhněte `docker-compose.postgres.yml` z repozitáře a spusťte ho s heslem databáze:

```bash
DB_PASSWORD=silne-heslo docker compose -f docker-compose.postgres.yml up -d
```

Soubor spustí aplikaci a `postgres:17-alpine` s daty ve svazku `db-data`. Hlavní verzi PostgreSQL mějte pevně danou: nová hlavní verze na starých datech nenaběhne.

## Přenos dat ze SQLite

Když na používané instalaci změníte `DB_CONNECTION` ze SQLite na `pgsql`, data se při dalším startu zkopírují samy: po vytvoření tabulek načte `pgloader` databázi SQLite do PostgreSQL.

- Stane se to jen tehdy, když SQLite obsahuje uživatele nebo zařízení a PostgreSQL ještě žádného uživatele nemá. Používaná databáze se tak nikdy nepřepíše.
- Soubor SQLite zůstane jako `*.bkp`, co se provedlo, je v `storage/sqlite-import.state`.
- Potřebuje `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` a `DB_PASSWORD` a uživatele, který smí při načítání vypnout triggery (například `POSTGRES_USER` oficiálního image).
- `SQLITE_IMPORT=off` přenos vypne.

> Před přechodem si udělejte kopii svazku `storage`, viz [Zálohování a obnova](/navody/zalohovani).

## MySQL

Připravte soubor `.env` s nastavením `DB_*` (vzor je `src/laravel/.env.example`) a spusťte:

```bash
docker compose -f docker-compose.mysql.yml --env-file src/laravel/.env up -d
```

## Řešení potíží

- **Portál po aktualizaci chce vytvořit prvního uživatele.** Databáze, ke které se připojil, nemá žádného uživatele, obvykle nový prázdný svazek. Aplikaci zastavte, stránku nastavení nevyplňujte a svazky nemažte. Data starého kontejneru jsou ve svazku bez jména (`docker volume ls -f dangling=true`).
- **Kde má PostgreSQL data.** Oficiální image do verze 17 v `/var/lib/postgresql/data`, od verze 18 v `/var/lib/postgresql`. Svazek připojený jinam se nepoužije a nový kontejner začne s prázdnou databází.
