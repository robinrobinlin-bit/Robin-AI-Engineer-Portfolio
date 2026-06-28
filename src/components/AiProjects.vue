<template>
  <section id="ai-projects" class="py-20 max-w-6xl mx-auto px-6 relative">
    <!-- Header -->
    <div class="text-center mb-16 space-y-4">
      <span class="text-xs font-semibold text-primary-light uppercase tracking-widest block">Interactive Applications</span>
      <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Featured AI Projects
      </h2>
      <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
        Interactive demonstrations and predictive platforms deploying machine learning models to solve educational and commercial problems.
      </p>
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div 
        v-for="project in aiProjects" 
        :key="project.id"
        class="h-full"
      >
        <ProjectCard :project="project" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { aiProjects } from '@/data/projects.js';
import ProjectCard from './ProjectCard.vue';
</script>

<style scoped>
</style>
