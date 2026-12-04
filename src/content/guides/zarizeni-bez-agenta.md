---
title: Zařízení bez agenta a Wake-on-LAN
description: Sledování tiskáren, NAS a síťových prvků pingem, porty přes SNMP, štítky a probouzení zařízení.
order: 9
group: Funkce
source: docs/devices.md
---

## Zařízení jen pro ping

Tiskárnu, NAS nebo počítač bez agenta přidáte v **Přidat zařízení › Jen ping**: jméno, IPv4 adresa, prefix sítě (`/24`) a volitelně MAC adresa pro Wake-on-LAN.

- Pinguje ho agent ve stejné síti s každým signálem (30 s). Agenti na baterii nepingají: v jiné síti může stejná adresa patřit jinému stroji.
- Zařízení v jiné podsíti (za routerem) pingnou agenti lokality, dokud jeden nedostane odpověď. V **Nastavení pingu** můžete agenta vybrat ručně.
- Bez odpovědi 90 sekund je zařízení offline.
- **Synchronizovat** v nabídce zařízení ho pingne hned a ukáže výsledek, například `192.168.1.50 answered in 2 ms`.

Detail zařízení ukazuje posledních 50 pingů, aktuální a průměrnou odezvu, dostupnost za 24 hodin a 30 dní a graf odezvy za 1 h, 24 h, 7 dní nebo 30 dní.

Když agent uvidí MAC adresu zařízení na jiné adrese téže sítě (DHCP), portál ho nepřesune sám: zobrazí upozornění s nabídkou nové adresy. Adresu je lepší zařízení v routeru rezervovat.

## Porty switchů a routerů

- **SNMP v1 a v2c**: v nabídce zařízení **SNMP** zadejte jen komunitu pro čtení; verzi a zbytek portál zjistí sám. Ukáže porty, jejich stav a rychlost a zařízení zapojená do portů.
- **TP-Link Easy Smart** bez SNMP: položka **TP-Link** v nabídce zařízení s MAC adresou TP-Link. Agent čte stejnou stránku jako webové rozhraní switche. Použijte heslo určené jen pro tento switch, jeho rozhraní nemá TLS.
- **Ručně**: switch nebo modem bez obojího dostane porty z položky **Porty** a zařízení do nich zapojíte ručně.

Porty se kreslí i na [síťové mapě](/funkce#site).

## Štítky

Zařízení dostávají štítky (**Upravit štítky** v nabídce zařízení, oddělené čárkou, například `servery, rodina`). Seznam zařízení podle nich filtruje jedním kliknutím. Plánované skripty a upozornění cílí na štítky, takže nově označené zařízení zahrnou bez další změny.

## Wake-on-LAN

Magický paket je broadcast v místní síti, server ho proto poslat nemůže. **Probudit** na offline zařízení požádá jiného agenta ve stejné síti, například NAS nebo Raspberry Pi, které běží stále.

- Vhodného agenta portál vybere sám podle sítí, které agenti hlásí. Přednost mají stacionární zařízení před notebooky.
- Paket jde na porty UDP 9 a 7 z rozhraní v dané síti, ne z výchozí trasy (Docker, VPN, druhá karta).
- Příkaz běží, dokud se probuzené zařízení neohlásí. Když se do 10 minut neohlásí, probuzení selže a zařízení ukáže upozornění s **Zkusit znovu**.

MAC a IPv4 adresu pro probuzení nastavíte ručně v **Nastavení Wake-on-LAN** v nabídce zařízení. Probuzení musí být povolené v BIOSu / UEFI a v ovladači síťové karty.
