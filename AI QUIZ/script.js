let quizQuestions = [];
let currentQuestionIdx = 0;
let selectedAnswers = [];

function handleFormSubmit(e) {
  e.preventDefault();
  generateAIQuiz();
}

async function generateAIQuiz() {
  const subject = document.getElementById('subject').value.trim();
  const topic = document.getElementById('topic').value.trim();
  const difficulty = document.getElementById('difficulty').value;
  const numQuestions = document.getElementById('num-questions').value;

  toggleScreen('loading-screen');

  const WORKER_URL = 'https://quiz-api-proxy.adan-mudassar07.workers.dev';

  const promptText = `You are a quiz generator API. Generate a quiz on subject "${subject}" and topic "${topic}".
Difficulty Level: ${difficulty}. Total Questions: ${numQuestions}.
Return strictly a valid JSON array of objects without markdown formatting or introductory text.
JSON Structure:
[
  {
    "question": "Question string",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "answer": "Exact string of the correct option"
  }
]`;

  try {
    const response = await fetch(WORKER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: promptText }]
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const responseData = await response.json();

    if (!responseData.choices || !responseData.choices[0] || !responseData.choices[0].message) {
      if (responseData.error) {
        throw new Error(responseData.error.message || JSON.stringify(responseData.error));
      }
      throw new Error('Invalid response structure received from AI service.');
    }

    let rawContent = responseData.choices[0].message.content.trim();

    if (rawContent.startsWith('```')) {
      rawContent = rawContent.replace(/```json|```/g, '').trim();
    }

    quizQuestions = JSON.parse(rawContent);
    currentQuestionIdx = 0;
    selectedAnswers = [];

    toggleScreen('quiz-screen');
    renderCurrentQuestion();

  } catch (err) {
    alert('Quiz Generation Failed: ' + err.message);
    toggleScreen('config-screen');
  }
}

function renderCurrentQuestion() {
  const currentQ = quizQuestions[currentQuestionIdx];

  document.getElementById('progress-text').innerText = `Question ${currentQuestionIdx + 1} of ${quizQuestions.length}`;
  document.getElementById('question-text').innerText = currentQ.question;

  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  currentQ.options.forEach(optionText => {
    const optionBtn = document.createElement('button');
    optionBtn.className = 'option-card';
    optionBtn.innerHTML = `<span>${optionText}</span> <span style="opacity:0.6;">➔</span>`;
    optionBtn.onclick = () => handleOptionSelect(optionText);
    optionsContainer.appendChild(optionBtn);
  });
}

function handleOptionSelect(chosenOption) {
  selectedAnswers.push(chosenOption);
  currentQuestionIdx++;

  if (currentQuestionIdx < quizQuestions.length) {
    renderCurrentQuestion();
  } else {
    renderResultsView();
  }
}

function renderResultsView() {
  toggleScreen('result-screen');

  let totalScore = 0;
  const reviewContainer = document.getElementById('review-container');
  reviewContainer.innerHTML = '';

  quizQuestions.forEach((q, idx) => {
    const userChoice = selectedAnswers[idx];
    const isCorrect = userChoice === q.answer;
    if (isCorrect) totalScore++;

    const reviewCard = document.createElement('div');
    reviewCard.className = `review-card ${isCorrect ? 'correct' : 'incorrect'}`;
    reviewCard.innerHTML = `
      <div class="review-q">Q${idx + 1}: ${q.question}</div>
      <div class="ans-detail">Your Answer: <span class="${isCorrect ? 'text-success' : 'text-error'}">${userChoice}</span></div>
      ${!isCorrect ? `<div class="ans-detail">Correct Answer: <span class="text-success">${q.answer}</span></div>` : ''}
    `;
    reviewContainer.appendChild(reviewCard);
  });

  document.getElementById('score-text').innerText = `${totalScore} / ${quizQuestions.length}`;
}

function toggleScreen(screenIdToShow) {
  const screens = ['config-screen', 'loading-screen', 'quiz-screen', 'result-screen'];
  screens.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === screenIdToShow) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });
}

function resetQuiz() {
  toggleScreen('config-screen');
}