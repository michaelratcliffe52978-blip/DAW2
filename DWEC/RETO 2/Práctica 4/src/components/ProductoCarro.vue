<script setup>
    const props = defineProps({ producto: Object })
    const emit = defineEmits(['cambiar', 'eliminar'])
</script>

<template>
  <div>
    {{ producto.nombre }} — {{ producto.precio }}€
    <input type="number" min="1" :value="producto.unidades"
           @input="emit('cambiar', producto.id, $event.target.value)" />
    <button @click="emit('eliminar', producto.id)">Eliminar</button>
  </div>
</template>