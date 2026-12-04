---
title: Bezpečnostní skener
description: Inventář, pravidla pro zranitelnosti, volitelné bezpečnostní logy a syslog z dalších zařízení.
order: 10
group: Funkce
source: docs/security-scanner.md
---

## Jak to funguje

**Zabezpečení** v hlavní nabídce je malý skener zranitelností a SIEM. Agenti jednou za hodinu (a při **Synchronizovat**) v pozadí s nízkou prioritou sbírají bezpečnostní inventář. **Parsery** na serveru dělají ze záznamů logů události, **detekční pravidla** procházejí inventář a události a pro každou shodu otevřou **nález**.

Inventář posílají agenti jako rozdíly: jen to, co se od minule změnilo. Sběr s jedním novým balíčkem má pod 1 KB.

## Co agent sbírá

| Zdroj | Windows | Debian / Ubuntu |
|---|---|---|
| Software | Programy a funkce, aplikace Store | dpkg (nebo rpm), snap, flatpak |
| Procesy | s uživatelem a příkazovou řádkou | `/proc` |
| Otevřené porty | TCP a UDP s procesem | `ss -tulpn` |
| Po startu | klíče Run, složky Po spuštění, naplánované úlohy | cron, jednotky systemd, `rc.local`, autostart |
| Správci | členové Administrators | uid 0, skupiny sudo / wheel / admin |
| Nastavení | firewall, antivir, BitLocker, Secure Boot, RDP, SMBv1, UAC | firewall, LUKS, Secure Boot, `sshd`, unattended-upgrades |

Software v běžících kontejnerech Dockeru je součástí inventáře podle obrazu a jeho verze; v kontejneru se nic nespouští. Na Debianu a Ubuntu agent čte changelog balíčků, aby opravy převzaté distribucí (backporty) nehlásil jako zranitelnost.

## Pravidla a nálezy

Pravidla (parsery, detekce a pravidla pro CVE) má server vestavěná a volitelně je jednou denně doplňuje z feedu: veřejného git repozitáře nastaveného v `MDM_SECURITY_FEED_URL`. Správci systému je v portálu mohou upravit, vypnout, zkopírovat a doplnit vlastní.

Nález má závažnost podle nejhoršího CVE a stav, který říká, co dělat (aktualizace je k dispozici, oprava zatím není, …). CVE ze seznamu CISA zneužívaných zranitelností je nejméně *vysoké* závažnosti. Aktualizace, která nález opraví, má v seznamu aktualizací zařízení červený štít.

## Bezpečnostní logy

Logy obsahují jména uživatelů, adresy a příkazy, proto jsou **ve výchozím stavu vypnuté**. Agent je posílá jen tehdy, když má v `config.json` hodnotu `security_logs` `on` (při instalaci `-SecurityLogs on`). Portál je zapnout nemůže; skript **Allow security logs** to udělá na zařízeních, která vyberete.

Agent pokračuje v každém logu tam, kde server naposledy skončil, a posílá jen záznamy, které nějaký zapnutý parser čte.

## Syslog z dalších zařízení

Servery bez agenta, routery, firewally a NAS mohou posílat syslog (RFC 3164 a 5424) na port `514` serveru (UDP i TCP). Zprávy projdou stejnými parsery a pravidly jako logy agentů. Například pro rsyslog na serveru s Linuxem, v `/etc/rsyslog.d/mdm.conf`:

```text
*.* @@mdm.example.com:514
```

`@@` je TCP, `@` UDP.

- Odesílatele server pozná podle IP adresy: musí to být adresa zařízení v portálu (rozhraní, které hlásí agent, adresa zařízení pro ping). Zprávy z neznámých adres zahodí.
- Zprávu, kterou žádný parser nečte, drží jeden den v mezipaměti a ukazuje ji mezi událostmi, abyste pro ni mohli napsat parser.
- Syslog nemá TLS, port 514 nechte jen ve vnitřní síti.
