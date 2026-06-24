<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<template>
  <div class="layout">
    <header class="header">Vibe</header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  font-family: system-ui, sans-serif;
}
.header {
  padding: 1rem 1.5rem;
  background: #1a1a2e;
  color: #fff;
  font-weight: 600;
}
.main {
  padding: 2rem 1.5rem;
  max-width: 48rem;
}
</style>
