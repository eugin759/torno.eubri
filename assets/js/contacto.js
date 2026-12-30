const byId = id => document.getElementById(id);
const form = byId("quote");
const topic = byId("topic");
const requested = new URLSearchParams(location.search).get("tema");
if ([...topic.options].some(option => option.value === requested)) topic.value = requested;

function compose() {
  const technical = ["cotizar", "reparar", "materiales", "roscas"].includes(topic.value);
  byId("specs").hidden = !technical;
  byId("details").placeholder = technical ? "¿Para qué sirve la pieza? ¿Tienes plano o muestra?" : "¿Cómo podemos ayudarte?";
  const client = byId("client").value.trim();
  const message = ["Hola, equipo de Maquinados Industriales EUBRI."];
  if (client) message.push("Soy " + client + ".");
  message.push("Me gustaría " + topic.selectedOptions[0].text.toLowerCase().replace("arco", "ARCO") + ".");
  if (technical) {
    for (const [field, label] of [["metal", "Material"], ["size", "Medidas y cantidad"]]) {
      const value = byId(field).value.trim();
      if (value) message.push(label + ": " + value);
    }
  }
  const details = byId("details").value.trim();
  if (details) message.push(details);
  byId("preview").textContent = byId("payload").value = message.join("\n");
}
form.addEventListener("input", compose);
form.addEventListener("submit", compose);
window.addEventListener("pageshow", compose);
compose();
