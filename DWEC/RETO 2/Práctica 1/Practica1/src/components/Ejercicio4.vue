<script setup> //<script setup>: forma más sencilla y directa de hacerlo en Vue.
    import { reactive, computed } from 'vue'; //ref sirve para objetos y para variables y reactive solo sirve para objetos
                                                //ref hay que poner el .value pero con reactive NO
                                                //computed es cuando estas haciendo ALGO, una transformación, una función, ESTAR HACIENDO ALGO
                                                //MEJOR USAR COMPUTED que usar un método, ya que computed lo hace todo automaticamente
    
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