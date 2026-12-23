// Everything on the page works without this file. It adds three small things.
const $ = (s) => document.querySelector(s);

// The film can be stopped, and doesn't start by itself for people who asked for less movement.
const film = $('video');
const hold = $('.hold');
const show = () => {
  hold.dataset.state = film.paused ? 'paused' : 'playing';
  hold.setAttribute('aria-label', film.paused ? hold.dataset.play : hold.dataset.pause);
};
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  film.autoplay = false;
  film.pause();
}
hold.hidden = false;
hold.addEventListener('click', () => (film.paused ? film.play() : film.pause()));
film.addEventListener('play', show);
film.addEventListener('pause', show);
show();

// On a phone or a Mac the installer is of no use. The link can be sent to the right computer.
if (!/Windows NT/.test(navigator.userAgent)) $('.elsewhere').hidden = false;
const send = $('[data-send]');
send.addEventListener('click', async () => {
  const url = location.href.split('#')[0];
  try {
    if (navigator.share) return await navigator.share({ title: document.title, url });
    await navigator.clipboard.writeText(url);
    send.textContent = send.dataset.copied;
  } catch {
    // Closed again without choosing anybody.
  }
});

// While the file arrives, the page shows what to do with it.
$('.hero [data-download]').addEventListener('click', () => setTimeout(() => $('#install').scrollIntoView(), 900));
