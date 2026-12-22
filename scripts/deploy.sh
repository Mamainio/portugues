#!/bin/bash
# Builds the site for GitHub Pages and pushes only the built files to the gh-pages branch.
set -euo pipefail
cd "$(dirname "$0")/.."
npm test && BASE_PATH=/portugues npm run build
touch out/.nojekyll # GitHub would otherwise hide the _next folder
remote=$(git remote get-url origin) name=$(git config user.name) email=$(git config user.email)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
cp -R out/. "$tmp"; cd "$tmp"
git init -q -b gh-pages
git -c user.name="$name" -c user.email="$email" add -A
git -c user.name="$name" -c user.email="$email" commit -qm "Deploy site"
git push -qf "$remote" gh-pages
