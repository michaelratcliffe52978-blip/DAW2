<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">
      <RouterView/>

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/Consultas">Consultas</RouterLink>
        <RouterLink to="/Transacciones">Transacciones</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
nav {
  margin-top: 1rem;
  font-size: 0.9rem;
}

nav a {
  margin-right: 1rem;
}
</style>