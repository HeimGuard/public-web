---
title: Přístup z internetu
description: Portál za TLS proxy, WebSocket na cestě /app a co nechat jen ve vnitřní síti.
order: 3
group: Začínáme
source: docs/server.md
---

## Kdy to potřebujete

Pokud jsou všechna zařízení ve stejné síti jako server, stačí adresa `http://<ip-serveru>:8000`. Pro notebooky mimo kancelář nebo pro přístup k portálu zvenku dejte server za **TLS proxy** s doménou, například `https://mdm.example.com`.

## Co musí proxy umět

Kontejner zveřejňuje jen port `8000`. Na něm nginx obsluhuje web a cestu `/app` přesměruje na WebSocket (Reverb) uvnitř kontejneru. Proxy proto musí:

- předávat HTTPS na `http://<server>:8000`,
- mít zapnutou **podporu WebSocketu** (v Nginx Proxy Manageru volba *Websockets Support*).

Agenti se připojují na `wss://mdm.example.com/app` podle adresy, se kterou byli nainstalovaní. Na zařízeních se nic dalšího nenastavuje.

Za TLS proxy portál vytváří odkazy s `https`. Při otevření přímo přes IP adresu nebo `localhost` po `http` zůstanou `http`.

## Adresa v notifikacích

Notifikace odkazují na zařízení. Plánovač, který je posílá, bere adresu z `APP_URL`, pokud je nastavená, jinak adresu, přes kterou portál otevírají správci systému. Za proxy je dobré `APP_URL` nastavit:

```yaml
    environment:
      APP_URL: https://mdm.example.com
```

## Server bez Dockeru za nginx

Pokud provozujete server bez Dockeru, přesměrujte `/app` (WebSocket) a `/apps` na Reverb:

```nginx
location /app/ {
    proxy_http_version 1.1;
    proxy_set_header Host $http_host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "Upgrade";
    proxy_read_timeout 1h;
    proxy_pass http://127.0.0.1:8080;
}

location /apps/ {
    proxy_set_header Host $http_host;
    proxy_pass http://127.0.0.1:8080;
}
```

## Co nechat uvnitř sítě

- **Syslog na portu 514** nemá TLS. Nezveřejňujte ho do internetu.
- Odesílatele syslogu server pozná podle IP adresy. Proxy nebo nastavení Dockeru, které zdrojovou adresu skryje (rootless Docker, `userland-proxy`), způsobí, že zprávy nepřiřadí žádnému zařízení.

## Bezpečnost

Každý přihlášený uživatel může na zařízeních spouštět příkazy. Portál vystavený do internetu chraňte silnými hesly a účty dávejte jen lidem, kterým to svěříte. Komunikace agentů je navíc podepsaná v obou směrech, takže ani prolomená proxy nemůže agentům podstrčit příkaz.
