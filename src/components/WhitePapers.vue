<template>
  <section id="white-papers" class="py-20 bg-[#040410]/50 relative">
    <!-- Visual Separator -->
    <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>

    <div class="max-w-6xl mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-16 space-y-4">
        <span class="text-xs font-semibold text-primary-light uppercase tracking-widest block">Technical Writing & Architecture</span>
        <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          White Papers & Reports
        </h2>
        <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Rigorous analysis reports, CRISP-DM business cases, and hardware system designs documenting technical research.
        </p>
      </div>

      <!-- Papers Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(paper, index) in whitePapers" 
          :key="index"
          class="glass-panel p-6 rounded-2xl flex flex-col justify-between h-full group hover:border-purple-500/30 transition-all duration-300"
        >
          <div class="space-y-4">
            <!-- Type & Time -->
            <div class="flex justify-between items-center text-[10px] uppercase font-semibold tracking-wider text-cyan-400">
              <span>{{ paper.type }}</span>
              <span class="text-gray-500">{{ paper.readTime }}</span>
            </div>

            <!-- Title -->
            <h3 class="text-lg font-bold text-white group-hover:text-primary-light transition-colors">
              {{ paper.title }}
            </h3>

            <!-- Description -->
            <p class="text-xs md:text-sm text-gray-400 leading-relaxed">
              {{ paper.description }}
            </p>
          </div>

          <!-- Actions -->
          <div class="mt-6 pt-4 border-t border-white/5 space-y-4">
            <div class="flex flex-wrap gap-1">
              <span 
                v-for="tag in paper.tags" 
                :key="tag" 
                class="text-[9px] font-semibold bg-white/5 text-gray-300 px-2 py-0.5 rounded border border-white/5"
              >
                {{ tag }}
              </span>
            </div>

            <div class="flex items-center gap-3">
              <a 
                :href="paper.github" 
                target="_blank"
                class="flex-1 text-center py-2 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/5 transition-all"
              >
                View Repository
              </a>
              <a 
                :href="paper.demo" 
                target="_blank"
                class="px-4 py-2 text-xs font-semibold rounded-lg bg-purple-950/20 text-purple-400 border border-purple-500/20 hover:bg-purple-950/40 hover:border-purple-500/50 transition-all"
              >
                Read PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { whitePapers } from '@/data/projects.js';
</script>

<style scoped>
</style>
