const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

ctx.fillStyle = "rgba(40, 39, 46, 1)";
ctx.strokeStyle = "black";

class Particle {
  constructor(effect) {
    this.effect = effect;
    this.radius = Math.random() * 12 + 3;
    this.x =
      Math.random() * (this.effect.width - 2 * this.radius) + this.radius;
    this.y =
      Math.random() * (this.effect.height - 2 * this.radius) + this.radius;
    this.vx = Math.random() * 2 - 0.8;
    this.vy = Math.random() * 2 - 0.8;
  }
  draw(context) {
    context.beginPath();
    context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    context.fill();
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x + this.radius > innerWidth || this.x - this.radius < 0) {
      this.vx = -this.vx;
    }
    if (this.y + this.radius > innerHeight || this.y - this.radius < 0) {
      this.vy = -this.vy;
    }
  }
}

class Effect {
  constructor(
    canvas //  Gets the above canvas element 4
  ) {
    this.canvas = canvas; // Uses that canvas parameter to initialize its canvas element
    this.width = this.canvas.width;
    this.height = this.canvas.height;
    this.particles = [];
    this.numberOfParticles = 50;
    this.createParticles();
  }
  createParticles() {
    for (let i = 0; i < this.numberOfParticles; i++) {
      this.particles.push(new Particle(this));
    }
  }
  handleParticles(context) {
    //Draws lines first 
    const maxDistance = 150;
    for (let i = 0; i < this.numberOfParticles; i++) {
      for (let j = i; j < this.numberOfParticles; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDistance) {
          context.beginPath();
          context.moveTo(this.particles[i].x, this.particles[i].y);
          context.lineTo(this.particles[j].x, this.particles[j].y);
          context.stroke();
        }
      }
    }

    //Then  draws the circles using this forEach loop structure
    this.particles.forEach((particle) => {
      particle.draw(context);
      particle.update();
    });
  }
}; //end of Effect class

let effect = new Effect(canvas); // This is the first main thing executed. It makes an array and fills it with all the circles. Like init function
window.addEventListener("resize",()=>{
canvas.width = innerWidth;
canvas.height = innerHeight;
//Modifying the canvas width or height completely resets the canvas including its fillStyles and colors
ctx.fillStyle = "rgba(40, 39, 46, 1)";
ctx.strokeStyle = "black";
  effect = new Effect(canvas);
})
function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  effect.handleParticles(ctx);
  requestAnimationFrame(animate);
}

animate();
