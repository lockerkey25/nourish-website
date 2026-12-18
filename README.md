# Nourish website

Product site for Nourish, a nutrition decline early-warning app for elderly care teams.
Built with React, TypeScript, and Vite. The style follows Soar (EurekaHacks): Material 3 tokens, animated blobs, and rounded cards, in Nourish green.

Live at: https://yiyi-cloud.duckdns.org

## Source repositories

- [lockerkey25/nourish-app](https://github.com/lockerkey25/nourish-app): mobile app (Expo, React Native)
- [lockerkey25/nourish-api](https://github.com/lockerkey25/nourish-api): backend (Spring Boot, ported from FastAPI)
- [lockerkey25/Nourish](https://github.com/lockerkey25/Nourish): original hackathon prototype

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then write dist/
npm run lint
npm run preview   # serve dist/ locally
```

Requires Node 18 or newer.

## Deploy to yiyi-cloud.duckdns.org

Ports 80 and 443 must be open to the host, and the DuckDNS record for `yiyi-cloud` must point at the server's public IP.

First time only:

```bash
sudo apt install nginx certbot python3-certbot-nginx rsync
sudo cp deploy/nginx.conf /etc/nginx/sites-available/nourish-website
sudo ln -s /etc/nginx/sites-available/nourish-website /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yiyi-cloud.duckdns.org     # enables HTTPS and the http to https redirect
```

Every release:

```bash
./deploy/deploy.sh      # npm ci, build, rsync dist/ to /var/www/nourish-website, reload nginx
```

Set `DOCROOT` to publish somewhere else.
<!-- CI/CD test: Fri Dec 18 13:53:12 UTC 2026 -->
