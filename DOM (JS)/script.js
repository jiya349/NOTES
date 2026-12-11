let questions = [
  {
    question: "Which is the smallest continent in the world?",
    a: "Europe",
    b: "Australia",
    c: "Antarctica",
    d: "South America",
    correct: "b"
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    a: "Oxygen",
    b: "Nitrogen",
    c: "Carbon Dioxide",
    d: "Hydrogen",
    correct: "c"
  },
  {
    question: "Who was the first President of India?",
    a: "Dr. Rajendra Prasad",
    b: "Dr. APJ Abdul Kalam",
    c: "Zakir Hussain",
    d: "Sarvepalli Radhakrishnan",
    correct: "a"
  },
  {
    question: "Which is the largest desert in the world?",
    a: "Sahara Desert",
    b: "Gobi Desert",
    c: "Thar Desert",
    d: "Antarctic Desert",
    correct: "d"
  },
  {
    question: "Which organ pumps blood throughout the human body?",
    a: "Lungs",
    b: "Heart",
    c: "Kidney",
    d: "Brain",
    correct: "b"
  },
  {
    question: "In which year did India gain independence?",
    a: "1945",
    b: "1950",
    c: "1947",
    d: "1942",
    correct: "c"
  },
  {
    question: "Which is the hardest natural substance?",
    a: "Gold",
    b: "Iron",
    c: "Diamond",
    d: "Silver",
    correct: "c"
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    a: "China",
    b: "Japan",
    c: "Thailand",
    d: "South Korea",
    correct: "b"
  },
  {
    question: "How many bones are there in an adult human body?",
    a: "206",
    b: "208",
    c: "210",
    d: "201",
    correct: "a"
  },
  {
    question: "Which is the highest mountain peak in the world?",
    a: "K2",
    b: "Mount Kilimanjaro",
    c: "Mount Everest",
    d: "Kanchenjunga",
    correct: "c"
  },
  {
    question: "Which Indian state is famous for the Kaziranga National Park?",
    a: "Assam",
    b: "Kerala",
    c: "Gujarat",
    d: "Rajasthan",
    correct: "a"
  },
  {
    question: "Who discovered gravity after observing a falling apple, according to the popular account?",
    a: "Albert Einstein",
    b: "Isaac Newton",
    c: "Galileo Galilei",
    d: "Nikola Tesla",
    correct: "b"
  },
  {
    question: "Which vitamin is produced in the human body through sunlight exposure?",
    a: "Vitamin A",
    b: "Vitamin B12",
    c: "Vitamin C",
    d: "Vitamin D",
    correct: "d"
  },
  {
    question: "Which is the largest state in India by area?",
    a: "Madhya Pradesh",
    b: "Uttar Pradesh",
    c: "Rajasthan",
    d: "Maharashtra",
    correct: "c"
  },
  {
    question: "Which instrument is used to measure temperature?",
    a: "Barometer",
    b: "Thermometer",
    c: "Hygrometer",
    d: "Speedometer",
    correct: "b"
  },
  {
    question: "Which is the national flower of India?",
    a: "Rose",
    b: "Sunflower",
    c: "Jasmine",
    d: "Lotus",
    correct: "d"
  },
  {
    question: "Which planet has the most prominent ring system?",
    a: "Mars",
    b: "Saturn",
    c: "Earth",
    d: "Venus",
    correct: "b"
  },
  {
    question: "Where is the headquarters of the United Nations located?",
    a: "London",
    b: "Paris",
    c: "New York",
    d: "Geneva",
    correct: "c"
  },
  {
    question: "Which metal is liquid at room temperature?",
    a: "Mercury",
    b: "Copper",
    c: "Aluminium",
    d: "Zinc",
    correct: "a"
  },
  {
    question: "Which Indian city is known as the Pink City?",
    a: "Udaipur",
    b: "Jaipur",
    c: "Jodhpur",
    d: "Bhopal",
    correct: "b"
  }
];

let questionBank = document.querySelector(".questionBank");
let startQuiz = document.querySelector(".startQuiz");
let i = 0;
let correct = 0;
let incorrect = 0;
let selected = null;
function displayQuestions() {

  if (i == questions.length) {
    questionBank.innerHTML = `<h3>You have completed the quiz!</h3>
    <div>Correct Answers: ${correct}</div><div>Incorrect Answers: ${incorrect}</div>
    `;
    startQuiz.innerHTML = `restart`;
    return;
  }
  if (i == questions.length + 1) {
    reset();
  }
  questionBank.innerHTML = `<h3>${questions[i].question}</h3>
  <div id="a" onClick="check('a')" class="option">${questions[i].a}</div>
  <div id="b" class="option" onClick="check('b')" >${questions[i].b}</div>
  <div id="c" class="option" onClick="check('c')" >${questions[i].c}</div>
  <div id="d" class="option" onClick="check('d')" >${questions[i].d}</div>

  `;
  startQuiz.innerHTML = `Next Question`;
  if (i == questions.length - 1) {
    startQuiz.innerHTML = `Submit`;
  }
}
startQuiz.addEventListener("click", () => {
  // Restart if quiz is completed
  if (i >= questions.length) {
    reset();
    return;
  }
  // First click starts the quiz
  if (i === 0 && selected === null) {
    displayQuestions();
    return;
  }
  // Check answer
  if (selected === questions[i].correct) {
    correct++;
  } else {
    incorrect++;
  }
  selected = null;
  i++;

  displayQuestions();
});

const reset = () => {
  i = 0;
  correct = 0;
  incorrect = 0;
  questionBank.innerHTML = `Click on start to begin the quiz`;
  startQuiz.innerHTML = `Start`;
};
function check(ans) {
  let a = document.querySelectorAll(`.option`);
  console.log(a);

  a.forEach((el) => {
    el.classList.remove("selected");
  });

  document.querySelector(`#${ans}`).classList.add("selected");

  selected = ans;
}