<script setup>
import { ref, computed } from 'vue'
import ListaProductos from './ListaProductos.vue'
import Carro from './Carro.vue'

    const IVA = ref(1.21)
    provide("iva",IVA)

    const productos = ref([
        { id: 1, nombre: 'Teclado', precio: 25 },
        { id: 2, nombre: 'Ratón', precio: 15 },
        { id: 3, nombre: 'Monitor', precio: 180 }
    ])

    const carro = ref([])

    function agregar(producto) {
        const existente = carro.value.find(p => p.id === producto.id)
        if (existente) existente.unidades++
        else carro.value.push({ ...producto, unidades: 1 })
    }

    function cambiarUnidades(id, unidades) {
        const item = carro.value.find(p => p.id === id)
        if (item) item.unidades = Math.max(1, Number(unidades) || 1)
    }

    function eliminar(id) {
        carro.value = carro.value.filter(p => p.id !== id)
    }

    const total = computed(() =>
        carro.value.reduce((s, p) => s + p.precio * p.unidades, 0) * IVA
    )

</script>

<template>
  <div class="tienda">
    <ListaProductos :productos="productos" @agregar="agregar" />
    <Carro :carro="carro" :total="total"
           @cambiar="cambiarUnidades" @eliminar="eliminar" />
  </div>
</template>

<style scoped>
    .tienda { display: flex; gap: 2rem; align-items: flex-start; }
</style>