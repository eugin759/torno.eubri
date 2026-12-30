async function loadJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`No se pudo cargar ${url}`);
  const items = await response.json();
  if (!Array.isArray(items) || !items.length) throw new Error(`Sin contenido en ${url}`);
  return items;
}

function familyMarkup(item, i) {
  const escape = text => String(text).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
  const rows = item.grados.map(({grado, propiedad, uso}) =>
    `<tr><th scope="row">${escape(grado)}</th><td>${escape(propiedad)}</td><td>${escape(uso)}</td></tr>`
  ).join("\n");
  return `<article class="family" id="${escape(item.id)}">
  <div><p class="eyebrow">${String(i+1).padStart(2,"0")} · ${escape(item.norma)}</p>
  <h3>${escape(item.nombre)}</h3>
  ${item.imagen ? '<img loading="lazy" alt="'+escape(item.nombre)+'" src="'+escape(item.imagen)+'">' : ""}
  <p>${escape(item.descripcion)}</p></div>
  <div><table aria-label="${escape(item.nombre)}"><thead><tr><th scope="col">Grado</th><th scope="col">Propiedades</th><th scope="col">Aplicaciones</th></tr></thead>
  <tbody>${rows}</tbody></table>
  <p class="note"><strong>Para cotizar</strong> · ${escape(item.considerar)}</p></div>
</article>`;
}

async function renderMaterials() {
  const container = document.querySelector("[data-materials]");
  if (!container) return;
  try {
    const items = await loadJson("../data/materiales.json");
    const markup = items.map(familyMarkup).join("\n");
    if (container.innerHTML.trim() !== markup) {
      container.innerHTML = markup;
      document.getElementById("lookup").dispatchEvent(new Event("input"));
    }
  } catch (error) {
    console.warn("Se conserva la guía incluida en la página.", error);
  }
}

async function renderPortfolio() {
  const container = document.querySelector("[data-portfolio]");
  if (!container) return;
  try {
    const items = await loadJson("../data/portafolio.json");
    container.replaceChildren(...items.map(item => {
      const slot = document.createElement("article");
      slot.className = "portfolio-slot";
      const content = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = item.titulo;
      const description = document.createElement("p");
      description.textContent = item.descripcion;
      content.append(title, description);
      if (item.medio) {
        const media = document.createElement(item.tipo === "video" ? "video" : "img");
        media.src = item.medio;
        if (item.tipo === "video") {
          media.controls = true;
          media.preload = "none";
          media.setAttribute("aria-label", item.titulo);
        } else {
          media.loading = "lazy";
          media.alt = item.titulo;
        }
        content.prepend(media);
      }
      slot.append(content);
      return slot;
    }));
  } catch (error) {
    console.warn("Se conserva el portafolio incluido en la página.", error);
  }
}

if (location.protocol !== "file:") {
  renderMaterials();
  renderPortfolio();
}
