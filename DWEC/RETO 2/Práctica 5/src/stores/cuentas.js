import { ref } from 'vue'
import { defineStore } from 'pinia'
import cuentas from '../datos/cuentas.json' //Cojo los datos del json

export const useCuentasStore = defineStore('cuentas', () => {
  const cuentas = ref(cuentas)

  const usuarios = [   // la "base de datos" de mentira
    { id: 'ana', pas: '1234', nombre: 'Ana' },
    { id: 'luis', pas: '5678', nombre: 'Luis' },
  ]

  function fAnadirMovimiento(obj){
    cuentas.value = listaCuentasClientes

    cuentas.value.movimiento.push;
    cuentas.value.saldo = cuentas.value.saldo + 
  }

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
