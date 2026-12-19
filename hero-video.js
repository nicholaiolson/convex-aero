const heroVideo = document.querySelector('.masthead-video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function showPoster() {
  heroVideo.classList.remove('is-visible');
}

function updateMotionPreference() {
  if (reducedMotion.matches) {
    showPoster();
    heroVideo.pause();
    heroVideo.removeAttribute('src');
    heroVideo.load();
    return;
  }

  heroVideo.src = heroVideo.dataset.src;
  heroVideo.play().catch(showPoster);
}

heroVideo.muted = true;
heroVideo.addEventListener('playing', () => {
  if (reducedMotion.matches) return;
  heroVideo.classList.add('is-visible');
});
heroVideo.addEventListener('error', showPoster);
reducedMotion.addEventListener('change', updateMotionPreference);
updateMotionPreference();
