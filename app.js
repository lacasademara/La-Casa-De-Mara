const WA_NUMBER = "50768469504"; // +507 6846-9504

const CATEGORIAS = ["Joyas", "Oro", "Plata", "Acero", "Relojes"];

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function llenarCategorias() {
  const select = document.getElementById("category");
  const cats = [...new Set([...CATEGORIAS, ...PRODUCTOS.map(p => p.categoria)])];
  cats.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function formatPrecio(n) {
  if (n == null) return "Precio a consultar";
  return "$" + n.toLocaleString("es-CO");
}

function crearTarjeta(p) {
  const card = document.createElement("article");
  card.className = "card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${p.nombre}, ${formatPrecio(p.precio)}`);

  const img = document.createElement("img");
  img.src = p.imagen;
  img.alt = p.nombre;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = p.categoria;

  const nombre = document.createElement("h3");
  nombre.textContent = p.nombre;

  const precio = document.createElement("p");
  precio.className = "price";
  precio.textContent = formatPrecio(p.precio);

  body.append(tag, nombre, precio);
  card.append(img, body);

  card.addEventListener("click", () => abrirModal(p));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrirModal(p);
    }
  });
  return card;
}

function renderizar() {
  const texto = normalizar(document.getElementById("search").value);
  const cat = document.getElementById("category").value;

  const filtrados = PRODUCTOS.filter(p => {
    const coincideCat = cat === "todas" || p.categoria === cat;
    const coincideTexto = texto === "" ||
                          normalizar(p.nombre).includes(texto) ||
                          normalizar(p.descripcion).includes(texto);
    return coincideCat && coincideTexto;
  });

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  if (filtrados.length === 0) {
    const vacio = document.createElement("p");
    vacio.className = "empty";
    vacio.textContent = "No se encontraron productos.";
    grid.appendChild(vacio);
    return;
  }

  const cats = [...new Set([...CATEGORIAS, ...PRODUCTOS.map(p => p.categoria)])];
  cats.forEach(c => {
    const items = filtrados.filter(p => p.categoria === c);
    if (items.length === 0) return;

    const section = document.createElement("section");
    section.className = "cat-section";

    const titulo = document.createElement("h2");
    titulo.className = "cat-title";
    titulo.textContent = c;

    const contador = document.createElement("span");
    contador.textContent = items.length === 1 ? "1 producto" : `${items.length} productos`;
    titulo.appendChild(contador);

    const cards = document.createElement("div");
    cards.className = "cards";
    items.forEach(p => cards.appendChild(crearTarjeta(p)));

    section.append(titulo, cards);
    grid.appendChild(section);
  });
}

function abrirModal(p) {
  document.getElementById("modal-img").src = p.imagen;
  document.getElementById("modal-img").alt = p.nombre;
  document.getElementById("modal-title").textContent = p.nombre;
  document.getElementById("modal-price").textContent = formatPrecio(p.precio);
  document.getElementById("modal-desc").textContent = p.descripcion;

  const detalle = p.precio == null ? "" : ` (${formatPrecio(p.precio)})`;
  const msg = encodeURIComponent(`Hola La Casita de Mara, quiero pedir: *${p.nombre}*${detalle}`);
  document.getElementById("modal-wa").href = `https://wa.me/${WA_NUMBER}?text=${msg}`;

  document.getElementById("modal").showModal();
}

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("modal").close();
});

document.getElementById("modal").addEventListener("click", e => {
  if (e.target === e.currentTarget) e.currentTarget.close();
});

document.getElementById("search").addEventListener("input", renderizar);
document.getElementById("category").addEventListener("change", renderizar);

llenarCategorias();
renderizar();
