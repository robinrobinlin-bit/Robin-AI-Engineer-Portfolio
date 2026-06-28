<template>
  <div class="glass-panel glass-panel-hover flex flex-col justify-between h-full p-6 rounded-2xl relative overflow-hidden group">
    <!-- Neon Corner Accent -->
    <div class="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-primary to-secondary blur-2xl opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>

    <div class="space-y-4">
      <!-- Title & Category -->
      <div>
        <span v-if="project.category" class="text-xs font-semibold text-cyan-400 tracking-wider uppercase block mb-1">
          {{ project.category }}
        </span>
        <h3 class="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
          {{ project.title }}
        </h3>
      </div>

      <!-- Description -->
      <p class="text-sm text-gray-300 leading-relaxed line-clamp-3">
        {{ project.description }}
      </p>

      <!-- Custom math or key stat if present (for algorithms) -->
      <div v-if="project.mathFormula" class="py-2 px-3 bg-white/5 rounded-lg border border-white/5 font-mono text-xs text-primary-light">
        <code>{{ project.mathFormula }}</code>
      </div>
    </div>

    <!-- Actions & Tags -->
    <div class="mt-6 space-y-4">
      <!-- Tags list -->
      <div class="flex flex-wrap gap-1.5">
        <span 
          v-for="tag in project.tags" 
          :key="tag" 
          class="text-[10px] font-semibold bg-white/5 text-gray-300 px-2 py-0.5 rounded-full border border-white/5"
        >
          {{ tag }}
        </span>
      </div>

      <!-- Button group -->
      <div class="flex items-center gap-2 pt-2">
        <a 
          v-if="project.github && project.github !== '#'"
          :href="project.github" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex-1 text-center py-2 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5"
        >
          GitHub
        </a>
        <a 
          v-if="project.demo && project.demo !== '#'"
          :href="project.demo" 
          target="_blank" 
          rel="noopener noreferrer"
          class="flex-1 text-center py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary-dark to-secondary-dark hover:from-primary hover:to-secondary text-white transition-all shadow-md"
        >
          Live Demo
        </a>
        <button 
          @click="showModal = true"
          class="px-3 py-2 text-xs font-semibold rounded-lg bg-cyan-900/20 hover:bg-cyan-900/40 text-cyan-400 border border-cyan-500/20 transition-all hover:border-cyan-500/50"
        >
          Details
        </button>
      </div>
    </div>

    <!-- Details Modal -->
    <Modal v-if="showModal" @close="showModal = false">
      <template #category>{{ project.category || 'AI Project Details' }}</template>
      <template #title>{{ project.title }}</template>
      <template #body>
        <p class="text-base text-gray-200 leading-relaxed">{{ project.description }}</p>
        
        <div v-if="project.extendedInfo" class="space-y-2 mt-4">
          <h4 class="text-sm font-semibold text-white uppercase tracking-wider">Project Deep-Dive</h4>
          <p class="text-sm text-gray-300 leading-relaxed">{{ project.extendedInfo }}</p>
        </div>

        <div v-if="project.mathFormula || project.complexity || project.useCase" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div v-if="project.mathFormula" class="p-4 bg-white/5 rounded-xl border border-white/5">
            <span class="text-xs text-cyan-400 font-semibold block mb-1">Mathematical Formula</span>
            <code class="font-mono text-sm text-primary-light block overflow-x-auto">{{ project.mathFormula }}</code>
          </div>
          <div v-if="project.complexity" class="p-4 bg-white/5 rounded-xl border border-white/5">
            <span class="text-xs text-cyan-400 font-semibold block mb-1">Algorithmic Complexity</span>
            <span class="font-mono text-sm text-white block">{{ project.complexity }}</span>
          </div>
          <div v-if="project.useCase" class="p-4 bg-white/5 rounded-xl border border-white/5 md:col-span-2">
            <span class="text-xs text-cyan-400 font-semibold block mb-1">Common Industry Use Case</span>
            <span class="text-sm text-gray-300">{{ project.useCase }}</span>
          </div>
        </div>

        <div class="mt-6">
          <span class="text-xs text-gray-400 block mb-2">Technologies Used</span>
          <div class="flex flex-wrap gap-2">
            <span 
              v-for="tag in project.tags" 
              :key="tag" 
              class="text-xs bg-white/5 text-cyan-300 px-3 py-1 rounded-full border border-white/10 font-medium"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </template>
      
      <template #footer>
        <a 
          v-if="project.github && project.github !== '#'"
          :href="project.github" 
          target="_blank"
          class="px-5 py-2 text-sm font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
        >
          View Source Code
        </a>
        <a 
          v-if="project.demo && project.demo !== '#'"
          :href="project.demo" 
          target="_blank"
          class="px-5 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white transition-all shadow-lg"
        >
          Open Live App
        </a>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Modal from './Modal.vue';

defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const showModal = ref(false);
</script>
