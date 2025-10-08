# Rock Paper Scissors Game

A **ReactJS** project to play the classic **Rock Paper Scissors** game with score tracking and modal rules. The app demonstrates usage of React state, event handling, conditional rendering, and styled-components.

---

## Live Link

[https://ashleshrps.ccbp.tech]

## 🖼 Project Preview

<div style="text-align: center;">
    <img src="https://assets.ccbp.in/frontend/content/react-js/rock-paper-scissors-output.gif" alt="rock paper scissors output" style="max-width:70%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>

---

## 🎨 Design

* **Extra Small / Small Screens (< 576px / ≥ 576px)**
  [Small Screen Design](https://assets.ccbp.in/frontend/content/react-js/rock-paper-scissors-sm-outputs.png)

* **Medium / Large / Extra Large Screens (≥ 768px / ≥ 992px / ≥ 1200px)**

  * Playing View: [Link](https://assets.ccbp.in/frontend/content/react-js/rock-paper-scissors-lg-playing-output.png)
  * Game Results View: [Link](https://assets.ccbp.in/frontend/content/react-js/rock-paper-scissors-lg-game-results-output.png)
  * Game Rules View: [Link](https://assets.ccbp.in/frontend/content/react-js/rock-paper-scissors-lg-rules-output.png)

---

## ⚙️ Setup Instructions

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd rock-paper-scissors
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

---

## 📝 Features

* **Play Game:** Choose Rock, Paper, or Scissors to play against a random opponent.
* **Score Tracking:** Score increments for wins, decrements for losses, and stays the same for draws.
* **Game Results View:** Shows both your choice and opponent's choice with results.
* **Play Again:** Reset the game to play multiple rounds.
* **Rules Modal:** Click **Rules** button to see the game rules.

---

## 🎮 Game Logic

| Your Choice | Opponent Choice | Result     |
| ----------- | --------------- | ---------- |
| Paper       | Rock            | YOU WON    |
| Scissors    | Rock            | YOU LOSE   |
| Rock        | Paper           | YOU LOSE   |
| Scissors    | Paper           | YOU WON    |
| Rock        | Scissors        | YOU WON    |
| Paper       | Scissors        | YOU LOSE   |
| Same        | Same            | IT IS DRAW |

---

## 🛠 Tech Stack

* **ReactJS**
* **Styled Components** for styling
* **React Popup** for displaying rules modal
* **React Icons** for modal close button

---

## 📌 Important Notes

* Buttons have `data-testid` attributes for testing: `rockButton`, `paperButton`, `scissorsButton`
* Game Results View displays images with `alt` attributes as `your choice` and `opponent choice`
* **Roboto** font is applied to the score value

---

## 🎨 Colors

* Background: `#ffffff`
* Score Container: `#223a5f`

---

## 📚 Fonts

* **Roboto**
* **Bree Serif**
