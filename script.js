const quizData = [
  {
    question: "What’s your go-to way to reset your mood?",
    options: [
      { text: "Stay in and listen to music 🎧", vibe: "Calm Soul" },
      { text: "Draw or journal my thoughts ✍️", vibe: "Healing Dreamer" },
      { text: "Dance or sing randomly 💃", vibe: "Confident Glow" },
      { text: "Try something new or move on 🌈", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "Pick your comfort color 💕",
    options: [
      { text: "Sage / Beige / Lavender", vibe: "Calm Soul" },
      { text: "Blush Pink / Misty Blue", vibe: "Healing Dreamer" },
      { text: "Red / Gold / Yellow", vibe: "Confident Glow" },
      { text: "White / Pastel Mix", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "When things get stressful, you usually…",
    options: [
      { text: "Go quiet & overthink 🫶", vibe: "Healing Dreamer" },
      { text: "Laugh it off with humor 😅", vibe: "Confident Glow" },
      { text: "Breathe & find calm 🌿", vibe: "Calm Soul" },
      { text: "Look for the lesson 🌈", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "Your ideal weekend vibe is…",
    options: [
      { text: "Reading or watching anime 📖", vibe: "Calm Soul" },
      { text: "Spending time with people I love 💞", vibe: "Confident Glow" },
      { text: "Creating something ✨", vibe: "Healing Dreamer" },
      { text: "Trying a mini adventure 🌍", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "Pick an aesthetic that feels like *you* 🌸",
    options: [
      { text: "Soft girl dreamy", vibe: "Healing Dreamer" },
      { text: "Calm clean aesthetic", vibe: "Calm Soul" },
      { text: "Bold y2k sparkle", vibe: "Confident Glow" },
      { text: "Mix of moods & colors", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "How do you express yourself best?",
    options: [
      { text: "With emotions and writing 💌", vibe: "Healing Dreamer" },
      { text: "By keeping peace ✨", vibe: "Calm Soul" },
      { text: "Through energy & fun ⚡", vibe: "Confident Glow" },
      { text: "By changing & growing 🌱", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "Your love language in friendships is…",
    options: [
      { text: "Words & emotional talk 💭", vibe: "Healing Dreamer" },
      { text: "Quality time 🌸", vibe: "Calm Soul" },
      { text: "Acts of service 💖", vibe: "Evolving Energy" },
      { text: "Laughter & teasing 😜", vibe: "Confident Glow" }
    ]
  },
  {
    question: "When you walk into a room, people feel…",
    options: [
      { text: "Peace 🌿", vibe: "Calm Soul" },
      { text: "Warmth & emotions 💞", vibe: "Healing Dreamer" },
      { text: "Bright energy ☀️", vibe: "Confident Glow" },
      { text: "Curious & chill vibes 🌈", vibe: "Evolving Energy" }
    ]
  },
  {
    question: "What’s your current era? 💫",
    options: [
      { text: "Soft & healing", vibe: "Healing Dreamer" },
      { text: "Peace & stability", vibe: "Calm Soul" },
      { text: "Confidence & fun", vibe: "Confident Glow" },
      { text: "Growth & transition", vibe: "Evolving Energy" }
    ]
  }
];

let currentQuestion = 0;
let scores = { "Calm Soul": 0, "Healing Dreamer": 0, "Confident Glow": 0, "Evolving Energy": 0 };

const questionEl = document.querySelector(".question");
const optionsEl = document.querySelector(".options");
const nextBtn = document.getElementById("next-btn");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const vibeText = document.getElementById("vibe-text");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = opt.text;
    btn.addEventListener("click", () => selectOption(opt.vibe, btn));
    optionsEl.appendChild(btn);
  });
}

function selectOption(vibe, btn) {
  document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  scores[vibe]++;
}

nextBtn.addEventListener("click", () => {
  if (document.querySelector(".selected")) {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }
});

function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");

  const topVibe = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  let message = "";

  if (topVibe === "Calm Soul") {
    message = "🌿 You’re peaceful and grounded — a gentle presence who makes others feel safe.";
  } else if (topVibe === "Healing Dreamer") {
    message = "💭 You’re emotional, creative, and deep — you feel things beautifully.";
  } else if (topVibe === "Confident Glow") {
    message = "☀️ You shine with confidence and fun — people are drawn to your energy.";
  } else {
    message = "🌈 You’re growing and glowing — an open soul evolving every day.";
  }

  vibeText.innerHTML = `<strong>${topVibe}</strong><br>${message}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  for (let key in scores) scores[key] = 0;
  quiz.classList.remove("hidden");
  result.classList.add("hidden");
  loadQuestion();
});

loadQuestion();
