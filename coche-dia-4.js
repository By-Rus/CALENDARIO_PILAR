const driveSection = document.getElementById("conduce-dia-4");

if (driveSection && !driveSection.hidden) {
  const map = document.getElementById("mapa-dia-4");
  const status = document.getElementById("estado-dia-4");
  const encounterDialog = document.getElementById("encuentro-dia-4");
  const encounterTitle = document.getElementById("titulo-encuentro-dia-4");
  const encounterImage = document.getElementById("imagen-encuentro-dia-4");
  const encounterMessage = document.getElementById("mensaje-encuentro-dia-4");
  const continueButton = document.getElementById("continuar-dia-4");
  const finalDialog = document.getElementById("final-dia-4");
  const finishButton = document.getElementById("cerrar-final-dia-4");
  const finishMessage = "La familia ya se ha encontrado..... esperemos";
  const directions = {
    up: { row: -1, column: 0, rotation: 0, label: "arriba" },
    down: { row: 1, column: 0, rotation: 180, label: "abajo" },
    left: { row: 0, column: -1, rotation: -90, label: "a la izquierda" },
    right: { row: 0, column: 1, rotation: 90, label: "a la derecha" },
  };
  const familyEncounters = [
    {
      family: true,
      row: 6,
      column: 0,
      cover: "rock",
      image: "imagenes/Dia4/Dia_4_1_optimizada.jpg",
      alt: "Mami, trabajando junto a su perrito",
      message: "Mami andaba aqui chambeandole para que descanse. Te amo mami",
    },
    {
      family: true,
      row: 3,
      column: 0,
      cover: "bush",
      image: "imagenes/Dia4/Dia_4_2_optimizada.jpg",
      alt: "Kara, la gata de la familia",
      message: "Estimada madre quisiera saber si ya puede darme cariño por que sino maullare hasta cansarle. Con amor Kara",
    },
    {
      family: true,
      row: 0,
      column: 0,
      cover: "rock",
      image: "imagenes/Dia4/Dia_4_3_optimizada.jpg",
      alt: "Kattie junto a su madre",
      message: "A ver a ver madre me das las cocretas o veremos el mundo arder. Con mucha estima Kattie sabes que te amo<3",
    },
    {
      family: true,
      row: 0,
      column: 6,
      cover: "bush",
      image: "imagenes/Dia4/Dia_4_4_optimizada.jpg",
      alt: "Chayanne y Binks, gatos de la familia",
      message: "Soy chicoto pero peligroso naci por mi madre morire por mi leche ahhhhhhh. Con amor chayanne/Binks",
    },
  ];
  const decoyEncounters = [
    { family: false, row: 6, column: 3, cover: "bush" },
    { family: false, row: 3, column: 3, cover: "rock" },
    { family: false, row: 0, column: 3, cover: "bush" },
    { family: false, row: 3, column: 6, cover: "rock" },
  ];
  const zones = [...familyEncounters, ...decoyEncounters];
  const moveButtons = Array.from(driveSection.querySelectorAll("[data-move]"));
  const player = { row: 6, column: 6, rotation: 0 };
  let familyFound = 0;
  let gameFinished = false;
  let lastMoveButton = null;

  function renderMap() {
    map.replaceChildren();

    for (let row = 0; row < 7; row += 1) {
      for (let column = 0; column < 7; column += 1) {
        const cell = document.createElement("div");
        const zone = zones.find((item) => item.row === row && item.column === column);

        cell.className = "drive-cell";
        if (zone) {
          cell.classList.add("drive-cell--zone");
          if (zone.discovered) {
            cell.classList.add("drive-cell--cleared");
          }

          const marker = document.createElement("span");
          marker.className = "drive-zone-marker";
          marker.setAttribute("aria-hidden", "true");
          marker.textContent = zone.discovered ? "✓" : zone.cover === "rock" ? "🪨" : "🌿";
          cell.append(marker);
        }

        if (player.row === row && player.column === column) {
          const car = document.createElement("span");
          car.className = "drive-car";
          car.setAttribute("aria-hidden", "true");
          car.textContent = "🚗";
          car.style.transform = `rotate(${player.rotation}deg)`;
          cell.append(car);
        }

        map.append(cell);
      }
    }

    map.setAttribute(
      "aria-label",
      `Mapa de 7 por 7. El carrito está en la fila ${player.row + 1}, columna ${player.column + 1}.`,
    );
  }

  function updateControls() {
    const isLocked = gameFinished || encounterDialog.open || finalDialog.open;

    moveButtons.forEach((button) => {
      const direction = directions[button.dataset.move];
      const nextRow = player.row + direction.row;
      const nextColumn = player.column + direction.column;
      button.disabled = isLocked
        || nextRow < 0
        || nextRow > 6
        || nextColumn < 0
        || nextColumn > 6;
    });
  }

  function openEncounter(zone) {
    if (zone.discovered || gameFinished) {
      return;
    }

    zone.discovered = true;
    if (zone.family) {
      familyFound += 1;
      encounterTitle.textContent = "¡Encontraste a tu familia!";
      encounterImage.src = zone.image;
      encounterImage.alt = zone.alt;
      encounterMessage.textContent = zone.message;
      status.textContent = `Fotos familiares encontradas: ${familyFound} de 4.`;
    } else {
      const kind = Math.random() < 0.5 ? "gato" : "perro";
      encounterTitle.textContent = "¡Un encuentro inesperado!";
      encounterImage.src = window.petIllustrations.create(kind);
      encounterImage.alt = `Ilustración de un ${kind} que no es de la familia`;
      encounterMessage.textContent = "Esta no es mi familia pero capaz algun dia si wuajajajja";
      status.textContent = `Encontraste un ${kind} que no es de la familia. Fotos familiares: ${familyFound} de 4.`;
    }

    renderMap();
    encounterDialog.showModal();
    updateControls();
    continueButton.focus();
  }

  function findNearbyZone() {
    return zones.find((zone) => (
      !zone.discovered
      && Math.abs(player.row - zone.row) + Math.abs(player.column - zone.column) <= 1
    ));
  }

  function moveCar(directionName, button) {
    if (gameFinished || encounterDialog.open || finalDialog.open) {
      return;
    }

    const direction = directions[directionName];
    const nextRow = player.row + direction.row;
    const nextColumn = player.column + direction.column;
    if (nextRow < 0 || nextRow > 6 || nextColumn < 0 || nextColumn > 6) {
      return;
    }

    lastMoveButton = button || moveButtons.find((item) => item.dataset.move === directionName);
    const zoneAtDestination = zones.find((zone) => zone.row === nextRow && zone.column === nextColumn);
    if (zoneAtDestination && !zoneAtDestination.discovered) {
      openEncounter(zoneAtDestination);
      return;
    }

    player.row = nextRow;
    player.column = nextColumn;
    player.rotation = direction.rotation;
    renderMap();

    const nearbyZone = findNearbyZone();
    if (nearbyZone) {
      openEncounter(nearbyZone);
    } else {
      status.textContent = `Conduce hacia una roca o arbusto. Fotos familiares encontradas: ${familyFound} de 4.`;
      updateControls();
    }
  }

  function continueDriving() {
    encounterDialog.close();
    if (familyFound === 4) {
      gameFinished = true;
      status.textContent = finishMessage;
      updateControls();
      finalDialog.showModal();
      finishButton.focus();
      return;
    }

    updateControls();
    if (lastMoveButton && !lastMoveButton.disabled) {
      lastMoveButton.focus();
    } else {
      status.focus();
    }
  }

  moveButtons.forEach((button) => {
    button.addEventListener("click", () => moveCar(button.dataset.move, button));
  });

  driveSection.addEventListener("keydown", (event) => {
    const keyDirections = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right",
    };
    const direction = keyDirections[event.key];

    if (direction) {
      event.preventDefault();
      moveCar(direction);
    }
  });

  continueButton.addEventListener("click", continueDriving);
  encounterDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    continueDriving();
  });
  finishButton.addEventListener("click", () => {
    finalDialog.close();
    document.querySelector(".back-link").focus();
  });

  renderMap();
  updateControls();
}
