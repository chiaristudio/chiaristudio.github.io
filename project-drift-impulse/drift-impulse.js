(() => {
  'use strict';
  const player = document.querySelector('[data-drift-player]');
  if (!player) return;
  const video = player.querySelector('video');
  const play = player.querySelector('.drift-play');
  const status = player.querySelector('.drift-status');
  if (!video || !play || !status) return;

  // This script runs only on the dedicated project page. One media request source,
  // no automatic multimedia requests from the homepage, no autoplay with sound.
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
    status.textContent = 'Impossibile riprodurre il video in questo browser. Verifica la connessione o prova con Chrome, Edge o Firefox.';
    status.hidden = false;
    video.controls = true;
    play.disabled = false;
    play.hidden = true;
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
    } finally {
      play.disabled = false;
    }
  });
  video.addEventListener('playing', () => { play.hidden = true; video.controls = true; });
  video.addEventListener('error', showError);
  video.addEventListener('ended', () => { play.hidden = false; play.disabled = false; });
  // Native controls stay available during playback and pause. Nothing resumes on its own.
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) prepare();
      else pause();
    }, { threshold: 0.1 });
    observer.observe(video);
  } else {
    prepare();
  }
})();
