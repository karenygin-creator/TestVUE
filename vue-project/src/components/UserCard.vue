<script setup>
import{ref} from 'vue'
const props=defineProps({
    id:Number,
    name:String,
    age:Number
   
})
const emit=defineEmits([
    'delete-user'
])
function deleteUser(){
    emit('delete-user',props.id)
}
</script>
<template>
    <div class="card">
        <h2>{{ name }}</h2>
        <p>
            Возраст: {{ age }}
        </p>
       <button @click="deleteUser">Удалить</button>
    </div>

</template>
<style scoped>
.card{
    width: 350px;
    padding: 20px;
    margin: 10px;
    border: 1px solid gray;
    border-radius: 10px;
}
</style>