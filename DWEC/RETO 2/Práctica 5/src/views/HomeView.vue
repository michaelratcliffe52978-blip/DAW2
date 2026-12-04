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
    <section class="login">
      <h2>Acceso a banca</h2>
      <h2>online</h2>
      
      <form @submit.prevent="iniciarSesion">
        <p>
          <label for="id">Identidicador
            <input type="text" id="id" v-model="id" />
          </label>
        </p>
        <p>
          <label for="pas">Contraseña
            <input type="password" id="pas" v-model="pas" />
          </label>        
        </p>

        <button type="submit">Iniciar sesión</button>
      </form>
    </section>
    
    <img class="anuncios" src="/anuncios.png" alt="Anuncios del banco" />
  </main>
</template>

<style scoped>
.home {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.anuncios {
  max-width: 600px;
  width: 100%;
}
</style>