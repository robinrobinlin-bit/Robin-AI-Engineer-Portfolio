<template>
  <section id="timeline" class="py-20 bg-[#040410]/50 relative">
    <!-- Visual Gradient Separator -->
    <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>

    <div class="max-w-4xl mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-20 space-y-4">
        <span class="text-xs font-semibold text-primary-light uppercase tracking-widest block">The Evolution</span>
        <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Engineering Timeline
        </h2>
        <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          From deploying enterprise telecom cloud infrastructures to engineering AI-driven software pipelines.
        </p>
      </div>

      <!-- Vertical Timeline line -->
      <div class="relative border-l border-white/10 md:translate-x-0 ml-4 md:ml-6 space-y-12">
        <div 
          v-for="(event, idx) in timeline" 
          :key="idx"
          class="relative pl-8 md:pl-10 group"
        >
          <!-- Timeline Bullet Node -->
          <div class="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#03030c] border-2 border-cyan-500 flex items-center justify-center group-hover:border-primary-light group-hover:scale-125 transition-all duration-300">
            <span class="w-1.5 h-1.5 bg-cyan-400 rounded-full group-hover:bg-primary-light"></span>
          </div>

          <!-- Glass Card Panel -->
          <div class="glass-panel p-6 rounded-2xl space-y-3 relative hover:border-cyan-500/20 transition-all duration-300">
            <!-- Year and title -->
            <div class="flex items-start md:items-center justify-between flex-col md:flex-row gap-2">
              <span class="text-xs font-bold text-cyan-400 font-mono bg-cyan-950/30 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                {{ event.year }}
              </span>
              <h3 class="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                {{ event.title }}
              </h3>
            </div>

            <!-- Subtitle -->
            <span class="text-xs font-semibold text-primary-light uppercase tracking-wider block">
              {{ event.subtitle }}
            </span>

            <!-- Details -->
            <p class="text-xs md:text-sm text-gray-400 leading-relaxed">
              {{ event.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { timeline } from '@/data/projects.js';
</script>

<style scoped>
</style>
