// Dumb Browser - Popup Script

const toggleBtn = document.getElementById('toggleBtn');
const statusText = toggleBtn.querySelector('.status-text');
const timerDisplay = document.getElementById('timerDisplay');
const timerValue = document.getElementById('timerValue');

let timerInterval = null;

// Formata o tempo em MM:SS
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Atualiza o timer
function updateTimer(startTime) {
  if (!startTime) return;

  const elapsed = Date.now() - startTime;
  timerValue.textContent = formatTime(elapsed);
}

// Atualiza a UI baseado no estado
function updateUI(isEnabled, startTime) {
  if (isEnabled) {
    toggleBtn.classList.remove('off');
    toggleBtn.classList.add('on');
    statusText.textContent = 'ON - Deep Work';
    timerDisplay.classList.remove('hidden');

    // Inicia o timer
    updateTimer(startTime);
    timerInterval = setInterval(() => updateTimer(startTime), 1000);
  } else {
    toggleBtn.classList.remove('on');
    toggleBtn.classList.add('off');
    statusText.textContent = 'OFF';
    timerDisplay.classList.add('hidden');

    // Para o timer
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }
}

// Carrega o estado inicial
chrome.runtime.sendMessage({ type: 'GET_STATE' }, (response) => {
  if (response) {
    updateUI(response.isEnabled, response.startTime);
  }
});

// Toggle do modo
toggleBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({ type: 'TOGGLE_MODE' }, (response) => {
    if (response) {
      // Limpa o timer anterior
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      updateUI(response.isEnabled, response.startTime);
    }
  });
});
