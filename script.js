(function () {
  var button = document.getElementById("change-message-btn");
  var message = document.getElementById("interactive-message");

  if (!button || !message) {
    return;
  }

  var originalText = "Pulsa el botón para comprobar que JavaScript funciona.";
  var updatedText = "JavaScript funciona correctamente. El despliegue desde GitHub está listo.";
  var showingUpdated = false;

  button.addEventListener("click", function () {
    showingUpdated = !showingUpdated;
    message.textContent = showingUpdated ? updatedText : originalText;
    button.textContent = showingUpdated ? "Restaurar mensaje" : "Cambiar mensaje";
  });
})();
