const viewer = document.querySelector("#visor-imagen");
const viewerImage = viewer?.querySelector(".visor-imagen-foto");
const viewerTitle = viewer?.querySelector(".visor-imagen-titulo");
const closeButton = viewer?.querySelector(".visor-imagen-cerrar");

if (
  !(viewer instanceof HTMLDialogElement) ||
  !(viewerImage instanceof HTMLImageElement) ||
  !(viewerTitle instanceof HTMLElement) ||
  !(closeButton instanceof HTMLButtonElement)
) {
  throw new Error("No se pudo inicializar el visor de imágenes.");
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest(".imagen-mob-boton, .imagen-juego-boton");

  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const image = button.querySelector("img");
  const label = button.getAttribute("aria-label");

  if (!(image instanceof HTMLImageElement) || !label) {
    throw new Error("Falta la imagen o el nombre del mob para abrir el visor.");
  }

  const imageName = label.replace(/^Ampliar imagen de /, "");
  viewerImage.src = image.src;
  viewerImage.alt = imageName;
  viewerTitle.textContent = imageName;
  viewer.showModal();
});

closeButton.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) {
    viewer.close();
  }
});
