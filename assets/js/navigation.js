// Al abrir archivos con doble clic, el navegador no resuelve índices de carpeta.
if (location.protocol === "file:") {
  for (const link of document.links) {
    if (link.protocol === "file:" && link.pathname.endsWith("/")) {
      const target = new URL(link.href);
      target.pathname += "index.html";
      link.href = target.href;
    }
  }
} else if (["http:", "https:"].includes(location.protocol) && location.pathname.endsWith("/index.html")) {
  // Mantener parámetros de campaña y anclas sin volver a cargar la página.
  const url = new URL(location.href);
  url.pathname = url.pathname.slice(0, -"index.html".length);
  history.replaceState(history.state, "", url.href);
}

const floating = document.querySelector(".whatsapp-float");
if (floating) {
  const footer = document.querySelector(".site-footer");
  function avoidFooter() {
    const overlap = Math.max(0, innerHeight - footer.getBoundingClientRect().top);
    floating.style.transform = "translateY(-" + overlap + "px)";
  }
  window.addEventListener("scroll", avoidFooter, { passive: true });
  window.addEventListener("resize", avoidFooter);
  new ResizeObserver(avoidFooter).observe(document.body);
  avoidFooter();
}
