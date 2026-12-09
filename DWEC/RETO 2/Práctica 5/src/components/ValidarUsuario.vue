<script setup>
import { ref } from 'vue'

const id = ref('')
const pas = ref('')
const emit = defineEmits(['validar'])

function fValidar(){
    try{
        if(id.value !== '' && pas.value !== ''){
            const obj = {
                id: id.value,
                pas: pas.value
            }
            emit('validar', obj)
        }
    }catch(err){
        throw(err)
    }
}
</script>

<template>
    <h2>Acceso a banca online</h2>
    <p>
        <label>Identificador <input type="text" v-model="id" /></label>
    </p>
    <p>
        <label>Contraseña <input type="password" v-model="pas" /></label>
    </p>
    <button @click="fValidar">Iniciar sesión</button>
</template>