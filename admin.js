const allQuestions =
document.getElementById("all-questions");
const allQuestions =
document.getElementById("all-questions");
const saveButton = document.getElementById("save-question");

saveButton.addEventListener("click", () => {

    // 1. Get values and trim whitespace
    const question = document.getElementById("question-input").value.trim();
    const answer1 = document.getElementById("answer1").value.trim();
    const answer2 = document.getElementById("answer2").value.trim();
    const answer3 = document.getElementById("answer3").value.trim();
    const answer4 = document.getElementById("answer4").value.trim();
    
    // 2. Get correct answer and convert to Number
    const correctAnswer = parseInt(document.getElementById("correct-answer").value);

    // 3. Validate: Check if any field is empty or if correct answer is missing
    if (!question || !answer1 || !answer2 || !answer3 || !answer4 || !correctAnswer) {
        alert("Please fill in all fields and select the correct answer.");
        return;
    }

    // 4. Create the question object
    const newQuestion = {
        question: question,
        answers: [
            { text: answer1, correct: correctAnswer === 1 },
            { text: answer2, correct: correctAnswer === 2 },
            { text: answer3, correct: correctAnswer === 3 },
            { text: answer4, correct: correctAnswer === 4 }
        ]
    };

    // 5. Load existing questions (or start with empty array)
    let questions = JSON.parse(localStorage.getItem("questions")) || [];

    // 6. Add the new question to the array
    questions.push(newQuestion);

    // 7. Save back to localStorage
    localStorage.setItem("questions", JSON.stringify(questions));

    // 8. Success Message
    alert("Question Saved Successfully!");

    // 9. Clear the inputs for the next question
    document.getElementById("question-input").value = "";
    document.getElementById("answer1").value = "";
    document.getElementById("answer2").value = "";
    document.getElementById("answer3").value = "";
    document.getElementById("answer4").value = "";
    document.getElementById("correct-answer").value = ""; 
    // Note: If you used a <form> tag, you can replace the 5 lines above with: document.getElementById("admin-form").reset();

});
displayQuestions();
div.innerHTML = `
    <h3>${q.question}</h3>

    <button class="delete-btn"
    onclick="deleteQuestion(${index})">
        Delete
    </button>
`;
div.innerHTML = `
    <h3>${q.question}</h3>

    <button class="edit-btn"
    onclick="editQuestion(${index})">
        Edit
    </button>

    <button class="delete-btn"
    onclick="deleteQuestion(${index})">
        Delete
    </button>
`;
alert("Question Saved!");
displayQuestions();
function editQuestion(index){

    let questions =
    JSON.parse(localStorage.getItem("questions")) || [];

    let q = questions[index];

    document.getElementById("question-input").value =
    q.question;

    document.getElementById("answer1").value =
    q.answers[0].text;

    document.getElementById("answer2").value =
    q.answers[1].text;

    document.getElementById("answer3").value =
    q.answers[2].text;

    document.getElementById("answer4").value =
    q.answers[3].text;

    let correctIndex =
    q.answers.findIndex(a => a.correct);

    document.getElementById("correct-answer").value =
    correctIndex + 1;

    deleteQuestion(index);

}
displayQuestions();