const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const carWidth = 50;
const carHeight = 100;

const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

const roadMargin = 50;

// Car state
const car = {
  x: (canvasWidth - carWidth) / 2,
  y: canvasHeight - carHeight - 20,
  speed: 5
};

const keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
};

function drawRoad() {
  ctx.fillStyle = '#555';
  ctx.fillRect(roadMargin, 0, canvasWidth - 2 * roadMargin, canvasHeight);

  // lane divider
  ctx.strokeStyle = 'white';
  ctx.setLineDash([20, 15]);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(canvasWidth / 2, 0);
  ctx.lineTo(canvasWidth / 2, canvasHeight);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCar() {
  ctx.fillStyle = '#D32F2F';
  ctx.beginPath();
  // simple car rectangle
  ctx.fillRect(car.x, car.y, carWidth, carHeight);

  // car windows
  ctx.fillStyle = '#90CAF9';
  ctx.fillRect(car.x + 10, car.y + 15, carWidth - 20, 30);

  // wheels
  ctx.fillStyle = '#333';
  ctx.fillRect(car.x + 5, car.y + carHeight - 15, 15, 10);
  ctx.fillRect(car.x + carWidth - 20, car.y + carHeight - 15, 15, 10);
}

function update() {
  if (keys.ArrowUp) {
    car.y = Math.max(0, car.y - car.speed);
  }
  if (keys.ArrowDown) {
    car.y = Math.min(canvasHeight - carHeight, car.y + car.speed);
  }
  if (keys.ArrowLeft) {
    car.x = Math.max(roadMargin, car.x - car.speed);
  }
  if (keys.ArrowRight) {
    car.x = Math.min(canvasWidth - roadMargin - carWidth, car.x + car.speed);
  }
}

function clear() {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
}

function loop() {
  clear();
  drawRoad();
  update();
  drawCar();
  requestAnimationFrame(loop);
}

window.addEventListener('keydown', e => {
  if (e.code in keys) {
    keys[e.code] = true;
    e.preventDefault();
  }
});

window.addEventListener('keyup', e => {
  if (e.code in keys) {
    keys[e.code] = false;
    e.preventDefault();
  }
});

loop();