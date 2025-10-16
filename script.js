const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const car = {
  x: canvas.width / 2 - 25,
  y: canvas.height - 120,
  width: 50,
  height: 100,
  speed: 5
};

const keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
};

function drawCar() {
  ctx.fillStyle = '#e22';
  ctx.beginPath();
  // Draw simple car shape: rectangle body
  ctx.fillRect(car.x, car.y, car.width, car.height);
  // Wheels
  ctx.fillStyle = '#111';
  ctx.fillRect(car.x + 5, car.y + 10, 15, 15);
  ctx.fillRect(car.x + 30, car.y + 10, 15, 15);
  ctx.fillRect(car.x + 5, car.y + 75, 15, 15);
  ctx.fillRect(car.x + 30, car.y + 75, 15, 15);
}

function clear() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function update() {
  if (keys.ArrowUp) {
    car.y -= car.speed;
  }
  if (keys.ArrowDown) {
    car.y += car.speed;
  }
  if (keys.ArrowLeft) {
    car.x -= car.speed;
  }
  if (keys.ArrowRight) {
    car.x += car.speed;
  }

  // Boundaries
  if (car.x < 0) car.x = 0;
  if (car.x + car.width > canvas.width) car.x = canvas.width - car.width;
  if (car.y < 0) car.y = 0;
  if (car.y + car.height > canvas.height) car.y = canvas.height - car.height;
}

function loop() {
  clear();
  update();
  drawCar();
  requestAnimationFrame(loop);
}

window.addEventListener('keydown', e => {
  if (keys.hasOwnProperty(e.key)) {
    keys[e.key] = true;
    e.preventDefault();
  }
});
window.addEventListener('keyup', e => {
  if (keys.hasOwnProperty(e.key)) {
    keys[e.key] = false;
    e.preventDefault();
  }
});

loop();