<template>
  <section id="interactive-demo" class="py-20 max-w-6xl mx-auto px-6 relative">
    <!-- Header -->
    <div class="text-center mb-16 space-y-4">
      <span class="text-xs font-semibold text-primary-light uppercase tracking-widest block">Live Python Sandboxes</span>
      <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Streamlit App Demos
      </h2>
      <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
        Test custom inputs, evaluate data boundaries, and inspect model predictions inside our virtual Streamlit sandboxes.
      </p>
    </div>

    <!-- Interface Panel -->
    <div class="glass-panel rounded-2xl overflow-hidden shadow-2xl">
      <!-- Tabs Bar -->
      <div class="flex border-b border-white/5 bg-black/20 p-4 justify-between items-center flex-wrap gap-4">
        <div class="flex items-center gap-2">
          <button 
            @click="activeTab = 'svm'"
            class="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all"
            :class="activeTab === 'svm' 
              ? 'bg-gradient-to-r from-primary-dark to-secondary-dark text-white shadow-md' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'"
          >
            SVM Interactive Sandbox
          </button>
          <button 
            @click="activeTab = 'regression'"
            class="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all"
            :class="activeTab === 'regression' 
              ? 'bg-gradient-to-r from-primary-dark to-secondary-dark text-white shadow-md' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'"
          >
            Regression Model Dashboard
          </button>
        </div>

        <div class="flex items-center gap-2 text-xs text-cyan-400 font-semibold bg-cyan-950/20 px-3 py-1 rounded-full border border-cyan-500/20">
          <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
          Streamlit Engine Active
        </div>
      </div>

      <!-- App Screen Area -->
      <div class="p-6 md:p-8 bg-[#03030c] min-h-[480px] flex flex-col justify-between">
        <div v-if="activeTab === 'svm'" class="space-y-6">
          <div class="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h3 class="text-xl font-bold text-white">Support Vector Machine Sandbox</h3>
              <p class="text-sm text-gray-400 mt-1">Select kernels, adjust margins, and visualize hyperplanes in real-time.</p>
            </div>
            <a 
              href="https://github.com/robinrobinlin-bit/SVM-Interactive-Teaching" 
              target="_blank"
              class="px-4 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all"
            >
              Get Code
            </a>
          </div>

          <!-- Sandbox Simulation Frame -->
          <div class="relative w-full h-[380px] rounded-xl overflow-hidden border border-white/5 bg-[#070715] flex flex-col items-center justify-center p-6 text-center">
            <!-- Simulated GUI representing Streamlit interface -->
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(6,182,212,0.08),transparent_60%)]"></div>
            <div class="space-y-4 max-w-sm relative z-10">
              <div class="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 mx-auto border border-cyan-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
                </svg>
              </div>
              <h4 class="text-white font-semibold">Load Sandbox Application</h4>
              <p class="text-xs text-gray-400">
                This Streamlit webapp generates synthetic datasets, displays dynamic decision boundaries, and runs optimizer engines on the fly.
              </p>
              <button 
                @click="loadDemo('svm')"
                class="px-6 py-2.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary to-secondary text-white hover:brightness-110 shadow-lg shadow-cyan-500/20"
              >
                Launch Sandbox View
              </button>
            </div>
            <!-- If loaded, display iframe -->
            <iframe 
              v-if="svmLoaded"
              src="https://share.streamlit.io/" 
              class="absolute inset-0 w-full h-full border-none z-20 bg-white"
            ></iframe>
          </div>
        </div>

        <div v-else class="space-y-6">
          <div class="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h3 class="text-xl font-bold text-white">Multivariate Regression Dashboard</h3>
              <p class="text-sm text-gray-400 mt-1">Configure OLS parameter estimators, calculate residuals, and plot correlations.</p>
            </div>
            <a 
              href="https://github.com/robinrobinlin-bit/Multiple-Regression-Demo" 
              target="_blank"
              class="px-4 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all"
            >
              Get Code
            </a>
          </div>

          <!-- Sandbox Simulation Frame -->
          <div class="relative w-full h-[380px] rounded-xl overflow-hidden border border-white/5 bg-[#070715] flex flex-col items-center justify-center p-6 text-center">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.08),transparent_60%)]"></div>
            <div class="space-y-4 max-w-sm relative z-10">
              <div class="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary-light mx-auto border border-primary/30">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                </svg>
              </div>
              <h4 class="text-white font-semibold">Load Sandbox Application</h4>
              <p class="text-xs text-gray-400">
                Visualizes scatter-plots, correlation heatmaps, residual distribution graphs, and dynamic confidence interval intervals.
              </p>
              <button 
                @click="loadDemo('regression')"
                class="px-6 py-2.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary to-secondary text-white hover:brightness-110 shadow-lg shadow-primary/20"
              >
                Launch Sandbox View
              </button>
            </div>
            <!-- If loaded, display iframe -->
            <iframe 
              v-if="regressionLoaded"
              src="https://share.streamlit.io/" 
              class="absolute inset-0 w-full h-full border-none z-20 bg-white"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const activeTab = ref('svm');
const svmLoaded = ref(false);
const regressionLoaded = ref(false);

const loadDemo = (type) => {
  if (type === 'svm') {
    svmLoaded.value = true;
  } else {
    regressionLoaded.value = true;
  }
};
</script>

<style scoped>
</style>
