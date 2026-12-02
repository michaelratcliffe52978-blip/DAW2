<script setup>
import ProductoCarro from './ProductoCarro.vue'
defineProps({ carro: Array, total: Number })
defineEmits(['cambiar', 'eliminar'])
</script>

<template>
  <section>
    <h2>Carrito</h2>
    <p v-if="!carro.length">El carrito está vacío.</p>
    <ProductoCarro v-for="p in carro" :key="p.id" :producto="p"
                   @cambiar="(id, u) => $emit('cambiar', id, u)"
                   @eliminar="$emit('eliminar', $event)" />
    <p>Total: {{ total.toFixed(2) }} €</p>
  </section>
</template>