#!/usr/bin/env bash
# อัปเว็บขึ้น GitHub Pages แล้วพิมพ์ลิงก์ให้
# ใช้: bash publish.sh            (ชื่อ repo เริ่มต้น: sans-antigod)
#      bash publish.sh my-name    (กำหนดชื่อ repo เอง)
set -euo pipefail

cd "$(dirname "$0")"

REPO="${1:-sans-antigod}"
USER_LOGIN="$(gh api user --jq .login)"

if grep -q 'linkvertise: ""' assets/js/app.js; then
  echo "⚠  ยังไม่ได้ใส่ลิงก์ Linkvertise ใน assets/js/app.js"
  echo "   เว็บจะขึ้นได้ แต่ปุ่มจะยังไม่พาคนไปดูโฆษณา"
  read -r -p "   จะไปต่อเลยไหม? (y/N) " ans
  [[ "${ans,,}" == "y" ]] || exit 1
fi

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  git init -b main
  git add -A
  git -c user.email="buddy@local" -c user.name="Buddy" commit -m "Sans Antigod mod site"
fi

git add -A
git -c user.email="buddy@local" -c user.name="Buddy" commit -m "update site" || true

if ! git remote get-url origin >/dev/null 2>&1; then
  gh repo create "$REPO" --public --source=. --push \
    --description "Sans Antigod — Minecraft Bedrock addon download page"
else
  git push -u origin main
fi

# เปิด GitHub Pages (ถ้าเปิดอยู่แล้วจะ error ซ้ำ ก็ข้ามไป)
gh api -X POST "repos/${USER_LOGIN}/${REPO}/pages" \
  -f 'source[branch]=main' -f 'source[path]=/' >/dev/null 2>&1 || true

echo
echo "✅ เว็บ:  https://${USER_LOGIN}.github.io/${REPO}/"
echo "📦 ไฟล์: https://${USER_LOGIN}.github.io/${REPO}/downloads/Sans_Antigod_v14.mcaddon"
echo "   เอาลิงก์ไฟล์ด้านบนไปใส่เป็น Target URL ใน Linkvertise"
