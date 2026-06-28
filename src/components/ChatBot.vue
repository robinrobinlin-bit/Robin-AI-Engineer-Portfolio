<template>
  <div class="fixed bottom-6 right-6 z-50 font-sans">
    <!-- Floating Circular Button -->
    <button 
      @click="togglePanel"
      class="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white hover:brightness-110 shadow-2xl transition-all duration-300 transform hover:scale-105"
      aria-label="Ask Robin AI"
    >
      <div class="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center relative">
        <span class="absolute w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
        <span class="w-1.5 h-1.5 rounded-full bg-green-400"></span>
      </div>
      <span class="text-xs font-bold uppercase tracking-wider">Ask Robin AI</span>
    </button>

    <!-- Chat Panel -->
    <Transition name="slide-fade">
      <div 
        v-if="isOpen"
        class="absolute bottom-16 right-0 w-[340px] md:w-[380px] max-h-[500px] glass-panel rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between border border-cyan-500/20"
      >
        <!-- Panel Header -->
        <div class="p-4 bg-gradient-to-r from-primary/30 to-secondary/30 border-b border-white/5 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white">
              RL
            </div>
            <div>
              <h4 class="text-xs font-bold text-white">Robin AI Assistant</h4>
              <span class="text-[9px] text-green-400 flex items-center gap-1">
                <span class="w-1 h-1 bg-green-400 rounded-full"></span>
                Online & Ready
              </span>
            </div>
          </div>
          <button @click="togglePanel" class="text-gray-400 hover:text-white text-xs">✕</button>
        </div>

        <!-- Chat History Area -->
        <div class="p-4 space-y-4 overflow-y-auto h-[320px]" ref="historyRef">
          <!-- Welcome Message -->
          <div class="flex items-start gap-2.5">
            <div class="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-cyan-400 shrink-0">
              AI
            </div>
            <div class="bg-white/5 rounded-xl p-3 max-w-[80%] border border-white/5 text-xs text-gray-200 leading-relaxed">
              Hello! I am Robin Lin's AI Assistant. Select a quick query below or write an inquiries to explore my profile.
            </div>
          </div>

          <!-- Dynamic messages list -->
          <div 
            v-for="(msg, idx) in messages" 
            :key="idx"
            class="flex items-start gap-2.5"
            :class="msg.sender === 'user' ? 'justify-end' : ''"
          >
            <div 
              v-if="msg.sender !== 'user'" 
              class="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-cyan-400 shrink-0"
            >
              AI
            </div>
            <div 
              class="rounded-xl p-3 max-w-[80%] text-xs leading-relaxed"
              :class="msg.sender === 'user' 
                ? 'bg-gradient-to-r from-primary-dark to-secondary-dark text-white border border-cyan-500/20' 
                : 'bg-white/5 text-gray-200 border border-white/5'"
            >
              {{ msg.text }}
            </div>
          </div>
        </div>

        <!-- Panel Footer / Sample Queries -->
        <div class="p-4 border-t border-white/5 bg-black/40 space-y-3">
          <span class="text-[10px] uppercase font-bold text-gray-500 tracking-wider block">Suggested Questions</span>
          <div class="flex flex-wrap gap-1.5">
            <button 
              v-for="q in sampleQueries" 
              :key="q.question"
              @click="askQuestion(q)"
              class="px-2.5 py-1.5 text-[10px] text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 transition-all text-left"
            >
              {{ q.question }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';

const isOpen = ref(false);
const historyRef = ref(null);
const messages = ref([]);

const sampleQueries = [
  { 
    question: 'Tell me about Robin', 
    answer: 'Robin Lin is a senior engineer with 25 years of telecom experience (Ericsson, Nokia, Cisco). He is currently transitioning into AI and Machine Learning, specializing in supervised/unsupervised models, FastAPI dashboards, and IoT telemetry pipelines.' 
  },
  { 
    question: 'What AI projects did Robin build?', 
    answer: 'Key projects include the SVM Interactive Teaching Website, Multiple Linear Regression OLS dashboard, and Kaggle 50 Startups prediction pipeline, alongside comprehensive mathematical white papers.' 
  },
  { 
    question: 'Explain SVM project', 
    answer: 'The SVM Interactive Teaching website enables users to visualize decision boundaries, support vectors, and margins in real-time. Supports Linear, RBF, and Polynomial kernels, calculating optimal classifiers inside the web page.' 
  },
  { 
    question: 'Explain ESP32 project', 
    answer: 'A physical IoT telemetry system utilizing an ESP32 micro-controller and DHT11 sensor to capture weather data, sending POST payloads to a backend FastAPI server storing telemetry logs in an SQLite database.' 
  }
];

const togglePanel = () => {
  isOpen.value = !isOpen.value;
};

const askQuestion = async (qObj) => {
  // Push user question
  messages.value.push({ sender: 'user', text: qObj.question });
  
  // Auto-scroll
  await nextTick();
  scrollToBottom();

  // Simulate slight thinking latency
  setTimeout(() => {
    messages.value.push({ sender: 'assistant', text: qObj.answer });
    nextTick(() => {
      scrollToBottom();
    });
  }, 400);
};

const scrollToBottom = () => {
  if (historyRef.value) {
    historyRef.value.scrollTop = historyRef.value.scrollHeight;
  }
};
</script>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
</style>
