<p align="center">
  <h1 align="center">🎯 Reflex Aim Trainer</h1>
  <p align="center">
    FPS-style aim training game built with HTML, CSS, JavaScript and Express.js.
  </p>
</p>

> A modern FPS-style aim training game built with **HTML, CSS, JavaScript, Node.js and Express.js**.

Reflex Aim Trainer is a browser-based game inspired by FPS aim trainers. The objective is to click as many targets as possible within **30 seconds**, improve aiming accuracy, and achieve the highest score on the leaderboard.

---

# ✨ Features

- 🎯 FPS-style aim training gameplay
- 🏆 Top 10 Leaderboard
- ⭐ Real-time score tracking
- 🎯 Hit & Miss counter
- 📈 Accuracy calculation
- 🎮 Three difficulty levels (Easy / Medium / Hard)
- ⚡ Responsive game area
- 🌙 Modern Dark Gaming UI
- 🔒 Basic security improvements (XSS prevention & server-side validation)
- 💾 Local leaderboard using JSON storage
- 🚀 Express.js backend API

---

# 🛠 Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Structure |
| CSS3 | Styling & Responsive UI |
| JavaScript (Vanilla) | Game Logic |
| Node.js | Runtime |
| Express.js | Backend API |
| JSON | Leaderboard Storage |

---

# 📂 Project Structure

```text
reflex-aim-trainer/
│
├── assets/
│   └── images/
│       ├── dashboard.png
│       ├── gameplay.png
│       ├── leaderboard.png
│       └── game-over.png
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── node_modules/
│
├── package.json
├── package-lock.json
├── scores.json
├── server.js
├── .gitignore
└── README.md
```

---

# 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/your-username/reflex-aim-trainer.git
```

### Install dependencies

```bash
npm install
```

### Start the server

```bash
npm start
```

### Open your browser

```
http://localhost:3000
```

---

# 🎮 Gameplay

Players have **30 seconds** to hit as many targets as possible.

The game records:

- ⭐ Score
- 🎯 Hits
- ❌ Misses
- 📈 Accuracy

At the end of each game, players can enter their name and save their score to the **Top 10 Leaderboard**.

---

# 📸 Screenshots

## Dashboard

![Dashboard](assets/images/dashboard.png)

---

## Gameplay

![Gameplay](assets/images/gameplay.png)

---

## Leaderboard

![Leaderboard](assets/images/leaderboard.png)

---

## Game Over

![Game Over](assets/images/game-over.png)

---

# 🔒 Security Improvements

This project includes several basic security practices:

- Prevented XSS when rendering leaderboard data
- Server-side validation for submitted scores
- Error handling using try/catch
- API response validation
- Duplicate submission prevention

---

# 💡 Future Improvements

- 🔊 Sound effects
- 🎬 Better target animations
- 🌐 Online leaderboard database
- 👤 User accounts
- 📱 Improved mobile support
- ☁️ Cloud deployment

---

# 👨‍💻 Author

**Nguyen Phung Thu Ha**

Frontend Portfolio Project • 2026

---

## ⭐ If you like this project, feel free to give it a star!