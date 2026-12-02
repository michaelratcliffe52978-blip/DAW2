
<script setup>
    const props = defineProps({ producto: Object })
    const emit = defineEmits(['agregar'])
</script>

<template>
  <div class="producto">
    {{ producto.nombre }} — {{ producto.precio }}€
    <button @click="emit('agregar', producto)">Agregar</button>
  </div>
</template>

<style scoped>
.producto { border: 1px solid #ddd; padding: .6rem; }
</style>