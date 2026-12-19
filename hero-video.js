const heroVideo = document.querySelector('.masthead-video');
const videoControl = document.querySelector('.masthead-video-control');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function playVideo() {
  heroVideo.play().catch(() => {
    // The photo stays visible if the browser blocks background playback.
  });
}

function showPhoto() {
  heroVideo.classList.remove('is-visible');
  videoControl.hidden = true;
}

function updateMotionPreference() {
  if (reducedMotion.matches) {
    showPhoto();
    heroVideo.pause();
    heroVideo.removeAttribute('src');
    heroVideo.load();
    return;
  }

  heroVideo.src = heroVideo.dataset.src;
  playVideo();
}

function updateControl() {
  videoControl.textContent = heroVideo.ended ? 'Replay video' : heroVideo.paused ? 'Play video' : 'Pause video';
}

heroVideo.muted = true;
heroVideo.addEventListener('playing', () => {
  if (reducedMotion.matches) return;
  heroVideo.classList.add('is-visible');
  videoControl.hidden = false;
  updateControl();
});
heroVideo.addEventListener('pause', updateControl);
heroVideo.addEventListener('ended', updateControl);
heroVideo.addEventListener('error', showPhoto);
videoControl.addEventListener('click', () => {
  if (!heroVideo.paused) {
    heroVideo.pause();
    return;
  }

  if (heroVideo.ended) heroVideo.currentTime = 0;
  playVideo();
});
reducedMotion.addEventListener('change', updateMotionPreference);
updateMotionPreference();
