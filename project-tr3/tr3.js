(() => {
  'use strict';
  const player = document.querySelector('[data-tr3-player]');
  if (!player) return;
  const video = player.querySelector('video');
  const play = player.querySelector('.tr3-play');
  const status = player.querySelector('.tr3-status');
  if (!video || !play || !status) return;
  video.controls = false;
  play.hidden = false;
  const prepare = () => {
    if (!video.hasAttribute('src')) {
      video.preload = 'metadata';
      video.src = video.dataset.src;
    }
  };
  const pause = () => { if (!video.paused) video.pause(); };
  const showError = () => {
    status.textContent = 'Impossibile riprodurre il video. Riprova o verifica la connessione.';
    status.hidden = false;
    video.controls = true;
    play.disabled = false;
    play.hidden = false;
  };
  play.addEventListener('click', async () => {
    prepare();
    play.disabled = true;
    status.hidden = true;
    video.controls = true;
    try {
      await video.play();
      play.hidden = true;
      if (document.hidden) pause();
    } catch (error) {
      if (video.error) showError();
      else play.hidden = false;
    } finally { play.disabled = false; }
  });
  video.addEventListener('playing', () => { play.hidden = true; video.controls = true; });
  video.addEventListener('error', showError);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) prepare();
      else pause();
    }, { threshold: 0.1 });
    observer.observe(video);
  } else { prepare(); }
})();
