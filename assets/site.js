/* Optional progressive enhancement. All portfolio content is rendered by Jekyll. */
(() => {
  'use strict';
  // index.md defines each test case. Keep all outcomes readable without JS.
  document.querySelectorAll('[data-scenarios]').forEach(example => {
    const controls = example.querySelector('.scenario-controls');
    const buttons = [...controls.querySelectorAll('button')];
    const cases = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
    if (buttons.length < 2 || cases.some(panel => !panel || !example.contains(panel))) return;

    function show(selected) {
      buttons.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(selected === i));
        cases[i].hidden = selected !== i;
      });
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
    show(0);
    example.classList.add('enhanced');
    controls.hidden = false;
  });

  const copy = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  if (copy && copyStatus && navigator.clipboard && window.isSecureContext) {
    let timer;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(copy.dataset.email);
        copy.textContent = 'Copied';
        copyStatus.textContent = 'Email address copied to clipboard.';
      } catch (_) {
        copy.textContent = 'Use email link';
        copyStatus.textContent = 'Copy is unavailable. Use the email link or select the address.';
      }
      timer = window.setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
    });
  }
})();
