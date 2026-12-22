/* Progressive enhancements: local search, external references, and opt-in video. */
(() => {
  'use strict';
  const input = document.getElementById('q');
  const clear = document.getElementById('clearSearch');
  const panel = document.getElementById('searchResults');
  const status = document.getElementById('searchStatus');
  const results = document.getElementById('searchMatches');
  const normalize = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const stopWords = new Set('a an the how to do i is of for in on and with at my'.split(' '));
  const stem = word => word.length > 4 && word.endsWith('s') ? word.slice(0, -1) : word;
  const alternatives = word => ({acacia: ['acacia', 'savanna'], savanna: ['savanna', 'acacia'], snow: ['snow', 'snowy'], snowy: ['snow', 'snowy']}[word] || [stem(word)]);
  const entries = [];

  // Index small heading-led passages, not entire sections or personal notes/logs.
  // Text in closed details is indexed without opening or mutating those details.
  document.querySelectorAll('main > section').forEach(section => {
    const sectionTitle = section.querySelector('h2').textContent.trim();
    let current, parentTitle = '';
    function visit(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (current && node.textContent.trim()) {
          current.parts.push(node.textContent.trim());
          const details = node.parentElement.closest('details');
          if (details) current.details.add(details);
        }
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE || node.matches('.notes, .jump, #logForm, #logTable, script, button, input, textarea, .sr-only')) return;
      if (node.matches('h2,h3,h4,summary')) {
        if (!node.id) node.id = `ref-${normalize(node.textContent).replace(/ /g, '-')}-${entries.length}`;
        if (node.matches('h3')) parentTitle = node.textContent.trim();
        current = {
          target: node, title: node.textContent.trim(),
          context: node.matches('h4,summary') ? `${sectionTitle} / ${parentTitle}` : sectionTitle,
          parts: [], details: new Set()
        };
        if (node.closest('details')) current.details.add(node.closest('details'));
        entries.push(current);
        return;
      }
      node.childNodes.forEach(visit);
    }
    section.childNodes.forEach(visit);
  });
  entries.forEach(entry => {
    entry.text = entry.parts.join(' ').replace(/\s+/g, ' ');
    entry.heading = normalize(`${entry.context} ${entry.title}`);
    entry.haystack = `${entry.heading} ${normalize(entry.text)}`;
  });

  function clearSearch(restoreFocus = false) {
    input.value = '';
    panel.hidden = true;
    clear.hidden = true;
    results.replaceChildren();
    status.textContent = '';
    if (restoreFocus) input.focus();
  }

  function marked(text, words) {
    const fragment = document.createDocumentFragment();
    // All query strings are escaped; results never become HTML.
    const pattern = words.flat().map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const regex = new RegExp(`(${pattern})`, 'gi');
    let last = 0;
    for (const match of text.matchAll(regex)) {
      fragment.append(text.slice(last, match.index));
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      fragment.append(mark);
      last = match.index + match[0].length;
    }
    fragment.append(text.slice(last));
    return fragment;
  }

  function search() {
    const query = normalize(input.value).slice(0, 160);
    const words = [...new Set(query.split(' ').filter(w => w && !stopWords.has(w)))].map(alternatives);
    if (!input.value.trim()) { clearSearch(); return; }
    panel.hidden = false;
    clear.hidden = false;
    results.replaceChildren();
    if (!words.length) { status.textContent = 'Try a specific topic, such as boat eye, bed timing, or savanna.'; return; }
    const matches = entries.filter(entry => words.every(group => group.some(w => entry.haystack.includes(w))));
    const score = entry => (entry.heading.includes(query) ? 20 : 0) + words.reduce((n, group) => n + (group.some(w => normalize(entry.title).includes(w)) ? 5 : 0), 0);
    matches.sort((a, b) => score(b) - score(a));
    status.textContent = matches.length ? `${matches.length} matching passages${matches.length > 20 ? ' — showing the best 20' : ''}. Choose a result to jump there.` : 'No matches. Try fewer words, “savanna”, “boat eye”, or “bed timing”.';
    matches.slice(0, 20).forEach(entry => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${entry.target.id}`;
      link.append(marked(entry.title, words));
      const context = document.createElement('small');
      context.textContent = entry.context;
      const snippet = document.createElement('p');
      const first = words.flat().map(w => entry.text.toLowerCase().indexOf(w)).filter(i => i >= 0);
      const start = first.length ? Math.max(0, Math.min(...first) - 55) : 0;
      const text = `${start ? '…' : ''}${entry.text.slice(start, start + 210)}${entry.text.length > start + 210 ? '…' : ''}`;
      snippet.append(marked(text, words));
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        entry.details.forEach(details => { details.open = true; });
        clearSearch();
        entry.target.tabIndex = -1;
        requestAnimationFrame(() => entry.target.focus({preventScroll: true}));
      });
      li.append(context, link, snippet);
      results.append(li);
    });
  }
  input.addEventListener('input', search);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); clearSearch(true); }
    if (event.key === 'Enter' && !panel.hidden) {
      event.preventDefault();
      results.querySelector('a')?.click();
    }
  });
  clear.addEventListener('click', () => clearSearch(true));
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => clearSearch()));

  // Reference images and bastion layouts enlarge; decorative item icons stay inert.
  document.querySelectorAll('.bastion-route > img').forEach(img => {
    const link = document.createElement('a');
    link.href = img.getAttribute('src');
    link.className = 'route-image';
    img.replaceWith(link);
    link.append(img);
  });

  // Real URLs remain as a no-JS/blocked-embed fallback. Section jumps stay in-page.
  document.querySelectorAll('a[href]:not([href^="#"])').forEach(a => {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.title = `${a.textContent.trim() || 'Open image'} (opens in a new tab)`;
  });

  const imageDialog = document.getElementById('imageDialog');
  const imagePreview = document.getElementById('imagePreview');
  const imageCaption = document.getElementById('imageCaption');
  const imageFallback = document.getElementById('imageFallback');
  let imageOpener;
  document.querySelectorAll('a[href]').forEach(link => {
    const img = link.querySelector('img');
    if (!img || !/\.(png|jpe?g|webp|gif|svg)$/i.test(new URL(link.href).pathname)) return;
    link.classList.add('image-link');
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', 'imageDialog');
    link.title = 'Enlarge image in this page';
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !imageDialog.showModal) return;
      event.preventDefault();
      imageOpener = link;
      imagePreview.src = link.href;
      imagePreview.alt = img.alt;
      imageCaption.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || img.alt;
      imageFallback.href = link.href;
      imageDialog.showModal();
      document.body.classList.add('image-open');
    });
  });
  document.getElementById('closeImage').addEventListener('click', () => imageDialog.close());
  imageDialog.addEventListener('close', () => {
    imagePreview.removeAttribute('src');
    document.body.classList.remove('image-open');
    imageOpener?.focus({preventScroll: true});
  });

  const dialog = document.getElementById('videoDialog');
  const frame = document.getElementById('videoFrame');
  const title = document.getElementById('videoTitle');
  const fallback = document.getElementById('videoFallback');
  let opener;
  document.querySelectorAll('a[href*="youtube.com/watch"], a[href*="youtu.be/"]').forEach(a => {
    const url = new URL(a.href);
    const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v');
    if (!/^[\w-]{11}$/.test(id || '')) return;
    a.classList.add('video-link');
    a.setAttribute('aria-haspopup', 'dialog');
    a.setAttribute('aria-controls', 'videoDialog');
    a.title = 'Play video in this page';
    a.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault();
      opener = a;
      title.textContent = a.textContent.trim() || a.querySelector('img')?.alt || 'Video reference';
      frame.title = `Video: ${title.textContent}`;
      fallback.href = a.href;
      const seconds = Number(url.searchParams.get('t') || url.searchParams.get('start') || 0);
      const start = Number.isSafeInteger(seconds) && seconds > 0 ? `&start=${seconds}` : '';
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start}`;
      dialog.showModal();
      document.body.classList.add('video-open');
    });
  });
  document.getElementById('closeVideo').addEventListener('click', () => dialog.close());
  [dialog, imageDialog].forEach(modal => modal.addEventListener('click', event => {
    const box = modal.getBoundingClientRect();
    if (event.target === modal && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) modal.close();
  }));
  dialog.addEventListener('close', () => {
    frame.removeAttribute('src'); // Stop playback and unload YouTube on close/Escape.
    document.body.classList.remove('video-open');
    opener?.focus({preventScroll: true});
  });
})();
