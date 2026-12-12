const questions = [
  {
    topic: 'Account security',
    prompt: 'How do people at your business protect their work accounts?',
    improvement: 'Turn on multi-factor authentication (MFA), starting with email and administrator accounts.',
    answers: [
      { label: 'MFA is enabled on important accounts, and each person has their own login.', score: 2 },
      { label: 'We use unique passwords, but MFA is not enabled everywhere.', score: 1 },
      { label: 'We sometimes share accounts or reuse passwords, and MFA is rarely used.', score: 0 }
    ]
  },
  {
    topic: 'Software updates',
    prompt: 'How are computers, phones, and business software kept up to date?',
    improvement: 'Enable automatic updates and set a regular process for checking devices that miss them.',
    answers: [
      { label: 'Updates install automatically or are checked on a regular schedule.', score: 2 },
      { label: 'Someone updates devices when they remember or when prompted.', score: 1 },
      { label: 'We do not have a regular update routine.', score: 0 }
    ]
  },
  {
    topic: 'Device protection',
    prompt: 'What protection is in place on devices used for work?',
    improvement: 'Enable built-in or managed security protection on every device used for work.',
    answers: [
      { label: 'All work devices have active security protection and a way to locate or erase lost devices.', score: 2 },
      { label: 'Most devices have basic security tools, but coverage is not checked.', score: 1 },
      { label: 'We are not sure which devices are protected.', score: 0 }
    ]
  },
  {
    topic: 'Backups',
    prompt: 'How do you protect important business files if they are lost or encrypted?',
    improvement: 'Set up automatic backups that are separate from everyday accounts, then test restoring a file.',
    answers: [
      { label: 'Important data is backed up automatically, and we have tested restoring it.', score: 2 },
      { label: 'We back up some files, but have not tested whether recovery works.', score: 1 },
      { label: 'We do not have a reliable backup routine.', score: 0 }
    ]
  },
  {
    topic: 'Email safety',
    prompt: 'What helps your team spot suspicious messages and payment requests?',
    improvement: 'Agree on a simple way to verify unusual payment or account-change requests using a known contact method.',
    answers: [
      { label: 'People know how to report suspicious messages, and unusual requests are verified separately.', score: 2 },
      { label: 'We remind people to be careful, but do not have a clear reporting or verification process.', score: 1 },
      { label: 'We have not discussed how to handle suspicious messages or requests.', score: 0 }
    ]
  },
  {
    topic: 'Access control',
    prompt: 'How do you manage access to business accounts and files?',
    improvement: 'Give each person their own account, limit access to what they need, and remove access when roles change.',
    answers: [
      { label: 'Access is limited by role, reviewed periodically, and removed when no longer needed.', score: 2 },
      { label: 'People generally have individual accounts, but access is rarely reviewed.', score: 1 },
      { label: 'We share logins or are unsure who can access important accounts.', score: 0 }
    ]
  },
  {
    topic: 'Incident readiness',
    prompt: 'If a device or account were compromised, would your team know what to do?',
    improvement: 'Write down who to contact and the first steps for reporting, containing, and recovering from an incident.',
    answers: [
      { label: 'We have a response plan, named contacts, and know how to report an incident.', score: 2 },
      { label: 'We know who might help, but have not written down or practised a response.', score: 1 },
      { label: 'We have not agreed what to do if an incident happens.', score: 0 }
    ]
  },
  {
    topic: 'Team awareness',
    prompt: 'How does your team learn about everyday cyber risks?',
    improvement: 'Give everyone brief, regular guidance on phishing, safe file sharing, and reporting concerns.',
    answers: [
      { label: 'Everyone gets regular, practical guidance and knows how to raise a concern.', score: 2 },
      { label: 'Guidance is provided occasionally or only when an issue occurs.', score: 1 },
      { label: 'We do not provide cybersecurity guidance to the team.', score: 0 }
    ]
  }
];

const answers = new Array(questions.length).fill(null);
let currentQuestion = 0;

const form = document.querySelector('#question-form');
const questionContent = document.querySelector('#question-content');
const questionCount = document.querySelector('#question-count');
const progressPercent = document.querySelector('#progress-percent');
const progressTrack = document.querySelector('[role="progressbar"]');
const progressValue = document.querySelector('#progress-value');
const errorMessage = document.querySelector('#form-error');
const backButton = document.querySelector('#back-button');
const nextButton = document.querySelector('#next-button');
const quizPanel = document.querySelector('#quiz-panel');
const resultsPanel = document.querySelector('#results-panel');

function renderQuestion() {
  const question = questions[currentQuestion];
  const percent = Math.round(((currentQuestion + 1) / questions.length) * 100);
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressPercent.textContent = `${percent}%`;
  progressTrack.setAttribute('aria-valuenow', String(currentQuestion + 1));
  progressValue.style.width = `${percent}%`;
  backButton.disabled = currentQuestion === 0;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'See my result <span aria-hidden="true">→</span>'
    : 'Next question <span aria-hidden="true">→</span>';
  errorMessage.textContent = '';

  const fieldset = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = question.prompt;
  fieldset.append(legend);

  const answerList = document.createElement('div');
  answerList.className = 'answer-list';
  question.answers.forEach((answer, answerIndex) => {
    const label = document.createElement('label');
    label.className = 'answer-option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question-${currentQuestion}`;
    input.value = String(answerIndex);
    input.checked = answers[currentQuestion] === answerIndex;
    const text = document.createElement('span');
    text.textContent = answer.label;
    label.append(input, text);
    answerList.append(label);
  });
  fieldset.append(answerList);
  questionContent.replaceChildren(fieldset);
}

function showResults() {
  const total = answers.reduce((sum, answerIndex, questionIndex) => {
    return sum + questions[questionIndex].answers[answerIndex].score;
  }, 0);
  const percentage = Math.round((total / (questions.length * 2)) * 100);
  const levels = [
    { max: 34, label: 'Needs attention', className: 'rating-critical', copy: 'Your answers suggest a few important security basics may need attention. Start with the recommendations below, one step at a time.' },
    { max: 54, label: 'Building foundations', className: 'rating-high', copy: 'Some useful protections are in place, but there are gaps worth addressing. Focus on the recommendations below.' },
    { max: 74, label: 'Making progress', className: 'rating-moderate', copy: 'You have some good practices in place. A few focused improvements could make your approach more consistent.' },
    { max: 89, label: 'Strong foundations', className: 'rating-good', copy: 'Your answers show a solid set of everyday security practices. Keep reviewing them as your business changes.' },
    { max: 100, label: 'Well prepared', className: 'rating-excellent', copy: 'Your answers indicate consistent security habits across these areas. Keep testing and reviewing your practices.' }
  ];
  const level = levels.find(item => percentage <= item.max);
  const ratingLabel = document.querySelector('#rating-label');
  ratingLabel.textContent = level.label;
  ratingLabel.className = `rating-label ${level.className}`;
  document.querySelector('#score-number').textContent = `${percentage}%`;
  document.querySelector('#results-copy').textContent = level.copy;

  const recommendations = questions
    .map((question, index) => ({ ...question, score: question.answers[answers[index]].score }))
    .filter(question => question.score < 2)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
  const list = document.querySelector('#recommendation-list');
  list.replaceChildren();
  if (recommendations.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'Keep reviewing your account security, backups, updates, and response plans as your business changes.';
    list.append(item);
  } else {
    recommendations.forEach(recommendation => {
      const item = document.createElement('li');
      item.textContent = `${recommendation.topic}: ${recommendation.improvement}`;
      list.append(item);
    });
  }
  quizPanel.hidden = true;
  resultsPanel.hidden = false;
  document.querySelector('#results-title').focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const selected = form.querySelector('input:checked');
  if (!selected) {
    errorMessage.textContent = 'Choose an answer to continue.';
    return;
  }
  answers[currentQuestion] = Number(selected.value);
  if (currentQuestion === questions.length - 1) {
    showResults();
    return;
  }
  currentQuestion += 1;
  renderQuestion();
});

backButton.addEventListener('click', () => {
  if (currentQuestion > 0) {
    const selected = form.querySelector('input:checked');
    if (selected) answers[currentQuestion] = Number(selected.value);
    currentQuestion -= 1;
    renderQuestion();
  }
});

document.querySelector('#restart-button').addEventListener('click', () => {
  answers.fill(null);
  currentQuestion = 0;
  resultsPanel.hidden = true;
  quizPanel.hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

renderQuestion();
