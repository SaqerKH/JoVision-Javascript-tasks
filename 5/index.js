function pad(number) {
  return String(number).padStart(2, "0");
}

function formatTime(date) {
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  return `${hours}:${minutes}:${seconds}`;
}

function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerHTML = formatTime(now);
}

updateClock();
setInterval(updateClock, 1000);