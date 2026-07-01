# Person App - ระบบจัดการข้อมูลบุคคล

โปรเจกต์ Angular สำหรับจัดการข้อมูลบุคคล พร้อม Modal เพิ่มและดูข้อมูล

## ฟีเจอร์

- **Add (IT 01-2)**: เปิด Modal กรอกชื่อ, นามสกุล, วันเกิด, คำนวณอายุ (ปีปัจจุบัน - ปีเกิด), ที่อยู่ แล้วบันทึกหรือยกเลิก
- **View (IT 01-3)**: เปิด Modal แสดงข้อมูลแบบอ่านอย่างเดียว แล้วปิด Modal
- ข้อมูลเก็บใน localStorage (ฐานข้อมูลในเบราว์เซอร์)

## การรัน

```bash
cd person-app
npm start
```

เปิดเบราว์เซอร์ที่ http://localhost:4200

## โครงสร้าง

```
src/app/
├── models/person.model.ts
├── services/person.service.ts
└── components/
    ├── person-list/          # หน้าหลัก + ตาราง
    ├── add-person-modal/     # IT 01-2
    └── view-person-modal/    # IT 01-3
```
