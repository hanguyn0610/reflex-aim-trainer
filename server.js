const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static("public"));

app.get("/api/scores", (req, res) => {
    const data = fs.readFileSync("scores.json", "utf8");
    const scores = JSON.parse(data);

    res.json(scores);
});

app.post("/api/scores", (req, res) => {
    const newScore = req.body;
    const name = typeof newScore.name === "string" ? newScore.name.trim() : "";
    const score = Number(newScore.score);

    if (name === "" || name.length > 30 || !Number.isFinite(score) || score < 0) {
        return res.status(400).json({
            message: "Invalid score data"
        });
    }

    const data = fs.readFileSync("scores.json", "utf8");
    const scores = JSON.parse(data);

    scores.push({
        name: name,
        score: score
    });

    fs.writeFileSync("scores.json", JSON.stringify(scores, null, 2));

    res.json({
        message: "Score saved!",
        score: {
            name: name,
            score: score
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});
