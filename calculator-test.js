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
console.assert(calculateCumulativeGPA(18, 3.5, 20, 4.2) === 3.87);
console.assert(calculateCumulativeGPA(0, 0, 18, 4.5) === 4.5);
console.assert(calculateCumulativeGPA(18, 3.5, 0, 0) === 3.5);
console.assert(calculateCumulativeGPA(0, 0, 0, 0) === 0);
console.assert(calculateCumulativeGPA(-18, 3.5, 20, 4.2) === null);
console.assert(calculateCumulativeGPA(18, 5.0, 20, 4.2) === null);
console.assert(calculateCumulativeGPA("", 3.5, 20, 4.2) === null);

console.log("누적 평균 학점 계산 테스트 종료");