(() => {
  let installPrompt = null;
  const button = document.querySelector('[data-install-app]');
  const message = document.querySelector('[data-install-message]');
  const isInstalled = () => window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const setMessage = (text) => {
    if (message) message.textContent = text;
  };

  if (button) {
    button.hidden = true;

    if (isInstalled()) {
      setMessage('Budh India is already installed on this device.');
    }

    window.addEventListener('beforeinstallprompt', (event) => {
      if (isInstalled()) return;
      event.preventDefault();
      installPrompt = event;
      button.hidden = false;
      setMessage('Add Budh India to your home screen for quick, app-like access.');
    });

    button.addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      button.hidden = true;
      setMessage(choice.outcome === 'accepted'
        ? 'Thanks for installing Budh India!'
        : 'No problem — you can keep using Budh India in your browser.');
    });

    window.addEventListener('appinstalled', () => {
      installPrompt = null;
      button.hidden = true;
      setMessage('Budh India is installed and ready to use.');
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch((error) => {
        console.error('BUDH service worker registration failed:', error);
      });
    }, { once: true });
  }
})();
