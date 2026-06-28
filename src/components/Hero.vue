<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#03030c]">
    <!-- Animated Particle Canvas -->
    <canvas ref="canvasRef" id="particle-canvas"></canvas>

    <!-- Custom Radial Gradient Overlays -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.15),transparent_50%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.15),transparent_50%)]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,3,12,0.6),#03030c)]"></div>

    <!-- Foreground Content -->
    <div class="relative z-10 max-w-4xl px-6 text-center space-y-8">
      <!-- Welcome Badge -->
      <div 
        ref="badgeRef"
        class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-semibold tracking-widest uppercase opacity-0"
      >
        <span class="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
        AI Engineer Portfolio
      </div>

      <!-- Main Name -->
      <div class="space-y-4">
        <h1 
          ref="titleRef"
          class="text-6xl md:text-8xl font-extrabold tracking-tight text-white opacity-0"
        >
          Robin Lin
        </h1>
        
        <!-- Subtitles -->
        <p 
          ref="subtitleRef"
          class="text-lg md:text-2xl font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-white to-secondary-light opacity-0"
        >
          AI Engineer | Machine Learning | IoT | Data Analysis
        </p>
      </div>

      <!-- Overview blurb -->
      <p 
        ref="descRef"
        class="max-w-xl mx-auto text-sm md:text-base text-gray-400 leading-relaxed opacity-0"
      >
        Leveraging 25 years of robust telecommunications systems expertise to engineer intelligent models, full-stack API backends, and responsive smart IoT hardware pipelines.
      </p>

      <!-- Buttons -->
      <div 
        ref="buttonsRef"
        class="flex flex-wrap items-center justify-center gap-4 pt-4 opacity-0"
      >
        <a 
          href="#projects" 
          class="px-8 py-3.5 text-sm font-semibold text-black rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-300 hover:to-violet-400 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
        >
          View Projects
        </a>
        <a 
          href="https://github.com/robinrobinlin-bit" 
          target="_blank" 
          rel="noopener noreferrer"
          class="px-8 py-3.5 text-sm font-semibold text-white rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          GitHub Profile
        </a>
        <a 
          href="./resume.pdf" 
          target="_blank"
          class="px-8 py-3.5 text-sm font-semibold text-cyan-400 rounded-xl bg-cyan-950/20 border border-cyan-500/20 hover:bg-cyan-950/40 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Resume (PDF)
        </a>
      </div>
    </div>

    <!-- Mouse Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
      <span class="text-[10px] text-gray-500 uppercase tracking-widest">Scroll Down</span>
      <div class="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center p-1">
        <div class="w-1 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { gsap } from 'gsap';

const canvasRef = ref(null);
const badgeRef = ref(null);
const titleRef = ref(null);
const subtitleRef = ref(null);
const descRef = ref(null);
const buttonsRef = ref(null);

let animationFrameId = null;
let handleResize = null;
let handleMouseMove = null;

onMounted(() => {
  // 1. Text & UI Animations using GSAP
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to(badgeRef.value, { opacity: 1, y: 0, duration: 0.8, startAt: { y: -20 } })
    .to(titleRef.value, { opacity: 1, y: 0, duration: 1, startAt: { y: 30 } }, '-=0.5')
    .to(subtitleRef.value, { opacity: 1, y: 0, duration: 0.8, startAt: { y: 20 } }, '-=0.6')
    .to(descRef.value, { opacity: 1, y: 0, duration: 0.8, startAt: { y: 15 } }, '-=0.6')
    .to(buttonsRef.value, { opacity: 1, y: 0, duration: 0.8, startAt: { y: 15 } }, '-=0.5');

  // 2. Interactive Canvas Particles Setup
  const canvas = canvasRef.value;
  const ctx = canvas.getContext('2d');
  
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(100, Math.floor((width * height) / 15000));
  const maxDistance = 120;
  const mouse = { x: null, y: null, radius: 150 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.baseColor = Math.random() > 0.5 ? 'rgba(6, 182, 212, ' : 'rgba(139, 92, 246, ';
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.baseColor + this.alpha + ')';
      ctx.fill();
    }

    update() {
      // Bounce boundaries
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse effect
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }

      this.x += this.vx;
      this.y += this.vy;
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Draw and connect lines
  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDistance) {
          const alpha = (maxDistance - dist) / maxDistance * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          // Interpolate line colors or use cyan gradient style
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  };

  animate();

  // Resize and Mouse listeners
  handleResize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  handleMouseMove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };

  const handleMouseLeave = () => {
    mouse.x = null;
    mouse.y = null;
  };

  window.addEventListener('resize', handleResize);
  window.addEventListener('mousemove', handleMouseMove);
  window.addEventListener('mouseleave', handleMouseLeave);

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseleave', handleMouseLeave);
  });
});

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
});
</script>

<style scoped>
#particle-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: block;
}
</style>
