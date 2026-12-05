const countriesData = {
  peru: {
    flag: "🇵🇪",
    name: "Perú (Sede Matriz)",
    desc: "Nuestra sede central de producción artesanal en la capital.",
    sedes: [
      { nombre: "Surco", dir: "Av. Alfredo Benavides 3500", telf: "(01) 271-8899" },
      { nombre: "San Juan de Lurigancho", dir: "Av. Próceres 1640", telf: "(01) 388-4422" },
      { nombre: "La Molina", dir: "Av. La Molina 1120", telf: "(01) 365-9911" }
    ]
  },
  chile: {
    flag: "🇨🇱",
    name: "Chile",
    desc: "Sucursales oficiales en Santiago y Viña del Mar.",
    sedes: [
      { nombre: "Santiago Centro", dir: "Av. Providencia 2200, Santiago", telf: "+56 2 2345 6789" },
      { nombre: "Viña del Mar", dir: "Calle Valparaíso 450, Viña del Mar", telf: "+56 3 2987 6543" }
    ]
  },
  colombia: {
    flag: "🇨🇴",
    name: "Colombia",
    desc: "Franquicias en Bogotá y Medellín.",
    sedes: [
      { nombre: "Bogotá Zona Rosa", dir: "Carrera 11 # 82-01, Bogotá", telf: "+57 1 610 9988" },
      { nombre: "Medellín El Poblado", dir: "Calle 10 # 43E-12, Medellín", telf: "+57 4 312 4455" }
    ]
  },
  mexico: {
    flag: "🇲🇽",
    name: "México",
    desc: "Puntos de venta en Ciudad de México y Guadalajara.",
    sedes: [
      { nombre: "CDMX Polanco", dir: "Av. Presidente Masaryk 120, CDMX", telf: "+52 55 5280 1122" },
      { nombre: "Guadalajara Zapopan", dir: "Av. Patria 888, Guadalajara", telf: "+52 33 3615 3344" }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("country-content")) {
    selectCountry("peru");
  }
});

function selectCountry(countryKey) {
  const country = countriesData[countryKey];
  document.querySelectorAll(".country-btn").forEach(btn => {
    btn.className = "country-btn bg-white border border-amber-200 text-amber-900 font-bold px-4 py-2 rounded-xl text-xs hover:bg-amber-50";
  });
  document.getElementById("btn-" + countryKey).className = "country-btn bg-amber-600 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm";

  let html = `
    <div class="mb-4">
      <h3 class="font-bold text-amber-950 text-lg flex items-center gap-2">${country.flag} ${country.name}</h3>
      <p class="text-xs text-gray-600">${country.desc}</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  `;

  country.sedes.forEach(s => {
    html += `
      <div class="p-4 border border-amber-100 bg-amber-50/50 rounded-xl">
        <h4 class="font-bold text-amber-900 text-sm mb-1">📍 Sede ${s.nombre}</h4>
        <p class="text-xs text-gray-700"><strong>Dirección:</strong> ${s.dir}</p>
        <p class="text-xs text-gray-700 mt-1"><strong>Teléfono:</strong> ${s.telf}</p>
      </div>
    `;
  });

  html += `</div>`;
  document.getElementById("country-content").innerHTML = html;
}