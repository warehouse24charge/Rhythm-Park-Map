# 24charge × Rhythm Park Interactive Map (EDC Thailand 2026)

เว็บแผนที่ความละเอียดสูงสำหรับพื้นที่ **Rhythm Park** (แปลงจาก PDF ต้นฉบับเป็น WebP Deep-Zoom Tile Pyramid ขนาด `16,384 × 11,583 px` เพื่อให้ซูมลื่น 60fps ทั้งบนคอมพิวเตอร์และมือถือ) พร้อมระบบปักหมุดตู้เช่า Power Bank ของ **24charge** และหมายเหตุภาคสนาม เชื่อมต่อฐานข้อมูล **Cloudflare D1 (`24charge-db`)** ฐานข้อมูลเดียวกับระบบ Operation Website

## ฟีเจอร์หลัก
- **ซูมลื่นไม่กระตุก**: แปลง PDF 5 ล้าน Vector Operators เป็น WebP Tiles (`512×512`) ระดับซูม 0–5 + ค้นหาข้อความ/โซนในแผนที่ได้กว่า 1,650 จุด
- **วางตู้เช่า 24charge แบบสี่เหลี่ยมพร้อมหมุนทิศหน้าตู้**:
  - ระบุ **หมายเลขเครื่อง** (รองรับ Autocomplete ดึงเลขเครื่องจาก `machine_registry` ใน `24charge-db` หรือพิมพ์รหัสเองได้อิสระ)
  - เลือก **สถานะ 4 แบบ**:
    - 🟢 `ติดตั้งแล้ว`
    - 🟡 `รอการติดตั้ง`
    - ⛔ `ไม่สามารถติดตั้งได้`
    - 🔴 `เครื่องมีปัญหา`
  - **กำหนดทิศทางหน้าตู้ (0°–359°)** ด้วยการลากจุดหมุน `↻` บนแผนที่โดยตรง, หมุนเข็มทิศ, หรือกดปุ่มทิศทางด่วน
  - ปรับขนาดสัญลักษณ์ / รุ่นตู้ / โซน / รายละเอียดเพิ่มเติม และลากย้ายตำแหน่งได้
- **ปักหมุดหมายเหตุอื่นๆ**: หมุดหมายเหตุทั่วไป 📌, จุดจ่ายไฟ ⚡, อุปสรรค 🚧, จุดอ้างอิง 📍, งานซ่อมบำรุง 🔧
- **แชร์ลิงก์ให้คนอื่นดูได้ทันที**: มีปุ่มคัดลอกลิงก์แบบดูอย่างเดียว (`?view=1`) พร้อมส่งออก CSV (เปิดใน Excel) และสำรองไฟล์ JSON

## ฐานข้อมูล (Cloudflare D1: `24charge-db`)
ใช้ตารางเฉพาะชื่อ `rhythm_park_pins` ใน `24charge-db` (`migrations/0001_rhythm_park_pins.sql`) โดยไม่กระทบตารางเดิมของระบบ Operation Website และอ่านรายการเครื่องแบบ Read-only จาก `machine_registry`

## การรันทดสอบในเครื่อง (Local Dev)
```bash
npm install
npm run local
```
เปิดเบราว์เซอร์ไปที่ `http://127.0.0.1:8787`

## การ Deploy ขึ้น Cloudflare Workers
```bash
npx wrangler d1 execute 24charge-db --remote --file=migrations/0001_rhythm_park_pins.sql
npm run deploy
```

### (ตัวเลือก) ตั้งรหัส PIN ป้องกันการแก้ไขจากคนนอก
หากต้องการให้เฉพาะทีมงานแก้ไขหมุดได้ (คนเปิดลิงก์ดูอย่างเดียวได้ปกติ):
```bash
npx wrangler secret put EDIT_PIN
```

## การสร้าง Tile ใหม่เมื่อมีไฟล์ PDF เวอร์ชันอัปเดต
```bash
node scripts/render-pdf-chunks.mjs
.venv/Scripts/python.exe scripts/slice_tiles.py
```
