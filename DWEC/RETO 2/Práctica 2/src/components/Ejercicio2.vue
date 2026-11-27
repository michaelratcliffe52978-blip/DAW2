// (v-model)
<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { ref } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const frase = ref('');


</script>

<template>
    <input type="text" placeholder="Escribe algo" v-model="frase" /> <!--v-model conecta la caja de texto con nuestra variable frase.-->
    <h2>Has escrito: {{ frase }}</h2><br>

</template>