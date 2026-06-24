const quizData = [
{
    type: "mcq",
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyper Transfer Markup Language",
        "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language"
},
{
    type: "mcq",
    question: "Which CSS property is used to change text color?",
    options: [
        "font-color",
        "text-color",
        "color",
        "background-color"
    ],
    answer: "color"
},
{
    type: "fill",
    question: "JavaScript is a ______ side scripting language.",
    answer: "client"
},
{
    type: "mcq",
    question: "Which symbol is used for ID selector in CSS?",
    options: [
        ".",
        "#",
        "*",
        "&"
    ],
    answer: "#"
},
{
    type: "fill",
    question: "CSS stands for Cascading ______ Sheets.",
    answer: "Style"
}
];

const questionElement = document.getElementById("question");
const answerContainer = document.getElementById("answer-container");
const nextButton = document.getElementById("next-btn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {

    const question = quizData[currentQuestion];

    questionElement.textContent = question.question;
    answerContainer.innerHTML = "";

    if (question.type === "mcq") {

        question.options.forEach(option => {

            const label = document.createElement("label");
            label.classList.add("option");

            label.innerHTML = `
                <input type="radio" name="answer" value="${option}">
                ${option}
            `;

            answerContainer.appendChild(label);
        });

    } else {

        answerContainer.innerHTML = `
            <input type="text" id="fill-answer"
            placeholder="Enter your answer">
        `;
    }
}

function checkAnswer() {

    const question = quizData[currentQuestion];
    let userAnswer = "";

    if (question.type === "mcq") {

        const selected =
        document.querySelector('input[name="answer"]:checked');

        if (!selected) return false;

        userAnswer = selected.value;

    } else {

        userAnswer =
        document.getElementById("fill-answer")
        .value
        .trim();

        if (userAnswer === "") return false;
    }

    if (
        userAnswer.toLowerCase() ===
        question.answer.toLowerCase()
    ) {
        score++;
    }

    return true;
}

nextButton.addEventListener("click", () => {

    const answered = checkAnswer();

    if (!answered) {
        alert("Please answer the question.");
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {

        document.getElementById("quiz-box").innerHTML = `
            <div class="result">
                <h2>Quiz Completed!</h2>
                <p>Your Score: ${score} / ${quizData.length}</p>
                <button onclick="location.reload()">
                    Restart Quiz
                </button>
            </div>
        `;
    }
});

loadQuestion();