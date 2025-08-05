let display = document.getElementById("display");
let history = document.getElementById("history");
let sound = new Audio("click.mp3");
let historyList = [];

function append(value) {
  sound.play();
  if (display.value === "0") display.value = "";
  display.value += value;
}

function clearDisplay() {
  sound.play();
  display.value = "0";
}

function deleteLast() {
  sound.play();
  display.value = display.value.slice(0, -1) || "0";
}

function toggleSign() {
  sound.play();
  display.value = String(-1 * parseFloat(display.value));
}

function calculate() {
  try {
    sound.play();
    const result = eval(display.value);
    addToHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function addToHistory(entry) {
  const time = new Date().toLocaleTimeString();
  historyList.unshift(`[${time}] ${entry}`);
  if (historyList.length > 5) historyList.pop();
  history.innerHTML = historyList.join("<br>");
}
