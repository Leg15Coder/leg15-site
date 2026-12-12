# Инструкция по сборке, деплою, резервному копированию и откату

## Переменные и требования
- Node.js 20+ и npm (для сборки HTML, JS и Tailwind CSS).
- Python 3.10+ с пакетом `Pillow` (только при перегенерации OG-изображений `scripts/generate-og.py`).
- SSH-доступ к `vps-us-1` (`<DEPLOY_HOST>`, ключ `~/.ssh/<deploy_key>`).
- На сервере установлен `caddy` с конфигурацией `/etc/caddy/Caddyfile`.

## Сборка

```bash
npm install
npm run build
```

Результат сборки записывается в `dist/`.

## Деплой на `vps-us-1`

1. Резервная копия текущей статики и Caddyfile на сервере:
   ```bash
   ssh -i ~/.ssh/<deploy_key> <DEPLOY_USER>@<DEPLOY_HOST> "cp -a /var/www/html /var/www/html.bak-YYYYMMDD && cp -a /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak-YYYYMMDD"
   ```
2. Выгрузка `dist/`:
   ```powershell
   .\deploy\deploy.ps1
   ```
3. Синхронизация 13 PDF-конспектов в `/var/www/html/notes/`:
   Выполняется скриптом `scripts/sync-notes.mjs` или скачиванием из `Leg15Coder/Digital-garden` напрямую на сервере в `/var/www/html/notes/<slug>.pdf`.
4. Применение конфигурации Caddy из `deploy/Caddyfile.snippet`:
   ```bash
   caddy validate --config /etc/caddy/Caddyfile
   systemctl reload caddy
   ```

## Откат
При ошибке после выкатки достаточно вернуть резервную копию на `vps-us-1`:
```bash
rm -rf /var/www/html && mv /var/www/html.bak-YYYYMMDD /var/www/html
cp -a /etc/caddy/Caddyfile.bak-YYYYMMDD /etc/caddy/Caddyfile
caddy validate --config /etc/caddy/Caddyfile && systemctl reload caddy
```
