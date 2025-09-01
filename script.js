// ตัวอย่างอัปเดตสกอร์อัตโนมัติทุก 5 วินาที
const scheduleBody = document.getElementById("schedule-body");

function randomScore() {
    return Math.floor(Math.random() * 30) + 90; // 90-119 คะแนน
}

function updateScores() {
    const rows = scheduleBody.querySelectorAll("tr");
    rows.forEach(row => {
        const homeScore = randomScore();
        const awayScore = randomScore();
        row.cells[3].textContent = `${homeScore} - ${awayScore}`;
    });
}

// อัปเดตสกอร์ทุก 5 วินาที
setInterval(updateScores, 5000);
