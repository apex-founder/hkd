// Dumb Browser - Background Service Worker
// Gerencia o estado do modo Deep Work e bloqueio de sites

const WHITELIST = [
  'docs.google.com',
  'notion.so',
  'claude.ai',
  'mail.google.com',
  'github.com',
  'localhost'
];

// Inicializa o estado quando a extensão é instalada
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    isEnabled: false,
    startTime: null
  });
});

// Verifica se uma URL está na whitelist
function isAllowed(url) {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname;

    // Permite URLs internas do Chrome
    if (url.startsWith('chrome://') || url.startsWith('chrome-extension://')) {
      return true;
    }

    // Permite páginas vazias/novas abas
    if (url === 'about:blank' || url === 'chrome://newtab/') {
      return true;
    }

    // Verifica se o hostname está na whitelist
    return WHITELIST.some(allowed => {
      return hostname === allowed || hostname.endsWith('.' + allowed);
    });
  } catch (e) {
    return true; // Em caso de erro, permite
  }
}

// Redireciona para página de bloqueio
function blockNavigation(tabId, url) {
  const blockedPage = chrome.runtime.getURL('blocked/blocked.html');
  chrome.tabs.update(tabId, { url: blockedPage });
}

// Listener para navegação
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  // Ignora frames internos
  if (details.frameId !== 0) return;

  const { isEnabled } = await chrome.storage.local.get('isEnabled');

  if (isEnabled && !isAllowed(details.url)) {
    blockNavigation(details.tabId, details.url);
  }
});

// Listener para mudanças de URL (quando usuário digita diretamente)
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.url) {
    const { isEnabled } = await chrome.storage.local.get('isEnabled');

    if (isEnabled && !isAllowed(changeInfo.url)) {
      blockNavigation(tabId, changeInfo.url);
    }
  }
});

// Listener para mensagens do popup e content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_STATE') {
    chrome.storage.local.get(['isEnabled', 'startTime'], (data) => {
      sendResponse(data);
    });
    return true; // Indica resposta assíncrona
  }

  if (message.type === 'TOGGLE_MODE') {
    chrome.storage.local.get(['isEnabled'], (data) => {
      const newState = !data.isEnabled;
      const newData = {
        isEnabled: newState,
        startTime: newState ? Date.now() : null
      };

      chrome.storage.local.set(newData, () => {
        // Notifica todos os tabs sobre a mudança
        chrome.tabs.query({}, (tabs) => {
          tabs.forEach(tab => {
            chrome.tabs.sendMessage(tab.id, {
              type: 'STATE_CHANGED',
              ...newData
            }).catch(() => {}); // Ignora erros de tabs que não têm content script
          });
        });

        sendResponse(newData);
      });
    });
    return true;
  }
});

// Quando uma nova aba é criada, verifica se precisa bloquear
chrome.tabs.onCreated.addListener(async (tab) => {
  if (tab.pendingUrl) {
    const { isEnabled } = await chrome.storage.local.get('isEnabled');

    if (isEnabled && !isAllowed(tab.pendingUrl)) {
      blockNavigation(tab.id, tab.pendingUrl);
    }
  }
});
