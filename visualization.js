// 평균 학점 막대그래프 표시
function visualizeGPA(gpa) {
    const bar = document.getElementById("gpa-bar");
    const value = document.getElementById("gpa-value");

    if (!bar || !value) return;

    const score = Number(gpa);

    if (!Number.isFinite(score)) return;

    const percentage = Math.max(0, Math.min(100, score / 4.5 * 100));

    bar.style.width = percentage + "%";
    value.textContent = score.toFixed(2);

    if (score >= 4.0) {
        bar.style.backgroundColor = "#22c55e";
    } else if (score >= 3.0) {
        bar.style.backgroundColor = "#2563eb";
    } else {
        bar.style.backgroundColor = "#f59e0b";
    }
}


// 다크모드 전환 및 저장
function toggleDarkMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    const button = document.getElementById("darkModeBtn");

    button.textContent = isDark ? "☀️ 라이트모드" : "🌙 다크모드";

    localStorage.setItem("darkMode", isDark ? "on" : "off");
}

// 저장된 화면 모드 불러오기
document.addEventListener("DOMContentLoaded", function() {
    if (localStorage.getItem("darkMode") === "on") {
        document.body.classList.add("dark-mode");
        document.getElementById("darkModeBtn").textContent =
            "☀️ 라이트모드";
    }
});

// 누적 평균 평점 시각화
function visualizeCumulativeGPA(gpa) {
    const bar = document.getElementById("cumulative-bar");

    if (!bar || !Number.isFinite(gpa)) return;

    const percentage = Math.max(
        0, Math.min(100, gpa / 4.5 * 100)
    );

    bar.style.width = percentage + "%";
}

