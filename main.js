//main.js

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.dataset.page;
    const section = document.getElementById(page);
    if(section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const containers = document.querySelectorAll('.films-container');

  containers.forEach(container => {
    const films = container.querySelector('.films');
    const leftBtn = container.querySelector('.scroll-btn.left');
    const rightBtn = container.querySelector('.scroll-btn.right');

    if (!films || !leftBtn || !rightBtn) return;

    const scrollStep = 400; // на сколько пикселей двигать

    leftBtn.addEventListener('click', () => {
      if (films.scrollLeft <= 0) {
        // если дошли до начала — прыгаем в конец
        films.scrollLeft = films.scrollWidth;
      } else {
        films.scrollBy({ left: -scrollStep, behavior: 'smooth' });
      }
    });

    rightBtn.addEventListener('click', () => {
      if (films.scrollLeft + films.clientWidth >= films.scrollWidth - 5) {
        // если дошли до конца — возвращаемся в начало
        films.scrollLeft = 0;
      } else {
        films.scrollBy({ left: scrollStep, behavior: 'smooth' });
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const films = document.querySelectorAll('.film');

  films.forEach(film => {
    film.querySelector('.btn-watch').addEventListener('click', () => {
      const movieId = film.dataset.id;
      window.location.href = `movie.html?id=${movieId}`;
    });
  });
});




