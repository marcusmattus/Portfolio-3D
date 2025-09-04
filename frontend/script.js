// This file is reserved for your 3D animation logic.
// You can use Three.js or another WebGL library to create
// interactive visuals on the canvas with id "heroCanvas".

// Example placeholder: fill the canvas with a moving gradient.
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let hue = 0;

function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}

function draw() {
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, `hsl(${hue}, 60%, 50%)`);
  gradient.addColorStop(1, `hsl(${(hue + 60) % 360}, 60%, 50%)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  hue = (hue + 1) % 360;
  requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize();
draw();