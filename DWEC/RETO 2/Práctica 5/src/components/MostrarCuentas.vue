<script>
    import {ref} from 'vue';
    import MostrarMovimientos from './MostrarMovimientos.vue';
    import { useCuentasStore } from '@/stores/cuentas'
    import { useClientesStore } from '@/stores/clientes'

    const cuentasStore = useCuentasStore()
    const clientesStore = useClientesStore()

    const ver = ref(false);
    const movimientos = ref([]);

    const cuentas = ref([]);
    cuentas.value = cuentasStore.listaCuentaCliente(clientesStore.usuario.id)

    function fVerMovimientos(index) {
    movimientos.value = cuentas.value[index].movimientos
    ver.value = true
    }
</script>

<template>
    <ul v-for="(cuenta,index) of cuentas" :key="index">
        <li @click="fVerMovimientos(index)">{{ cuenta.numeroCuenta }}</li>
    </ul>
    <p v-if="ver">Lista de movimientos:</p>
    <MostrarMovimientos v-if="ver" :mvtos="movimientos"></MostrarMovimientos>
</template>