<script setup>
    import { reactive, computed } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const persona = reactive({ 
        nombre: 'Ana',
        edad: 25,
        correo: 'ana@example.com'

    })

    function cumplirAños(){
        persona.edad++;
    }

</script>

<template>
    <h2>Ana: {{ persona.edad }}</h2><br>
    <h2>{{ persona.correo }}</h2>
    <button @click="cumplirAños">Cumplir Años</button>

</template>