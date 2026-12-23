export const STUDENT_INFO = {
  name: "นายกิติกร เทศธรรม",
  id: "674259003",
  note: "ข้อมูลสมมติ",
  university: "มหาวิทยาลัยราชภัฏนครปฐม",
  faculty: "คณะวิทยาศาสตร์และเทคโนโลยี",
  major: "วิศวกรรมซอฟต์แวร์",
  year: "ชั้นปีที่ 1",
};

export const TERMS = ["1/2569", "2/2569", "2/2568"];

export const COURSES_BY_TERM = {
  "1/2569": [
    {
      code: "SE101",
      name: "การพัฒนาเว็บบนมือถือ",
      credits: 3,
      score: 84,
      maxScore: 100,
      grade: "A",
      gradePoint: 4.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 18, maxScore: 20 },
        { label: "โครงงาน", score: 26, maxScore: 30 },
        { label: "สอบกลางภาค", score: 16, maxScore: 20 },
        { label: "สอบปลายภาค", score: 24, maxScore: 30 },
      ],
    },
    {
      code: "SE102",
      name: "การออกแบบฐานข้อมูล",
      credits: 3,
      score: 76,
      maxScore: 100,
      grade: "B+",
      gradePoint: 3.5,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 16, maxScore: 20 },
        { label: "โครงงาน", score: 23, maxScore: 30 },
        { label: "สอบกลางภาค", score: 15, maxScore: 20 },
        { label: "สอบปลายภาค", score: 22, maxScore: 30 },
      ],
    },
    {
      code: "SE103",
      name: "การออกแบบส่วนติดต่อผู้ใช้",
      credits: 2,
      score: 68,
      maxScore: 100,
      grade: "C+",
      gradePoint: 2.5,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 15, maxScore: 20 },
        { label: "โครงงาน", score: 20, maxScore: 30 },
        { label: "สอบกลางภาค", score: 14, maxScore: 20 },
        { label: "สอบปลายภาค", score: 19, maxScore: 30 },
      ],
    },
  ],
  "2/2569": [
    {
      code: "SE104",
      name: "วิศวกรรมซอฟต์แวร์เบื้องต้น",
      credits: 3,
      score: 82,
      maxScore: 100,
      grade: "A",
      gradePoint: 4.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 17, maxScore: 20 },
        { label: "โครงงาน", score: 25, maxScore: 30 },
        { label: "สอบกลางภาค", score: 16, maxScore: 20 },
        { label: "สอบปลายภาค", score: 24, maxScore: 30 },
      ],
    },
    {
      code: "CS102",
      name: "โครงสร้างข้อมูลและอัลกอริทึม",
      credits: 3,
      score: 73,
      maxScore: 100,
      grade: "B",
      gradePoint: 3.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 15, maxScore: 20 },
        { label: "แบบฝึกหัดปฏิบัติการ", score: 22, maxScore: 30 },
        { label: "สอบกลางภาค", score: 15, maxScore: 20 },
        { label: "สอบปลายภาค", score: 21, maxScore: 30 },
      ],
    },
  ],
  "2/2568": [
    {
      code: "SE100",
      name: "หลักการวิศวกรรมซอฟต์แวร์",
      credits: 3,
      score: 82,
      maxScore: 100,
      grade: "A",
      gradePoint: 4.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 17, maxScore: 20 },
        { label: "โครงงาน", score: 25, maxScore: 30 },
        { label: "สอบกลางภาค", score: 16, maxScore: 20 },
        { label: "สอบปลายภาค", score: 24, maxScore: 30 },
      ],
    },
    {
      code: "CS102",
      name: "โครงสร้างข้อมูลและอัลกอริทึม",
      credits: 3,
      score: 73,
      maxScore: 100,
      grade: "B",
      gradePoint: 3.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 15, maxScore: 20 },
        { label: "แบบฝึกหัดปฏิบัติการ", score: 22, maxScore: 30 },
        { label: "สอบกลางภาค", score: 15, maxScore: 20 },
        { label: "สอบปลายภาค", score: 21, maxScore: 30 },
      ],
    },
    {
      code: "GE104",
      name: "ภาษาอังกฤษเพื่อการสื่อสาร",
      credits: 3,
      score: 78,
      maxScore: 100,
      grade: "B+",
      gradePoint: 3.5,
      breakdown: [
        { label: "การมีส่วนร่วม", score: 17, maxScore: 20 },
        { label: "งานนำเสนอ", score: 23, maxScore: 30 },
        { label: "สอบกลางภาค", score: 16, maxScore: 20 },
        { label: "สอบปลายภาค", score: 22, maxScore: 30 },
      ],
    },
  ],
  "1/2568": [
    {
      code: "CS101",
      name: "การเขียนโปรแกรมเบื้องต้น",
      credits: 3,
      score: 86,
      maxScore: 100,
      grade: "A",
      gradePoint: 4.0,
      breakdown: [
        { label: "งานในชั้นเรียน", score: 18, maxScore: 20 },
        { label: "ปฏิบัติการ", score: 26, maxScore: 30 },
        { label: "สอบกลางภาค", score: 17, maxScore: 20 },
        { label: "สอบปลายภาค", score: 25, maxScore: 30 },
      ],
    },
    {
      code: "MA101",
      name: "คณิตศาสตร์ดิสครีต",
      credits: 3,
      score: 71,
      maxScore: 100,
      grade: "B",
      gradePoint: 3.0,
      breakdown: [
        { label: "แบบฝึกหัด", score: 15, maxScore: 20 },
        { label: "สอบย่อย", score: 21, maxScore: 30 },
        { label: "สอบกลางภาค", score: 14, maxScore: 20 },
        { label: "สอบปลายภาค", score: 21, maxScore: 30 },
      ],
    },
  ],
};

export function calculateGradeSummary(courses) {
  const courseCount = courses.length;
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  const totalPoints = courses.reduce(
    (sum, course) => sum + course.gradePoint * course.credits,
    0,
  );
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  return {
    gpa: gpa.toFixed(2),
    courseCount,
    totalCredits,
  };
}
