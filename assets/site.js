/* Small, optional interactions. Content stays usable without JavaScript. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = false;
  const motionOff = () => reducedMotion.matches || motionPaused;
  const motionButton = document.getElementById('motion-toggle');
  if (motionButton) {
    const syncMotion = () => {
      document.documentElement.classList.toggle('motion-paused', motionOff());
      motionButton.hidden = reducedMotion.matches;
      motionButton.setAttribute('aria-pressed', String(motionPaused));
      motionButton.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
      motionButton.setAttribute('title', motionButton.textContent);
    };
    motionButton.addEventListener('click', () => { motionPaused = !motionPaused; syncMotion(); });
    reducedMotion.addEventListener('change', syncMotion);
    syncMotion();
  }

  const explorer = document.getElementById('explorer');
  const count = document.getElementById('explore-count');
  const trailFill = document.getElementById('trail-fill');
  const markers = new Map([...document.querySelectorAll('[data-marker]')].map(marker => [marker.dataset.marker, marker]));
  const visited = new Set();
  const completeCheckpoint = id => {
    if (!markers.has(id) || visited.has(id)) return;
    visited.add(id);
    const marker = markers.get(id);
    marker.classList.add('visited');
    const link = marker.querySelector('a');
    link.setAttribute('aria-label', `${link.textContent.trim()}, completed`);
    const allDone = visited.size === markers.size;
    if (count) count.textContent = allDone ? explorer.dataset.completion : `${visited.size} / ${markers.size} checkpoints`;
    if (trailFill) trailFill.style.width = `${visited.size / markers.size * 100}%`;
    if (allDone) {
      explorer.classList.add('trail-complete');
      const stamp = document.getElementById('contact-stamp');
      if (stamp) stamp.classList.add('complete');
      const note = document.getElementById('completion-note');
      if (note) note.hidden = false;
    }
  };
  if ('IntersectionObserver' in window && explorer) {
    explorer.hidden = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        completeCheckpoint(entry.target.dataset.explore);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
    document.querySelectorAll('[data-explore]').forEach(section => observer.observe(section));
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!motionOff()) entry.target.classList.add('reveal-once');
        reveals.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .project, .about-top, .toolkit, .journey, .contact-section').forEach(element => reveals.observe(element));
  }

  const board = document.getElementById('playground');
  const run = document.getElementById('run-demo');
  const code = document.getElementById('response-code');
  const state = document.getElementById('response-state');
  const status = document.getElementById('demo-status');
  const nodes = [...document.querySelectorAll('[data-node]')];
  const lines = [...document.querySelectorAll('.flow-line')];
  const pathButtons = [...document.querySelectorAll('[data-scenario]')];
  const pause = ms => new Promise(resolve => window.setTimeout(resolve, ms));
  const pretty = text => { try { return JSON.stringify(JSON.parse(text), null, 2); } catch (_) { return text; } };
  let lab;
  try { lab = JSON.parse(board?.dataset.labConfig || 'null'); } catch (_) { lab = null; }
  const paths = lab && Array.isArray(lab.scenarios) ? lab.scenarios : [];
  const validPaths = paths.filter(path => Array.isArray(path.nodes) && path.nodes.length === nodes.length);
  if (validPaths.length && run && code && state && status) {
    let activePath = validPaths[0];
    let running = false;
    const resetPath = path => {
      activePath = path;
      board.classList.remove('lab-complete');
      pathButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.scenario === path.id)));
      nodes.forEach((node, i) => {
        node.classList.remove('active', 'done');
        node.querySelector('span').textContent = path.nodes[i].label;
        node.querySelector('small').textContent = path.nodes[i].note;
        node.querySelector('use').setAttribute('href', `#i-${path.nodes[i].icon}`);
      });
      lines.forEach(line => line.classList.remove('transmitting'));
      document.getElementById('response-file').textContent = path.filename;
      code.textContent = pretty(path.initial);
      state.textContent = 'ready';
      run.querySelector('span').textContent = lab.run_label;
    };
    const controls = board.querySelector('.lab-paths');
    if (controls) controls.hidden = false;
    run.hidden = false;
    resetPath(activePath);
    pathButtons.forEach(button => button.addEventListener('click', () => {
      if (running) return;
      const path = validPaths.find(candidate => candidate.id === button.dataset.scenario);
      if (!path || path === activePath) return;
      resetPath(path);
      status.textContent = `${path.label} selected. Ready to run.`;
    }));
    run.addEventListener('click', async () => {
      if (running) return;
      running = true;
      resetPath(activePath);
      run.disabled = true;
      run.setAttribute('aria-busy', 'true');
      pathButtons.forEach(button => { button.disabled = true; });
      status.textContent = `Running the ${activePath.label.toLowerCase()} simulation.`;
      for (let i = 0; i < nodes.length; i++) {
        if (i > 0) {
          nodes[i - 1].classList.remove('active');
          nodes[i - 1].classList.add('done');
          lines[i - 1].classList.add('transmitting');
        }
        nodes[i].classList.add('active');
        state.textContent = activePath.nodes[i].state;
        code.textContent = pretty(activePath.nodes[i].payload);
        await pause(motionOff() ? 0 : 650);
      }
      nodes.forEach(node => { node.classList.remove('active'); node.classList.add('done'); });
      lines.forEach(line => line.classList.remove('transmitting'));
      code.textContent = pretty(activePath.result);
      state.textContent = 'complete · simulated';
      status.textContent = `${activePath.completion} This was a local simulation.`;
      board.classList.add('lab-complete');
      run.querySelector('span').textContent = lab.replay_label;
      run.disabled = false;
      run.removeAttribute('aria-busy');
      pathButtons.forEach(button => { button.disabled = false; });
      running = false;
      completeCheckpoint('demo');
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
