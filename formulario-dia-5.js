const questionnaireForm = document.getElementById("respuestas-dia-5");

if (questionnaireForm) {
  const requiredAnswers = Array.from(questionnaireForm.querySelectorAll("textarea[required]"));
  const commentField = document.getElementById("comentario-dia-5");
  const sendButton = document.getElementById("enviar-whatsapp-dia-5");
  const status = document.getElementById("estado-dia-5");
  const whatsappNumber = "51927372237";
  const questionLabels = [
    "¿Qué es lo que más te gustaría hacer en el mundo?",
    "¿Qué esperas de nosotros para el próximo año?",
    "¿Quieres tener otro perrito?",
    "¿De cuántos gatos estamos hablando para adoptar?",
    "¿Te gustaría mudarte?",
    "¿Qué carro de los que vimos prefieres?",
    "¿De cuántos baltos hablamos?",
  ];

  function updateFormState() {
    const isComplete = requiredAnswers.every((field) => field.value.trim().length > 0);
    sendButton.hidden = !isComplete;
    status.textContent = isComplete
      ? "¡Listo! Ya puedes preparar tus respuestas en WhatsApp."
      : "Completa las siete respuestas para preparar el mensaje.";
  }

  questionnaireForm.addEventListener("input", updateFormState);
  questionnaireForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstUnanswered = requiredAnswers.find((field) => field.value.trim().length === 0);

    if (firstUnanswered) {
      firstUnanswered.focus();
      updateFormState();
      return;
    }

    const answers = requiredAnswers.map((field, index) => (
      `${index + 1}. ${questionLabels[index]}\n${field.value.trim()}`
    ));
    const comment = commentField.value.trim() || "Sin comentarios adicionales.";
    const message = [
      "Respuestas del día 5:",
      "",
      ...answers,
      "",
      "¿Qué más te gustaría que sepa?",
      comment,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      status.textContent = "WhatsApp se abrió con tus respuestas. Confirma el envío allí.";
    } else {
      status.textContent = "El navegador bloqueó la ventana. Permite ventanas emergentes e inténtalo otra vez.";
    }
  });
}
