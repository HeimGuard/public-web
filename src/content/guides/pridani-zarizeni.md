---
title: Přidání zařízení
description: Instalace agenta na Windows a Debian / Ubuntu, jeho parametry, konfigurace a kontrola, že běží.
order: 2
group: Začínáme
source: docs/installation.md
---

## Instalace agenta

V portálu klikněte na **Přidat zařízení**. Portál zobrazí registrační kód (platí 15 minut) a připravené příkazy s tlačítkem pro kopírování:

- **Windows PowerShell**: spusťte v PowerShellu jako správce.
- **PowerShell 7**: spusťte v `pwsh` jako správce na Windows, nebo přes `sudo pwsh` na Debianu a Ubuntu.

Příkaz stáhne agenta ze serveru, nainstaluje ho do `%ProgramData%\HeimGuard` (Windows) nebo `/opt/heimguard` (Linux), zaregistruje zařízení a spustí službu. Vypadá takto:

```powershell
iwr -useb 'https://mdm.example.com/agent/app.ps1' -OutFile ($f = "$env:TEMP\heimguard-agent-$(Get-Random).ps1"); if ($?) { & powershell -ExecutionPolicy Bypass -File $f -ServerUrl 'https://mdm.example.com' -EnrolmentCode 1234 -Install }
```

Za chvíli se zařízení objeví v portálu.

> Instalace potřebuje práva správce (Administrator na Windows, root přes `sudo` na Linuxu). Bez nich se zastaví dřív, než registrační kód spotřebuje.

## PowerShell 7 na Debianu a Ubuntu

Na Linuxu agent běží v PowerShellu 7. Pokud ho ještě nemáte, nainstalujte ho podle [návodu Microsoftu](https://learn.microsoft.com/powershell/scripting/install/install-ubuntu). Pro kontrolu zdraví disků (S.M.A.R.T.) nainstalujte také `smartmontools`.

## Opakované spuštění

Spuštění instalačního příkazu na zařízení, kde agent už je, ho jen aktualizuje: token zůstane, zařízení se znovu neregistruje a kód není potřeba.

## Parametry instalace

| Parametr | Popis |
|---|---|
| `-ServerUrl` | Adresa portálu |
| `-EnrolmentCode` | Kód z **Přidat zařízení** (jen nové zařízení) |
| `-Install` | Nainstaluje nebo aktualizuje agenta a zaregistruje úlohu / službu |
| `-InstallPath` | Jiná instalační složka |
| `-DisableScripts`, `-EnableScripts` | Vypne nebo zapne nápravné skripty na tomto zařízení |
| `-NetworkDiscovery off\|neighbours\|scan` | Hledání zařízení v síti (výchozí `neighbours`: jen ARP tabulka) |
| `-PortScan off\|on` | Zda agent na požádání skenuje otevřené porty v síti |
| `-SecurityLogs off\|on` | Zda posílá záznamy bezpečnostních logů (výchozí `off`) |

## Konfigurace agenta

Ostatní nastavení je v souboru `config.json` vedle agenta. Server ho měnit nemůže; upravte ho a agenta restartujte.

| Klíč | Výchozí | Popis |
|---|---|---|
| `report_interval` | `300` | Sekundy mezi hlášeními (nejméně 60) |
| `heartbeat_interval` | `30` | Sekundy mezi signály s CPU a pamětí (nejméně 10) |
| `inventory_interval` | `21600` | Sekundy mezi kontrolami aktualizací (nejméně 600) |
| `health_interval` | `3600` | Sekundy mezi kontrolami S.M.A.R.T. (nejméně 300) |
| `realtime` | `true` | `false`: jen HTTPS, bez WebSocketu |

## Kontrola, že agent běží

Detail zařízení v portálu ukazuje, zda je agent připojený přes **WebSocket**, přes **REST API**, nebo obojí, a jeho verzi.

Na Windows je agent naplánovaná úloha **HeimGuard-Agent**. Běží jako `SYSTEM`, takže ji Plánovač úloh ukáže jen spuštěný jako správce.

```powershell
Get-ScheduledTask -TaskName 'HeimGuard-Agent' | Select-Object TaskName, State
Get-Content "$env:ProgramData\HeimGuard\agent.log" -Tail 30 -Wait
```

Na Linuxu je to služba `heimguard-agent`:

```bash
systemctl status heimguard-agent
sudo tail -f /opt/heimguard/agent.log
```

Když agent nemůže začít (zařízení není registrované, nečitelný token nebo klíč), poslední řádek `agent.log` je `Agent stopped: <důvod>`.
