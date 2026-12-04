import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUsuarioStore = defineStore('usuario', () => {
  const usuario = ref(null)

  const usuarios = [   // la "base de datos" de mentira
    { id: 'ana', pas: '1234', nombre: 'Ana' },
    { id: 'luis', pas: '5678', nombre: 'Luis' },
  ]

  // 2. FUNCIÓN: lo que se puede hacer con esos datos
  function login(id, pas) {
    const encontrado = usuarios.find(u => u.id === id && u.pas === pas)
    if (encontrado) {
      usuario.value = encontrado     // guardo quién ha entrado
      return true
    }
    return false
  }

  return { usuario, login }
})
