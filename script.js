const questions = [
{
    question: "Who is known as the 'young tiger' of Telugu cinema?",
    answers: [
        { text: "Mahesh Babu", correct: false },
        { text: "Chiranjeevi", correct: true },
        { text: "Allu Arjun", correct: false },
        { text: "Jr NTR", correct: false }
    ]
},
{
    question: "Who directed the movie Baahubali?",
    answers: [
        { text: "Trivikram", correct: false },
        { text: "S. S. Rajamouli", correct: true },
        { text: "Sukumar", correct: false },
        { text: "Koratala Siva", correct: false }
    ]
},
{
    question: "Who played 'bahubali' role in the movie bahubali?",
    answers: [
        { text: "Ram Charan", correct: false },
        { text: "Allu Arjun", correct: true },
        { text: "Prabhas", correct: false },
        { text: "Nani", correct: false }
    ]
},
{
    question: "Who is called the 'Super Star' of Telugu cinema?",
    answers: [
        { text: "Mahesh Babu", correct: true },
        { text: "Prabhas", correct: false },
        { text: "Allu Arjun", correct: false },
        { text: "Ram Charan", correct: false }
    ]
},
{
    question: "Which movie features the character Bheem played by Jr NTR?",
    answers: [
        { text: "RRR", correct: true },
        { text: "Janatha Garage", correct: false },
        { text: "Temper", correct: false },
        { text: "Nannaku Prematho", correct: false }
    ]
},
{
    question: "Which movie is famous for the dialogue 'Taggede Le'?",
    answers: [
        { text: "Pushpa", correct: true },
        { text: "Ala Vaikunthapurramuloo", correct: false },
        { text: "Sarileru Neekevvaru", correct: false },
        { text: "Gabbar Singh", correct: false }
    ]
}
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.addEventListener("click", () => selectAnswer(answer.correct));
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function selectAnswer(correct) {
    if (correct) {
        score++;
    }
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        questionElement.innerText = "Quiz Finished!";
        answerButtons.innerHTML = "";
        scoreDisplay.innerText = "Your Score: " + score + " / " + questions.length;
        nextButton.style.display = "none";
    }
});

startQuiz();
