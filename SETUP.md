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

## 3) เอาเว็บขึ้นออนไลน์ (ฟรี)

### ทาง A: GitHub Pages (แนะนำ — ฟรี ไม่มีโฆษณาแทรก)

```bash
cd site
git init -b main
git add .
git commit -m "Sans Antigod mod site"
gh repo create sans-antigod --public --source=. --push
gh api -X POST repos/:owner/sans-antigod/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

เว็บจะขึ้นที่ `https://<ชื่อผู้ใช้>.github.io/sans-antigod/` ภายใน 1–2 นาที
ไฟล์ม็อดอยู่ที่ `.../downloads/Sans_Antigod_v14.mcaddon`

ข้อจำกัด: ไฟล์เดียวไม่เกิน 100 MB, ทั้งเว็บไม่เกิน 1 GB (ของเรา 20 MB ผ่านสบาย)
ถ้าอัปโหลดไฟล์ใหญ่ไม่ได้ ให้ใช้ Git LFS หรือเปลี่ยนไปทาง B

### ทาง B: Netlify Drop (ลากโฟลเดอร์วาง ไม่ต้องใช้ git)

1. เปิด https://app.netlify.com/drop
2. ลากทั้งโฟลเดอร์ `site` ไปวาง
3. ได้ลิงก์ `https://xxx.netlify.app` ทันที (สมัครฟรีเพื่อเก็บเว็บถาวร)

### ทาง C: Cloudflare Pages

1. https://pages.cloudflare.com → Upload assets → อัปโฟลเดอร์ `site`
2. ได้โดเมน `xxx.pages.dev`

> ทั้ง 3 ทางให้ HTTPS ฟรี และเปิดไฟล์ `.mcaddon` เป็นดาวน์โหลดปกติ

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

## อัปเดตม็อดเวอร์ชันใหม่

```bash
cd /root/.buddy/work/sans-anit-god
python3 build_pack.py                 # สร้างไฟล์ใหม่ใน out/
cp out/Sans_Antigod_v14.mcaddon site/downloads/
# แก้ version / files ใน site/assets/js/app.js ให้ตรง
```
