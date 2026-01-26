// Dumb Browser - Floating Timer Content Script

(function() {
  let timerContainer = null;
  let timerInterval = null;
  let startTime = null;

  // Formata o tempo em MM:SS
  function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // Cria o elemento do timer
  function createTimerElement() {
    if (timerContainer) return;

    timerContainer = document.createElement('div');
    timerContainer.id = 'dumb-browser-timer';
    timerContainer.innerHTML = `
      <span class="dumb-browser-label">Deep Work</span>
      <span class="dumb-browser-time">00:00</span>
    `;

    document.body.appendChild(timerContainer);
  }

  // Remove o timer
  function removeTimer() {
    if (timerContainer) {
      timerContainer.remove();
      timerContainer = null;
    }
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // Atualiza o timer
  function updateTimer() {
    if (!timerContainer || !startTime) return;

    const timeElement = timerContainer.querySelector('.dumb-browser-time');
    if (timeElement) {
      const elapsed = Date.now() - startTime;
      timeElement.textContent = formatTime(elapsed);
    }
  }

  // Mostra o timer
  function showTimer(time) {
    startTime = time;
    createTimerElement();
    updateTimer();

    if (timerInterval) {
      clearInterval(timerInterval);
    }
    timerInterval = setInterval(updateTimer, 1000);
  }

  // Esconde o timer
  function hideTimer() {
    removeTimer();
    startTime = null;
  }

  // Listener para mensagens do background
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'STATE_CHANGED') {
      if (message.isEnabled && message.startTime) {
        showTimer(message.startTime);
      } else {
        hideTimer();
      }
    }
  });

  // Verifica o estado inicial
  chrome.runtime.sendMessage({ type: 'GET_STATE' }, (response) => {
    if (chrome.runtime.lastError) {
      // Extension context invalidated, ignore
      return;
    }
    if (response && response.isEnabled && response.startTime) {
      showTimer(response.startTime);
    }
  });
})();
