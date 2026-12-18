#!/usr/bin/env bash
# Build the site and publish it to the nginx document root.
set -euo pipefail

cd "$(dirname "$0")/.."
DOCROOT="${DOCROOT:-/var/www/nourish-website}"

npm ci
npm run build

sudo mkdir -p "$DOCROOT"
sudo rsync -a --delete dist/ "$DOCROOT"/
sudo nginx -t
sudo systemctl reload nginx
echo "Deployed to $DOCROOT"
