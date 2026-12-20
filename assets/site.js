/* Progressive enhancement only. All portfolio content works without JavaScript. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const exploreBar = document.getElementById('explorer');
  const count = document.getElementById('explore-count');
  const visited = new Set();
  const sections = [...document.querySelectorAll('[data-explore]')];
  if ('IntersectionObserver' in window && exploreBar && count) {
    exploreBar.hidden = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.dataset.explore;
        if (visited.has(id)) continue;
        visited.add(id);
        const marker = document.querySelector(`[data-marker="${id}"]`);
        if (marker) {
          marker.classList.add('visited');
          marker.querySelector('a').setAttribute('aria-label', `${id.charAt(0).toUpperCase() + id.slice(1)}, explored`);
        }
        count.textContent = visited.size === sections.length ? 'All 4 explored. Hello again!' : `${visited.size} / ${sections.length} explored`;
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  const run = document.getElementById('run-demo');
  const code = document.getElementById('response-code');
  const state = document.getElementById('response-state');
  const status = document.getElementById('demo-status');
  const nodes = [...document.querySelectorAll('[data-node]')];
  const pause = ms => new Promise(resolve => window.setTimeout(resolve, ms));
  if (run && code && state && status) {
    run.hidden = false;
    run.addEventListener('click', async () => {
      run.disabled = true;
      run.setAttribute('aria-busy', 'true');
      nodes.forEach(node => node.classList.remove('active', 'done'));
      status.textContent = 'Running a local request simulation.';
      const steps = [
        ['request', '{\n  "request": "GET /ideas",\n  "from": "client"\n}'],
        ['processing', '{\n  "validation": "passed",\n  "next": "read data"\n}'],
        ['reading', '{\n  "data": "one useful idea",\n  "next": "return response"\n}']
      ];
      for (let i = 0; i < steps.length; i++) {
        if (i > 0) { nodes[i - 1].classList.remove('active'); nodes[i - 1].classList.add('done'); }
        nodes[i].classList.add('active');
        state.textContent = steps[i][0];
        code.textContent = steps[i][1];
        await pause(reducedMotion.matches ? 0 : 550);
      }
      nodes.forEach(node => { node.classList.remove('active'); node.classList.add('done'); });
      state.textContent = '200 OK · simulated';
      code.textContent = '{\n  "idea": "something useful",\n  "status": "ready to build"\n}';
      status.textContent = 'Request complete. The client sent a request, the API applied its rules, and data was returned. This was a local simulation.';
      run.firstChild.textContent = 'Run again ';
      run.disabled = false;
      run.removeAttribute('aria-busy');
    });
  }

  const copy = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  if (copy && copyStatus && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.email);
        copy.textContent = 'Copied!';
        copyStatus.textContent = 'Email address copied to clipboard.';
        window.setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
      } catch (_) {
        copyStatus.textContent = 'Copy was unavailable. Select the email address or use the email link.';
        copy.textContent = 'Use email link';
      }
    });
  }
})();
