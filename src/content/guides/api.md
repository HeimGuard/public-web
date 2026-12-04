---
title: API jen pro čtení
description: Čtení zařízení, měření, inventáře, událostí a nálezů z jiných nástrojů, například Home Assistant.
order: 11
group: Funkce
source: docs/api.md
---

## K čemu je

API `/api/v1` je pro lidi a nástroje, které chtějí číst, co portál ví: Home Assistant, vlastní skripty nebo AI asistent. Umí **jen GET** a **nevrací tajné údaje**.

## Token

Token si vytvoříte v **Profil › API** a posíláte ho v hlavičce `Authorization: Bearer <token>`. Token zařízení API odmítne. Limit je 120 požadavků za minutu.

```bash
curl -H "Authorization: Bearer $TOKEN" https://mdm.example.com/api/v1/devices?online=0
```

## Co vrací

| Adresa | Obsah | Filtry |
|---|---|---|
| `GET /api/v1/devices` | Zařízení: jméno, systém, štítky, verze agenta, online, poslední hlášení | `kind`, `tag`, `search`, `online` |
| `GET /api/v1/devices/{id}` | Totéž a navíc síť, stav a hlášení agenta (hardware, disky, sítě) | |
| `GET /api/v1/devices/{id}/values` | Aktuální měření (`cpu`, `memory.used`, `disk.used_pct`, `ping.rtt`, …) | |
| `GET /api/v1/devices/{id}/values/history` | Historie jedné hodnoty | `key`, `name`, `since`, `limit` |
| `GET /api/v1/devices/{id}/inventory` | Služby, kontejnery, software, uživatelé, porty, aktualizace | `kind` |
| `GET /api/v1/events` | Co se stalo (přihlášení, výpadky, …) | `type`, `since` |
| `GET /api/v1/findings` | Bezpečnostní nálezy | `status`, `severity` |
| `GET /api/v1/alerts` | Upozornění | `status` |
| `GET /api/v1/devices/{id}/commands` | Příkazy zařízení a jak dopadly | `status` |
| `GET /api/v1/sites`, `GET /api/v1/neighbours` | Veřejné adresy lokalit, zařízení viděná v sítích | `site`, `network` |

Seznamy vracejí `{"data": [...], "meta": {"page", "per_page", "total"}}`, stránkuje se parametry `page` a `per_page` (50, nejvýše 200). Časy jsou ve formátu ISO 8601.

## Co nikdy nevrací

Tokeny, veřejné klíče a otisky klíčů zařízení, hesla a SNMP komunity, parametry příkazů, text a výstup skriptů, registrační kódy, uživatele a jejich tokeny. Z volných dat (hlášení, inventář, události, nálezy) se navíc odstraní každý klíč, který vypadá jako tajný údaj nebo certifikát.
