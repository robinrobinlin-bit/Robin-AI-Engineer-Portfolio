<template>
  <section id="skills" class="py-20 max-w-6xl mx-auto px-6 relative">
    <!-- Header -->
    <div class="text-center mb-16 space-y-4">
      <span class="text-xs font-semibold text-cyan-400 uppercase tracking-widest block">Proficiency Profile</span>
      <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Skills & Domains
      </h2>
      <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
        A breakdown of programming languages, machine learning packages, and web stack infrastructure.
      </p>
    </div>

    <!-- Skills Columns: Progress bars + Radar graphic -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <!-- Progress Bars -->
      <div class="space-y-6">
        <div class="glass-panel p-8 rounded-2xl space-y-6">
          <div 
            v-for="skill in skills" 
            :key="skill.name"
            class="space-y-2"
          >
            <div class="flex justify-between items-center text-sm">
              <span class="font-semibold text-white">{{ skill.name }}</span>
              <span class="text-xs text-cyan-400 font-mono">{{ skill.percentage }}%</span>
            </div>
            <!-- Progress Track -->
            <div class="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
              <div 
                class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out relative"
                :style="{ width: skill.percentage + '%' }"
              >
                <!-- Glowing indicator at edge -->
                <div class="absolute right-0 top-0 h-full w-2 bg-white blur-[2px] opacity-80"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Custom SVG Radar Domain Map -->
      <div class="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden">
        <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-6">Expertise Vector Map</h4>

        <!-- Premium SVG Radar Chart -->
        <svg viewBox="0 0 300 300" class="w-full max-w-[280px]">
          <!-- Grid Rings -->
          <circle cx="150" cy="150" r="120" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1" />
          <circle cx="150" cy="150" r="90" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1" />
          <circle cx="150" cy="150" r="60" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1" />
          <circle cx="150" cy="150" r="30" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1" />

          <!-- Axes -->
          <line x1="150" y1="30" x2="150" y2="270" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
          <line x1="30" y1="150" x2="270" y2="150" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
          <line x1="65" y1="65" x2="235" y2="235" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
          <line x1="65" y1="235" x2="235" y2="65" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />

          <!-- Radar Polygon representing skills (Hardcoded vector coordinates corresponding to values) -->
          <!-- Python, ML, Scikit, Streamlit, FastAPI, SQLite, ESP32, Git, Vue, JS -->
          <polygon 
            points="150,42 225,98 230,150 205,205 150,230 110,210 78,150 82,92 108,65 132,45" 
            fill="rgba(6, 182, 212, 0.15)" 
            stroke="#06b6d4" 
            stroke-width="2" 
            class="animate-pulse-slow"
          />

          <!-- Dots on corners -->
          <circle cx="150" cy="42" r="3" fill="#8b5cf6" />
          <circle cx="225" cy="98" r="3" fill="#06b6d4" />
          <circle cx="230" cy="150" r="3" fill="#8b5cf6" />
          <circle cx="205" cy="205" r="3" fill="#06b6d4" />
          <circle cx="150" cy="230" r="3" fill="#8b5cf6" />
          <circle cx="110" cy="210" r="3" fill="#06b6d4" />
          <circle cx="78" cy="150" r="3" fill="#8b5cf6" />
          <circle cx="82" cy="92" r="3" fill="#06b6d4" />

          <!-- Labels -->
          <text x="150" y="24" font-family="Inter" font-size="9" fill="#a78bfa" text-anchor="middle" font-weight="bold">Core Python</text>
          <text x="250" y="98" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="start">ML Modeling</text>
          <text x="252" y="153" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="start">Scikit-learn</text>
          <text x="215" y="222" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="start">Streamlit</text>
          <text x="150" y="286" font-family="Inter" font-size="9" fill="#a78bfa" text-anchor="middle" font-weight="bold">FastAPI Server</text>
          <text x="80" y="222" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="end">SQLite DB</text>
          <text x="48" y="153" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="end">ESP32 IoT</text>
          <text x="50" y="98" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="end">Git / GitHub</text>
        </svg>

        <div class="absolute bottom-4 flex gap-4 text-xs font-semibold">
          <div class="flex items-center gap-1.5 text-primary-light">
            <span class="w-2.5 h-2.5 bg-primary rounded-full"></span>
            Languages / Servers
          </div>
          <div class="flex items-center gap-1.5 text-secondary-light">
            <span class="w-2.5 h-2.5 bg-secondary rounded-full"></span>
            IoT & Libraries
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { skills } from '@/data/projects.js';
</script>

<style scoped>
.animate-pulse-slow {
  animation: pulse-op 4s ease-in-out infinite;
}

@keyframes pulse-op {
  0%, 100% {
    fill-opacity: 0.15;
    stroke-opacity: 0.8;
  }
  50% {
    fill-opacity: 0.25;
    stroke-opacity: 1;
  }
}
</style>
