const WORKER_URL =
  "https://bitter-cherry-21c7.zaylin8908.workers.dev";

const formulario = document.getElementById("miFormulario");

if (formulario) {

  formulario.addEventListener("submit", async function(e) {

    e.preventDefault();

    const boton = formulario.querySelector(
      'button[type="submit"]'
    );

    const estado = document.getElementById("estado");

    const formData = new FormData(formulario);

    const datos = Object.fromEntries(formData.entries());

    let REDIRECCION = "muco.html";

    // Formulario de vivo.html
    if (
      Object.prototype.hasOwnProperty.call(datos, "yefo")
    ) {
      REDIRECCION = "any.html";
    }

    // Formulario de 33.html
    else if (
      Object.prototype.hasOwnProperty.call(datos, "nombre3")
    ) {
      REDIRECCION = "lodo.html";
    }

    if (boton) {
      boton.disabled = true;
    }

    if (estado) {
      estado.textContent = "Enviando pedido...";
    }

    try {

      const respuesta = await fetch(WORKER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo enviar el pedido");
      }

      window.location.assign(REDIRECCION);

    } catch (error) {

      if (estado) {
        estado.textContent =
          "No se pudo enviar el pedido. Inténtalo nuevamente.";
      } else {
        alert("No se pudo enviar el pedido.");
      }

      if (boton) {
        boton.disabled = false;
      }

    }

  });

}
