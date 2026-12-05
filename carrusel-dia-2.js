const carousel = document.getElementById("carrusel-dia-2");

if (carousel && !carousel.hidden) {
  const stage = carousel.querySelector(".carousel-stage");
  const content = document.getElementById("contenido-carrusel-dia-2");
  const image = document.getElementById("foto-carrusel-dia-2");
  const message = document.getElementById("mensaje-carrusel-dia-2");
  const messageText = document.getElementById("texto-carrusel-dia-2");
  const status = document.getElementById("estado-carrusel-dia-2");
  const previousButton = document.getElementById("anterior-carrusel-dia-2");
  const nextButton = document.getElementById("siguiente-carrusel-dia-2");
  const slides = [];

  function addPhotos(firstPhoto, lastPhoto) {
    for (let photoNumber = firstPhoto; photoNumber <= lastPhoto; photoNumber += 1) {
      slides.push({
        type: "photo",
        src: `imagenes/Dia2/Dia_2_${photoNumber}.jpg`,
        alt: `Recuerdo ${photoNumber} de nuestros días juntos`,
      });
    }
  }

  function addMessage(text) {
    slides.push({ type: "message", text });
  }

  addPhotos(1, 2);
  addMessage("Días contigo");
  addPhotos(3, 4);
  addMessage("Días con nuestra familia");
  addPhotos(5, 6);
  addMessage("Días de felicidad");
  addPhotos(7, 9);
  addMessage("Días de viaje");
  addPhotos(10, 12);
  addMessage("Días de chambear pa los niños");
  addPhotos(13, 13);
  addMessage("Días de vivir siempre a tu lado");

  let currentSlide = 0;
  let isAnimating = false;

  function renderSlide() {
    const slide = slides[currentSlide];
    const isPhoto = slide.type === "photo";

    image.hidden = !isPhoto;
    message.hidden = isPhoto;
    if (isPhoto) {
      image.src = slide.src;
      image.alt = slide.alt;
    } else {
      messageText.textContent = slide.text;
    }

    status.textContent = `Diapositiva ${currentSlide + 1} de ${slides.length}`;
    previousButton.disabled = isAnimating || currentSlide === 0;
    nextButton.disabled = isAnimating || currentSlide === slides.length - 1;
  }

  function moveSlide(direction) {
    const nextSlide = currentSlide + direction;
    if (isAnimating || nextSlide < 0 || nextSlide >= slides.length) {
      return;
    }

    const outgoing = content.cloneNode(true);
    outgoing.removeAttribute("id");
    outgoing.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
    outgoing.setAttribute("aria-hidden", "true");
    outgoing.className = `carousel-content carousel-content--leave-${direction > 0 ? "next" : "previous"}`;
    stage.append(outgoing);

    currentSlide = nextSlide;
    isAnimating = true;
    renderSlide();
    content.classList.add(`carousel-content--enter-${direction > 0 ? "next" : "previous"}`);

    let transitionFinished = false;
    function finishTransition() {
      if (transitionFinished) {
        return;
      }

      transitionFinished = true;
      outgoing.remove();
      content.classList.remove("carousel-content--enter-next", "carousel-content--enter-previous");
      content.removeEventListener("animationend", finishTransition);
      content.removeEventListener("animationcancel", finishTransition);
      isAnimating = false;
      renderSlide();
    }

    content.addEventListener("animationend", finishTransition);
    content.addEventListener("animationcancel", finishTransition);
  }

  previousButton.addEventListener("click", () => moveSlide(-1));
  nextButton.addEventListener("click", () => moveSlide(1));

  renderSlide();
}
