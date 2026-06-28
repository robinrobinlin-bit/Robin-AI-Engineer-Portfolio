<template>
  <section id="ml-showcase" class="py-20 bg-[#040410]/50 relative">
    <!-- Visual Gradient Separator -->
    <div class="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>

    <div class="max-w-6xl mx-auto px-6">
      <!-- Header -->
      <div class="text-center mb-16 space-y-4">
        <span class="text-xs font-semibold text-cyan-400 uppercase tracking-widest block">Algorithm deep-dive</span>
        <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Machine Learning Showcase
        </h2>
        <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
          Interactive algorithms index, illustrating mathematical foundations, complexities, and real-world utility.
        </p>
      </div>

      <!-- Categories Filter Tabs -->
      <div class="flex flex-wrap items-center justify-center gap-2 mb-10">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="selectedCategory = cat"
          class="px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all border"
          :class="selectedCategory === cat 
            ? 'bg-gradient-to-r from-primary-dark to-secondary-dark text-white border-cyan-500/40 shadow-lg' 
            : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white'"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Algorithms Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="algo in filteredAlgorithms" 
          :key="algo.id"
          class="h-full"
        >
          <ProjectCard :project="algo" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { mlAlgorithms } from '@/data/projects.js';
import ProjectCard from './ProjectCard.vue';

const selectedCategory = ref('All');
const categories = ['All', 'Supervised', 'Unsupervised', 'Regression', 'Classification'];

const filteredAlgorithms = computed(() => {
  if (selectedCategory.value === 'All') {
    return mlAlgorithms;
  }
  const term = selectedCategory.value.toLowerCase();
  return mlAlgorithms.filter(algo => {
    return (
      algo.category.toLowerCase().includes(term) ||
      algo.tags.some(tag => tag.toLowerCase().includes(term))
    );
  });
});
</script>

<style scoped>
</style>
