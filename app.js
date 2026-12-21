const promptField = document.querySelector("#prompt");
const counter = document.querySelector("#char-count");
const createButton = document.querySelector("#create-btn");
const notice = document.querySelector("#notice");

promptField.addEventListener("input", () => {
  counter.textContent = promptField.value.length + " / 1200";
});

createButton.addEventListener("click", () => {
  const prompt = promptField.value.trim();
  if (!prompt) {
    notice.textContent = "Escribe primero una idea para tu vídeo.";
    promptField.focus();
    return;
  }
  notice.textContent = "Idea recibida en esta pantalla. Aún no se envió a ningún servidor: falta configurar el backend y el proveedor de vídeo.";
});
