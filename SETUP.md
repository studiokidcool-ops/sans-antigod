# วิธีทำให้เว็บแจกม็อดได้ตังค์ (Linkvertise)

เว็บพร้อมแล้วอยู่ในโฟลเดอร์ `site/` — เปิด `index.html` ดูได้เลย
เหลือ 2 อย่าง: **ใส่ลิงก์ Linkvertise** และ **เอาเว็บขึ้นออนไลน์**

---

## 1) สมัคร Linkvertise แล้วสร้างลิงก์

1. เปิด https://linkvertise.com → Sign up (ใช้ Google ก็ได้) → ไปที่ **Dashboard**
2. กด **Create Link** (หรือ "+" มุมขวา)
3. ใส่ **Target URL** = ลิงก์ไฟล์ม็อดบนเว็บเรา (ต้องขึ้นเว็บก่อน ดูข้อ 2)
   ตัวอย่าง: `https://ชื่อผู้ใช้.github.io/sans-antigod/downloads/Sans_Antigod_v14.mcaddon`
4. ตั้งชื่อลิงก์ เช่น `Sans Antigod Mod` แล้ว Save
5. คัดลอกลิงก์ที่ได้ (หน้าตาแบบ `https://linkvertise.com/123456/sans-antigod`)

> ทางเลือกสำหรับคนทำเว็บ: Linkvertise มีลิงก์แบบ **dynamic** ที่รับ `?r=` ได้
> หน้าตา: `https://link-to.net/<user>/<id>/dynamic?r={TARGET}`
> ถ้าใช้แบบนี้ ให้ใส่ `{TARGET}` ไว้ในช่อง config ระบบจะแทนที่ด้วยไฟล์จริงให้อัตโนมัติ

## 2) ใส่ลิงก์ลงเว็บ

เปิด `site/assets/js/app.js` แก้บรรทัดนี้:

```js
linkvertise: "https://linkvertise.com/123456/sans-antigod",
```

เว้นว่างไว้ = ปุ่มจะกลายเป็น "โหลดไฟล์ตรง (โหมดทดสอบ)" ใช้ทดสอบในเครื่องตัวเองเท่านั้น

กดดูแบบไม่ผ่านโฆษณาได้ด้วย `index.html?direct=1`

## 3) เว็บออนไลน์แล้ว

เว็บอยู่ที่ **https://studiokidcool-ops.github.io/sans-antigod/**
repo: https://github.com/studiokidcool-ops/sans-antigod (branch `main`, GitHub Pages เปิดจาก root)

อัปเดตอะไรก็ตามในโฟลเดอร์นี้ แล้วรัน:

```bash
cd /root/.buddy/work/sans-anit-god/site
git add -A && git -c user.email="buddy@local" -c user.name="Buddy" commit -m "update"
git push
```

Pages จะ rebuild เองใน 1–2 นาที

### ถ้าอยากย้ายไปโดเมนอื่น

- **Netlify Drop** https://app.netlify.com/drop ลากโฟลเดอร์ `site` ไปวาง
- **Cloudflare Pages** https://pages.cloudflare.com → Upload assets

ทั้งคู่ให้ HTTPS ฟรี และเสิร์ฟ `.mcaddon` เป็นดาวน์โหลดปกติ

## 4) เช็กก่อนปล่อย

- [ ] เปิดเว็บในมือถือ กดปุ่มดาวน์โหลด → เด้งไป Linkvertise จริง
- [ ] ดูโฆษณาจบ → ได้ไฟล์ `.mcaddon` (ขนาด ~9.6 MB)
- [ ] เปิดไฟล์ด้วย Minecraft → imported สำเร็จ
- [ ] เปิดทั้ง BP + RP ในโลก แล้วไข่เสกขึ้น

## 5) เรื่องรายได้

- Linkvertise จ่ายตามจำนวนคนที่ดูโฆษณาจบ (CPM) — เงินเข้าบัญชีเมื่อถึงยอดขั้นต่ำ
- อย่าให้ลิงก์โหลดตรงหลุดออกไปในที่สาธารณะ (คนจะข้ามโฆษณา)
- ห้ามใส่โฆษณาเข้าชั้น (popup/redirect อื่น) ทับ Linkvertise — ผิดกฎและโดนแบน
- อย่าขายม็อดที่ใช้ตัวละครของ Toby Fox โดยตรง ใช้แจกฟรี + โฆษณาแบบนี้ปลอดภัยกว่า

## ไฟล์ที่ใช้บนหน้าเว็บ

- `assets/model/sans/*.webp` — 36 เฟรมหมุน Sans ร่างแรก
- `assets/model/sans2/*.webp` — 36 เฟรมร่างสอง (ใช้เป็นภาพหลักใน hero ด้วย)
- `assets/model/blaster/*.webp` — 36 เฟรม Demon Gaster Blaster
- `assets/model/scythe/*.webp` — 36 เฟรมเคียว
- `assets/img/icon-512.png`, `icon-192.png`, `apple-touch-icon.png` — ไอคอนเว็บ (ครอปจากภาพ END)
- `assets/img/og-end.jpg` — ภาพตอนแชร์ลิงก์

สร้างเฟรมใหม่หลังแก้โมเดล:

```bash
cd /root/.buddy/work/sans-anit-god
python3 render_viewer.py 36        # เขียนทับ assets/model/*/NN.png
python3 - <<'EOF'
from PIL import Image; import glob, os
for p in sorted(glob.glob("site/assets/model/*/*.png")):
    Image.open(p).convert("RGBA").save(p[:-4] + ".webp", "WEBP", quality=90)
    os.remove(p)
EOF
```

## อัปเดตม็อดเวอร์ชันใหม่

```bash
cd /root/.buddy/work/sans-anit-god
python3 build_pack.py                 # สร้างไฟล์ใหม่ใน out/
cp out/Sans_Antigod_v14.mcaddon site/downloads/
# แก้ version / files ใน site/assets/js/app.js ให้ตรง
```
