// ---------- WISHES ----------
const wishes = [
  "May the New Year bring joy, peace, and success to you and your loved ones!",
  "Wishing you happiness, good health, and prosperity throughout the year!",
  "May 2026 be filled with new opportunities and beautiful moments!",
  "Cheers to fresh beginnings and unforgettable memories!",
  "May all your dreams take flight and your goals come true this New Year!"
];

function generateWish() {
  const wishText = document.getElementById("wishText");
  const randomWish = wishes[Math.floor(Math.random() * wishes.length)];

  wishText.innerText = `🎆 Happy New Year 2026!\n${randomWish}`;

  startFireworks();
}

// ---------- FIREWORKS ----------
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let fireworksRunning = false;

function createFirework(x, y) {
  for (let i = 0; i < 80; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      life: 100,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`
    });
  }
}

function animateFireworks() {
  if (!fireworksRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.life <= 0) particles.splice(index, 1);
  });

  requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (fireworksRunning) return;

  fireworksRunning = true;

  setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;
    createFirework(x, y);
  }, 700);

  animateFireworks();
}

// Resize support
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
