// Вставь сюда свою ссылку с сайта Formspree
const FORMSPREE_URL = "https://formspree.io/f/xwleonjr";

const heartsContainer = document.getElementById('heartsContainer');

// Функция создания плавающих элементов (Сердечко + Sabina)
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('floating-heart');
  
  // Надпись "Sabina" с каллиграфическим шрифтом
  heart.innerHTML = `💖 <span class="name">Sabina</span>`;

  const startLeft = Math.random() * 95;
  const duration = 7 + Math.random() * 5; // Полет 7-12 секунд
  const fontSize = 16 + Math.random() * 12;

  heart.style.left = startLeft + 'vw';
  heart.style.animationDuration = duration + 's';
  heart.style.fontSize = fontSize + 'px';

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(createHeart, 400);

// База вопросов
const questions = [
  {
    text: "1) Будешь ли ты носить короткие вещи?",
    answers: [
      { text: "Да", runaway: true },
      { text: "Нет", correct: true }
    ]
  },
  {
    text: "2) Нужно ли мне сжечь твои короткие вещи?",
    answers: [
      { text: "Да", correct: true },
      { text: "Нет", runaway: true }
    ]
  },
  {
    text: "3) Любишь ли ты меня?",
    answers: [
      { text: "Да", correct: true },
      { text: "Ненавижу", redAlert: true }
    ]
  },
  {
    text: "4) Пойдешь ли ты на свидание со мной в свободный день?",
    answers: [
      { text: "Конечно любимый", finalYes: true },
      { text: "Нет", finalNo: true }
    ]
  }
];

let currentQuestion = 0;

const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const questionContainer = document.getElementById('questionContainer');
const finalContainer = document.getElementById('finalContainer');
const catImg = document.getElementById('catImg');
const finalMessage = document.getElementById('finalMessage');
const reasonForm = document.getElementById('reasonForm');

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.innerText = q.text;
  optionsContainer.innerHTML = '';

  q.answers.forEach((answer) => {
    const btn = document.createElement('button');
    btn.classList.add('btn');
    btn.innerText = answer.text;

    if (answer.runaway) {
      const makeRunaway = (e) => {
        e.preventDefault();
        
        if (!btn.classList.contains('btn-runaway-active')) {
          const rect = btn.getBoundingClientRect();
          const cardRect = document.getElementById('quizCard').getBoundingClientRect();
          
          btn.style.left = `${rect.left - cardRect.left}px`;
          btn.style.top = `${rect.top - cardRect.top}px`;
          btn.classList.add('btn-runaway-active');
        }

        const card = document.getElementById('quizCard');
        const cardRect = card.getBoundingClientRect();

        const padding = 25;
        const maxX = cardRect.width - btn.offsetWidth - padding;
        const maxY = cardRect.height - btn.offsetHeight - padding;

        const randomX = Math.max(padding, Math.random() * maxX);
        const randomY = Math.max(padding, Math.random() * maxY);

        btn.style.left = `${randomX}px`;
        btn.style.top = `${randomY}px`;
      };

      btn.addEventListener('mouseenter', makeRunaway);
      btn.addEventListener('click', makeRunaway);
      btn.addEventListener('touchstart', makeRunaway);
    } 
    else if (answer.redAlert) {
      btn.addEventListener('click', () => {
        document.body.classList.add('red-alert');
        setTimeout(() => {
          document.body.classList.remove('red-alert');
          currentQuestion = 0;
          loadQuestion();
        }, 1200);
      });
    } 
    else if (answer.correct) {
      btn.addEventListener('click', () => {
        currentQuestion++;
        loadQuestion();
      });
    } 
    else if (answer.finalYes) {
      btn.addEventListener('click', () => showFinal(true));
    } 
    else if (answer.finalNo) {
      btn.addEventListener('click', () => showFinal(false));
    }

    optionsContainer.appendChild(btn);
  });
}

function showFinal(isYes) {
  questionContainer.classList.add('hidden');
  finalContainer.classList.remove('hidden');

  if (isYes) {
    // Радостный котик (Tenor CDN)
    catImg.src = "https://media.tenor.com/gU8fR9_38hUAAAAC/cat-happy.gif";
    finalMessage.innerText = "Я очень рад любимая, уже соскучился по тебе и думаю мы скоро увидимся, люблю тебя моя родная💋❤️";
  } else {
    // Грустный плачущий котик (Tenor CDN)
    catImg.src = "https://media.tenor.com/0uB0mN3G3pAAAAAC/crying-cat-sad-cat.gif";
    finalMessage.innerText = "Почему? 🥺";
    reasonForm.classList.remove('hidden');
  }
}

reasonForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = document.getElementById('reasonText').value;

  if (FORMSPREE_URL.includes("XXXXX")) {
    alert("Укажи реальную ссылку из Formspree в script.js!");
    return;
  }

  await fetch(FORMSPREE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reason: text })
  });

  finalMessage.innerText = "Ответ отправлен... Всё равно тебя люблю! ❤️";
  reasonForm.classList.add('hidden');
});

loadQuestion();