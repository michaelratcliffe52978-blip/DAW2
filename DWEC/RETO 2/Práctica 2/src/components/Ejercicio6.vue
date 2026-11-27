<script setup>
    import { ref, computed } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
    
    const producto = ref([
        { nombre: 'Libro', precio: 15 },
        { nombre: 'Café', precio: 3 },
        { nombre: 'Bolígrafo', precio: 2 }
    ]);

    const precioTotal = computed(() => {
        return producto.value.reduce((total, producto) => total + producto.precio, 0);
    });
</script>

<template>
    <p>Carrito</p>
    <ul v-for="(producto ,index) of producto" :key="index">
        <li>{{ producto.nombre }} - $   {{ producto.precio }}</li>
    </ul>
    <h2>Total: ${{ precioTotal }}</h2><br>

</template>