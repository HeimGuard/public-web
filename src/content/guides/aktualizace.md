---
title: Aktualizace
description: Aktualizace serveru z image Dockeru a agentů z portálu, verze a návrat zpět.
order: 4
group: Provoz
source: docs/releasing.md
---

## Verze

Verze HeimGuard je verze agenta. Image Dockeru má tyto značky:

| Značka | Obsah |
|---|---|
| `latest`, `master` | Poslední stav hlavní větve, mění se s každou změnou |
| `1.42.1` | Pevná verze |
| `1.42` | Poslední verze řady 1.42 |

Co se v které verzi změnilo, najdete v [seznamu změn](https://github.com/HeimGuard/Laravel-MDM-Server/blob/master/src/laravel/CHANGELOG.md) a v portálu na adrese `/changelog`.

## Aktualizace serveru

Ve složce s `docker-compose.yml`:

```bash
docker compose pull && docker compose up -d
```

Kontejner při startu provede migrace databáze. Migrace jdou jen dopředu, proto si před větším skokem verzí udělejte [zálohu](/navody/zalohovani).

Chcete-li zůstat na jedné verzi, uveďte v `docker-compose.yml` pevnou značku místo `latest`:

```yaml
    image: ghcr.io/heimguard/laravel-mdm-server:1.42.1
```

> Změna proměnné v `docker-compose.yml` nebo v souboru `.env` se projeví až po `docker compose up -d`, které kontejner vytvoří znovu. Samotné `docker restart` použije staré hodnoty.

## Aktualizace agentů

Když server nabízí novější verzi agenta, než má zařízení, ukáže detail zařízení tlačítko **Aktualizovat agenta**. Upozornění na novější agenta je i mezi chytrými upozorněními, kde jde aktualizovat více zařízení najednou.

Agent potom:

1. stáhne novou verzi ze serveru, na který byl nainstalovaný (nikdy z adresy ve zprávě), a jen přes HTTPS (HTTP jen pro `localhost`),
2. ověří její podpis a odmítne skript, který nejde načíst nebo není novější (žádný návrat na starší verzi),
3. nahradí se a restartuje.

Pokud se nová verze do 5 minut neohlásí serveru, agent vrátí předchozí verzi a zapíše to do `agent.log`.

## Ruční aktualizace agenta

Spuštění instalačního příkazu z **Přidat zařízení** na zařízení, kde agent už běží, ho aktualizuje a ponechá jeho registraci. Agenti starší než 1.1.0 se neumí aktualizovat sami a je potřeba je nainstalovat znovu.
