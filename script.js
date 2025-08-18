const mensajes = document.querySelectorAll(".mensaje");
const boton = document.getElementById("siguiente");
const descargar = document.getElementById("descargar");
let actual = 0;

boton.addEventListener("click", () => {
  mensajes[actual].classList.remove("visible");
  actual++;
  if (actual < mensajes.length) {
    mensajes[actual].classList.add("visible");
  } else {
    boton.style.display = "none";
    descargar.style.display = "inline-block"; // Muestra el botón de descarga
  }
});
