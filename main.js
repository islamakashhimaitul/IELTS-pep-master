
// Theme toggle
const themeToggleBtn = document.getElementById('themeToggle');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('ielts-theme');

function applyTheme(theme) {
  if (!document.body) return;
  document.body.setAttribute('data-theme', theme);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = theme === 'light' ? '🌞' : '🌙';
  }
  localStorage.setItem('ielts-theme', theme);
}

applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme') || 'light';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });
}

// Helper for nav "Start Practicing" buttons: send user to Listening page
function goToListening() {
  window.location.href = 'listening.html';
}

// Generic feedback helper
function setFeedback(id, message, status) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.classList.remove('ok', 'error');
  if (status) el.classList.add(status);
}

// LISTENING
function checkListeningAnswer() {
  const input = document.getElementById('listening-answer');
  if (!input) return;
  const value = (input.value || '').trim().toLowerCase();
  if (!value) {
    setFeedback('listening-feedback', 'Please type your answer first.', 'error');
    return;
  }
  const correctKeywords = ['main reception', 'reception desk', 'main reception desk'];
  const isCorrect = correctKeywords.some((kw) => value.includes(kw));
  if (isCorrect) {
    setFeedback('listening-feedback', 'Correct! Students meet at the main reception desk.', 'ok');
  } else {
    setFeedback('listening-feedback', 'Not quite. Check the note again – where do they meet?', 'error');
  }
}

// READING
function checkReadingMCQ() {
  const choices = document.querySelectorAll('input[name="reading-mcq"]');
  let selected = null;
  choices.forEach((c) => {
    if (c.checked) selected = c.value;
  });
  if (!selected) {
    setFeedback('reading-feedback', 'Please choose an answer (A, B or C).', 'error');
    return;
  }
  if (selected === 'B') {
    setFeedback('reading-feedback', 'Correct. The paragraph explains that short sessions with breaks help concentration.', 'ok');
  } else {
    setFeedback('reading-feedback', 'Not correct. Focus on the main idea, not small details.', 'error');
  }
}

// WRITING TASK 1
function checkWT1Answer() {
  const textarea = document.getElementById('wt1-answer');
  if (!textarea) return;
  const text = (textarea.value || '').trim();
  if (!text) {
    setFeedback('wt1-feedback', 'Write 2–3 sentences describing the chart first.', 'error');
    return;
  }
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (wordCount < 40) {
    setFeedback('wt1-feedback', 'Your answer is a bit short. Aim for at least 40–60 words.', 'error');
    return;
  }
  const hasCompare = /more than|higher|lower|compared|whereas|while/i.test(text);
  if (hasCompare) {
    setFeedback('wt1-feedback', 'Good! You describe the data and make comparisons. Now focus on accuracy and clarity.', 'ok');
  } else {
    setFeedback('wt1-feedback', 'Try to compare the numbers (e.g., Science has more students than Art).', 'error');
  }
}

// WRITING TASK 2
function updateWordCount() {
  const textarea = document.getElementById('wt2-answer');
  const counter = document.getElementById('wt2-count');
  if (!textarea || !counter) return;
  const text = (textarea.value || '').trim();
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  counter.textContent = wordCount;
}

function checkWT2Answer() {
  const textarea = document.getElementById('wt2-answer');
  if (!textarea) return;
  const text = (textarea.value || '').trim();
  if (!text) {
    setFeedback('wt2-feedback', 'Write your essay first – aim for at least 250 words.', 'error');
    return;
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 250) {
    setFeedback('wt2-feedback', `Your essay is about ${words} words. Try to reach at least 250.`, 'error');
    return;
  }
  const hasParagraphs = /(\n\n|\r\n\r\n)/.test(text);
  if (hasParagraphs) {
    setFeedback('wt2-feedback', 'Good length and paragraphing. Now focus on ideas, grammar, and vocabulary.', 'ok');
  } else {
    setFeedback('wt2-feedback', 'Try to separate your essay into clear paragraphs with blank lines.', 'error');
  }
}

// SPEAKING
function checkSpeakingNotes() {
  const textarea = document.getElementById('speaking-notes');
  if (!textarea) return;
  const text = (textarea.value || '').trim();
  if (!text) {
    setFeedback('speaking-feedback', 'Write a few bullet points or key words for your answer.', 'error');
    return;
  }
  const hasWhy = /why|because|enjoy|like/i.test(text);
  const hasTime = /when|ago|last|recently|years?/i.test(text);
  if (hasWhy && hasTime) {
    setFeedback('speaking-feedback', 'Nice! Your notes include time and reasons – now practise speaking for 2 minutes.', 'ok');
  } else {
    setFeedback('speaking-feedback', 'Add notes about when you read it and why you enjoyed it.', 'error');
  }
}

// VOCABULARY
function checkVocabMCQ() {
  const choices = document.querySelectorAll('input[name="vocab-mcq"]');
  let selected = null;
  choices.forEach((c) => {
    if (c.checked) selected = c.value;
  });
  if (!selected) {
    setFeedback('vocab-mcq-feedback', 'Please choose an answer first.', 'error');
    return;
  }
  if (selected === 'B') {
    setFeedback('vocab-mcq-feedback', 'Correct. "Vital" is a strong synonym for "important" in formal writing.', 'ok');
  } else {
    setFeedback('vocab-mcq-feedback', 'Not quite. In formal writing, "vital" is a better synonym than "big" or "nice".', 'error');
  }
}

function checkVocabSentence() {
  const textarea = document.getElementById('vocab-sentence');
  if (!textarea) return;
  const text = (textarea.value || '').trim();
  if (!text) {
    setFeedback('vocab-feedback', 'Write a sentence using "renewable energy" first.', 'error');
    return;
  }
  const hasPhrase = /renewable energy/i.test(text);
  if (hasPhrase && /\./.test(text)) {
    setFeedback('vocab-feedback', 'Great! Your sentence uses the phrase correctly. Now check grammar and word order.', 'ok');
  } else if (hasPhrase) {
    setFeedback('vocab-feedback', 'Good use of the phrase. Add a full stop and check basic punctuation.', 'error');
  } else {
    setFeedback('vocab-feedback', 'Make sure you include the exact phrase "renewable energy" in your sentence.', 'error');
  }
}

// EXAM TIMERS
const timers = {};

function startTimer(name, minutes) {
  const totalSeconds = minutes * 60;
  if (timers[name]) {
    clearInterval(timers[name]);
  }
  let remaining = totalSeconds;
  const display = document.getElementById(`timer-${name}`);
  if (!display) return;

  function update() {
    const mins = Math.floor(remaining / 60).toString().padStart(2, '0');
    const secs = (remaining % 60).toString().padStart(2, '0');
    display.textContent = `${mins}:${secs}`;
    if (remaining <= 0) {
      clearInterval(timers[name]);
      display.textContent = '00:00';
      alert(`${name.charAt(0).toUpperCase() + name.slice(1)} time is over!`);
    }
    remaining--;
  }

  update();
  timers[name] = setInterval(update, 1000);
}

// CONTACT FORM (demo)
function handleContactSubmit(event) {
  event.preventDefault();
  setFeedback('contact-feedback', 'Thank you! This demo form does not send real messages.', 'ok');
  event.target.reset();
}

// AI FEEDBACK PLACEHOLDER (Google Cloud Function)
// IMPORTANT: replace with your own backend URL. Do NOT put API keys in this file.
const FEEDBACK_API_URL = 'YOUR_CLOUD_FUNCTION_URL';

async function handleAIFeedback(inputId, taskType, feedbackId) {
  const inputEl = document.getElementById(inputId);
  if (!inputEl) return;
  const text = (inputEl.value || '').trim();
  if (!text) {
    setFeedback(feedbackId, 'Please write your answer first.', 'error');
    return;
  }

  setFeedback(feedbackId, 'Sending your answer to the AI feedback service…', '');

  // Uncomment after deploying your backend:
  /*
  try {
    const response = await fetch(FEEDBACK_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        answerText: text,
        taskType: taskType
      })
    });
    const data = await response.json();
    setFeedback(feedbackId, data.feedback || 'AI feedback received. Check your backend response format.', 'ok');
  } catch (error) {
    console.error(error);
    setFeedback(feedbackId, 'Could not reach the AI feedback service. Check your backend URL and try again.', 'error');
  }
  */

  // Front-end demo only:
  setTimeout(() => {
    setFeedback(feedbackId, 'Demo: connect FEEDBACK_API_URL to your Google Cloud Function to see real AI feedback here.', 'ok');
  }, 700);
}
