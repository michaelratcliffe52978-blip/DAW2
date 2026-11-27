<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    //ref sirve para objetos y para variables y reactive solo sirve para objetos
    //IMPORTAMOS FUNCIONES DE VUE
    import { ref, computed } from 'vue';
    
    const contador = ref(0); // ref es una función de Vue que sirve para crear una variable reactiva, es decir, su valor, cuando cambia, se actualiza automáticamente lo que se muestra en pantalla
    const doble = computed(() => contador.value * 2); // computed sirve para calcular automáticamente un valor a partir de otra variable reactiva

    function incrementar(){
        contador.value++;
    }

</script>

<template>
    <h2>Contador: {{ contador }}</h2><br>
    <h2>Doble: {{ doble }}</h2><br>

    <button @click="incrementar">Incrementar</button>
</template>