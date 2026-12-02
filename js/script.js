const questions = [
	{
		question:"In 2022 Taylor Swifts private jet flights caused emissions as much as these many people yearly",
		 answers:[
		 	{text: "126 average people", correct: false},
		 	{text: "1,185 average people", correct: true},
		 	{text: "649 average people", correct: false},
		 	{text: "343 average people", correct: false},
		 ]
	},
	{
		question:"Which of the following items are reponsible for the highest CO₂ emissions",
		 answers:[
		 	{text: "Plastic bottles", correct: false},
		 	{text: "Plastic glasses", correct: false},
		 	{text: "Glass", correct: false},
		 	{text: "Cement", correct: true},
		 ]
	},
	{
		question:"How much food was wasted worldwide in 2022",
		 answers:[
		 	{text: "10+ million tonnes", correct: false},
		 	{text: "5+ million tonnes", correct: false},
		 	{text: "1+ billion tonnes", correct: true},
		 	{text: "2.5+ billion tonnes", correct: false},
		 ]
	},
	{
		question:"Which of the following celebrity felt generous enough to donate 1,089.7 tonnes of CO₂ in just 6 months",
		 answers:[
		 	{text: "Taylor Swift", correct: false},
		 	{text: "Travis Scott", correct: true},
		 	{text: "Tom Cruise", correct: false},
		 	{text: "Tom Holland", correct: false},
		 ]
	},
	{
		question:"How many litres of water does it take to make ONE cotton T-Shirt",
		 answers:[
		 	{text: "10 litres", correct: false},
		 	{text: "120 litres", correct: false},
		 	{text: "2700 litres", correct: true},
		 	{text: "230 litres", correct: false},
		 ]
	},
];
const questionElement = document.getElementById("question");
const answerButtons  = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
	currentQuestionIndex = 0;
	score = 0;
	nextButton.innerHTML = "Next";
	showQuestion();
} 
function showQuestion(){
	resetState();
	let currentQuestion = questions[currentQuestionIndex];
	let questionNo = currentQuestionIndex + 1;
	questionElement. innerHTML = questionNo + "." + currentQuestion.question;

	currentQuestion.answers.forEach(answer => {
	const button = document.createElement ("button");
	button.innerHTML = answer.text;
	button.classList.add("btn");
	answerButtons.appendChild(button);
	if(answer.correct){
		button.dataset.correct=answer.correct;
	}
	button.addEventListener("click", SelectAnswer)
	});
}
function resetState(){
	nextButton.style.display = "none"; 
	while(answerButtons.firstChild){
		answerButtons.removeChild(answerButtons.firstChild);
	}
}
function SelectAnswer(e){
	const selectedBtn = e.target;
	const isCorrect = selectedBtn.dataset.correct === "true";
	if(isCorrect){
    selectedBtn.classList.add("correct");
    score++;
	}else{
    selectedBtn.classList.add("incorrect");
	}
	Array.from(answerButtons.children).forEach(button => {
		if(button.dataset.correct === "true"){
			button.classList.add("correct");
		}
		button.disabled = true;
	});
	nextButton.style.display = "block";
}
function showScore(){
	resetState();
	questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
	nextButton.innerHTML = "Play Again";
	nextButton.style.display="block";
}

function handleNextButton(){
	currentQuestionIndex++;
	if(currentQuestionIndex< questions.length){
		showQuestion();
	}else{
		showScore();
	}
}
nextButton.addEventListener("click",()=>{
	if(currentQuestionIndex < questions.length){
		handleNextButton();
	}else{
		startQuiz();
	}
});
startQuiz();
