function getUnlockedDayCount() {
  const today = new Date();
  const adventYear = today.getMonth() === 11
    ? today.getFullYear()
    : today.getFullYear() - 1;
  const firstDay = new Date(adventYear, 11, 1);
  const lastDay = new Date(adventYear, 11, 24, 23, 59, 59, 999);

  if (today < firstDay) {
    return 0;
  }

  if (today >= lastDay) {
    return 24;
  }

  return Math.min(today.getDate(), 24);
}

const calendar = document.getElementById("calendario");

if (calendar) {
  const unlockedDayCount = getUnlockedDayCount();
  const status = document.getElementById("estado-calendario");

  for (let day = 1; day <= 24; day += 1) {
    const isUnlocked = day <= unlockedDayCount;
    const door = document.createElement(isUnlocked ? "a" : "button");
    const number = document.createElement("span");
    const label = document.createElement("span");
    const formattedDay = String(day).padStart(2, "0");

    door.className = `day-door${isUnlocked ? "" : " day-door--locked"}`;
    if (isUnlocked) {
      door.href = `sorpresa.html?dia=${day}`;
      door.setAttribute("aria-label", `Abrir la sorpresa del día ${day}`);
      label.textContent = "Abrir sorpresa";
    } else {
      door.type = "button";
      door.disabled = true;
      door.setAttribute("aria-label", `Día ${day}, todavía cerrado`);
      label.textContent = `Se abre el ${day}`;
    }

    number.className = "day-number";
    number.textContent = formattedDay;
    label.className = "day-label";
    door.append(number, label);
    calendar.append(door);
  }

  if (unlockedDayCount === 0) {
    status.textContent = "Las sorpresas empezarán a abrirse el 1 de diciembre.";
  } else if (unlockedDayCount === 24) {
    status.textContent = "Ya puedes abrir las 24 sorpresas. Disfrútalas.";
  } else {
    status.textContent = `Ya puedes abrir los días 1 al ${unlockedDayCount}. El día ${unlockedDayCount + 1} se abrirá el ${unlockedDayCount + 1} de diciembre.`;
  }
}

const surprisePage = document.querySelector("[data-pagina-sorpresa]");

if (surprisePage) {
  const requestedDay = Number(new URLSearchParams(window.location.search).get("dia"));
  const title = document.getElementById("titulo-sorpresa");
  const message = document.getElementById("mensaje-sorpresa");
  const isValidDay = Number.isInteger(requestedDay) && requestedDay >= 1 && requestedDay <= 24;

  if (!isValidDay) {
    title.textContent = "Sorpresa no encontrada";
    message.textContent = "Vuelve al calendario y elige uno de los 24 días.";
  } else if (requestedDay > getUnlockedDayCount()) {
    title.textContent = "Esta puerta sigue cerrada";
    message.textContent = `La sorpresa del día ${requestedDay} estará disponible el ${requestedDay} de diciembre.`;
  } else {
    const formattedDay = String(requestedDay).padStart(2, "0");
    document.title = `Sorpresa del día ${formattedDay}`;
    title.textContent = `Día ${formattedDay}`;
    if (requestedDay === 1) {
      message.textContent = "Completa el rompecabezas 3 × 3 para descubrir un mensaje especial.";
      document.getElementById("rompecabezas-dia-1").hidden = false;
    } else if (requestedDay === 2) {
      message.textContent = "Recorre nuestros recuerdos y descubre lo que cada día significa para mí.";
      document.getElementById("carrusel-dia-2").hidden = false;
    } else if (requestedDay === 3) {
      message.textContent = "Raspa hasta ganar";
      document.getElementById("raspa-dia-3").hidden = false;
    } else if (requestedDay === 4) {
      message.textContent = "Conduce el carrito y explora las rocas y arbustos.";
      document.getElementById("conduce-dia-4").hidden = false;
    } else if (requestedDay === 5) {
      message.textContent = "Responde estas preguntas pensando en todo lo que sueñas para nosotros.";
      document.getElementById("formulario-dia-5").hidden = false;
    } else {
      message.textContent = "Aquí puedes escribir la sorpresa especial de este día.";
    }
  }
}
