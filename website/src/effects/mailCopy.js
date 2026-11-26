import { ui } from '../data.js';

// Clicking an email link opens the visitor's mail app (mailto:). Many computers have no
// mail app set up, so the click also copies the address and shows a short confirmation.
export function enableEmailCopy() {
  let toast, timer;
  const show = (text) => {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="mailto:"]');
    if (!a) return;
    const address = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    const done = () => show(`${ui.emailCopied} ${address}`);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(address).then(done, () => show(address));
    else show(address);
  });
}
