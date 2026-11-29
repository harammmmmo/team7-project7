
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

    if (!validateTargetGPA(target) || courses.length === 0) {
        alert("과목과 목표 평점을 입력하세요.");
        return;
    }

    const result = recommendGrades(courses, Number(target));

    if (!result) {
        alert("성적 추천이 불가능합니다.");
        return;
    }

    const recommendedGPA = calculateGPA(result);

    document.getElementById("recommendResult").textContent =
        result.map(c => c.name + ": " + c.grade).join(" / ")
        + " | 추천 예상 평균 평점: "
        + recommendedGPA.toFixed(2) + " / 4.5";
}