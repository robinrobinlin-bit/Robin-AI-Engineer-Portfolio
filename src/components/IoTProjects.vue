<template>
  <section id="iot-projects" class="py-20 bg-[#040410]/50 relative">
    <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>

    <div class="max-w-6xl mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-16 space-y-4">
        <span class="text-xs font-semibold text-cyan-400 uppercase tracking-widest block">Hardware & Telemetry</span>
        <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          IoT Systems Engineering
        </h2>
        <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Robust, distributed sensor systems uploading environmental analytics to backend endpoints.
        </p>
      </div>

      <!-- Main Columns: Content + Diagram -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Content Side -->
        <div class="space-y-6">
          <div class="glass-panel p-8 rounded-2xl space-y-6">
            <div>
              <h3 class="text-2xl font-bold text-white">{{ iotProject.title }}</h3>
              <p class="text-sm text-cyan-400 mt-1">Status: Operational & Deployed</p>
            </div>
            
            <p class="text-gray-300 text-sm md:text-base leading-relaxed">
              {{ iotProject.description }}
            </p>

            <!-- Technical Steps -->
            <div class="space-y-4 pt-2">
              <div 
                v-for="(step, idx) in iotProject.architecture" 
                :key="idx"
                class="flex gap-4 items-start"
              >
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5 shadow-md">
                  {{ idx + 1 }}
                </div>
                <div>
                  <h4 class="text-sm font-semibold text-white">{{ step.step }}</h4>
                  <p class="text-xs text-gray-400 mt-0.5 leading-relaxed">{{ step.detail }}</p>
                </div>
              </div>
            </div>

            <!-- Tech Tags & Button -->
            <div class="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap gap-1.5">
                <span 
                  v-for="tech in iotProject.tech" 
                  :key="tech"
                  class="text-[10px] font-semibold bg-white/5 text-cyan-300 border border-white/5 px-2.5 py-1 rounded-full"
                >
                  {{ tech }}
                </span>
              </div>
              <a 
                :href="iotProject.github" 
                target="_blank"
                class="px-5 py-2.5 text-xs font-semibold text-white rounded-lg bg-gradient-to-r from-primary-dark to-secondary-dark hover:from-primary hover:to-secondary transition-all"
              >
                View Repository
              </a>
            </div>
          </div>
        </div>

        <!-- Diagram Side -->
        <div class="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center relative overflow-hidden group min-h-[400px]">
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-6">Real-Time Data Pipeline</h4>
          
          <!-- Interactive Diagram Design using SVG -->
          <svg viewBox="0 0 400 320" class="w-full max-w-[340px] drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <!-- Node 1: Sensor -->
            <g transform="translate(60, 60)">
              <circle cx="0" cy="0" r="32" fill="#0b132b" stroke="#06b6d4" stroke-width="2" />
              <circle cx="0" cy="0" r="2" fill="#06b6d4" class="animate-ping" />
              <text x="0" y="5" font-family="Inter" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">ESP32</text>
              <text x="0" y="48" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="middle">DHT11 Telemetry</text>
            </g>

            <!-- Connector 1 -> 2 (FastAPI) -->
            <path d="M 92 60 L 308 60" stroke="rgba(255,255,255,0.1)" stroke-width="2" />
            <path d="M 92 60 L 308 60" stroke="url(#cyan-grad)" stroke-width="2" stroke-dasharray="8 12" class="animate-dash" />

            <!-- Node 2: FastAPI Server -->
            <g transform="translate(340, 60)">
              <circle cx="0" cy="0" r="32" fill="#0b132b" stroke="#8b5cf6" stroke-width="2" />
              <text x="0" y="5" font-family="Inter" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">FastAPI</text>
              <text x="0" y="48" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="middle">RESTful Ingest</text>
            </g>

            <!-- Connector 2 -> 3 (SQLite) -->
            <path d="M 340 92 L 340 228" stroke="rgba(255,255,255,0.1)" stroke-width="2" />
            <path d="M 340 92 L 340 228" stroke="url(#purple-grad)" stroke-width="2" stroke-dasharray="8 12" class="animate-dash-down" />

            <!-- Node 3: SQLite DB -->
            <g transform="translate(340, 260)">
              <rect x="-32" y="-20" width="64" height="40" rx="6" fill="#0b132b" stroke="#06b6d4" stroke-width="2" />
              <text x="0" y="5" font-family="Inter" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">SQLite</text>
              <text x="0" y="32" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="middle">Relational Store</text>
            </g>

            <!-- Connector 3 -> 4 (Dashboard) -->
            <path d="M 308 260 L 92 260" stroke="rgba(255,255,255,0.1)" stroke-width="2" />
            <path d="M 308 260 L 92 260" stroke="url(#cyan-grad)" stroke-width="2" stroke-dasharray="8 12" class="animate-dash-left" />

            <!-- Node 4: Dashboard UI -->
            <g transform="translate(60, 260)">
              <circle cx="0" cy="0" r="32" fill="#0b132b" stroke="#8b5cf6" stroke-width="2" />
              <text x="0" y="5" font-family="Inter" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">Dashboard</text>
              <text x="0" y="48" font-family="Inter" font-size="9" fill="#9ca3af" text-anchor="middle">Vue / Chart.js</text>
            </g>

            <!-- Connector 4 -> 1 (Request flow) -->
            <path d="M 60 228 L 60 92" stroke="rgba(255,255,255,0.05)" stroke-width="1" stroke-dasharray="4 4" />

            <!-- Gradient Definitions -->
            <defs>
              <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#06b6d4" stop-opacity="1" />
                <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="purple-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#8b5cf6" stop-opacity="1" />
                <stop offset="100%" stop-color="#06b6d4" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <!-- Status badge indicator -->
          <div class="absolute bottom-4 right-4 flex items-center gap-1.5 text-xs text-green-400">
            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Database synced
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { iotProject } from '@/data/projects.js';
</script>

<style scoped>
/* SVG Flow Animation keyframes */
.animate-dash {
  animation: stroke-move 4s linear infinite;
}

.animate-dash-down {
  animation: stroke-move-down 4s linear infinite;
}

.animate-dash-left {
  animation: stroke-move-left 4s linear infinite;
}

@keyframes stroke-move {
  to {
    stroke-dashoffset: -40;
  }
}

@keyframes stroke-move-down {
  to {
    stroke-dashoffset: -40;
  }
}

@keyframes stroke-move-left {
  to {
    stroke-dashoffset: 40;
  }
}
</style>
