const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const car = {
  x: canvas.width / 2 - 25,
  y: canvas.height - 80,
  width: 50,
  height: 80,
  speed: 5
};

const keys = { up: false, down: false, left: false, right: false };

window.addEventListener('keydown', e => {
  switch(e.key) {
    case 'ArrowUp': keys.up = true; break;
    case 'ArrowDown': keys.down = true; break;
    case 'ArrowLeft': keys.left = true; break;
    case 'ArrowRight': keys.right = true; break;
  }
});

window.addEventListener('keyup', e => {
  switch(e.key) {
    case 'ArrowUp': keys.up = false; break;
    case 'ArrowDown': keys.down = false; break;
    case 'ArrowLeft': keys.left = false; break;
    case 'ArrowRight': keys.right = false; break;
  }
});

function drawCar() {
  ctx.fillStyle = 'red';
  ctx.fillRect(car.x, car.y, car.width, car.height);
  // simple car windows
  ctx.fillStyle = 'white';
  ctx.fillRect(car.x + 12, car.y + 20, 26, 20);
}

function update() {
  if(keys.up) car.y -= car.speed;
  if(keys.down) car.y += car.speed;
  if(keys.left) car.x -= car.speed;
  if(keys.right) car.x += car.speed;

  // boundaries
  if(car.x < 0) car.x = 0;
  if(car.x + car.width > canvas.width) car.x = canvas.width - car.width;
  if(car.y < 0) car.y = 0;
  if(car.y + car.height > canvas.height) car.y = canvas.height - car.height;
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  update();
  drawCar();
  requestAnimationFrame(loop);
}

loop();