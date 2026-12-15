const questions = [
    {
        question: "What does HTML stands for?",
        answers: [
            {text: "Hyper text Markup Language", correct: true},
            {text: "High text Machine Language", correct: false},
            {text: "Hyper tool Multi Language", correct: false},
            {text: "Home text Markup Language", correct: false},
        ]
    },
    {
         question: "Which language is used to styling websites?",
        answers: [
            {text: "HTML", correct: false},
            {text: "CSS", correct: true},
            {text: "Java", correct: false},
            {text: "Python", correct: false},
        ]
    },
    {
         question: "Which keyword declares a variable in javascript?",
        answers: [
            {text: "style", correct: false},
            {text: "html", correct: false},
            {text: "let", correct: true},
            {text: "body", correct: false},
        ]
    },
    {
          question: "Which method slects an element by ID?",
        answers: [
            {text: "getElementById()", correct: true},
            {text: "queryClass()", correct: false},
            {text: "getElement()", correct: false},
            {text: "selectId()", correct: false},
        ]
    },
    {
          question: "Which symbol is used for comments in javascript?",
        answers: [
            {text: "<!-- -->", correct: false},
            {text: "//", correct: true},
            {text: "**", correct: false},
            {text: "##", correct: false},
        ]
    }

];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");
const startButton = document.getElementById("start-btn");
const restartButton = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number")
const timerElement = document.getElementById("timer")
const progress = document.getElementById("progress")

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer ;

//timer
function startTimer(){
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time: ${timeLeft}s`;
        if(timeLeft <= 0){
            clearInterval(timer);

            const buttons = querySelectorAll("button");
            buttons.forEach(btn =>{
                btn.disabled = true;

                nextButton.classList.remove("hide");
            },1000);
        }
    })
}

//reset previous answers
function resetState(){
    clearInterval(timer);
    nextButton.classList.add("hide");
    answerButtons.innerHTML = "";
    timeLeft = 15;
    timerElement.textContent = "Time: 15s";
}

//select answer
function selectAnswer(button, correct){
    clearInterval(timer);

 const buttons =  answerButtons.querySelectorAll("button");
 buttons.forEach(btn =>{
    btn.disabled = true;
    if(correct){
        button.classList.add("correct");
        score++;
    }
    else{
         button.classList.add("wrong");
         buttons.forEach(btn =>{
      const answer = questions[currentQuestionIndex].answers.find(a =>
        a.text === btn.textContent);
        if(answer.correct){
            btn.classList.add("correct");
        }
         });
    }
    nextButton.classList.remove("hide");
 })
}

//display question
function showQuestion(){
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    questionNumber.textContent =  `question ${currentQuestionIndex + 1} / ${questions.length}`;

    questionElement.textContent = currentQuestion.question;
    progress.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;

    currentQuestion.answers.forEach(answer =>{
      const button =   document.createElement("button");
      button.textContent = answer.text;
      button.classList.add("answer-btn");

      button.addEventListener("click", ()=>{
        selectAnswer(button, answer.correct);
      });

      answerButtons.appendChild(button);
    });

    startTimer();
}

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");
    showQuestion();
}

//show final result
function showResult (){
    clearInterval(timer);

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    progress.style.width = "100%";
    
    document.getElementById("score").textContent = 
    `Your score: ${score} / ${questions.length}`;

    document.getElementById("message").textContent = 
    score >= 4 ? "Excellent Work!":
    score >= 2 ? "Good Try!" :"Keep Practicing!" ;
}
restartButton.addEventListener("click", startQuiz);

// start quiz
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", ()=>{
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showResult();
    }
});