/* ============================================================
   CET138 ePortfolio — JavaScript
   main.js
   ============================================================ */


/* ----- SCROLL FADE-IN ANIMATION ----- */

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));


/* ----- COUNTER DEMO ----- */

let count = 0;

function updateCounter(delta, reset) {
  if (reset) {
    count = 0;
  } else {
    count += delta;
  }

  const el = document.getElementById('counter-num');
  el.textContent = count;
  el.style.color = count < 0 ? '#e05454' : '#1a1a1a';

  // little bounce effect on update
  el.style.transform = 'scale(1.12)';
  setTimeout(() => el.style.transform = 'scale(1)', 110);
}


/* ----- RGB COLOR MIXER DEMO ----- */

function updateColor() {
  const r = document.getElementById('r-slider').value;
  const g = document.getElementById('g-slider').value;
  const b = document.getElementById('b-slider').value;

  // update the displayed numbers
  document.getElementById('r-val').textContent = r;
  document.getElementById('g-val').textContent = g;
  document.getElementById('b-val').textContent = b;

  // convert to hex for display
  const hex = '#' + [r, g, b]
    .map(v => (+v).toString(16).padStart(2, '0'))
    .join('');

  const preview = document.getElementById('color-preview');
  preview.style.background = `rgb(${r}, ${g}, ${b})`;
  preview.textContent = `rgb(${r}, ${g}, ${b})  /  ${hex}`;

  // swap text colour based on brightness so it stays readable
  const brightness = (+r * 299 + +g * 587 + +b * 114) / 1000;
  preview.style.color = brightness > 128 ? '#111' : '#fff';
}


/* ----- TO-DO LIST DEMO ----- */

function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();

  if (!text) return;

  const li = document.createElement('li');
  li.className = 'todo-item';
  li.onclick = function () { toggleTodo(this); };
  li.innerHTML = `
    <div class="todo-check"></div>
    <span class="todo-txt">${text}</span>
    <button class="todo-x" onclick="delTodo(event, this)">×</button>
  `;

  document.getElementById('todo-list').prepend(li);
  input.value = '';
}

function toggleTodo(li) {
  li.classList.toggle('done');
  li.querySelector('.todo-check').textContent =
    li.classList.contains('done') ? '✓' : '';
}

function delTodo(event, btn) {
  event.stopPropagation(); // don't fire the toggle as well
  btn.closest('.todo-item').remove();
}


/* ----- CALCULATOR DEMO ----- */

let calcValue = '0';
let calcJustEvaluated = false;

function calcRender() {
  document.getElementById('calc-screen').textContent = calcValue;
}

function calcNum(digit) {
  // if we just pressed "=" and now type a number, start fresh
  if (calcJustEvaluated) {
    calcValue = '0';
    calcJustEvaluated = false;
  }

  // don't let the screen fill up with leading zeros
  if (calcValue === '0' && digit !== '.') {
    calcValue = digit;
  } else {
    calcValue += digit;
  }

  calcRender();
}

function calcOp(symbol) {
  calcJustEvaluated = false;

  // stop someone stacking two operators in a row, e.g. "5+-"
  const lastChar = calcValue.slice(-1);
  if ('+-*/'.includes(lastChar)) {
    calcValue = calcValue.slice(0, -1) + symbol;
  } else {
    calcValue += symbol;
  }

  calcRender();
}

function calcBackspace() {
  calcValue = calcValue.length > 1 ? calcValue.slice(0, -1) : '0';
  calcRender();
}

function calcClear() {
  calcValue = '0';
  calcJustEvaluated = false;
  calcRender();
}

function calcEquals() {
  try {
    // eval() works fine here because the screen only ever holds numbers
    // and + - * / . characters that I've typed in myself
    const result = eval(calcValue);
    calcValue = String(result);
  } catch (err) {
    calcValue = 'Error';
  }

  calcJustEvaluated = true;
  calcRender();
}


/* ----- QUIZ DEMO ----- */

const questions = [
  {
    q: "Which HTML tag defines the main navigation of a page?",
    opts: ["<div>", "<nav>", "<menu>", "<header>"],
    ans: 1,
    exp: "Correct! <nav> is a semantic HTML5 element specifically for navigation links."
  },
  {
    q: "Which CSS property creates space between content and the border?",
    opts: ["margin", "spacing", "padding", "border-gap"],
    ans: 2,
    exp: "Correct! padding is the space inside the element, between the content and the border."
  },
  {
    q: "What Bootstrap class makes a column take up half a medium screen?",
    opts: ["col-md-6", "col-half", "col-50", "col-md-half"],
    ans: 0,
    exp: "Correct! Bootstrap's 12-column grid: col-md-6 = 6/12 = 50% width."
  },
  {
    q: "Which JavaScript method selects the first matching element?",
    opts: ["getElementById()", "querySelector()", "getElement()", "findElement()"],
    ans: 1,
    exp: "Correct! querySelector() accepts any CSS selector and returns the first match."
  },
  {
    q: "In full stack development, what does the back end mainly handle?",
    opts: ["Animations", "Fonts & colours", "Server logic & data", "HTML structure"],
    ans: 2,
    exp: "Correct! The back end manages business logic, database queries, and API responses."
  }
];

let qIdx = 0;
let score = 0;
let answered = false;

function renderQ() {
  const container = document.getElementById('quiz-container');

  // show final score screen
  if (qIdx >= questions.length) {
    const msg = score === questions.length
      ? '🎉 Perfect!'
      : score >= 3
        ? 'Good work!'
        : 'Keep practising!';

    container.innerHTML = `
      <div class="quiz-score">${score}/${questions.length}</div>
      <p style="text-align:center; color:#888; font-size:13px; margin-bottom:12px;">${msg}</p>
      <button class="quiz-next" style="display:block; margin:0 auto;" onclick="restartQ()">Try again</button>
    `;
    return;
  }

  const q = questions[qIdx];
  container.innerHTML = `
    <div class="quiz-q">Q${qIdx + 1}/${questions.length}: ${q.q}</div>
    <div class="quiz-opts">
      ${q.opts.map((o, i) => `<button class="quiz-opt" onclick="answerQ(${i})">${o}</button>`).join('')}
    </div>
    <div class="quiz-fb" id="quiz-fb"></div>
    <button class="quiz-next" id="qnext" onclick="nextQ()">Next →</button>
  `;

  answered = false;
}

function answerQ(i) {
  if (answered) return;
  answered = true;

  const q = questions[qIdx];
  const buttons = document.querySelectorAll('.quiz-opt');

  buttons[i].classList.add(i === q.ans ? 'correct' : 'wrong');
  buttons[q.ans].classList.add('correct');
  buttons.forEach(b => b.disabled = true);

  if (i === q.ans) score++;

  document.getElementById('quiz-fb').textContent =
    i === q.ans ? q.exp : `✗ Incorrect. ${q.exp}`;

  document.getElementById('qnext').style.display = 'block';
}

function nextQ() {
  qIdx++;
  renderQ();
}

function restartQ() {
  qIdx = 0;
  score = 0;
  renderQ();
}

// kick off the quiz on page load
renderQ();
