
const courses = [];

function addCourse() {
    const name = document.getElementById("name").value;
    const credits = Number(document.getElementById("credits").value);
    const grade = document.getElementById("grade").value;

    if (!name || credits <= 0) {
        alert("과목명과 학점을 입력하세요.");
        return;
    }

 const course = { name, credits, grade };
courses.push(course);
updateGPA();
    const list = document.getElementById("courseList");
    const item = document.createElement("li");
   

    item.textContent = `${name} / ${credits}학점 / ${grade} `;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "삭제";

    deleteButton.onclick = function() {
        courses.splice(courses.indexOf(course), 1);
        item.remove();
        updateGPA();
    };

    item.appendChild(deleteButton);
    list.appendChild(item);
    document.getElementById("name").value = "";
document.getElementById("credits").value = "";
}

function updateGPA() {
    const result = calculateGPA(courses);
    document.getElementById("gpa").textContent =
        result.toFixed(2);

    const totalCredits = calculateTotalCredits(courses);
    document.getElementById("totalCredits").textContent =
        totalCredits;

    visualizeGPA(result);
}



function calculateCumulative() {
    const prevCredits = document.getElementById("prevCredits").value;
    const prevGPA = document.getElementById("prevGPA").value;

    if (prevCredits.trim() === "" || prevGPA.trim() === "") {
        alert("기존 학점과 평균 평점을 입력하세요.");
        return;
    }

    // 기존 학점과 평점
    const oldCredits = Number(prevCredits);
    const oldGPA = Number(prevGPA);

    // 이번 학기 학점과 평균 평점 자동 계산
    const newCredits = calculateTotalCredits(courses);
    const currentResult = calculateGPA(courses);

    const newGPA = typeof currentResult === "number"
        ? currentResult
        : currentResult?.gpa;

    // 누적 평균 학점 계산
    const result = calculateCumulativeGPA(
        oldCredits,
        oldGPA,
        newCredits,
        newGPA
    );

    if (result === null || !Number.isFinite(result)) {
        alert("입력값을 확인하세요.");
        return;
    }

    // 누적 평균 평점 출력
    document.getElementById("cumulativeGPA").textContent =
        result.toFixed(2);

    // 총 누적 학점 출력
    document.getElementById("cumulativeCredits").textContent =
        oldCredits + newCredits;

    // 누적 평균 평점 막대그래프 표시
    visualizeCumulativeGPA(result);
}


