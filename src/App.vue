<template>
  <div class="min-h-screen bg-[#03030a] text-gray-100 relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
    <!-- Static Header Navigation Bar -->
    <header class="fixed top-0 left-0 w-full z-40 bg-[#03030a]/40 backdrop-blur-md border-b border-white/5">
      <div class="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" class="flex items-center gap-2 group">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg">
            RL
          </div>
          <span class="font-bold text-white group-hover:text-cyan-400 transition-colors tracking-wide">Robin Lin</span>
        </a>
        
        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-6 text-xs uppercase font-semibold tracking-wider text-gray-400">
          <a href="#about" class="hover:text-white transition-colors">About</a>
          <a href="#ml-showcase" class="hover:text-white transition-colors">ML Models</a>
          <a href="#ai-projects" class="hover:text-white transition-colors">AI Projects</a>
          <a href="#iot-projects" class="hover:text-white transition-colors">IoT Telemetry</a>
          <a href="#interactive-demo" class="hover:text-white transition-colors">Sandboxes</a>
          <a href="#white-papers" class="hover:text-white transition-colors">White Papers</a>
          <a href="#skills" class="hover:text-white transition-colors">Skills</a>
          <a href="#timeline" class="hover:text-white transition-colors">Timeline</a>
          <a href="#contact" class="hover:text-white transition-colors">Contact</a>
        </nav>

        <!-- Call to Action button -->
        <a 
          href="#contact" 
          class="hidden md:inline-block px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-colors"
        >
          Hire Me
        </a>

        <!-- Mobile Menu Toggle Button -->
        <button 
          @click="isMobileOpen = !isMobileOpen" 
          class="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation Menu -->
      <div 
        v-if="isMobileOpen"
        class="md:hidden bg-[#03030c] border-b border-white/5 py-4 px-6 flex flex-col gap-4 text-sm font-semibold text-gray-300"
      >
        <a @click="isMobileOpen = false" href="#about" class="hover:text-white transition-colors">About</a>
        <a @click="isMobileOpen = false" href="#ml-showcase" class="hover:text-white transition-colors">ML Models</a>
        <a @click="isMobileOpen = false" href="#ai-projects" class="hover:text-white transition-colors">AI Projects</a>
        <a @click="isMobileOpen = false" href="#iot-projects" class="hover:text-white transition-colors">IoT Telemetry</a>
        <a @click="isMobileOpen = false" href="#interactive-demo" class="hover:text-white transition-colors">Sandboxes</a>
        <a @click="isMobileOpen = false" href="#white-papers" class="hover:text-white transition-colors">White Papers</a>
        <a @click="isMobileOpen = false" href="#skills" class="hover:text-white transition-colors">Skills</a>
        <a @click="isMobileOpen = false" href="#timeline" class="hover:text-white transition-colors">Timeline</a>
        <a @click="isMobileOpen = false" href="#contact" class="hover:text-white transition-colors">Contact</a>
      </div>
    </header>

    <!-- Sections Layout -->
    <main>
      <Hero />
      <About />
      <MlShowcase />
      <AiProjects />
      <IoTProjects />
      <InteractiveDemo />
      <WhitePapers />
      <Skills />
      <Timeline />
      <Contact />
    </main>

    <!-- Floating Chatbot -->
    <ChatBot />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Hero from './components/Hero.vue';
import About from './components/About.vue';
import MlShowcase from './components/MlShowcase.vue';
import AiProjects from './components/AiProjects.vue';
import IoTProjects from './components/IoTProjects.vue';
import InteractiveDemo from './components/InteractiveDemo.vue';
import WhitePapers from './components/WhitePapers.vue';
import Skills from './components/Skills.vue';
import Timeline from './components/Timeline.vue';
import Contact from './components/Contact.vue';
import ChatBot from './components/ChatBot.vue';

const isMobileOpen = ref(false);
</script>

<style>
/* Smooth element layouts */
body {
  margin: 0;
  padding-top: 60px; /* Header spacing */
}
</style>
