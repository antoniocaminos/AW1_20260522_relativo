const hora = document.getElementById("hora");

const ahora = new Date();

hora.innerHTML =
  `🕒 Hora actual: ${ahora.toLocaleTimeString()}`;