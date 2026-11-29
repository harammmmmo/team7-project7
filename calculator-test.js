const testCourses = [
    { name: "물리", credits: 3, grade: "A+" },
    { name: "화학", credits: 3, grade: "B+" },
    { name: "미적분", credits: 2, grade: "A0" }
];

console.assert(calculateGPA(testCourses) === 4.0);
console.assert(calculateTotalCredits(testCourses) === 8);
console.assert(calculateGPA([]) === 0);
console.assert(calculateGPA(null) === 0);

console.log("학점 계산 기능 테스트 종료");