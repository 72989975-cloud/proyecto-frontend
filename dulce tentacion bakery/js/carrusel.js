let intervaloCarrusel = null;

document.addEventListener("DOMContentLoaded", () => {
  const carrusel = document.querySelector("#pastryCarousel");
  const btnPrev = document.querySelector("#carousel-prev");
  const btnNext = document.querySelector("#carousel-next");

  if (!carrusel) return;

  if (btnPrev) {
    btnPrev.addEventListener("click", () => scrollCarousel(-280));
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => scrollCarousel(280));
  }

  carrusel.addEventListener("mouseenter", stopAutoScroll);
  carrusel.addEventListener("mouseleave", startAutoScroll);

  startAutoScroll();
});

function scrollCarousel(desplazamiento) {
  const carrusel = document.querySelector("#pastryCarousel");
  if (!carrusel) return;

  if (carrusel.scrollLeft + desplazamiento >= carrusel.scrollWidth - carrusel.clientWidth - 5) {
    carrusel.scrollTo({ left: 0, behavior: "smooth" });
  } else {
    carrusel.scrollBy({ left: desplazamiento, behavior: "smooth" });
  }
}

function startAutoScroll() {
  stopAutoScroll();
  intervaloCarrusel = setInterval(() => {
    scrollCarousel(280);
  }, 3500);
}

function stopAutoScroll() {
  if (intervaloCarrusel) {
    clearInterval(intervaloCarrusel);
    intervaloCarrusel = null;
  }
}