---
title: Odinstalace agenta
description: Odebrání agenta z Windows a Linuxu včetně klíče zařízení.
order: 7
group: Provoz
source: docs/installation.md
---

## Windows

V PowerShellu spuštěném jako správce:

```powershell
# Také jména agentů starších než 1.32.0 (Laravel-MDM).
foreach ($name in 'HeimGuard-Agent', 'Laravel-MDM-Agent') {
    Stop-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue
    Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
}
Remove-Item -Recurse -Force "$env:ProgramData\HeimGuard", "$env:ProgramData\Laravel-MDM" -ErrorAction SilentlyContinue
# Klíč zařízení (agenti 1.7.0+) je strojový klíč CNG mimo tuto složku.
$provider = [Security.Cryptography.CngProvider]::MicrosoftSoftwareKeyStorageProvider
foreach ($name in 'HeimGuard-Agent', 'Laravel-MDM-Agent') {
    if ([Security.Cryptography.CngKey]::Exists($name, $provider, 'MachineKey')) {
        [Security.Cryptography.CngKey]::Open($name, $provider, 'MachineKey').Delete()
    }
}
```

## Linux

```bash
sudo systemctl disable --now heimguard-agent laravel-mdm-agent
sudo rm -f /etc/systemd/system/heimguard-agent.service /etc/systemd/system/laravel-mdm-agent.service && sudo systemctl daemon-reload
sudo rm -rf /opt/heimguard /opt/laravel-mdm
```

## V portálu

Nakonec zařízení smažte v portálu. Pokud jste agenta instalovali do jiné složky parametrem `-InstallPath`, smažte místo výchozí složky tu.
