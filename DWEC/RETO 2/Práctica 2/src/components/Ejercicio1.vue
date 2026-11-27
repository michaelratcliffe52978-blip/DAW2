<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { ref } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const numero = ref(0);


    function incrementar() {
        numero.value++;
    }
    
    function decrementar() {
        numero.value--;
    }

    function restablecer() {
        numero.value = 0;
    }

</script>

<template>
    <h2>Contador: {{ numero }}</h2><br>

    <button @click="incrementar">Incrementar</button>
    <button @click="decrementar">Decrementar</button>
    <button @click="restablecer">Restablecer</button>
    
</template>