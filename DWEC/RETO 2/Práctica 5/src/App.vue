<script setup>
import { RouterLink, RouterView } from 'vue-router'
import ValidarUsuario from './components/ValidarUsuario.vue';
import { storeToRefs } from 'pinia'
import { useClientesStore  } from '@/stores/clientes'

const clientesStore = useClientesStore()
const { usuario } = storeToRefs(clientesStore)

function validar({ id, pas }) {
  if (!clientesStore.fUnCliente(id, pas)) {
    alert('Usuario o contraseña incorrectos')
  }
}
</script>

<template>
  <header>
    <ValidarUsuario v-if="usuario == null" @validar="fValidar"></ValidarUsuario>
    <h2 v-else>Bienvenidx</h2>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink v-if="usuario" to="/consultas" >Consultas</RouterLink>
      <RouterLink v-if="usuario" to="/transacciones">Transacciones</RouterLink>
    </nav>
  </header>

  <RouterView />
</template>

<style scoped>
</style>