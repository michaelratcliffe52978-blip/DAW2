<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { ref, computed } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const luz = ref(true);

    const estadoTexto = computed(() =>{
        if(luz.value == true){
            return 'Encendida'
        }else{
            return 'Apagada'
        }
    })
    //const estadoTexto = computed(() =>{ luz.value ? "Encendido" : "Apagado" })

    function cambiarEstado() {
        luz.value = !luz.value
    }

</script>

<template>
    <h2>Estado: {{ estadoTexto }}</h2><br>

    <button @click="cambiarEstado">Cambiar Estado</button>
</template>