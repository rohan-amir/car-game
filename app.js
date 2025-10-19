let redLight = document.getElementById("red");
let yellowLight = document.getElementById("yellow");
let greenLight = document.getElementById("green");
let car = document.getElementById("car");
let startStopBtn = document.getElementById("startStopBtn");

const lights = [redLight, yellowLight, greenLight];
const colors = ["#d32f2f", "#fbc02d", "#388e3c"];
const offColors = ["#555", "#555", "#555"];

let current = 0;
let isRunning = false;
let challanGiven = false;

// Light sequence using async/await
async function cycleLights() {
  while (true) {
    lights.forEach((light, i) => {
      light.style.background = offColors[i];
    });

    lights[current].style.background = colors[current];
    current = (current + 1) % lights.length;
    await wait(5000); // 5 seconds delay
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Reset the car position and stop
function resetCar() {
  car.classList.remove("paused");
  car.style.animation = "none";
  void car.offsetWidth; // reflow to reset
  car.style.animation = null;
  car.classList.add("paused");
  isRunning = false;
  startStopBtn.textContent = "Start";
  challanGiven = false;
}

// Start / Stop car
function startCar() {
  car.classList.remove("paused");
  isRunning = true;
  startStopBtn.textContent = "Stop";
  challanGiven = false;
}

function stopCar() {
  car.classList.add("paused");
  isRunning = false;
  startStopBtn.textContent = "Start";
}

// Toggle button
startStopBtn.addEventListener("click", function () {
  if (!isRunning) startCar();
  else stopCar();
});

// Detect violation
function checkTrafficViolation() {
  const carRect = car.getBoundingClientRect();
  const roadWidth = window.innerWidth;
  const redOn =
    window.getComputedStyle(redLight).backgroundColor === "rgb(211, 47, 47)";
  const yellowOn =
    window.getComputedStyle(yellowLight).backgroundColor ===
    "rgb(251, 192, 45)";

  if (carRect.right > roadWidth && !challanGiven) {
    if (redOn || yellowOn) {
      challanGiven = true;
      alert("You are going to get fined $200");
      resetCar();
    }
  }
}

setInterval(checkTrafficViolation, 100);

// Start sequence
cycleLights();
car.classList.add("paused");
