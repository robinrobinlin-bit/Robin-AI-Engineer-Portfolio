<template>
  <section id="contact" class="py-20 max-w-4xl mx-auto px-6 relative">
    <!-- Header -->
    <div class="text-center mb-16 space-y-4">
      <span class="text-xs font-semibold text-cyan-400 uppercase tracking-widest block">Initiate Contact</span>
      <h2 class="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        Connect With Me
      </h2>
      <div class="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
      <p class="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
        Have questions about ML systems, micro-controller sensor architecture, or enterprise network engineering? Drop me a line.
      </p>
    </div>

    <!-- Contact Panels Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      <!-- Email panel -->
      <a 
        href="mailto:robin.lin@example.com"
        class="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-cyan-500/30 transition-all group"
      >
        <div class="p-3 bg-cyan-950/20 text-cyan-400 rounded-xl border border-cyan-500/20 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
        </div>
        <div>
          <span class="text-xs text-gray-500 block uppercase font-semibold">Direct Email</span>
          <span class="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">robin.lin@example.com</span>
        </div>
      </a>

      <!-- Resume panel -->
      <a 
        href="./resume.pdf" 
        target="_blank"
        class="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-purple-500/30 transition-all group"
      >
        <div class="p-3 bg-purple-950/20 text-purple-400 rounded-xl border border-purple-500/20 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
        </div>
        <div>
          <span class="text-xs text-gray-500 block uppercase font-semibold">Curriculum Vitae</span>
          <span class="text-sm font-semibold text-white group-hover:text-primary-light transition-colors">Download Resume PDF</span>
        </div>
      </a>

      <!-- GitHub panel -->
      <a 
        href="https://github.com/robinrobinlin-bit" 
        target="_blank"
        rel="noopener noreferrer"
        class="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-cyan-500/30 transition-all group"
      >
        <div class="p-3 bg-cyan-950/20 text-cyan-400 rounded-xl border border-cyan-500/20 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
        </div>
        <div>
          <span class="text-xs text-gray-500 block uppercase font-semibold">GitHub Engine</span>
          <span class="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">robinrobinlin-bit</span>
        </div>
      </a>

      <!-- LinkedIn panel -->
      <a 
        href="https://linkedin.com/" 
        target="_blank"
        rel="noopener noreferrer"
        class="glass-panel p-6 rounded-2xl flex items-center gap-4 hover:border-purple-500/30 transition-all group"
      >
        <div class="p-3 bg-purple-950/20 text-purple-400 rounded-xl border border-purple-500/20 group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" class="w-6 h-6">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </div>
        <div>
          <span class="text-xs text-gray-500 block uppercase font-semibold">LinkedIn Hub</span>
          <span class="text-sm font-semibold text-white group-hover:text-primary-light transition-colors">Robin Lin Profile</span>
        </div>
      </a>
    </div>

    <!-- Small Footer -->
    <div class="text-center text-xs text-gray-600 border-t border-white/5 pt-8">
      <p>© 2026 Robin Lin. All Rights Reserved. Deployed with GitHub Actions.</p>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
