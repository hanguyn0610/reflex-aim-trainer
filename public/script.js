// =========================
// GAME ELEMENTS
// =========================

const scoreElement = document.getElementById("score");
const target = document.getElementById("target");
const timeElement = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");
const modal = document.getElementById("gameOverModal");
const finalScore = document.getElementById("finalScore");
const saveBtn = document.getElementById("saveBtn");
const playerName = document.getElementById("playerName");
const leaderboard = document.getElementById("leaderboard");
const hitsElement = document.getElementById("hits");
const missesElement = document.getElementById("misses");
const accuracyElement = document.getElementById("accuracy");
const difficultySelect = document.getElementById("difficulty");
const finalAccuracy = document.getElementById("finalAccuracy");

// =========================
// GAME STATE
// =========================

let score = 0;
let time = 30;
let timer;
let isPlaying = false;
let hits = 0;
let misses = 0;

// =========================
// Click target
// =========================

target.addEventListener("click", () => {

    if (!isPlaying) return;

    score++;
    hits++;

    scoreElement.textContent = score;
    hitsElement.textContent = hits;

    updateAccuracy();

    moveTarget();

});

gameArea.addEventListener("click", (event) => {

    if (!isPlaying) return;

    if (event.target === target) return;

    misses++;

    missesElement.textContent = misses;

    updateAccuracy();

});

// =========================
// Start Game
// =========================
function startGame() {

    clearInterval(timer);

    // Reset game
    score = 0;
    scoreElement.textContent = score;

    hits = 0;
    misses = 0;

    hitsElement.textContent = hits;
    missesElement.textContent = misses;

    updateAccuracy();

    time = 30;
    timeElement.textContent = time;

    isPlaying = true;

    startBtn.disabled = true;

    updateDifficulty();

    moveTarget();

    console.log("Game Started!");

    timer = setInterval(() => {

        time--;

        timeElement.textContent = time;

        if (time <= 0) {

            clearInterval(timer);

            isPlaying = false;

            startBtn.disabled = false;

            finalScore.textContent = score;

            finalAccuracy.textContent = accuracyElement.textContent;

            playerName.value = "";

            modal.style.display = "flex";

            playerName.focus();

            console.log("Game Over!");

        }

    }, 1000);

}

startBtn.addEventListener("click", startGame);

// =========================
// Move Target
// =========================
function moveTarget() {

    const maxX = gameArea.clientWidth - target.offsetWidth;
    const maxY = gameArea.clientHeight - target.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    target.style.left = randomX + "px";
    target.style.top = randomY + "px";

}

saveBtn.addEventListener("click", async () => {

    if (playerName.value.trim() === "") {

        alert("Vui lòng nhập tên!");

        return;

    }

    const newScore = {

        name: playerName.value,

        score: score

    };

    const response = await fetch("/api/scores", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(newScore)

    });

    const result = await response.json();

    console.log(result);

    modal.style.display = "none";

    playerName.value = "";

    loadLeaderboard();

    alert("Lưu điểm thành công!");

});

async function loadLeaderboard() {

    const response = await fetch("/api/scores");

    const scores = await response.json();

    scores.sort((a, b) => b.score - a.score);

    const topScores = scores.slice(0, 10);

    leaderboard.innerHTML = "";

    topScores.forEach((item, index) => {

        const li = document.createElement("li");

        let rank = "";

        if (index === 0) {
            rank = "🏆";
        } else if (index === 1) {
            rank = "🥈";
        } else if (index === 2) {
            rank = "🥉";
        } else {
            rank = (index + 1) + ".";
        }

        li.innerHTML = `
    <span>${rank} ${item.name}</span>
    <span>${item.score} điểm</span>
`;

        leaderboard.appendChild(li);

    });

}

function updateAccuracy() {

    const totalClicks = hits + misses;

    if (totalClicks === 0) {
        accuracyElement.textContent = "0%";
        return;
    }

    const accuracy = Math.round((hits / totalClicks) * 100);

    accuracyElement.textContent = accuracy + "%";

}

function updateDifficulty() {

    const difficulty = difficultySelect.value;

    if (difficulty === "easy") {

        target.style.width = "100px";
        target.style.height = "60px";

    } else if (difficulty === "medium") {

        target.style.width = "80px";
        target.style.height = "50px";

    } else {

        target.style.width = "60px";
        target.style.height = "35px";

    }

}

difficultySelect.addEventListener("change", () => {

    updateDifficulty();

});

playerName.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        saveBtn.click();

    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modal.style.display = "none";

    }

});

loadLeaderboard();