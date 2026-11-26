<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { reactive, computed } from 'vue';
    
    const producto = reactive({ 
        nombre: 'Teclado',
        precio: 40  ,
        cantidad: 1

    })

    const subtotal = computed(() => {
        return producto.precio * producto.cantidad
    })

    const envioGratis = computed(() => {
        if(subtotal.value >= 100){
            return "Sí"
        }else{
            return "No"
        }
    })

    function sumarCantidad() {
        producto.cantidad++;
    }

</script>

<template>
    <h2>{{ producto.nombre }} x{{ producto.cantidad }} €</h2><br>
    <h2>Subtotal: {{ subtotal }} €</h2><br>
    <h2>Envio gratis: {{ envioGratis }} €</h2><br>

    <button @click="sumarCantidad">Añadir unidad</button>
</template>