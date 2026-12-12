const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const ticker = document.querySelector('.ticker');
const track = ticker.querySelector('.ticker-track');
const toggle = document.querySelector('.motion-toggle');
const copy = track.firstElementChild.cloneNode(true);
copy.setAttribute('aria-hidden', 'true');

function setTickerMotion() {
  toggle.hidden = !motion.matches;
  ticker.classList.toggle('animated', motion.matches);
  if (motion.matches) track.append(copy);
  else copy.remove();
}

toggle.addEventListener('click', () => {
  const paused = ticker.classList.toggle('paused');
  toggle.textContent = paused ? '继续滚动' : '暂停滚动';
});
motion.addEventListener('change', setTickerMotion);
setTickerMotion();

if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  });
  for (const section of document.querySelectorAll('[data-reveal]')) {
    section.classList.add('waiting');
    observer.observe(section);
  }
}

// Keep the full-size image links usable even without dialog support.
if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  function showView(dialog, id) {
    for (const button of dialog.querySelectorAll('[aria-controls]')) {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(panel.id === id));
      panel.hidden = panel.id !== id;
    }
  }

  for (const link of document.querySelectorAll('[data-preview]')) {
    const dialog = document.getElementById(link.dataset.preview);
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showView(dialog, link.dataset.view || dialog.querySelector('figure').id);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  for (const dialog of document.querySelectorAll('.demo')) {
    for (const button of dialog.querySelectorAll('[aria-controls]')) {
      button.addEventListener('click', () => showView(dialog, button.getAttribute('aria-controls')));
    }
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  }
  const slider = document.querySelector('.try-on input');
  function setSplit(value) {
    slider.value = value;
    slider.parentElement.style.setProperty('--split', slider.value + '%');
    slider.parentElement.toggleAttribute('data-solo', slider.value === '0' || slider.value === '100');
    slider.setAttribute('aria-valuetext', '站姿 ' + slider.value + '%，坐姿 ' + (100 - slider.value) + '%');
  }
  slider.addEventListener('input', () => setSplit(slider.value));
  for (const button of document.querySelectorAll('[data-position]')) {
    button.addEventListener('click', () => setSplit(button.dataset.position));
  }
  document.getElementById('wardrobe').addEventListener('close', () => setSplit(50));
  setSplit(50);
}
