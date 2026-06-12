// Función que se ejecuta cuando el usuario hace clic en el botón Rojo o Azul
function playGame() {
    // Array con las dos opciones posibles
    const opciones = ["¡Has ganado! 🎉", "¡Has perdido! ❌"];

    // Elige un índice aleatorio (0 o 1)
    const resultadoAleatorio = opciones[Math.floor(Math.random() * opciones.length)];

    // Insertamos el mensaje en el HTML
    document.getElementById("result-message").textContent = resultadoAleatorio;

    // Cambiamos el color del texto según el resultado
    const mensajeElemento = document.getElementById("result-message");
    if (resultadoAleatorio.includes("ganado")) {
        mensajeElemento.style.color = "#38a169"; // Verde para ganar
    } else {
        mensajeElemento.style.color = "#e53e3e"; // Rojo para perder
    }

    // Ocultamos los botones de juego y mostramos la zona de resultados
    document.getElementById("choices").classList.add("hidden");
    document.getElementById("result-area").classList.remove("hidden");
}

// Función para reiniciar el juego y volver a elegir
function resetGame() {
    // Volvemos a mostrar los botones de juego y ocultamos el resultado
    document.getElementById("choices").classList.remove("hidden");
    document.getElementById("result-area").classList.add("hidden");
}