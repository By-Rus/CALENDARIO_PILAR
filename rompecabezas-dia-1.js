const puzzleSection = document.getElementById("rompecabezas-dia-1");
const puzzleBoard = document.getElementById("tablero-rompecabezas");

if (puzzleSection && !puzzleSection.hidden && puzzleBoard) {
  const puzzleStatus = document.getElementById("estado-rompecabezas");
  const restartButton = document.getElementById("mezclar-rompecabezas");
  const finalMessage = document.getElementById("frase-final-rompecabezas");
  let tiles = [];
  let moveCount = 0;
  let isSolved = false;

  function getAdjacentIndexes(index) {
    const row = Math.floor(index / 3);
    const column = index % 3;
    const adjacent = [];

    if (row > 0) adjacent.push(index - 3);
    if (row < 2) adjacent.push(index + 3);
    if (column > 0) adjacent.push(index - 1);
    if (column < 2) adjacent.push(index + 1);
    return adjacent;
  }

  function isComplete(board) {
    return board.every((tile, index) => tile === (index === 8 ? 0 : index + 1));
  }

  function makeShuffledBoard() {
    const board = Array.from({ length: 8 }, (_, index) => index + 1).concat(0);
    let blankIndex = 8;
    let previousBlankIndex = -1;

    for (let move = 0; move < 35; move += 1) {
      const options = getAdjacentIndexes(blankIndex).filter((index) => index !== previousBlankIndex);
      const nextIndex = options[Math.floor(Math.random() * options.length)];
      [board[blankIndex], board[nextIndex]] = [board[nextIndex], board[blankIndex]];
      previousBlankIndex = blankIndex;
      blankIndex = nextIndex;
    }

    return board;
  }

  function renderBoard() {
    const blankIndex = tiles.indexOf(0);
    const movableIndexes = new Set(getAdjacentIndexes(blankIndex));
    puzzleBoard.replaceChildren();

    tiles.forEach((tile, index) => {
      if (tile === 0) {
        const blank = document.createElement("span");
        blank.className = "puzzle-empty";
        blank.setAttribute("role", "img");
        blank.setAttribute("aria-label", "Espacio vacío");
        puzzleBoard.append(blank);
        return;
      }

      const piece = document.createElement("button");
      const imageIndex = tile - 1;
      const imageRow = Math.floor(imageIndex / 3);
      const imageColumn = imageIndex % 3;

      piece.className = "puzzle-piece";
      piece.type = "button";
      piece.disabled = isSolved || !movableIndexes.has(index);
      piece.dataset.piece = String(tile);
      piece.setAttribute("aria-label", `Pieza ${tile}`);
      piece.style.backgroundImage = 'url("imagenes/Dia_1.jpg")';
      piece.style.backgroundSize = "300% 300%";
      piece.style.backgroundPosition = `${imageColumn * 50}% ${imageRow * 50}%`;
      piece.addEventListener("click", () => movePiece(index));
      puzzleBoard.append(piece);
    });
  }

  function updateStatus() {
    if (isSolved) {
      puzzleStatus.textContent = `¡Rompecabezas completado en ${moveCount} movimientos!`;
      finalMessage.hidden = false;
      return;
    }

    puzzleStatus.textContent = `Movimientos: ${moveCount}. Toca una pieza junto al espacio vacío para moverla.`;
    finalMessage.hidden = true;
  }

  function movePiece(index) {
    const blankIndex = tiles.indexOf(0);
    if (isSolved || !getAdjacentIndexes(blankIndex).includes(index)) {
      return;
    }

    const movedTile = tiles[index];
    [tiles[index], tiles[blankIndex]] = [tiles[blankIndex], tiles[index]];
    moveCount += 1;
    isSolved = isComplete(tiles);
    renderBoard();
    updateStatus();

    if (!isSolved) {
      const movedPiece = puzzleBoard.querySelector(`[data-piece="${movedTile}"]`);
      if (movedPiece) movedPiece.focus();
    }
  }

  function startNewPuzzle() {
    tiles = makeShuffledBoard();
    moveCount = 0;
    isSolved = false;
    renderBoard();
    updateStatus();
  }

  restartButton.addEventListener("click", startNewPuzzle);
  startNewPuzzle();
}
