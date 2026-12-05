let precioActual = 0;
let metodoPagoSeleccionado = "yape";
let carrito = [];
let categoriaActiva = "todos";
const MAX_PRODUCTOS_CARRITO = 10;

const catalogoPasteleria = [
  {
    id: 1,
    nombre: "Torta Tres Leches Clásica",
    categoria: "pasteles",
    precio: 58,
    badge: "Favorito",
    descripcion: "Bizcochuelo esponjoso bañado en tres leches con merengue flameado.",
    preparacion: "Horneado suave, remojo en mezcla de leche evaporada, condensada y crema, coronado con merengue italiano."
  },
  {
    id: 2,
    nombre: "Pastel Red Velvet con Cream Cheese",
    categoria: "pasteles",
    precio: 65,
    badge: "Especial",
    descripcion: "Capas aterciopeladas de cacao suave con frosting cremoso de queso.",
    preparacion: "Masa de cacao y mantequilla horneada en moldes parejos, rellena y cubierta con crema de queso batida."
  },
  {
    id: 3,
    nombre: "Cheesecake de Maracuyá",
    categoria: "postres",
    precio: 52,
    badge: "Fresco",
    descripcion: "Base crocante de galleta con relleno suave y salsa natural de maracuyá.",
    preparacion: "Base compactada de galleta y mantequilla, horneado a baño maría y cubierta con reducción de maracuyá."
  },
  {
    id: 4,
    nombre: "Torta Selva Negra Artesanal",
    categoria: "pasteles",
    precio: 62,
    badge: "Clásico",
    descripcion: "Bizcocho de chocolate, crema chantilly, guindas y virutas de chocolate bitter.",
    preparacion: "Capas de bizcochuelo de chocolate intercaladas con crema batida, guindas y cobertura de chocolate rallado."
  },
  {
    id: 5,
    nombre: "Keke Húmedo de Chocolate",
    categoria: "kekes",
    precio: 45,
    badge: "Recomendado",
    descripcion: "Keke denso y jugoso con cacao intenso y chips de chocolate.",
    preparacion: "Batido cremoso con cacao puro, mantequilla y chispas de chocolate horneado a temperatura controlada."
  },
  {
    id: 6,
    nombre: "Keke Integral de Zanahoria",
    categoria: "kekes",
    precio: 35,
    badge: "Artesanal",
    descripcion: "Zanahoria rallada fresca, canela, nueces y toque de pasas.",
    preparacion: "Mezcla de harina integral, zanahoria rallada, especias y frutos secos horneada hasta dorar."
  },
  {
    id: 7,
    nombre: "Tartaleta de Fresa y Crema Pastelera",
    categoria: "postres",
    precio: 48,
    badge: "Nuevo",
    descripcion: "Masa sablé crocante, crema pastelera de vainilla y fresas seleccionadas.",
    preparacion: "Base de masa dulce horneada, rellena con crema pastelera artesanal y decorada con fresas frescas."
  },
  {
    id: 8,
    nombre: "Alfajores de Maicena con Manjar (x12)",
    categoria: "postres",
    precio: 28,
    badge: "Para compartir",
    descripcion: "Suaves galletas que se deshacen en boca rellenas de manjarblanco tradicional.",
    preparacion: "Galletas de maicena y mantequilla horneadas sin dorar en exceso, unidas con manjarblanco y coco."
  }
];

function inicializarMenuHamburguesa() {
  const toggleBtn = document.querySelector("#menu-toggle-btn");
  const mobileMenu = document.querySelector("#mobile-menu");
  if (!toggleBtn || !mobileMenu) return;

  if (!toggleBtn.dataset.bound) {
    toggleBtn.dataset.bound = "true";
    toggleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const estaOculto = mobileMenu.classList.toggle("hidden");
      toggleBtn.setAttribute("aria-expanded", String(!estaOculto));
    });
  }

  mobileMenu.querySelectorAll("a").forEach((enlace) => {
    if (!enlace.dataset.menuCloseBound) {
      enlace.dataset.menuCloseBound = "true";
      enlace.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    }
  });

  registrarEventosModales();
}

function vigilarNavbarDinamico() {
  const contenedorNav = document.querySelector("#navbar-container");
  if (!contenedorNav) return;

  const observer = new MutationObserver(() => {
    inicializarMenuHamburguesa();
  });

  observer.observe(contenedorNav, { childList: true, subtree: true });
}

document.addEventListener("DOMContentLoaded", () => {
  asegurarModalPreparacion();
  renderizarCatalogo();
  actualizarVistaCarrito();
  inicializarMenuHamburguesa();
  vigilarNavbarDinamico();
  setTimeout(inicializarMenuHamburguesa, 200);
  setTimeout(inicializarMenuHamburguesa, 600);

  const formReserva = document.querySelector("#reservaForm");
  if (formReserva && !formReserva.dataset.bound) {
    formReserva.dataset.bound = "true";
    formReserva.addEventListener("submit", manejarReserva);
  }

  const formContacto = document.querySelector("#contactoForm");
  if (formContacto && !formContacto.dataset.bound) {
    formContacto.dataset.bound = "true";
    formContacto.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.querySelector("#contactoNombre")?.value.trim() || "";
      if (nombre.length < 2) {
        mostrarMensajeEstado("#contactoFeedback", "Ingresa tu nombre antes de enviar.", true);
        return;
      }
      mostrarMensajeEstado("#contactoFeedback", `¡Gracias, ${nombre}! Recibimos tu mensaje y te contactaremos pronto.`, false);
      formContacto.reset();
    });
  }

  document.querySelectorAll(".btn-ver-preparacion").forEach((boton) => {
    if (!boton.dataset.bound) {
      boton.dataset.bound = "true";
      boton.addEventListener("click", () => {
        const titulo = boton.dataset.titulo || "Producto";
        const preparacion = boton.dataset.preparacion || "Preparación artesanal.";
        mostrarPreparacion(titulo, preparacion);
      });
    }
  });

  document.querySelectorAll(".filtro-btn").forEach((btn) => {
    if (!btn.dataset.bound) {
      btn.dataset.bound = "true";
      btn.addEventListener("click", () => {
        categoriaActiva = btn.dataset.categoria || "todos";
        document.querySelectorAll(".filtro-btn").forEach((b) => {
          b.className = "filtro-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-900 transition duration-200 hover:scale-105";
        });
        btn.className = "filtro-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-900 text-white transition duration-200 scale-105 shadow-sm";
        renderizarCatalogo();
      });
    }
  });

  const btnAbrirCarrito = document.querySelector("#openCartBtn");
  if (btnAbrirCarrito && !btnAbrirCarrito.dataset.bound) {
    btnAbrirCarrito.dataset.bound = "true";
    btnAbrirCarrito.addEventListener("click", abrirCarrito);
  }

  const btnCerrarCarrito = document.querySelector("#closeCartBtn");
  if (btnCerrarCarrito && !btnCerrarCarrito.dataset.bound) {
    btnCerrarCarrito.dataset.bound = "true";
    btnCerrarCarrito.addEventListener("click", cerrarCarrito);
  }

  const btnVaciarCarrito = document.querySelector("#clearCartBtn");
  if (btnVaciarCarrito && !btnVaciarCarrito.dataset.bound) {
    btnVaciarCarrito.dataset.bound = "true";
    btnVaciarCarrito.addEventListener("click", vaciarCarrito);
  }

  const btnIrAPagar = document.querySelector("#goToCheckoutBtn");
  if (btnIrAPagar && !btnIrAPagar.dataset.bound) {
    btnIrAPagar.dataset.bound = "true";
    btnIrAPagar.addEventListener("click", () => {
      const total = obtenerTotalCarrito();
      if (total <= 0) {
        mostrarMensajeEstado("#cartItemsContainer", "Agrega al menos un producto antes de ir a pagar.", true);
        return;
      }
      const resumenNombres = carrito.map((i) => `${i.nombre} (x${i.cantidad})`).join(", ");
      cerrarCarrito();
      abrirPasarelaPago(resumenNombres, total);
    });
  }

  registrarEventosModales();
});

function renderizarCatalogo() {
  const grid = document.querySelector("#catalogo-grid");
  if (!grid) return;

  const filtrados = categoriaActiva === "todos"
    ? catalogoPasteleria
    : catalogoPasteleria.filter((item) => item.categoria === categoriaActiva);

  grid.innerHTML = filtrados.map((prod, idx) => `
    <article style="animation-delay: ${idx * 55}ms" class="tarjeta-pastel animate-fade-in-up bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex flex-col justify-between transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">${prod.badge}</span>
          <span class="text-sm font-extrabold text-amber-950">S/. ${prod.precio.toFixed(2)}</span>
        </div>
        <h4 class="font-bold text-amber-950 text-base mb-1">${prod.nombre}</h4>
        <p class="text-xs text-gray-600 mb-3">${prod.descripcion}</p>
      </div>

      <div class="flex gap-2 pt-2 border-t border-amber-50">
        <button type="button"
          class="btn-ver-preparacion flex-1 py-2 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs transition active:scale-95"
          data-titulo="${prod.nombre}"
          data-preparacion="${prod.preparacion}">
          Preparación
        </button>
        <button type="button"
          class="btn-agregar-carrito flex-1 py-2 px-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition active:scale-95"
          data-id="${prod.id}">
          + Agregar
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".btn-ver-preparacion").forEach((boton) => {
    boton.addEventListener("click", () => {
      mostrarPreparacion(boton.dataset.titulo || "Producto", boton.dataset.preparacion || "");
    });
  });

  grid.querySelectorAll(".btn-agregar-carrito").forEach((boton) => {
    boton.addEventListener("click", () => {
      agregarAlCarrito(Number(boton.dataset.id));
    });
  });
}

function obtenerTotalUnidadesCarrito() {
  return carrito.reduce((acum, item) => acum + item.cantidad, 0);
}

function agregarAlCarrito(idProducto) {
  const producto = catalogoPasteleria.find((p) => p.id === idProducto);
  if (!producto) return;

  if (obtenerTotalUnidadesCarrito() >= MAX_PRODUCTOS_CARRITO) {
    alert(`Solo puedes comprar un máximo de ${MAX_PRODUCTOS_CARRITO} productos por pedido.`);
    return;
  }

  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  }

  actualizarVistaCarrito();
}

function cambiarCantidadCarrito(idProducto, delta) {
  const indice = carrito.findIndex((item) => item.id === idProducto);
  if (indice === -1) return;

  if (delta > 0 && obtenerTotalUnidadesCarrito() >= MAX_PRODUCTOS_CARRITO) {
    mostrarMensajeEstado(
      "#cartLimitFeedback",
      `Límite alcanzado: máximo ${MAX_PRODUCTOS_CARRITO} productos por compra.`,
      true
    );
    return;
  }

  carrito[indice].cantidad += delta;
  if (carrito[indice].cantidad <= 0) {
    carrito.splice(indice, 1);
  }

  actualizarVistaCarrito();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarVistaCarrito();
}

function vaciarCarrito() {
  carrito = [];
  actualizarVistaCarrito();
}

function obtenerTotalCarrito() {
  return carrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0);
}

function actualizarVistaCarrito() {
  const totalUnidades = obtenerTotalUnidadesCarrito();
  const llegoAlLimite = totalUnidades >= MAX_PRODUCTOS_CARRITO;

  const contador = document.querySelector("#cartCount");
  if (contador) contador.textContent = `${totalUnidades}/${MAX_PRODUCTOS_CARRITO}`;

  const lista = document.querySelector("#cartItemsContainer");
  const totalTexto = document.querySelector("#cartTotalText");
  const total = obtenerTotalCarrito();

  if (totalTexto) {
    totalTexto.textContent = `S/. ${total.toFixed(2)}`;
  }

  if (!lista) return;

  if (carrito.length === 0) {
    lista.innerHTML = `<p class="text-center text-gray-500 py-6">Tu carrito está vacío. Agrega algún pastel o dulce (máx. ${MAX_PRODUCTOS_CARRITO} unidades).</p>`;
    return;
  }

  const avisoLimite = llegoAlLimite
    ? `<p id="cartLimitFeedback" class="p-2 rounded-lg text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">Has alcanzado el límite máximo de ${MAX_PRODUCTOS_CARRITO} productos por compra.</p>`
    : `<div id="cartLimitFeedback" class="hidden"></div>`;

  lista.innerHTML = avisoLimite + carrito.map((item) => `
    <div class="flex items-center justify-between gap-2 bg-amber-50/70 border border-amber-100 p-2.5 rounded-xl">
      <div class="min-w-0">
        <p class="font-bold text-amber-950 truncate">${item.nombre}</p>
        <p class="text-[11px] text-gray-600">S/. ${item.precio.toFixed(2)} c/u · Subtotal: S/. ${(item.precio * item.cantidad).toFixed(2)}</p>
      </div>
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" data-id="${item.id}" data-delta="-1" class="btn-qty w-6 h-6 rounded bg-white border border-gray-300 font-bold">-</button>
        <span class="px-1.5 font-bold">${item.cantidad}</span>
        <button type="button" data-id="${item.id}" data-delta="1" ${llegoAlLimite ? "disabled" : ""} class="btn-qty w-6 h-6 rounded bg-white border border-gray-300 font-bold disabled:opacity-40 disabled:cursor-not-allowed">+</button>
        <button type="button" data-id="${item.id}" class="btn-remove ml-1 px-2 h-6 rounded bg-red-100 text-red-800 font-bold text-[11px]">✕</button>
      </div>
    </div>
  `).join("");

  lista.querySelectorAll(".btn-qty").forEach((btn) => {
    btn.addEventListener("click", () => {
      cambiarCantidadCarrito(Number(btn.dataset.id), Number(btn.dataset.delta));
    });
  });

  lista.querySelectorAll(".btn-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      eliminarDelCarrito(Number(btn.dataset.id));
    });
  });
}

function abrirCarrito() {
  actualizarVistaCarrito();
  const modal = document.querySelector("#cartModal");
  if (modal) modal.classList.remove("hidden");
}

function cerrarCarrito() {
  const modal = document.querySelector("#cartModal");
  if (modal) modal.classList.add("hidden");
}

function mostrarMensajeEstado(selectorContenedor, mensaje, esError = false) {
  let caja = document.querySelector(selectorContenedor);
  if (!caja) {
    const referencia = document.querySelector("#contactoForm") || document.querySelector("#reservaForm") || document.querySelector("#portalForm");
    if (!referencia) return;
    caja = document.createElement("div");
    caja.id = selectorContenedor.replace("#", "");
    referencia.insertAdjacentElement("afterend", caja);
  }

  caja.className = esError
    ? "mt-3 p-2.5 rounded-lg text-xs font-semibold bg-red-100 text-red-900 border border-red-300"
    : "mt-3 p-2.5 rounded-lg text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300";
  caja.textContent = mensaje;
}

function registrarEventosModales() {
  const btnCerrarReceta = document.querySelector("#closeRecipeBtn");
  if (btnCerrarReceta && !btnCerrarReceta.dataset.bound) {
    btnCerrarReceta.dataset.bound = "true";
    btnCerrarReceta.addEventListener("click", cerrarPreparacion);
  }

  const btnAbrirIntranet = document.querySelector("#openPortalBtn");
  if (btnAbrirIntranet && !btnAbrirIntranet.dataset.bound) {
    btnAbrirIntranet.dataset.bound = "true";
    btnAbrirIntranet.addEventListener("click", abrirIntranet);
  }

  const btnCerrarIntranet = document.querySelector("#closePortalBtn");
  if (btnCerrarIntranet && !btnCerrarIntranet.dataset.bound) {
    btnCerrarIntranet.dataset.bound = "true";
    btnCerrarIntranet.addEventListener("click", cerrarIntranet);
  }

  const formIntranet = document.querySelector("#portalForm");
  if (formIntranet && !formIntranet.dataset.bound) {
    formIntranet.dataset.bound = "true";
    formIntranet.addEventListener("submit", manejarLoginIntranet);
  }

  document.querySelectorAll(".btn-close-checkout").forEach((btn) => {
    if (!btn.dataset.bound) {
      btn.dataset.bound = "true";
      btn.addEventListener("click", cerrarPasarelaPago);
    }
  });

  document.querySelectorAll(".pay-tab").forEach((tab) => {
    if (!tab.dataset.bound) {
      tab.dataset.bound = "true";
      tab.addEventListener("click", () => {
        const metodo = tab.dataset.metodo || "yape";
        cambiarMetodoPago(metodo);
      });
    }
  });

  const formPago = document.querySelector("#paymentForm");
  if (formPago && !formPago.dataset.bound) {
    formPago.dataset.bound = "true";
    formPago.addEventListener("submit", procesarPago);
  }
}

function asegurarModalPreparacion() {
  if (document.querySelector("#recipeModal")) return;

  const modalHTML = `
  <div id="recipeModal" class="hidden fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div class="bg-white p-5 sm:p-6 rounded-2xl max-w-md w-full relative shadow-2xl border border-amber-200">
      <div class="flex justify-between items-center border-b pb-2 mb-3">
        <h3 id="recipeTitle" class="font-bold text-amber-950 text-base">Preparación</h3>
        <button type="button" id="closeRecipeBtn" class="text-gray-500 hover:text-gray-800 font-bold text-sm">✕</button>
      </div>
      <p id="recipeBody" class="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4"></p>
      <button type="button" onclick="cerrarPreparacion()" class="w-full py-2.5 bakery-primary text-white font-bold rounded-xl text-xs">Cerrar</button>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
  registrarEventosModales();
}

function asegurarModalPago() {
  if (document.querySelector("#checkoutModal")) return;

  const modalHTML = `
  <div id="checkoutModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div class="bg-white p-5 sm:p-6 rounded-2xl max-w-md w-full relative shadow-2xl border border-amber-200 animate-fade-in-up">
      <div class="flex justify-between items-center mb-2 border-b pb-2">
        <h3 class="font-bold text-amber-900 text-base">💳 Pasarela Multi-Pago Segura</h3>
        <button type="button" class="btn-close-checkout text-gray-400 hover:text-gray-600 font-bold text-sm">✕</button>
      </div>
      <p id="itemSummary" class="text-xs font-semibold text-gray-600 mb-3"></p>

      <label class="block text-[11px] font-bold text-gray-700 mb-1">Selecciona tu Medio de Pago:</label>
      <div class="grid grid-cols-4 gap-1.5 mb-4">
        <button type="button" data-metodo="yape" id="pay-btn-yape" class="pay-tab border border-purple-300 bg-purple-50 text-purple-900 font-bold py-1.5 rounded-lg text-[11px] shadow-sm">💜 Yape</button>
        <button type="button" data-metodo="plin" id="pay-btn-plin" class="pay-tab border border-cyan-300 bg-white text-cyan-900 font-bold py-1.5 rounded-lg text-[11px]">💙 Plin</button>
        <button type="button" data-metodo="card" id="pay-btn-card" class="pay-tab border border-gray-300 bg-white text-gray-800 font-bold py-1.5 rounded-lg text-[11px]">💳 Tarjeta</button>
        <button type="button" data-metodo="cip" id="pay-btn-cip" class="pay-tab border border-amber-300 bg-white text-amber-900 font-bold py-1.5 rounded-lg text-[11px]">💵 CIP</button>
      </div>

      <form id="paymentForm" class="space-y-3">
        <div id="field-phone" class="space-y-2">
          <label class="block text-xs font-bold text-gray-700">Número Celular Registrado</label>
          <input type="tel" id="payPhone" required placeholder="987 654 321" maxlength="9" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
        </div>

        <div id="field-card" class="hidden space-y-2">
          <div>
            <label class="block text-xs font-bold text-gray-700 mb-1">Número de Tarjeta (Visa/Mastercard)</label>
            <input type="text" id="payCardNum" maxlength="19" placeholder="4557 •••• •••• 8899" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
          </div>
          <div class="grid grid-cols-2 gap-2">
            <input type="text" placeholder="MM/AA" maxlength="5" class="border border-gray-300 p-2.5 rounded-lg text-xs outline-none">
            <input type="password" placeholder="CVV" maxlength="3" class="border border-gray-300 p-2.5 rounded-lg text-xs outline-none">
          </div>
        </div>

        <div id="field-cip" class="hidden space-y-2">
          <label class="block text-xs font-bold text-gray-700">Número de DNI para emisión de CIP</label>
          <input type="text" id="payDni" maxlength="8" placeholder="72345678" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
        </div>

        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Correo Electrónico para Comprobante</label>
          <input type="email" id="payEmail" required placeholder="correo@ejemplo.com" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
        </div>

        <div id="paymentFeedback" class="hidden"></div>

        <div class="flex gap-2 pt-2">
          <button type="button" class="btn-close-checkout w-1/2 py-2.5 bg-gray-200 text-gray-800 font-bold rounded-lg text-xs">Cancelar</button>
          <button type="submit" id="submitPayBtn" class="w-1/2 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-lg text-xs transition">Confirmar Pago</button>
        </div>
      </form>

      <div id="successMessage" class="hidden text-center py-3">
        <div class="bg-amber-50 border border-amber-300 p-4 rounded-xl mb-3">
          <span id="successTitle" class="text-xs text-amber-800 font-bold uppercase block mb-1">¡Pago Procesado Exitosamente!</span>
          <div id="cipCode" class="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-widest my-1 font-mono"></div>
          <p id="cipAmount" class="text-xs font-semibold text-amber-700 mt-1"></p>
        </div>
        <p id="successDesc" class="text-[11px] text-gray-600 mb-3">Se ha enviado la confirmación a tu correo electrónico.</p>
        <button type="button" class="btn-close-checkout w-full py-2.5 bakery-primary text-white font-bold rounded-lg text-xs">Aceptar y Cerrar</button>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
  registrarEventosModales();
}

function abrirPasarelaPago(nombreItem, precio) {
  asegurarModalPago();
  const modal = document.querySelector("#checkoutModal");
  const resumen = document.querySelector("#itemSummary");
  const form = document.querySelector("#paymentForm");
  const exito = document.querySelector("#successMessage");
  const feedback = document.querySelector("#paymentFeedback");

  precioActual = Number(precio) || 0;
  if (resumen) {
    resumen.textContent = `Producto: ${nombreItem} — Total: S/. ${precioActual.toFixed(2)} PEN`;
  }
  if (form) {
    form.reset();
    form.classList.remove("hidden");
  }
  if (exito) {
    exito.classList.add("hidden");
  }
  if (feedback) {
    feedback.classList.add("hidden");
    feedback.textContent = "";
  }

  cambiarMetodoPago("yape");
  if (modal) {
    modal.classList.remove("hidden");
  }
}

function cerrarPasarelaPago() {
  const modal = document.querySelector("#checkoutModal");
  if (modal) modal.classList.add("hidden");
}

function cambiarMetodoPago(metodo) {
  metodoPagoSeleccionado = metodo;

  document.querySelectorAll(".pay-tab").forEach((btn) => {
    btn.className = "pay-tab border border-gray-300 bg-white text-gray-800 font-bold py-1.5 rounded-lg text-[11px]";
  });

  const fieldPhone = document.querySelector("#field-phone");
  const fieldCard = document.querySelector("#field-card");
  const fieldCip = document.querySelector("#field-cip");

  const inputPhone = document.querySelector("#payPhone");
  const inputCard = document.querySelector("#payCardNum");
  const inputDni = document.querySelector("#payDni");
  const submitBtn = document.querySelector("#submitPayBtn");

  [fieldPhone, fieldCard, fieldCip].forEach((campo) => {
    if (campo) campo.classList.add("hidden");
  });

  [inputPhone, inputCard, inputDni].forEach((input) => {
    if (input) input.required = false;
  });

  switch (metodo) {
    case "plin":
      document.querySelector("#pay-btn-plin").className = "pay-tab border border-cyan-300 bg-cyan-50 text-cyan-900 font-bold py-1.5 rounded-lg text-[11px] shadow-sm";
      if (fieldPhone) fieldPhone.classList.remove("hidden");
      if (inputPhone) inputPhone.required = true;
      if (submitBtn) {
        submitBtn.className = "w-1/2 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg text-xs transition";
        submitBtn.textContent = "Pagar con Plin";
      }
      break;
    case "card":
      document.querySelector("#pay-btn-card").className = "pay-tab border border-blue-300 bg-blue-50 text-blue-900 font-bold py-1.5 rounded-lg text-[11px] shadow-sm";
      if (fieldCard) fieldCard.classList.remove("hidden");
      if (inputCard) inputCard.required = true;
      if (submitBtn) {
        submitBtn.className = "w-1/2 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-lg text-xs transition";
        submitBtn.textContent = "Pagar con Tarjeta";
      }
      break;
    case "cip":
      document.querySelector("#pay-btn-cip").className = "pay-tab border border-amber-300 bg-amber-50 text-amber-900 font-bold py-1.5 rounded-lg text-[11px] shadow-sm";
      if (fieldCip) fieldCip.classList.remove("hidden");
      if (inputDni) inputDni.required = true;
      if (submitBtn) {
        submitBtn.className = "w-1/2 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs transition";
        submitBtn.textContent = "Generar CIP";
      }
      break;
    case "yape":
    default:
      metodoPagoSeleccionado = "yape";
      document.querySelector("#pay-btn-yape").className = "pay-tab border border-purple-300 bg-purple-50 text-purple-900 font-bold py-1.5 rounded-lg text-[11px] shadow-sm";
      if (fieldPhone) fieldPhone.classList.remove("hidden");
      if (inputPhone) inputPhone.required = true;
      if (submitBtn) {
        submitBtn.className = "w-1/2 py-2.5 bg-purple-700 hover:bg-purple-800 text-white font-bold rounded-lg text-xs transition";
        submitBtn.textContent = "Pagar con Yape";
      }
      break;
  }
}

function procesarPago(e) {
  e.preventDefault();

  const telefono = document.querySelector("#payPhone")?.value.replace(/\D/g, "") || "";
  const tarjeta = document.querySelector("#payCardNum")?.value.replace(/\s+/g, "") || "";
  const dni = document.querySelector("#payDni")?.value.replace(/\D/g, "") || "";

  if ((metodoPagoSeleccionado === "yape" || metodoPagoSeleccionado === "plin") && telefono.length !== 9) {
    mostrarMensajeEstado("#paymentFeedback", "Ingresa un número celular válido de 9 dígitos.", true);
    return;
  }

  if (metodoPagoSeleccionado === "card" && tarjeta.length < 12) {
    mostrarMensajeEstado("#paymentFeedback", "Ingresa un número de tarjeta válido (mínimo 12 dígitos).", true);
    return;
  }

  if (metodoPagoSeleccionado === "cip" && dni.length !== 8) {
    mostrarMensajeEstado("#paymentFeedback", "Ingresa un DNI válido de 8 dígitos.", true);
    return;
  }

  const form = document.querySelector("#paymentForm");
  const exito = document.querySelector("#successMessage");
  const titulo = document.querySelector("#successTitle");
  const codigo = document.querySelector("#cipCode");
  const monto = document.querySelector("#cipAmount");
  const desc = document.querySelector("#successDesc");

  if (form) form.classList.add("hidden");
  if (exito) exito.classList.remove("hidden");

  const aleatorio = Math.floor(100000 + Math.random() * 900000);

  if (metodoPagoSeleccionado === "yape" || metodoPagoSeleccionado === "plin") {
    if (titulo) titulo.textContent = `¡Pago Exitoso con ${metodoPagoSeleccionado.toUpperCase()}!`;
    if (codigo) codigo.textContent = `OP-${aleatorio}`;
    if (monto) monto.textContent = `Monto abonado: S/. ${precioActual.toFixed(2)} PEN`;
    if (desc) desc.textContent = "Hemos verificado tu transferencia. Tu pedido está en preparación.";
  } else if (metodoPagoSeleccionado === "card") {
    if (titulo) titulo.textContent = "¡Cobro Aprobado por la Pasarela!";
    if (codigo) codigo.textContent = `TX-${aleatorio}89`;
    if (monto) monto.textContent = `Monto cobrado: S/. ${precioActual.toFixed(2)} PEN`;
    if (desc) desc.textContent = "Tu tarjeta ha sido procesada correctamente.";
  } else {
    if (titulo) titulo.textContent = "Código CIP Generado (PagoEfectivo)";
    if (codigo) codigo.textContent = `${aleatorio}42`;
    if (monto) monto.textContent = `Monto a pagar: S/. ${precioActual.toFixed(2)} PEN`;
    if (desc) desc.textContent = "Puedes abonar este CIP desde tu banca móvil o agente cercano.";
  }

  carrito = [];
  actualizarVistaCarrito();
}

function mostrarPreparacion(titulo, preparacion) {
  asegurarModalPreparacion();
  const modal = document.querySelector("#recipeModal");
  const elTitulo = document.querySelector("#recipeTitle");
  const elCuerpo = document.querySelector("#recipeBody");
  if (!modal) return;
  if (elTitulo) elTitulo.textContent = `👩‍🍳 Preparación: ${titulo}`;
  if (elCuerpo) elCuerpo.textContent = preparacion;
  modal.classList.remove("hidden");
}

function cerrarPreparacion() {
  const modal = document.querySelector("#recipeModal");
  if (modal) modal.classList.add("hidden");
}

function asegurarModalIntranet() {
  if (document.querySelector("#portalModal")) return;

  const modalHTML = `
  <div id="portalModal" class="hidden fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
    <div class="bg-white p-5 rounded-2xl max-w-sm w-full relative shadow-2xl border border-amber-200 animate-fade-in-up">
      <div class="text-center mb-4">
        <div class="inline-flex items-center gap-1.5 bg-amber-950 text-amber-100 font-extrabold text-xs px-3 py-1.5 rounded-full mb-2">
          <span>🧁</span>
          <span>Dulce Tentación</span>
        </div>
        <h3 class="font-bold text-amber-950 text-base">Intranet de Clientes</h3>
        <p class="text-xs text-gray-500">Ingresa a tu cuenta de cliente frecuente</p>
      </div>
      <form id="portalForm" class="space-y-3">
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Correo Electrónico</label>
          <input type="email" id="portalEmail" required placeholder="cliente@correo.com" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-700 mb-1">Contraseña</label>
          <input type="password" id="portalPassword" required placeholder="••••••••" class="w-full border border-gray-300 p-2.5 rounded-lg text-xs focus:border-amber-600 outline-none">
        </div>
        <div id="portalFeedback" class="hidden"></div>
        <div class="flex gap-2 pt-2">
          <button type="button" id="closePortalBtn" class="w-1/2 py-2 bg-gray-200 text-gray-800 font-bold rounded-lg text-xs">Cancelar</button>
          <button type="submit" class="w-1/2 py-2 bakery-primary text-white font-bold rounded-lg text-xs">Ingresar</button>
        </div>
      </form>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
  registrarEventosModales();
}

function abrirIntranet() {
  asegurarModalIntranet();
  const modal = document.querySelector("#portalModal");
  const feedback = document.querySelector("#portalFeedback");
  if (feedback) {
    feedback.classList.add("hidden");
    feedback.textContent = "";
  }
  if (modal) modal.classList.remove("hidden");
}

function cerrarIntranet() {
  const modal = document.querySelector("#portalModal");
  if (modal) modal.classList.add("hidden");
}

function manejarLoginIntranet(e) {
  e.preventDefault();
  const correo = document.querySelector("#portalEmail")?.value.trim() || "";
  const clave = document.querySelector("#portalPassword")?.value || "";

  if (!correo.includes("@")) {
    mostrarMensajeEstado("#portalFeedback", "Ingresa un correo electrónico válido.", true);
    return;
  } else if (clave.length < 4) {
    mostrarMensajeEstado("#portalFeedback", "La contraseña debe tener al menos 4 caracteres.", true);
    return;
  }

  mostrarMensajeEstado("#portalFeedback", `¡Bienvenido, ${correo}! Acceso validado.`, false);
  setTimeout(() => {
    e.target.reset();
    cerrarIntranet();
  }, 900);
}

function manejarReserva(e) {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, select");
  const nombre = inputs[0]?.value.trim() || "";
  const telefono = inputs[1]?.value.replace(/\D/g, "") || "";
  const producto = inputs[2]?.value || "";

  if (nombre.length < 3) {
    mostrarMensajeEstado("#reservaFeedback", "Ingresa tu nombre completo (mínimo 3 letras).", true);
    return;
  } else if (telefono.length < 7) {
    mostrarMensajeEstado("#reservaFeedback", "Ingresa un número de teléfono válido (mínimo 7 dígitos).", true);
    return;
  } else if (!producto) {
    mostrarMensajeEstado("#reservaFeedback", "Selecciona un producto de la lista.", true);
    return;
  }

  mostrarMensajeEstado("#reservaFeedback", `¡Reserva registrada para ${nombre} (${producto})!`, false);
  e.target.reset();
}