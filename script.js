// Typing effect
const roles = ["Web Developer", "Content Creator", "Motivator"];
let roleIndex = 0, charIndex = 0;
const typedElement = document.querySelector(".typed-role");

function typeRole() {
  if (charIndex < roles[roleIndex].length) {
    typedElement.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeRole, 100);
  } else {
    setTimeout(eraseRole, 1500);
  }
}
function eraseRole() {
  if (charIndex > 0) {
    typedElement.textContent = roles[roleIndex].substring(0, charIndex-1);
    charIndex--;
    setTimeout(eraseRole, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 500);
  }
}
typeRole();

// Futuristic particle background with connecting lines
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];
const numParticles = 100;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.dx = (Math.random() - 0.5) * 1.5;
    this.dy = (Math.random() - 0.5) * 1.5;
    this.radius = 2;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI*2, false);
    ctx.fillStyle = "white";
    ctx.fill();
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;
    if(this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if(this.y < 0 || this.y > canvas.height) this.dy *= -1;
    this.draw();
  }
}

function init() {
  particles = [];
  for(let i=0; i<numParticles; i++) {
    particles.push(new Particle());
  }
}
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => p.update());
  
  // draw connecting lines
  for(let i=0; i<particles.length; i++) {
    for(let j=i+1; j<particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `hsla(${Math.random()*360},100%,50%,0.5)`;
        ctx.stroke();
      }
    }
  }
  
  requestAnimationFrame(animate);
}

init();
animate();

// Scroll animations
const animatedElements = document.querySelectorAll(".animate");
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("show");
  });
},{threshold:0.2});
animatedElements.forEach(el=>observer.observe(el));
