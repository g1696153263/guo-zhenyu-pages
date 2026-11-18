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
