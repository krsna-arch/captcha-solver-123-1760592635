const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const car = {
  x: canvas.width / 2 - 20,
  y: canvas.height - 100,
  width: 40,
  height: 70,
  speed: 5,
  color: 'red'
};

const keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false
};

function drawCar() {
  ctx.fillStyle = car.color;
  ctx.beginPath();
  ctx.moveTo(car.x + car.width / 2, car.y);
  ctx.lineTo(car.x + car.width, car.y + car.height / 4);
  ctx.lineTo(car.x + car.width, car.y + car.height * 3 / 4);
  ctx.lineTo(car.x + car.width / 2, car.y + car.height);
  ctx.lineTo(car.x, car.y + car.height * 3 / 4);
  ctx.lineTo(car.x, car.y + car.height / 4);
  ctx.closePath();
  ctx.fill();

  // Windows
  ctx.fillStyle = '#a0c4ff';
  ctx.fillRect(car.x + 8, car.y + 15, 10, 15);
  ctx.fillRect(car.x + 22, car.y + 15, 10, 15);
}

function update() {
  if(keys.ArrowUp && car.y > 0) car.y -= car.speed;
  if(keys.ArrowDown && car.y + car.height < canvas.height) car.y += car.speed;
  if(keys.ArrowLeft && car.x > 0) car.x -= car.speed;
  if(keys.ArrowRight && car.x + car.width < canvas.width) car.x += car.speed;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw road lines
  ctx.fillStyle = '#555';
  ctx.fillRect(canvas.width / 4, 0, canvas.width / 2, canvas.height);

  ctx.strokeStyle = 'white';
  ctx.lineWidth = 4;
  ctx.setLineDash([20, 20]);
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();

  ctx.setLineDash([]);
  drawCar();
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

document.addEventListener('keydown', e => {
  if(keys.hasOwnProperty(e.key)) {
    keys[e.key] = true;
  }
});

document.addEventListener('keyup', e => {
  if(keys.hasOwnProperty(e.key)) {
    keys[e.key] = false;
  }
});

gameLoop();