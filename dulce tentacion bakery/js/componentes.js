document.addEventListener("DOMContentLoaded", () => {
  const rutaActual = window.location.pathname.replace(/\\/g, "/");
  const enSubcarpeta = /(?:^|\/)paginas\//.test(rutaActual);
  const basePath = enSubcarpeta ? "../" : "./";

  const navbarContainer = document.querySelector("#navbar-container");
  const footerContainer = document.querySelector("#footer-container");

  if (navbarContainer) {
    cargarComponente(`${basePath}componentes/navbar.html`, navbarContainer, () => {
      ajustarRutasEnlace(navbarContainer, basePath);
      configurarMenuMovil();
      if (typeof registrarEventosModales === "function") {
        registrarEventosModales();
      }
    });
  }

  if (footerContainer) {
    cargarComponente(`${basePath}componentes/footer.html`, footerContainer, () => {
      ajustarRutasEnlace(footerContainer, basePath);
      if (typeof registrarEventosModales === "function") {
        registrarEventosModales();
      }
    });
  }
});

function cargarComponente(url, contenedor, alCargar) {
  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Error ${res.status} al cargar ${url}`);
      }
      return res.text();
    })
    .then((html) => {
      contenedor.innerHTML = html;
      if (typeof alCargar === "function") {
        alCargar();
      }
    })
    .catch((err) => {
      console.error(err);
    });
}

function ajustarRutasEnlace(contenedor, basePath) {
  contenedor.querySelectorAll("[data-ruta]").forEach((enlace) => {
    const rutaLimpia = (enlace.getAttribute("data-ruta") || "").replace(/^\/+/, "");
    enlace.setAttribute("href", `${basePath}${rutaLimpia}`);
  });
}

function configurarMenuMovil() {
  const btnMenu = document.querySelector("#menu-btn");
  const menuMovil = document.querySelector("#mobile-menu");

  if (!btnMenu || !menuMovil) return;

  if (!btnMenu.dataset.bound) {
    btnMenu.dataset.bound = "true";
    btnMenu.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const estaAbierto = menuMovil.classList.toggle("menu-abierto");
      menuMovil.classList.toggle("hidden", !estaAbierto);
      btnMenu.setAttribute("aria-expanded", String(estaAbierto));
    });
  }

  menuMovil.querySelectorAll(".mobile-nav-link").forEach((item) => {
    if (!item.dataset.bound) {
      item.dataset.bound = "true";
      item.addEventListener("click", () => {
        menuMovil.classList.remove("menu-abierto");
        menuMovil.classList.add("hidden");
        btnMenu.setAttribute("aria-expanded", "false");
      });
    }
  });
}