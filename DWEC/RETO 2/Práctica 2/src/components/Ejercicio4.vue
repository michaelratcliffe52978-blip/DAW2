<script setup>
    import { ref } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const tareas = ref(['Aprender Vue', 'Practicar JavaScript']);
    const nuevaTarea = ref('');

    function agregarTarea() {
        tareas.value.push(nuevaTarea.value)
        nuevaTarea.value = '';
    }

</script>

<template>
    <h2>Mis tareas: ({{ tareas.length }})</h2><br>

    <p>1 FORMA</p>
    <ul v-for="(tareas ,index) of tareas" :key="index">
        <li>{{ tareas }}</li>
    </ul>
    <hr>
    <p>2 FORMA</p>
    <article v-for="(tareas ,index) of tareas" :key="index">
        <ul>
            <li>{{ tareas }}</li>
        </ul>
    </article >

    <button @click="agregarTarea">Agregar Tarea</button>
    <input type="text" v-model="nuevaTarea" placeholder="Escribe una tarea">

</template>