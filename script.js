// -----------------------------
// IMAGE PLACEHOLDERS — REPLACE THESE
// -----------------------------
const answerImages = {
  zodiac: ["air.jpg", "water.jpg", "fire.jpg", "earth.jpg"],
  band: ["bass.jpg", "drums.jpg", "piano.jpg", "singer.jpg"],
  carRole: ["music.jpg", "driving.jpg", "princess.jpg", "zoning.jpg"],
  colors: ["bluewhite.jpg", "redgold.jpg", "pinkyellow.jpg", "greenpurple.jpg"],
  season: ["spring.jpg", "summer.jpg", "autumn.jpg", "winter.jpg"],
  pets: ["both.jpg", "neither.jpg", "dog.jpg", "cat.jpg"],
  words: ["pearl.jpg", "meadow.jpg", "prettyflower.jpg", "torch.jpg"],
  travel: ["japan.jpg", "italy.jpg", "ireland.jpg", "switzerland.jpg"],
  gods: ["athena.jpg", "persephone.jpg", "hades.jpg", "apollo.jpg"],
  barbie: ["president.jpg", "doctor.jpg", "author.jpg", "tech.jpg"],
  style: ["vintage.jpg", "y2k.jpg", "cozy.jpg", "90s.jpg"],
  cars: ["accord.jpg", "corolla.jpg", "equinox.jpg", "hhr.jpg"],
  // numbers intentionally excluded
};

// -----------------------------
// FRIEND RESULT IMAGES + DESCRIPTIONS
// -----------------------------
const friendProfiles = {
  Linda: {
    img: "linda.jpg",
    text: "You’re Linda — Gentle, mysterious and will always listen to your stories",
  },
  Elena: {
    img: "elena.jpg",
    text: "You’re Elena — Creative, loyal and always there to lend a helping hand ",
  },
  Meagan: {
    img: "meagan.jpg",
    text: "You’re Meagan — Independant, supportive, and will always laugh at your jokes",
  },
  Sydney: {
    img: "sydney.jpg",
    text: "You’re Sydney — Chaotic, kind and always there with a sarcastic comment",
  },
};

// -----------------------------
// QUIZ QUESTIONS + MAPPINGS
// -----------------------------
const quizData = [
  {
    key: "zodiac",
    question: "Which zodiac sign are you?",
    answers: {
      "Air sign": "Linda",
      "Water sign": "Elena",
      "Fire sign": "Meagan",
      "Earth sign": "Sydney",
    },
  },
  {
    key: "band",
    question: "If you were in a band, what instrument would you play?",
    answers: {
      "Bass Guitar": "Linda",
      Drummer: "Sydney",
      Pianist: "Meagan",
      "Singer & Tambourine": "Elena",
    },
  },
  {
    key: "carRole",
    question: "Who are you in the car?",
    answers: {
      "In control of the music": "Linda",
      "I’m driving": "Meagan",
      "Passenger princess": "Elena",
      "Zoning out in the backseat": "Sydney",
    },
  },
  {
    key: "colors",
    question: "Which colors speak to you the most?",
    answers: {
      "Blue/White": "Meagan",
      "Red/Gold": "Elena",
      "Pink/Yellow": "Sydney",
      "Green/Purple": "Linda",
    },
  },
  {
    key: "season",
    question: "Pick a season",
    answers: {
      Spring: "Sydney",
      Summer: "Meagan",
      Autumn: "Elena",
      Winter: "Linda",
    },
  },
  {
    key: "pets",
    question: "Are you a dog person or a cat person?",
    answers: {
      Both: "Sydney",
      Neither: "Linda",
      Dog: "Meagan",
      Cat: "Elena",
    },
  },
  {
    key: "words",
    question: "Pick a word you like",
    answers: {
      Pearl: "Meagan",
      Meadow: "Sydney",
      "Pretty flower": "Linda",
      Torch: "Elena",
    },
  },
  {
    key: "travel",
    question: "What country would you like to visit?",
    answers: {
      Japan: "Linda",
      Italy: "Sydney",
      Ireland: "Meagan",
      Switzerland: "Elena",
    },
  },
  {
    key: "gods",
    question: "Pick a Greek god/goddess",
    answers: {
      Athena: "Meagan",
      Persephone: "Linda",
      Hades: "Sydney",
      Apollo: "Elena",
    },
  },
  {
    key: "barbie",
    question: "Which Barbie career?",
    answers: {
      "President Barbie": "Sydney",
      "Doctor Barbie": "Meagan",
      "Best-selling author Barbie": "Elena",
      "Tech Barbie": "Linda",
    },
  },
  {
    key: "style",
    question: "Which style do you like best?",
    answers: {
      Vintage: "Elena",
      "Y2K casual": "Linda",
      Cozy: "Meagan",
      "90s chic": "Sydney",
    },
  },
  {
    key: "cars",
    question: "Choose a car",
    answers: {
      "2014 Honda Accord Hybrid": "Meagan",
      "2023 Toyota Corolla": "Linda",
      "2022 Chevy Equinox": "Elena",
      "2011 Chevy HHR": "Sydney",
    },
  },

  // LAST QUESTION — TEXT ONLY
  {
    key: "numbers",
    question: "Choose a number",
    answers: {
      666: "Sydney",
      5: "Elena",
      647: "Meagan",
      4: "Linda",
    },
  },
];

let currentQuestion = 0;
let scores = { Linda: 0, Elena: 0, Meagan: 0, Sydney: 0 };

function loadQuestion() {
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = "";

  const q = quizData[currentQuestion];

  const questionEl = document.createElement("div");
  questionEl.className = "question";
  questionEl.innerHTML = `<h2>${q.question}</h2>`;

  const answersEl = document.createElement("div");
  answersEl.className = "answers";

  const answerTexts = Object.keys(q.answers);
  const friendValues = Object.values(q.answers);

  // If it's the LAST question → text-only buttons
  const isLast = currentQuestion === quizData.length - 1;

  answerTexts.forEach((answer, index) => {
    const friend = friendValues[index];

    if (isLast) {
      // TEXT-ONLY ANSWERS
      const btn = document.createElement("div");
      btn.className = "text-answer";
      btn.textContent = answer;
      btn.onclick = () => selectAnswer(friend);
      answersEl.appendChild(btn);
    } else {
      // IMAGE ANSWERS
      const imgSrc = answerImages[q.key][index];
      const option = document.createElement("div");
      option.className = "answer-option";
      option.onclick = () => selectAnswer(friend);

      option.innerHTML = `
                <img src="${imgSrc}">
                <div>${answer}</div>
            `;

      answersEl.appendChild(option);
    }
  });

  quizDiv.appendChild(questionEl);
  quizDiv.appendChild(answersEl);

  updateProgressBar();
}

function selectAnswer(friend) {
  scores[friend]++;
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function updateProgressBar() {
  const progress = (currentQuestion / quizData.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function showResult() {
  document.getElementById("quiz").style.display = "none";

  const resultDiv = document.getElementById("result");
  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const profile = friendProfiles[winner];

  resultDiv.innerHTML = `
        <img src="${profile.img}">
        <h2>You are most like <strong>${winner}</strong>!</h2>
        <p>${profile.text}</p>
        <button id="retake" onclick="retakeQuiz()">Retake Quiz</button>
    `;

  resultDiv.style.display = "block";
}

function retakeQuiz() {
  currentQuestion = 0;
  scores = { Linda: 0, Elena: 0, Meagan: 0, Sydney: 0 };

  document.getElementById("result").style.display = "none";
  document.getElementById("quiz").style.display = "block";

  loadQuestion();
}

loadQuestion();
