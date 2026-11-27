<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { reactive, computed } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const jugador = reactive({ 
        nombre: 'Pepe',
        puntos: 10,
        nivel: 1

    })

    const resumen = computed(() => {
        return jugador.nombre + "--- Nivel " + jugador.nivel + "( "+ jugador.puntos+" pts)";
    })


    function sumarPuntos() {
        jugador.puntos = jugador.puntos + 15;
    }

</script>

<template>
    <h2>Estado: {{ resumen }}</h2><br>

    <button @click="sumarPuntos">+15 puntos</button>
</template>