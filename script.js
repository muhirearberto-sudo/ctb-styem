// --- Variables & DOM Elements ---
// Define elements first
const studentName = document.getElementById("student-name");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizBox = document.getElementById("quiz-box");
const themeBtn = document.getElementById("theme-btn");
const leaderboardList = document.getElementById("leaderboard-list");

// Now you can safely access the value
studentName.value = localStorage.getItem("studentName") || "";

// Sounds
const correctSound = new Audio("assets/correct.mp3");
const wrongSound = new Audio("assets/wrong.mp3");

// Game State
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;

// Questions Data (Load from LocalStorage or use default)
let questions = JSON.parse(localStorage.getItem("questions")) || [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyperlinks Text Manager", correct: false },
            { text: "High Transfer Machine", correct: false }
        ]
    },
    {
        question: "Which language styles websites?",
        answers: [
            { text: "Java", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "HTML", correct: false }
        ]
    },
    {
        question: "Which language adds interactivity?",
        answers: [
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "HTML", correct: false },
            { text: "SQL", correct: false }
        ]
    }
];

// --- Initialization ---

// Load Theme on startup
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeBtn.innerHTML = "☀️ Light Mode";
}

// --- Event Listeners ---

startBtn.addEventListener("click", () => {
    if (studentName.value.trim() === "") {
        alert("Please enter your name");
        return;
    }
    startScreen.style.display = "none";
    quizBox.style.display = "block";
    startQuiz();
});

nextButton.addEventListener("click", () => {
    // If the quiz is active, handle the next question logic
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        // If the quiz is finished, restart it
        startQuiz();
    }
});

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☀️ Light Mode";
        localStorage.setItem("theme", "light");
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
        localStorage.setItem("theme", "dark");
    }
});

// --- Core Game Functions ---

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    shuffleQuestions(); // Shuffle questions at the start
    showQuestion();
}

function shuffleQuestions() {
    questions.sort(() => Math.random() - 0.5);
}

function showQuestion() {
    resetState();
    startTimer();

    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question;

    // Update Progress Bar
    let progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = progress + "%";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timer); // Stop timer when answer selected

    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.style.background = "green";
        correctSound.play();
        score++;
    } else {
        selectedBtn.style.background = "red";
        wrongSound.play();
    }

    // Show correct answer color to all buttons
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.style.background = "green";
        }
        button.disabled = true; // Disable buttons
    });

    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
        saveScore(); // Save score when quiz ends
        showLeaderboard(); // Show leaderboard when quiz ends
    }
}

function showScore() {
    resetState();
    questionElement.innerHTML = `${studentName.value}, you scored ${score} out of ${questions.length}`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    
    // Final Progress Bar Update
    progressBar.style.width = "100%";
}

// --- Timer Functions ---

function startTimer() {
    clearInterval(timer);
    timeLeft = 30;
    timerElement.innerHTML = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerHTML = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            // Auto-move to next question if time runs out
            handleNextButton();
        }
    }, 1000);
}

// --- Leaderboard & Storage Functions ---

function saveScore() {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    
    scores.push({
        name: studentName.value,
        score: score
    });

    // Sort scores descending (highest first)
    scores.sort((a, b) => b.score - a.score);

    // Keep only top 5
    // scores = scores.slice(0, 5); // Optional: Uncomment to limit strictly to 5 in storage

    localStorage.setItem("scores", JSON.stringify(scores));
}

function showLeaderboard() {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    leaderboardList.innerHTML = "";

    // Display top 5
    scores.slice(0, 5).forEach(user => {
        const li = document.createElement("li");
        li.innerHTML = `${user.name} - ${user.score}`;
        leaderboardList.appendChild(li);
    });
}
function displayQuestions(){

    let questions =
    JSON.parse(localStorage.getItem("questions")) || [];

    allQuestions.innerHTML = "";

    questions.forEach((q, index) => {

        const div =
        document.createElement("div");

        div.classList.add("question-item");

        div.innerHTML = `
            <h3>${q.question}</h3>

            <button class="delete-btn"
            onclick="deleteQuestion(${index})">
                Delete
            </button>
        `;

        allQuestions.appendChild(div);

    });

}
function deleteQuestion(index){

    let questions =
    JSON.parse(localStorage.getItem("questions")) || [];

    questions.splice(index, 1);

    localStorage.setItem(
        "questions",
        JSON.stringify(questions)
    );

    displayQuestions();

}