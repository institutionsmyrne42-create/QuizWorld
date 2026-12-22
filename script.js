
const questions = [
    {
        question: "Quelle est la capitale du Canada ?",
        answers: ["Toronto", "Ottawa", "Montréal", "Vancouver"],
        correct: "Ottawa"
    },
    {
        question: "Quelle est la plus grande planète du système solaire ?",
        answers: ["Mars", "Terre", "Jupiter", "Vénus"],
        correct: "Jupiter"
    },
    {
        question: "Combien de continents compte-t-on généralement ?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "Qui a peint la Joconde ?",
        answers: ["Pablo Picasso", "Léonard de Vinci", "Van Gogh", "Michel-Ange"],
        correct: "Léonard de Vinci"
    },
    {
        question: "Quel est le symbole chimique de l'eau ?",
        answers: ["CO2", "O2", "H2O", "NaCl"],
        correct: "H2O"
    }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const startButton = document.getElementById("start-button");
const welcomeSection = document.querySelector(".welcome");
const categoriesSection = document.querySelector(".categories");

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    welcomeSection.innerHTML = `
        <h2>QuizWorld commence ! 🌍</h2>
        <p>Prépare-toi à tester tes connaissances.</p>
        <div id="quiz-area"></div>
    `;

    categoriesSection.style.display = "none";

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    timeLeft = 15;

    const questionData = questions[currentQuestion];

    const quizArea = document.getElementById("quiz-area");

    quizArea.innerHTML = `
        <h3>${questionData.question}</h3>
        <p>Question ${currentQuestion + 1} / ${questions.length}</p>
        <p>Temps restant : <span id="timer">15</span> secondes</p>

        <div id="answers">
            ${questionData.answers.map(answer => `
                <button class="answer-button">${answer}</button>
            `).join("")}
        </div>
    `;

    document.querySelectorAll(".answer-button").forEach(button => {
        button.addEventListener("click", () => {
            checkAnswer(button.textContent);
        });
    });

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(answer) {
    clearInterval(timer);

    if (answer === questions[currentQuestion].correct) {
        score += 10;
    }

    nextQuestion();
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    welcomeSection.innerHTML = `
        <h2>Quiz terminé ! 🎉</h2>
        <p>Ton score : ${score} / 50 points</p>
        <p>Merci d'avoir joué à QuizWorld !</p>
        <button id="restart-button">Rejouer</button>
    `;

    document.getElementById("restart-button")
        .addEventListener("click", startQuiz);
}

startButton.addEventListener("click", startQuiz);
