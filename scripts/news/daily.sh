#!/bin/bash
# launchd запускает сборщик в отдельной копии. GitHub Actions проверяет и сливает PR.
set -euo pipefail
export TZ=Europe/Moscow
export GH_PROMPT_DISABLED=1
export PATH="$HOME/.gemini/bin:$HOME/.local/bin:/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:$PATH"

SRC="$(cd "$(dirname "$0")/../.." && pwd)"         # рабочая папка сайта — отсюда берём адрес репозитория и ключи
WORK="${CHINANA_NEWS_DIR:-$HOME/Library/Application Support/chinana-news/repo}"
REPO=nikalimp/Chinana
REMOTE="https://github.com/$REPO.git"

# При пробуждении Mac сеть и DNS поднимаются не сразу — ждём до 90 с
net_ok=0
for _ in $(seq 1 18); do
  if curl -fsSI --max-time 5 https://github.com >/dev/null 2>&1; then
    net_ok=1
    break
  fi
  sleep 5
done
if [ "$net_ok" -ne 1 ]; then
  echo "Сеть не поднялась за 90 с: github.com недоступен" >&2
  exit 1
fi

gh auth status --hostname github.com >/dev/null 2>&1 || {
  echo "Нет авторизации GitHub CLI" >&2
  exit 1
}
pending=$(gh pr list --repo "$REPO" --base main --state open --json headRefName \
  --jq '.[] | select(.headRefName | startswith("claude/chinana-daily-")) | .headRefName')
if [ -n "$pending" ]; then
  echo "Уже открыт PR со сборкой новостей" >&2
  exit 1
fi

if [ ! -d "$WORK/.git" ]; then
  mkdir -p "$(dirname "$WORK")"
  git clone -q "$REMOTE" "$WORK"
fi
cd "$WORK"
for url in "$(git remote get-url origin)" "$(git remote get-url --push origin)"; do
  case "$url" in
    "$REMOTE"|"git@github.com:$REPO.git") ;;
    *) echo "Проверьте origin сборщика Chinana" >&2; exit 1 ;;
  esac
done
changes=$(git status --porcelain)
if [ -n "$changes" ] || [ "$(pwd -P)" = "$SRC" ]; then
  echo "Нужна отдельная чистая копия Chinana" >&2
  exit 1
fi
git fetch -q origin main:refs/remotes/origin/main
git checkout -q --detach origin/main

# Ключи ИИ (необязательно): content/factory/.env рабочей папки
[ -f "$SRC/content/factory/.env" ] && cp "$SRC/content/factory/.env" content/factory/.env

node scripts/news/run.mjs "$@"

git add -- content/news content/factory/news/seen.json
if git diff --cached --quiet; then
  echo "Нет изменений для PR"
  exit 0
fi
branch="claude/chinana-daily-$(date +%Y%m%d-%H%M%S)-$$"
git checkout -q -b "$branch"
n=$(git diff --cached --name-only -- content/news | wc -l | tr -d ' ')
title="Новости вузов за $(date +%F), файлов $n"
git commit -q -m "$title" -- content/news content/factory/news/seen.json
git push -q origin "HEAD:refs/heads/$branch"
gh pr create --repo "$REPO" --base main --head "$branch" --title "$title" \
  --body "Ежедневный сбор новостей вузов и обновление списка обработанных источников."
