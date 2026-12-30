const lookup = document.getElementById("lookup");
const families = document.querySelector("[data-materials]");
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/al carbono\b/g, "al carbon").replace(/[^a-z0-9]/g, "");

function filterFamilies() {
  const term = normalize(lookup.value);
  let count = 0;
  for (const family of families.children) {
    const all = !term || normalize(family.querySelector("h3").textContent).includes(term) || normalize(family.querySelector(".eyebrow").textContent.slice(2)).includes(term);
    let visible = 0;
    for (const row of family.querySelectorAll("tbody tr")) {
      row.hidden = !all && !normalize(row.textContent).includes(term);
      if (!row.hidden) visible++;
    }
    family.hidden = !visible;
    count += visible;
  }
  document.getElementById("matches").textContent = count
    ? count + (count === 1 ? " grado" : " grados")
    : "Sin coincidencias. Prueba con otra palabra o consulta al taller.";
}
document.getElementById("finder").hidden = false;
lookup.addEventListener("input", filterFamilies);
document.querySelector(".family-index").addEventListener("click", () => {
  lookup.value = "";
  filterFamilies();
});
filterFamilies();


