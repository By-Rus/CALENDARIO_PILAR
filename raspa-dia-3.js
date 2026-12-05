const scratchSection = document.getElementById("raspa-dia-3");

if (scratchSection && !scratchSection.hidden) {
  const board = document.getElementById("tablero-raspa-dia-3");
  const status = document.getElementById("estado-raspa-dia-3");
  const result = document.getElementById("resultado-raspa-dia-3");
  const targetImage = "imagenes/Dia3/Dia_3.jpg";
  const targetIndexes = new Set(shuffle(Array.from({ length: 9 }, (_, index) => index)).slice(0, 2));
  let foundCount = 0;
  let gameComplete = false;

  function shuffle(items) {
    for (let index = items.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [items[index], items[randomIndex]] = [items[randomIndex], items[index]];
    }

    return items;
  }

  function paintScratchLayer(canvas, context) {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    const width = bounds.width;
    const height = bounds.height;

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#d5b879");
    gradient.addColorStop(0.52, "#b89455");
    gradient.addColorStop(1, "#e5cd92");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(255, 255, 255, 0.22)";
    context.lineWidth = 1;
    for (let offset = -height; offset < width; offset += 15) {
      context.beginPath();
      context.moveTo(offset, 0);
      context.lineTo(offset + height, height);
      context.stroke();
    }

    context.fillStyle = "#fffaf0";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `700 ${Math.max(10, Math.min(17, width * 0.14))}px "Segoe UI", Arial, sans-serif`;
    context.fillText("RASPA", width / 2, height / 2 - 7);
    context.font = `600 ${Math.max(8, Math.min(11, width * 0.09))}px "Segoe UI", Arial, sans-serif`;
    context.fillText("PARA DESCUBRIR", width / 2, height / 2 + 12);

    context.globalCompositeOperation = "destination-out";
  }

  function getErasedRatio(canvas, context) {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let erasedPixels = 0;
    let sampledPixels = 0;

    for (let alphaIndex = 3; alphaIndex < pixels.length; alphaIndex += 16) {
      sampledPixels += 1;
      if (pixels[alphaIndex] < 128) {
        erasedPixels += 1;
      }
    }

    return erasedPixels / sampledPixels;
  }

  function updateStatusForTile(tile) {
    if (tile.isTarget) {
      foundCount += 1;
      status.textContent = foundCount === 1
        ? "¡Encontraste la primera imagen del día 3! Falta una."
        : "¡Encontraste las dos imágenes del día 3!";
    } else {
      status.textContent = `Encontraste ${tile.kind === "gato" ? "un gato" : "un perro"}. Van ${foundCount} de 2; sigue buscando.`;
    }

    if (foundCount === 2) {
      gameComplete = true;
      board.hidden = true;
      result.hidden = false;
      result.focus();
    }
  }

  function revealTile(tile) {
    if (tile.revealed || gameComplete) {
      return;
    }

    tile.revealed = true;
    tile.element.classList.add("scratch-tile--revealed");
    tile.canvas.hidden = true;
    tile.canvas.setAttribute("aria-hidden", "true");
    tile.image.alt = tile.isTarget ? "Imagen especial del día 3" : `Ilustración de ${tile.kind}`;
    tile.image.removeAttribute("aria-hidden");
    updateStatusForTile(tile);
  }

  function scratchAt(tile, point) {
    const context = tile.context;
    const brushSize = Math.max(20, tile.canvas.getBoundingClientRect().width * 0.28);
    context.globalCompositeOperation = "destination-out";
    context.lineWidth = brushSize;
    context.lineCap = "round";
    context.lineJoin = "round";

    if (tile.lastPoint) {
      context.beginPath();
      context.moveTo(tile.lastPoint.x, tile.lastPoint.y);
      context.lineTo(point.x, point.y);
      context.stroke();
    }

    context.beginPath();
    context.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
    context.fill();
    tile.lastPoint = point;
  }

  function getCanvasPoint(canvas, event) {
    const bounds = canvas.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  function createTile(index) {
    const isTarget = targetIndexes.has(index);
    const kind = Math.random() < 0.5 ? "gato" : "perro";
    const tileElement = document.createElement("div");
    const image = document.createElement("img");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });

    if (!context) {
      throw new Error("No se pudo preparar la casilla para raspar.");
    }

    tileElement.className = "scratch-tile";
    image.className = "scratch-image";
    image.src = isTarget ? targetImage : window.petIllustrations.create(kind);
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.decoding = "async";
    canvas.className = "scratch-canvas";
    canvas.setAttribute("role", "button");
    canvas.setAttribute("tabindex", "0");
    canvas.setAttribute("aria-label", `Raspa la casilla ${index + 1} para descubrir la imagen oculta.`);
    tileElement.append(image, canvas);
    board.append(tileElement);

    const tile = {
      canvas,
      context,
      element: tileElement,
      image,
      isTarget,
      kind,
      lastPoint: null,
      revealed: false,
      scratching: false,
    };

    paintScratchLayer(canvas, context);

    canvas.addEventListener("pointerdown", (event) => {
      if (tile.revealed || gameComplete) {
        return;
      }

      event.preventDefault();
      tile.scratching = true;
      tile.lastPoint = null;
      canvas.setPointerCapture(event.pointerId);
      scratchAt(tile, getCanvasPoint(canvas, event));
    });

    canvas.addEventListener("pointermove", (event) => {
      if (tile.scratching) {
        scratchAt(tile, getCanvasPoint(canvas, event));
      }
    });

    function finishScratch() {
      if (!tile.scratching) {
        return;
      }

      tile.scratching = false;
      tile.lastPoint = null;
      if (getErasedRatio(canvas, context) >= 0.3) {
        revealTile(tile);
      }
    }

    canvas.addEventListener("pointerup", finishScratch);
    canvas.addEventListener("pointercancel", finishScratch);
    canvas.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealTile(tile);
      }
    });
  }

  for (let index = 0; index < 9; index += 1) {
    createTile(index);
  }
}
