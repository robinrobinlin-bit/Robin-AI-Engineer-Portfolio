<template>
  <Transition name="fade">
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" @click="emit('close')">
      <div 
        class="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-panel p-6 md:p-8 rounded-2xl shadow-2xl" 
        @click.stop
      >
        <!-- Header -->
        <div class="flex items-start justify-between mb-6">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1 block">
              <slot name="category"></slot>
            </span>
            <h3 class="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              <slot name="title"></slot>
            </h3>
          </div>
          <button 
            @click="emit('close')" 
            class="p-1 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Body Content -->
        <div class="space-y-6 text-gray-300">
          <slot name="body"></slot>
        </div>

        <!-- Footer Actions -->
        <div class="flex items-center justify-end gap-4 mt-8 pt-4 border-t border-white/5">
          <slot name="footer"></slot>
          <button 
            @click="emit('close')" 
            class="px-5 py-2 text-sm font-semibold rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';

const emit = defineEmits(['close']);

// Lock background scroll when open
onMounted(() => {
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
