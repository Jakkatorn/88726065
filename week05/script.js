console.log("เชื่อมไฟล์ JavaScript สำเร็จ");
// ใช้ const เพราะชื่อจริงไม่เปลี่ยนแปลง
const fullName = "นายจักรธร นิเรืองรัมย์";
// ใช้ const เพราะตัวแปร array ใช้เป็นค่าอ้างอิงเดิม ไม่ได้เปลี่ยนค่าใหม่
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
// ใช้ let เพราะชั้นปีสามารถเปลี่ยนแปลงเพิ่มขึ้นได้ในอนาคต
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(50)); // F
console.log(getGrade(40)); // F

console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}