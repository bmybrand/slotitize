let timer = 0;

/** A short message at the bottom of the page, with an Undo button when the change can be taken back. */
export const toast = (message: string, undo?: () => void) => {
  const host = document.querySelector('.toasts');
  if (!host) return;
  const box = document.createElement('div');
  box.append(Object.assign(document.createElement('span'), { textContent: message }));
  if (undo) {
    const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Undo' });
    button.addEventListener('click', () => { host.replaceChildren(); undo(); });
    box.append(button);
  }
  host.replaceChildren(box);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => host.replaceChildren(), 8000);
};
