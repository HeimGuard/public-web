// Taken from the README of Laravel-MDM-Server (Quick start).
export const compose = `# docker-compose.yml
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
  storage:`;

export const up = 'docker compose up -d';
