# NPRU GRADE — ระบบตรวจสอบคะแนนและเกรดนักศึกษา

เว็บแอปพลิเคชันสำหรับให้นักศึกษาตรวจสอบผลการเรียน (GPA), จำนวนวิชา, หน่วยกิต และคะแนนแยกส่วนรายวิชา ออกแบบด้วยแนวคิด **Mobile-First** โดยใช้ **React 19**, **Vite 8** และ **Tailwind CSS v4**

- **Repository:** https://github.com/Kitikon15/GradePage-Score.git
- **ข้อมูลนักศึกษาตัวอย่าง:** นายกิติกร เทศธรรม (`674259003`) — *ข้อมูลสมมติ*

---

## สารบัญ

1. [เทคโนโลยีและแพ็กเกจที่ใช้](#1-เทคโนโลยีและแพ็กเกจที่ใช้)
2. [ขั้นตอนการสร้างและติดตั้งตั้งแต่เริ่มต้น](#2-ขั้นตอนการสร้างและติดตั้งตั้งแต่เริ่มต้น)
3. [โครงสร้างโฟลเดอร์และไฟล์ทั้งหมด](#3-โครงสร้างโฟลเดอร์และไฟล์ทั้งหมด)
4. [หลักการออกแบบและสถาปัตยกรรม](#4-หลักการออกแบบและสถาปัตยกรรม)
5. [อธิบายรายละเอียดไฟล์แต่ละตัว](#5-อธิบายรายละเอียดไฟล์แต่ละตัว)
6. [สูตรการคำนวณ GPA และข้อมูลตัวอย่าง](#6-สูตรการคำนวณ-gpa-และข้อมูลตัวอย่าง)
7. [รวมคำสั่งทั้งหมด](#7-รวมคำสั่งทั้งหมด)
8. [แนวทางการทดสอบหน้าจอ Responsive](#8-แนวทางการทดสอบหน้าจอ-responsive)

---

## 1. เทคโนโลยีและแพ็กเกจที่ใช้

### Dependencies (ใช้งานจริงตอนรันแอป)

| แพ็กเกจ | เวอร์ชัน | หน้าที่ |
| --- | --- | --- |
| `react` | `^19.3.1` | ไลบรารีหลักสำหรับสร้าง UI แบบ Component |
| `react-dom` | `^19.3.1` | ตัวเรนเดอร์ React ลงบน DOM ของเบราว์เซอร์ |
| `tailwindcss` | `^4.3.5` | Utility-first CSS Framework สำหรับจัดรูปแบบและทำ Responsive |
| `@tailwindcss/vite` | `^4.3.5` | ปลั๊กอิน Tailwind CSS v4 สำหรับเชื่อมต่อกับ Vite โดยตรง |
| `lucide-react` | `^1.92.0` | ชุดไอคอน SVG เช่น `GraduationCap`, `LogOut`, `User`, `ChevronDown`, `ChartNoAxesCombined` |
| `@fontsource-variable/google-sans` | `^5.3.5` | ฟอนต์ `Google Sans Variable` (รองรับภาษาไทย) แบบ Self-host |

### DevDependencies (ใช้ตอนพัฒนาและ Build)

| แพ็กเกจ | เวอร์ชัน | หน้าที่ |
| --- | --- | --- |
| `vite` | `^8.4.0` | Build tool และ Dev server ความเร็วสูงพร้อม HMR |
| `@vitejs/plugin-react` | `^6.3.0` | ปลั๊กอินรองรับ JSX และ Fast Refresh ใน Vite |
| `oxlint` | `^1.94.0` | เครื่องมือตรวจสอบคุณภาพโค้ด (Linter) ความเร็วสูง |
| `@vitejs/devtools` | `^0.8.3` | เครื่องมือ DevTools สำหรับช่วยตรวจสอบระหว่างพัฒนา |
| `@vitejs/devtools-rolldown` | `^0.8.3` | ส่วนเสริม DevTools สำหรับ Rolldown bundler |
| `@vitejs/devtools-vite` | `^0.8.3` | ส่วนเสริม DevTools สำหรับ Vite |
| `@types/react` / `@types/react-dom` | `^19.3.0` | Type definitions สำหรับช่วย IntelliSense ใน editor |

### Optional Dependencies

| แพ็กเกจ | เวอร์ชัน | หน้าที่ |
| --- | --- | --- |
| `@rolldown/binding-wasm32-wasi` | `^1.5.0` | WASM binding สำรองสำหรับ Rolldown |

---

## 2. ขั้นตอนการสร้างและติดตั้งตั้งแต่เริ่มต้น

> **สิ่งที่ต้องมีในเครื่องก่อนเริ่ม:** [Node.js](https://nodejs.org/) (แนะนำเวอร์ชัน LTS 20+ หรือใหม่กว่า) และ `npm` รวมถึง `git`

### ขั้นที่ 1 — สร้างโปรเจกต์ React + Vite

```bash
npm create vite@latest npru-grades -- --template react
cd npru-grades
npm install
```

### ขั้นที่ 2 — ติดตั้ง Tailwind CSS v4

```bash
npm install tailwindcss @tailwindcss/vite
```

### ขั้นที่ 3 — ติดตั้งชุดไอคอนและฟอนต์ภาษาไทย

```bash
npm install lucide-react @fontsource-variable/google-sans
```

### ขั้นที่ 4 — ตั้งค่า `vite.config.js`

เพิ่มปลั๊กอิน `tailwindcss()` คู่กับ `react()` และตั้งค่า `devtools` ให้ทำงานเฉพาะตอน `serve` (dev server):

```js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
```

### ขั้นที่ 5 — ตั้งค่า `index.html`

เปลี่ยน `lang="th"`, ตั้งชื่อหน้า `<title>NPRU GRADE</title>` และกำหนด `viewport`:

```html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>NPRU GRADE</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### ขั้นที่ 6 — นำเข้าฟอนต์ใน `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '@fontsource-variable/google-sans';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### ขั้นที่ 7 — ตั้งค่า Tailwind และสไตล์พื้นฐานใน `src/index.css`

```css
@import "tailwindcss";

body {
  font-family: "Google Sans Variable", sans-serif;
  font-weight: 400;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
}

select.custom-select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-image: none;
}

select.custom-select::picker-icon {
  display: none;
}
```

### ขั้นที่ 8 — สร้างโครงสร้างข้อมูลและคอมโพเนนต์

สร้างโฟลเดอร์ `src/data/` และ `src/components/` ตามโครงสร้างในหัวข้อที่ 3 แล้วรันตรวจสอบด้วย:

```bash
npm run dev
```

### (ทางเลือก) กรณี Clone โปรเจกต์นี้ไปรันต่อ

```bash
git clone https://github.com/Kitikon15/GradePage-Score.git
cd GradePage-Score
npm install
npm run dev
```

---

## 3. โครงสร้างโฟลเดอร์และไฟล์ทั้งหมด

```text
GradePage-Score/
├── public/
│   ├── favicon.svg              # ไอคอนแท็บเบราว์เซอร์ (ค่าเริ่มต้นจาก Vite)
│   └── icons.svg                # ไฟล์ไอคอน SVG (ค่าเริ่มต้นจาก Vite)
├── src/
│   ├── assets/
│   │   ├── hero.png             # รูปตัวอย่างจาก template Vite
│   │   ├── react.svg            # โลโก้ React จาก template Vite
│   │   └── vite.svg             # โลโก้ Vite จาก template Vite
│   ├── components/
│   │   ├── StudentNav.jsx       # (1) แถบนำทาง, แท็บสลับหน้า และปุ่มออกจากระบบ
│   │   ├── GradeHeader.jsx      # กล่องหัวข้อหน้า (รวมส่วน 2 และ 3)
│   │   ├── TermSelect.jsx       # (2) Dropdown เลือกภาคเรียน
│   │   ├── GradeSummary.jsx     # (3) แถบสรุป GPA, จำนวนวิชา และหน่วยกิต
│   │   ├── CourseList.jsx       # (4) แถบข้อมูลนักศึกษา + กริดรายการวิชา
│   │   ├── CourseCard.jsx       # การ์ดรายวิชาแต่ละใบ (รวม GradeCard + ScoreBreakdown)
│   │   ├── GradeCard.jsx        # ส่วนบนของการ์ด: รหัสวิชา, ชื่อวิชา, คะแนนรวม, เกรด
│   │   ├── ScoreBreakdown.jsx   # ส่วนพับ/ขยาย "คะแนนแยกส่วน"
│   │   └── ScoreRow.jsx         # แถวคะแนนย่อยพร้อมแถบ Progress bar
│   ├── data/
│   │   └── gradesData.js        # ข้อมูลสมมติ + ฟังก์ชันคำนวณ GPA
│   ├── App.css                  # ไฟล์ CSS สำรองจาก template (ปัจจุบันไม่ได้ import)
│   ├── App.jsx                  # คอมโพเนนต์หลัก ควบคุม State และการสลับหน้า
│   ├── index.css                # ไฟล์ CSS หลัก (Tailwind v4, ฟอนต์, custom select)
│   └── main.jsx                 # จุดเริ่มต้น (Entry point) ของแอป React
├── .gitignore                   # รายการไฟล์/โฟลเดอร์ที่ไม่เก็บใน Git
├── .oxlintrc.json               # การตั้งค่ากฎการตรวจโค้ด Oxlint
├── index.html                   # หน้า HTML หลักของ SPA
├── package.json                 # ข้อมูลโปรเจกต์ สคริปต์ และรายการแพ็กเกจ
├── package-lock.json            # ล็อกเวอร์ชันของแพ็กเกจทั้งหมดให้ติดตั้งตรงกัน
├── vite.config.js               # การตั้งค่า Vite, React plugin, Tailwind, DevTools
└── README.md                    # เอกสารอธิบายโปรเจกต์
```

---

## 4. หลักการออกแบบและสถาปัตยกรรม

### 4.1 แผนผังลำดับชั้นของ Component

```mermaid
flowchart TD
    Main["main.jsx"] --> App["App.jsx"]
    Data["data/gradesData.js"] --> App
    App --> Nav["StudentNav.jsx (1)"]
    App --> Header["GradeHeader.jsx"]
    App --> List["CourseList.jsx (4)"]
    App --> Profile["หน้าประวัตินักศึกษา (#profile)"]
    Header --> Term["TermSelect.jsx (2)"]
    Header --> Summary["GradeSummary.jsx (3)"]
    List --> Card["CourseCard.jsx"]
    Card --> GCard["GradeCard.jsx"]
    Card --> Breakdown["ScoreBreakdown.jsx"]
    Breakdown --> Row["ScoreRow.jsx"]
```

### 4.2 หลักการสำคัญที่ใช้ในการพัฒนา

1. **Component Decomposition (แยกชิ้นส่วนตามหน้าที่):**
   แยก UI เป็นคอมโพเนนต์เล็ก ๆ ที่อ่านง่ายและนำกลับมาใช้ซ้ำได้ เช่น `CourseCard` แยกส่วนหัว (`GradeCard`) ออกจากส่วนพับคะแนนย่อย (`ScoreBreakdown`) และแต่ละแถว (`ScoreRow`)
2. **Mobile-First Responsive Design:**
   เริ่มออกแบบจากหน้าจอมือถือ `390px` เป็นหลัก แล้วค่อยขยายด้วย breakpoints ของ Tailwind:
   - **Mobile (`< 768px`):** แสดงผล 1 คอลัมน์ (`grid-cols-1`), dropdown ภาคเรียนกว้างเต็มพื้นที่, แท็บนำทางอยู่แถวล่างเต็มความกว้าง
   - **Tablet (`>= 768px`):** เปลี่ยนเป็น 2 คอลัมน์ (`md:grid-cols-2`), แถบเมนูจัดเรียงแนวนอนแถวเดียว (`md:flex-nowrap`)
   - **Desktop (`>= 1024px`):** เปลี่ยนเป็น 3 คอลัมน์ (`lg:grid-cols-3`)
3. **Unidirectional Data Flow (ข้อมูลไหลทางเดียว):**
   `App.jsx` เก็บ State หลัก (`page`, `selectedTerm`, `logoutNotice`) และส่งค่า + callback ลงไปยังคอมโพเนนต์ลูกผ่าน `props` ส่วน state ที่ใช้เฉพาะจุดอย่างการเปิด/ปิด `คะแนนแยกส่วน` (`isOpen`) จะเก็บไว้ใน `ScoreBreakdown.jsx` เอง เพื่อไม่ให้การ์ดใบอื่น re-render หรือขยายตาม
4. **Data-Driven UI (UI ขับเคลื่อนด้วยข้อมูล):**
   ค่า `GPA`, จำนวนวิชา และหน่วยกิตไม่ได้เขียนตัวเลขคงที่ (hardcode) แต่คำนวณสดจากอาเรย์รายวิชาของภาคเรียนที่เลือกผ่านฟังก์ชัน `calculateGradeSummary(courses)`
5. **Prevent Grid Stretching:**
   ใช้ `items-start` กับกริดรายวิชาใน `CourseList.jsx` เพื่อให้เวลาขยาย `คะแนนแยกส่วน` ของวิชาใดวิชาหนึ่ง การ์ดข้างเคียงในแถวเดียวกันไม่ยืดสูงตาม
6. **Hash Navigation & Accessibility (a11y):**
   - สลับหน้าด้วย URL Hash (`#grades` / `#profile`) โดยไม่โหลดหน้าใหม่ และรองรับปุ่มย้อนกลับ/ไปข้างหน้าของเบราว์เซอร์ผ่าน event `hashchange`
   - ใช้ Semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`, `<dl>`, `<dt>`, `<dd>`) และ `aria-label`, `aria-current="page"`, `aria-expanded`, `role="status"`
   - ใช้ `tabular-nums` กับตัวเลขคะแนน, เกรดเฉลี่ย และรหัสนักศึกษาเพื่อให้ความกว้างตัวเลขเรียงตรงกัน
7. **Cross-Browser Custom Select Fix:**
   ปิดลูกศรดั้งเดิมของ `<select>` ทั้ง `-webkit-appearance: none`, `-moz-appearance: none`, `appearance: none` และ `::picker-icon { display: none; }` เพื่อไม่ให้แสดงลูกศรซ้อนกับไอคอน `ChevronDown`

---

## 5. อธิบายรายละเอียดไฟล์แต่ละตัว

### ไฟล์ตั้งค่าและไฟล์หลัก

| ไฟล์ | หน้าที่และรายละเอียด |
| --- | --- |
| `package.json` | ระบุชื่อโปรเจกต์ (`npru-grades`), `"type": "module"`, scripts (`dev`, `build`, `lint`, `preview`) และ dependencies ทั้งหมด |
| `vite.config.js` | โหลด `@vitejs/plugin-react`, `@tailwindcss/vite` และตั้งค่า `devtools: { apply: 'serve' }` |
| `.oxlintrc.json` | เปิดปลั๊กอิน `react` และ `oxc` พร้อมกฎ `react/rules-of-hooks` (error) และ `react/only-export-components` (warn) |
| `index.html` | โครง HTML หลัก กำหนด `lang="th"`, `viewport`, `<title>NPRU GRADE</title>` และ `<div id="root">` |
| `src/main.jsx` | Mount `<App />` ภายใน `<StrictMode>` พร้อมนำเข้า `index.css` และ `@fontsource-variable/google-sans` |
| `src/index.css` | นำเข้า Tailwind CSS v4 (`@import "tailwindcss";`), ตั้งฟอนต์หลัก และสไตล์ `select.custom-select` |
| `src/App.jsx` | จัดการ `page` (ซิงก์กับ URL hash), `selectedTerm` (ค่าเริ่มต้น `TERMS[0]` = `1/2569`), `logoutNotice` และสลับเรนเดอร์ระหว่างหน้า **คะแนนและเกรด** กับ **ประวัตินักศึกษา** |
| `src/App.css` | ไฟล์ตั้งต้นที่เหลือจาก template (ไม่ได้ถูก import ใน `App.jsx` เพราะย้ายมาใช้ `index.css` แล้ว) |

### ไฟล์ข้อมูล

#### `src/data/gradesData.js`
ศูนย์รวมข้อมูลสมมติและตรรกะการคำนวณ:
- `STUDENT_INFO` — เก็บข้อมูลนักศึกษา (`name`, `id`, `note`, `university`, `faculty`, `major`, `year`)
- `TERMS` — รายการภาคเรียนที่แสดงใน dropdown: `["1/2569", "2/2569", "2/2568"]`
- `COURSES_BY_TERM` — ข้อมูลรายวิชาแยกตามภาคเรียน (แต่ละวิชามี `code`, `name`, `credits`, `score`, `maxScore`, `grade`, `gradePoint`, `breakdown[]`)
  *(หมายเหตุ: มีข้อมูลภาค `1/2568` เก็บไว้ในออบเจ็กต์ด้วย แต่ยังไม่ได้ใส่ใน `TERMS` จึงยังไม่แสดงในตัวเลือก)*
- `calculateGradeSummary(courses)` — รับรายการรายวิชา แล้วคืนค่า `{ gpa, courseCount, totalCredits }` โดยปัด `gpa` เป็นทศนิยม 2 ตำแหน่ง (`toFixed(2)`)

### ไฟล์คอมโพเนนต์ (`src/components/`)

| คอมโพเนนต์ | Props | หน้าที่ |
| --- | --- | --- |
| `StudentNav.jsx` | `page`, `onNavigate`, `onLogout` | แถบบนสุด แสดงโลโก้ `GraduationCap` + `NPRU Student`, ปุ่ม `ออกจากระบบ` และแท็บ 2 ปุ่ม (`คะแนนและเกรด` / `ประวัตินักศึกษา`) โดยเน้นแท็บที่เลือกด้วยสีเข้ม (`bg-slate-800 text-white`) และแยกปุ่มออกจากระบบออกจากแท็บเพื่อลดโอกาสกดพลาด |
| `GradeHeader.jsx` | `university`, `terms`, `selectedTerm`, `onTermChange`, `summary` | การ์ดหัวข้อหน้า (`bg-slate-100/80`) แสดงชื่อมหาวิทยาลัย, หัวข้อ `ตรวจสอบคะแนนและเกรด`, จัดวาง `TermSelect` และ `GradeSummary` |
| `TermSelect.jsx` | `terms`, `selectedTerm`, `onChange` | Dropdown `<select>` เลือกภาคเรียน กว้างเต็มพื้นที่บนมือถือ และกว้าง `md:w-56` บนจอใหญ่ พร้อมไอคอน `ChevronDown` ด้านขวา |
| `GradeSummary.jsx` | `gpa`, `courseCount`, `totalCredits` | แถบสรุปผลการเรียน 3 ช่องคั่นด้วยเส้นตั้ง (`GPA \| วิชา \| หน่วยกิต`) |
| `CourseList.jsx` | `student`, `courses` | แสดงแถบชื่อ-รหัสนักศึกษาใต้การ์ดสรุป และเรียง `CourseCard` ด้วย Responsive Grid (`grid-cols-1 items-start md:grid-cols-2 lg:grid-cols-3`) |
| `CourseCard.jsx` | `course` | กล่อง `<article>` ของรายวิชา 1 ใบ นำ `GradeCard` และ `ScoreBreakdown` มารวมกัน |
| `GradeCard.jsx` | `course` | แสดงรหัสวิชา, หน่วยกิต, ชื่อวิชา, คะแนนรวมตัวใหญ่ (`84 / 100`) และป้ายเกรด (`เกรด A`) |
| `ScoreBreakdown.jsx` | `items` | ส่วนพับ/ขยาย `คะแนนแยกส่วน` จัดการ state `isOpen` เอง เริ่มต้นแบบพับ (`false`) พร้อมหมุนไอคอนลูกศร `rotate-180` เมื่อเปิด |
| `ScoreRow.jsx` | `label`, `score`, `maxScore` | แสดงชื่อหัวข้อคะแนน, คะแนนที่ได้/เต็ม และแถบ Progress bar คำนวณความกว้างเป็นเปอร์เซ็นต์ (`0–100%`) |

---

## 6. สูตรการคำนวณ GPA และข้อมูลตัวอย่าง

### สูตรคำนวณ

$$\text{GPA} = \frac{\sum (\text{gradePoint}_i \times \text{credits}_i)}{\sum \text{credits}_i}$$

### ข้อมูลภาคเรียนที่แสดงใน Dropdown

| ภาคเรียน | รายวิชา | หน่วยกิต | คะแนน / เกรด | สรุป |
| --- | --- | :---: | :---: | --- |
| **1/2569** *(ค่าเริ่มต้น)* | `SE101` การพัฒนาเว็บบนมือถือ | 3 | 84/100 (`A` = 4.0) | **3 วิชา · 8 หน่วยกิต · GPA 3.44** (`27.5 / 8 = 3.4375`) |
| | `SE102` การออกแบบฐานข้อมูล | 3 | 76/100 (`B+` = 3.5) | |
| | `SE103` การออกแบบส่วนติดต่อผู้ใช้ | 2 | 68/100 (`C+` = 2.5) | |
| **2/2569** | `SE104` วิศวกรรมซอฟต์แวร์เบื้องต้น | 3 | 82/100 (`A` = 4.0) | **2 วิชา · 6 หน่วยกิต · GPA 3.50** (`21.0 / 6 = 3.50`) |
| | `CS102` โครงสร้างข้อมูลและอัลกอริทึม | 3 | 73/100 (`B` = 3.0) | |
| **2/2568** | `SE100` หลักการวิศวกรรมซอฟต์แวร์ | 3 | 82/100 (`A` = 4.0) | **3 วิชา · 9 หน่วยกิต · GPA 3.50** (`31.5 / 9 = 3.50`) |
| | `CS102` โครงสร้างข้อมูลและอัลกอริทึม | 3 | 73/100 (`B` = 3.0) | |
| | `GE104` ภาษาอังกฤษเพื่อการสื่อสาร | 3 | 78/100 (`B+` = 3.5) | |

---

## 7. รวมคำสั่งทั้งหมด

### คำสั่งสร้างและติดตั้ง

| คำสั่ง | คำอธิบาย |
| --- | --- |
| `npm create vite@latest npru-grades -- --template react` | สร้างโปรเจกต์ React ด้วย Vite |
| `npm install` | ติดตั้งแพ็กเกจทั้งหมดตาม `package.json` |
| `npm install tailwindcss @tailwindcss/vite` | ติดตั้ง Tailwind CSS v4 และปลั๊กอิน Vite |
| `npm install lucide-react` | ติดตั้งชุดไอคอน Lucide React |
| `npm install @fontsource-variable/google-sans` | ติดตั้งฟอนต์ Google Sans Variable |

### คำสั่งพัฒนา ตรวจสอบ และ Build

| คำสั่ง | คำอธิบาย |
| --- | --- |
| `npm run dev` | เปิด Vite dev server ที่ `http://localhost:5173/` พร้อม HMR |
| `npx vite --host` | เปิด dev server ให้เครื่องอื่นในเครือข่ายเดียวกันเข้าทดสอบผ่านมือถือได้ |
| `npm run lint` | ตรวจสอบโค้ดทั้งหมดด้วย Oxlint (`oxlint`) |
| `npm run build` | Build โปรเจกต์สำหรับใช้งานจริง (ไฟล์ผลลัพธ์อยู่ในโฟลเดอร์ `dist/`) |
| `npm run preview` | จำลองเซิร์ฟเวอร์เพื่อดูผลลัพธ์ของไฟล์ที่ Build แล้วใน `dist/` |

### คำสั่ง Git ที่ใช้สำหรับอัปโหลดขึ้น GitHub

| คำสั่ง | คำอธิบาย |
| --- | --- |
| `git status` | ตรวจสอบไฟล์ที่แก้ไขหรือเพิ่มใหม่ |
| `git branch -a` | ดูรายการ branch ทั้งหมด |
| `git remote -v` | ตรวจสอบ URL ของ repository ปลายทาง |
| `git diff --stat` | ดูสรุปจำนวนบรรทัดที่เปลี่ยนแปลงแต่ละไฟล์ |
| `git add -A` | เพิ่มไฟล์ทั้งหมดที่เปลี่ยนแปลงเข้าสู่ Staging area |
| `git commit -m "ข้อความ commit"` | บันทึกประวัติการเปลี่ยนแปลงลง Git ในเครื่อง |
| `git push origin main` | อัปโหลด commit ขึ้น GitHub branch `main` |
| `git log -n 10 --oneline` | ดูประวัติ commit ล่าสุด 10 รายการแบบย่อ |

---

## 8. แนวทางการทดสอบหน้าจอ Responsive

เปิด DevTools ในเบราว์เซอร์ (`F12` → Toggle Device Toolbar) แล้วลองปรับความกว้างตามนี้:

- **`390 px` (Mobile):** การ์ดเรียง 1 คอลัมน์, dropdown `ภาคเรียน` กว้างเต็มพื้นที่, แท็บนำทางกว้างเต็มแถว
- **`767 px` vs `768 px` (Tablet breakpoint `md:`):** สังเกตการ์ดเปลี่ยนจาก **1 คอลัมน์ → 2 คอลัมน์** ทันทีที่ `768 px`
- **`820 px` (Tablet):** การ์ดเรียง 2 คอลัมน์ แถบเมนูอยู่แถวเดียวกัน
- **`1,024 px` / `1,280 px` (Desktop breakpoint `lg:`):** การ์ดเปลี่ยนจาก **2 คอลัมน์ → 3 คอลัมน์**
- **ทดสอบการทำงาน:**
  1. เปลี่ยน `ภาคเรียน` จาก `1/2569` → `2/2569` ตรวจสอบว่ารายวิชาลดเหลือ **2 วิชา** (`6 หน่วยกิต`, `GPA 3.50`)
  2. กด `คะแนนแยกส่วน` ของ `SE101` ตรวจสอบว่าขยายเฉพาะการ์ดนั้น (การ์ดข้างเคียงไม่ยืดตาม) และผลรวมคะแนนย่อยเท่ากับ `84 / 100`
  3. กดสลับแท็บ `ประวัตินักศึกษา` (`#profile`) ตรวจสอบว่าแสดงชื่อ **นายกิติกร เทศธรรม** และรหัสนักศึกษา **674259003**
  4. กดปุ่ม `ออกจากระบบ` ตรวจสอบว่ามีข้อความแจ้งโหมดตัวอย่างแสดงขึ้นมาและกด `ปิด` ได้
