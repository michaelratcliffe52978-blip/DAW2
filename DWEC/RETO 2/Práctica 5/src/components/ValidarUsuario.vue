
<script>

function fValidar(){
    try{
        if(id.value == '' || pas.value == ''){
            

            const obj = {
                id: id.value,
                pas: pas.value
            }
            emit('ValidarUsuario')
        }
    }catch(err){
        throw(err)
    }
}
</script>
<template>
    <button @click="fValidar">Iniciar sesión</button>
</template>