---
title: Instalace serveru
description: Spuštění portálu v Dockeru, první účet a co dělat bez Dockeru.
order: 1
group: Začínáme
source: docs/server.md
---

## Co budete potřebovat

- Server nebo virtuální stroj s Linuxem a nainstalovaným **Dockerem** a **Docker Compose**. Image je pro `linux/amd64` i `linux/arm64`, takže poběží i na Raspberry Pi.
- Adresu, na které ho zařízení uvidí: IP adresu v síti (`http://192.168.1.10:8000`) nebo doménu za TLS proxy (viz [Přístup z internetu](/navody/pristup-z-internetu)).

Databázový server ani soubor `.env` nejsou potřeba: databáze SQLite, klíče a logy jsou ve svazku `storage`.

## Spuštění v Dockeru

Vytvořte složku, v ní soubor `docker-compose.yml` s tímto obsahem:

```yaml
services:
  mdm:
    image: ghcr.io/heimguard/laravel-mdm-server:latest
    container_name: mdm
    ports:
      - "8000:8000"      # web a WebSocket agentů (/app)
      - "514:5514/udp"   # syslog z dalších zařízení (volitelné)
      - "514:5514/tcp"
    volumes:
      - storage:/var/www/storage
    restart: unless-stopped

volumes:
  storage:
```

a spusťte ho:

```bash
docker compose up -d
```

Kontejner při startu počká na databázi, provede migrace a při prvním spuštění vygeneruje `APP_KEY` a klíče Reverbu. Uloží je do `storage/secrets.env`, takže zůstanou stejné i po restartu a aktualizaci.

Pokud syslog nepotřebujete, řádky s portem `514` můžete vynechat.

## První účet

Otevřete `http://<server>:8000`. Portál zobrazí stránku nastavení, kde vytvoříte první účet a zvolíte jeho jazyk. Tento jazyk je výchozí pro všechny další uživatele, každý si ho může změnit v profilu.

První uživatel je **správce systému**. Jiné správce určíte proměnnou `APP_SYSTEM_ADMINS` se seznamem ID uživatelů oddělených čárkou:

```yaml
    environment:
      APP_SYSTEM_ADMINS: 1,2
```

Uživatele nebo nové heslo nastavíte i z příkazové řádky:

```bash
docker exec -it mdm php artisan mdm:user admin@example.com
```

## Co běží v kontejneru

| Proces | K čemu slouží | Vypnutí |
|---|---|---|
| nginx + PHP-FPM | Web na portu 8000, migrace při startu | `RUN_MIGRATIONS=false` vypne migrace |
| Reverb | WebSocket pro okamžité příkazy a živý portál, na cestě `/app` | `REVERB_ENABLED=false` |
| Fronta úloh | Hlášení agentů, bezpečnostní sběry, feed pravidel | `QUEUE_ENABLED=false` |
| Plánovač | Pravidla upozornění, plánované skripty, denní úklid | `SCHEDULER_ENABLED=false` |
| Syslog | Příjem syslogu na portu 5514 (zveřejněném jako 514) | `SYSLOG_ENABLED=false` |

Nastavení se předávají jako `environment:` služby v `docker-compose.yml`.

## Instalace bez Dockeru

Server je aplikace v Laravelu (PHP 8.3 nebo novější). Ve složce `src/laravel` repozitáře:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm install && npm run build
```

Dál potřebujete plánovač spouštěný každou minutu, běžící Reverb (`php artisan reverb:start`, například přes Supervisor) a přesměrování cest `/app` a `/apps` na Reverb ve webovém serveru. Příklad pro nginx je v návodu [Přístup z internetu](/navody/pristup-z-internetu).

```text
* * * * * cd /cesta/k/src/laravel && php artisan schedule:run >> /dev/null 2>&1
```

## Co dál

1. [Přidejte první zařízení](/navody/pridani-zarizeni).
2. Pokud se mají připojovat zařízení zvenku, [dejte server za TLS proxy](/navody/pristup-z-internetu).
3. Nastavte si [zálohování](/navody/zalohovani) svazku `storage`.
