<script setup>
    import { ref } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const nombre = ref('');


</script>

<template>
    <input type="text" v-model="nombre" placeholder="Tu nombre">
    <h2>Normal: {{ nombre }}</h2>
    <h2>En mayúsculas: {{ nombre.toUpperCase() }}</h2><br>

</template>