<template>
  <section id="about" class="py-20 max-w-6xl mx-auto px-6 relative">
    <!-- Section Header -->
    <div class="text-center mb-16 space-y-4">
      <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        About Me
      </h2>
      <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
        A unique blend of classical carrier-grade engineering and cutting-edge artificial intelligence.
      </p>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Card 1: Executive Summary -->
      <div class="glass-panel p-8 rounded-2xl lg:col-span-2 space-y-6 flex flex-col justify-between">
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="p-2 rounded-lg bg-primary/10 text-primary-light">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.902 59.902 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M12 13.489v3.695m0-10.77v3.341" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white">Professional Journey</h3>
          </div>
          <p class="text-gray-300 text-sm md:text-base leading-relaxed">
            With <strong>25 years of telecom engineering experience</strong> building robust infrastructure, I have specialized in core networks, IP multimedia subsystems (IMS), signaling routing, and virtualized clouds across industry giants like <strong>Ericsson, Nokia, Cisco</strong>, and large-scale Cloud IMS architectures. 
          </p>
          <p class="text-gray-300 text-sm md:text-base leading-relaxed">
            This foundational expertise in complex system design, high-availability networks, and data pipelines laid the perfect groundwork for my next chapter: translating telemetry, logs, and signals into predictive insights using artificial intelligence.
          </p>
        </div>

        <div class="border-t border-white/5 pt-6 flex flex-wrap gap-4 items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-3xl font-extrabold text-cyan-400">25+</span>
            <span class="text-xs text-gray-400 uppercase tracking-wider leading-none">Years Telco<br/>Engineering</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-3xl font-extrabold text-primary-light">10+</span>
            <span class="text-xs text-gray-400 uppercase tracking-wider leading-none">AI & ML<br/>Models Built</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-3xl font-extrabold text-white">100%</span>
            <span class="text-xs text-gray-400 uppercase tracking-wider leading-none">Hands-on<br/>Practitioner</span>
          </div>
        </div>
      </div>

      <!-- Card 2: Current Focus -->
      <div class="glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-6">
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <div class="p-2 rounded-lg bg-secondary/10 text-secondary-light">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 9.152c.582.448 1.148.89 1.676 1.345m-1.676-1.345c-.58-.447-1.137-.882-1.666-1.325m1.666 1.325c.427-.058.835-.116 1.222-.174m-1.222.174c-.427.058-.835.116-1.222.174m-10.87 3.345c.496-.408 1.015-.817 1.554-1.224m-1.554 1.224c-.496.408-1.015.817-1.554 1.224m1.554-1.224c.484.062.94.124 1.365.186m-1.365-.186c-.484-.062-.94-.124-1.365-.186m11.93-4.584c.321.439.632.88.93 1.321m-.93-1.321c-.32-.439-.63-.879-.928-1.32m.928 1.32c.362-.075.7-.15 1.01-.225m-1.01.225c-.362.075-.7.15-1.01.225M2.143 15.64c.29-.445.584-.896.883-1.353m-.883 1.353c-.29.445-.584.896-.883 1.353m.883-1.353c.312.06.608.12.886.18m-.886-.18c-.312-.06-.608-.12-.886-.18m16.14-8.836a31.332 31.332 0 0 1-5.117-4.931m5.117 4.931a31.332 31.332 0 0 0-5.117-4.931m5.117 4.931c.21.3.4.606.574.914m-.574-.914c-.21-.3-.4-.606-.574-.914m-10.428 10.37a31.332 31.332 0 0 1-4.931-5.117m4.931 5.117a31.332 31.332 0 0 0-4.931-5.117m4.931 5.117c.3.21.606.4.914.574m-.914-.574c-.3-.21-.606-.4-.914-.574m12.885-11.49a31.4 31.4 0 0 1-4.93 5.117m4.93-5.117a31.4 31.4 0 0 0-4.93 5.117m4.93-5.117c.3-.21.606-.4.914-.574m-.914.574c-.3.21-.606.4-.914.574m-8.836 10.14a31.332 31.332 0 0 1 5.117 4.931m-5.117-4.931a31.332 31.332 0 0 0 5.117 4.931m-5.117-4.931c-.21-.3-.4-.606-.574-.914m.574.914c.21.3.4.606.574.914" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white">Current Focus</h3>
          </div>
          <p class="text-gray-300 text-sm leading-relaxed">
            Actively mastering modern machine learning pipelines, deep learning architectures, Large Language Model integrations, and real-time edge telemetry.
          </p>
          <div class="space-y-2 pt-2 text-xs">
            <div class="flex items-center justify-between text-gray-400 border-b border-white/5 pb-2">
              <span>Supervised Learning</span>
              <span class="text-cyan-400 font-semibold">SVM, Random Forests, Regression</span>
            </div>
            <div class="flex items-center justify-between text-gray-400 border-b border-white/5 pb-2">
              <span>Unsupervised Learning</span>
              <span class="text-cyan-400 font-semibold">K-Means, PCA, Clustering</span>
            </div>
            <div class="flex items-center justify-between text-gray-400 border-b border-white/5 pb-2">
              <span>APIs & Dashboards</span>
              <span class="text-cyan-400 font-semibold">FastAPI, Streamlit, SQLite</span>
            </div>
            <div class="flex items-center justify-between text-gray-400">
              <span>Edge / IoT Computing</span>
              <span class="text-cyan-400 font-semibold">ESP32, DHT11 telemetry</span>
            </div>
          </div>
        </div>

        <a 
          href="#contact" 
          class="w-full text-center py-3 text-sm font-semibold rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
        >
          Get In Touch
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
