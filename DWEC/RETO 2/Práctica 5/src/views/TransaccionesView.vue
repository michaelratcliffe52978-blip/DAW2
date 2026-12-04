<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUsuarioStore } from '@/stores/usuario'
import MenuNav from '@/components/MenuNav. vue'

const store = useUsuarioStore()
const router = useRouter()

const id = ref('')
const pas = ref('')

function iniciarSesion(){
  if (store.login(id.value, pas.value)) {
    router.push('/consultas')
  } else {
    alert('Usuario o contraseña incorrectos')
  }
}
</script>

<template>
  <main class="home">
    <p>Selecciona la cuenta origen de la transacción</p>
    
    <ul>
        <li></li>
    </ul>

    <input type="checklist" />

    <p>Elige la cuenta de destino</p>

    <ul>
        <li></li>
    </ul>

    <p>Cantidad a transferir:</p>
    <input type="number" />
    <button type="submit">Terminar</button>

  </main>
</template>

<style scoped>
.home {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}


</style>