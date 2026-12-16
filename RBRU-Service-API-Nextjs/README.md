# RBRU Service Request API (Next.js + MySQL)

ตัวอย่างระบบคำร้องขอรับบริการภายในมหาวิทยาลัยราชภัฏรำไพพรรณี ใช้ Next.js App Router และ MySQL

## 1) ความต้องการ
- Node.js 20 ขึ้นไป
- pnpm
- MySQL (ใช้ XAMPP ได้)

## 2) ติดตั้ง
```bash
pnpm install
```
คัดลอก `.env.local.example` เป็น `.env.local` แล้วแก้ค่าการเชื่อมต่อ MySQL ให้ตรงกับเครื่อง

## 3) สร้างฐานข้อมูล
เปิด phpMyAdmin หรือ MySQL client แล้วนำเข้าไฟล์ `database/schema.sql`

## 4) เริ่มระบบ
```bash
pnpm dev
```
เปิด http://localhost:3000

## 5) API
Base URL: `http://localhost:3000`

### A. บันทึกคำร้อง
- Method: `POST`
- URL: `/api/requests`
- Header: `Content-Type: application/json`
- JSON Body:
```json
{
  "requester_name": "นางสาวตัวอย่าง ใจดี",
  "requester_type": "นักศึกษา",
  "student_or_staff_id": "671234567",
  "email": "student@example.com",
  "phone": "0812345678",
  "department": "คณะวิทยาการคอมพิวเตอร์และเทคโนโลยีสารสนเทศ",
  "service_type": "แจ้งซ่อมอุปกรณ์",
  "subject": "ขอแจ้งซ่อมคอมพิวเตอร์",
  "details": "คอมพิวเตอร์ห้องปฏิบัติการเปิดไม่ติด"
}
```
ตัวอย่าง JSON Output (HTTP 201):
```json
{
  "success": true,
  "message": "บันทึกคำร้องสำเร็จ",
  "data": { "id": 1, "status": "รอรับเรื่อง" }
}
```

### B. แสดงคำร้องทั้งหมด
- Method: `GET`
- URL: `/api/requests`
- JSON Output:
```json
{
  "success": true,
  "total": 1,
  "data": [
    {
      "id": 1,
      "requester_name": "นางสาวตัวอย่าง ใจดี",
      "requester_type": "นักศึกษา",
      "student_or_staff_id": "671234567",
      "email": "student@example.com",
      "phone": "0812345678",
      "department": "คณะวิทยาการคอมพิวเตอร์และเทคโนโลยีสารสนเทศ",
      "service_type": "แจ้งซ่อมอุปกรณ์",
      "subject": "ขอแจ้งซ่อมคอมพิวเตอร์",
      "details": "คอมพิวเตอร์ห้องปฏิบัติการเปิดไม่ติด",
      "status": "รอรับเรื่อง",
      "created_at": "2026-12-16T..."
    }
  ]
}
```

### C. แสดงคำร้องตาม ID
- Method: `GET`
- URL: `/api/requests/1` (เปลี่ยน 1 เป็น ID ที่ต้องการ)
- JSON Output:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "requester_name": "นางสาวตัวอย่าง ใจดี",
    "requester_type": "นักศึกษา",
    "student_or_staff_id": "671234567",
    "email": "student@example.com",
    "phone": "0812345678",
    "department": "คณะวิทยาการคอมพิวเตอร์และเทคโนโลยีสารสนเทศ",
    "service_type": "แจ้งซ่อมอุปกรณ์",
    "subject": "ขอแจ้งซ่อมคอมพิวเตอร์",
    "details": "คอมพิวเตอร์ห้องปฏิบัติการเปิดไม่ติด",
    "status": "รอรับเรื่อง",
    "created_at": "2026-12-16T..."
  }
}
```

## 6) ทดสอบ API
ใช้ Postman หรือ Thunder Client ใน VS Code โดยกำหนด URL, Method และ Body ตามตัวอย่างด้านบน

## หมายเหตุ
- ชื่อมหาวิทยาลัยและแบบฟอร์มนี้เป็นต้นแบบเพื่อการศึกษา ไม่ใช่แบบฟอร์มราชการที่ได้รับการรับรองจากมหาวิทยาลัย
- ก่อนใช้งานจริงควรเพิ่มระบบเข้าสู่ระบบ/กำหนดสิทธิ์, ป้องกัน spam, จำกัดขนาดข้อมูล, บันทึก audit log, นโยบายเก็บรักษาข้อมูล และ HTTPS
- ตัวอย่างนี้ยังไม่มี API สำหรับแก้ไขหรือลบข้อมูล เพราะโจทย์กำหนด 3 API เท่านั้น
