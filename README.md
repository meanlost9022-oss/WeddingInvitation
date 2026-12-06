# Wedding Minimal - รันในเครื่อง
1. npm install
2. npm run dev -> เปิด http://localhost:5173
3. แก้ข้อมูลทั้งหมดที่ src/data/wedding.js
4. ใส่รูปที่ public/img/1.jpg - 4.jpg
5. RSVP: Deploy บน Vercel แล้วไฟล์ api/rsvp.js จะทำงานเป็น /api/rsvp
ทดสอบ: ส่งชื่อว่าง -> ต้อง error, ส่งจำนวน 0 หรือ 11 -> error
งานจริง: เพิ่ม Rate Limit + CAPTCHA + เก็บลง DB แทนการตอบกลับอย่างเดียว
