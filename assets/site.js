/* Optional progressive enhancement. All portfolio content is rendered by Jekyll. */
(() => {
  'use strict';
  const demo = document.getElementById('filter-demo');
  if (demo) {
    const buttons = [...demo.querySelectorAll('[data-skill]')];
    const rows = [...demo.querySelectorAll('[data-sample-skills]')];
    const controls = document.getElementById('filter-controls');
    const status = document.getElementById('filter-status');
    const query = document.getElementById('filter-query');
    const empty = document.getElementById('filter-empty');
    const reset = document.getElementById('filter-reset');
    let samples;
    try {
      samples = rows.map(row => {
        const skills = JSON.parse(row.dataset.sampleSkills);
        if (!Array.isArray(skills) || skills.some(skill => typeof skill !== 'string')) throw new Error('Invalid skills');
        return { row, skills };
      });
    } catch (_) { samples = null; }
    if (samples && buttons.length && controls && status && query && empty && reset) {
      const initial = buttons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.skill);
      const selected = new Set(initial);
      const render = () => {
        let matches = 0;
        samples.forEach(({ row, skills }) => {
          const visible = skills.some(skill => selected.has(skill));
          row.hidden = !visible;
          if (visible) matches++;
        });
        buttons.forEach(button => button.setAttribute('aria-pressed', String(selected.has(button.dataset.skill))));
        const values = buttons.map(button => button.dataset.skill).filter(skill => selected.has(skill));
        query.textContent = `{ skills: { $in: ${JSON.stringify(values)} } }`;
        status.textContent = `${matches} of ${samples.length} sample listings match${values.length ? ` ${values.join(' or ')}` : ''}.`;
        empty.hidden = matches > 0;
        empty.textContent = values.length ? 'No sample listings match the selected skills.' : 'Choose at least one skill to see matching listings.';
      };
      buttons.forEach(button => button.addEventListener('click', () => {
        const skill = button.dataset.skill;
        if (selected.has(skill)) selected.delete(skill); else selected.add(skill);
        render();
      }));
      reset.addEventListener('click', () => { selected.clear(); initial.forEach(skill => selected.add(skill)); render(); });
      controls.hidden = false;
      render();
    }
  }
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
