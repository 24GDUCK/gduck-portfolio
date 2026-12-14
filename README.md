# gduck-portfolio

เว็บพอร์ตโฟลิโอ 3D (Three.js + Vite) เปลี่ยนหน้าด้วยการฟันดาบ

## โครงสร้าง

| โฟลเดอร์ / ไฟล์ | ใช้ทำอะไร |
|---|---|
| `src/portfolio.js` | เนื้อหาทุกหน้า ทักษะ การ์ด และ CSS ของหน้าเว็บ |
| `src/scene/` | ฉาก 3D (พื้น น้ำ ท้องฟ้า ต้นไม้)|
| `src/` | ฉาก 3D เอฟเฟกต์ฟัน เสียง ฟิสิกส์ |
| `public/works/` | รูปโปรไฟล์และรูปผลงาน (WebP) |
| `public/audio/` | เสียงฟันดาบและของแตก |
| `public/fonts/` | ฟอนต์ไทย Kanit |
| `vendor/three-avbd/` | ระบบฟิสิกส์ (MIT) |
| `tools/serve.mjs` | เซิร์ฟเวอร์ทดสอบในเครื่อง |

## คำสั่ง

```
npm install
npm run build
npm run serve
```

`npm run build` สร้างโฟลเดอร์ `dist/` ซึ่งเป็นไฟล์ทั้งหมดที่ต้องอัปขึ้นโดเมน

## ลิขสิทธิ์

โค้ดต้นทางมาจาก Small Magic v2.2.1 (MIT, Copyright Patch) ดู `LICENSE` และ `LICENCE-NOTES.md`
