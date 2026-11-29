
// 4.5 만점 기준 성적별 평점
const GRADE_POINTS = {
    "A+": 4.5,
    "A0": 4.0,
    "B+": 3.5,
    "B0": 3.0,
    "C+": 2.5,
    "C0": 2.0,
    "D+": 1.5,
    "D0": 1.0,
    "F": 0.0
};

// 목표 학점 유효성 검사
function validateTargetGPA(targetGPA) {
    if (String(targetGPA ?? "").trim() === "") {
        return false;
    }

    const target = Number(targetGPA);

    return Number.isFinite(target)
        && target >= 0
        && target <= 4.5;
}

// 목표 평점에 맞는 성적 추천
// 현재 성적을 유지하면서 목표 평점에 맞게 성적 향상
function recommendGrades(courses, requiredGPA) {
    if (!isAchievable(requiredGPA)) {
        return null;
    }

    const grades = Object.keys(GRADE_POINTS).reverse();
    const result = courses.map(c => ({ ...c }));

    while (calculateGPA(result) < requiredGPA) {
        let improved = false;

        for (const c of result) {
            const index = grades.indexOf(c.grade);

            if (index >= 0 && index < grades.length - 1) {
                c.grade = grades[index + 1];
                improved = true;
            }

            if (calculateGPA(result) >= requiredGPA) {
                return result;
            }
        }

        if (!improved) {
            return null;
        }
    }

    return result;
}
// 목표 평점 달성 가능 여부 확인
function isAchievable(requiredGPA) {
    return Number.isFinite(requiredGPA)
        && requiredGPA >= 0
        && requiredGPA <= 4.5;
}

// 목표 성적 추천 결과 출력
function showRecommendation() {
    const target = document.getElementById("targetGPA").value;
    const output = document.getElementById("recommendResult");

    output.textContent = "";

    if (courses.length === 0) {
        alert("과목을 먼저 추가하세요.");
        return;
    }

    if (target.trim() === "") {
        alert("목표 평점을 입력하세요.");
        return;
    }

    if (!validateTargetGPA(target)) {
        alert("목표 평점은 0~4.5 사이로 입력하세요.");
        return;
    }

    const currentGPA = calculateGPA(courses);

    if (Math.abs(Number(target) - currentGPA) < 0.000001) {
        alert("이미 목표 평점을 달성했습니다!");
        return;
    }

    if (Number(target) < currentGPA) {
        alert("현재 평균 평점보다 낮은 목표입니다.");
        return;
    }

    const result = recommendGrades(courses, Number(target));

    if (!result) {
        alert("성적 추천이 불가능합니다.");
        return;
    }

    const recommendedGPA = calculateGPA(result);

    result.forEach((c, i) => {
        output.append(c.name + ": " + courses[i].grade + " → ");

        const grade = document.createElement("span");
        grade.textContent = c.grade;

        if (GRADE_POINTS[c.grade] > GRADE_POINTS[courses[i].grade]) {
            grade.style.color = "green";
        }

        output.append(grade, " / ");
    });

    output.append("추천 예상 평균 평점: "
        + recommendedGPA.toFixed(2) + " / 4.5");
}