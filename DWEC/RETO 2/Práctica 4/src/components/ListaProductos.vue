<script setup>
import Producto from './Producto.vue'
defineProps({ productos: Array })
defineEmits(['agregar'])
</script>

<template>
  <section>
    <h2>Productos</h2>
    <Producto v-for="p in productos" :key="p.id" :producto="p"
              @agregar="$emit('agregar', $event)" />
  </section>
</template>