<script setup>
    const props = defineProps({
        mvtos: Array    
    })
</script>

<template>
    <ul v-for="(movimiento,index) of props.mvtos">
        <li> {{ movimiento.fecha }} -- {{ movimiento.tipo }}: {{ movimiento.importe }} €</li>
    </ul>

</template>