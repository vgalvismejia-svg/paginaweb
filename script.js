// Validación simple del formulario
document.getElementById("formContacto").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const resultado = document.getElementById("resultado");

    if (nombre === "" || email === "" || mensaje === "") {
        resultado.textContent = "Por favor, completa todos los campos.";
        resultado.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
        resultado.textContent = "Por favor, ingresa un correo electrónico válido.";
        resultado.style.color = "red";
    } else {
        resultado.textContent = `Gracias ${nombre}, tu mensaje ha sido enviado correctamente.`;
        resultado.style.color = "green";
        document.getElementById("formContacto").reset();
    }
});
