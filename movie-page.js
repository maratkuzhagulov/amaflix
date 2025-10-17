//movie-page.js
// movie-page.js (обновлённый, безопасный)
document.addEventListener('DOMContentLoaded', () => {
  // helper: преобразует разные youtube-форматы в embed URL или возвращает null
  function toYouTubeEmbed(url) {
    if (!url) return null;
    try {
      if (url.includes('youtube.com/embed/')) return url.split('&')[0];
      const short = url.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
      if (short) return 'https://www.youtube.com/embed/' + short[1];
      const watch = url.match(/[?&]v=([A-Za-z0-9_-]{6,})/);
      if (watch) return 'https://www.youtube.com/embed/' + watch[1];
      const justId = url.match(/^([A-Za-z0-9_-]{6,})$/);
      if (justId) return 'https://www.youtube.com/embed/' + justId[1];
      return null;
    } catch (e) {
      return null;
    }
  }

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  // safety if MOVIES missing
  const MOVIES = window.MOVIES || [];

  const movie = MOVIES.find(m => m.id === id);

  if (!movie) {
    document.body.innerHTML = `
      <main style="max-width:900px;margin:90px auto;text-align:center;padding:16px;color:#ddd;">
        <h1>Фильм не найден 😢</h1>
        <p><a href="index.html" style="color:#9fd1ff">← Вернуться на главную</a></p>
      </main>`;
    return;
  }

  // get elements (may be null if HTML changed)
  const elTitle = document.getElementById('movie-title');
  const elPoster = document.getElementById('movie-poster');
  const elYear = document.getElementById('movie-year');
  const elGenres = document.getElementById('movie-genres');
  const elRating = document.getElementById('movie-rating');
  const elDesc = document.getElementById('movie-desc');
  const elTrailerFrame = document.getElementById('movie-trailer-frame');
  const trailerSection = elTrailerFrame ? elTrailerFrame.closest('.movie-trailer') : null;

  // set basic fields if elements exist
  if (elTitle) elTitle.textContent = `${movie.title} (${movie.year})`;
  if (elPoster) {
    elPoster.src = movie.poster || '';
    elPoster.alt = movie.title || 'Постер';
    // плавное появление
    elPoster.style.opacity = 0;
    elPoster.addEventListener('load', () => { elPoster.style.transition = 'opacity .35s'; elPoster.style.opacity = 1; });
    if (elPoster.complete) elPoster.style.opacity = 1;
  }
  if (elYear) elYear.textContent = movie.year || '';
  if (elGenres) elGenres.textContent = (movie.genres || []).join(', ');
  if (elRating) elRating.textContent = movie.rating != null ? movie.rating : '';
  if (elDesc) elDesc.textContent = movie.desc || '';

  // trailer -> embed
  const embed = toYouTubeEmbed(movie.trailer);
  if (embed && elTrailerFrame) {
    elTrailerFrame.src = embed;
    if (trailerSection) trailerSection.style.display = '';
  } else {
    // hide trailer section if not available
    if (trailerSection) trailerSection.style.display = 'none';
    if (elTrailerFrame) elTrailerFrame.removeAttribute('src');
  }

  // update document title
  document.title = `${movie.title} (${movie.year})`;
});

