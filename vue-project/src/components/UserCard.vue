<script setup>
import{ref} from 'vue'
const props=defineProps({
    id:Number,
    name:String,
    age:Number
   
})
const emit=defineEmits([
    'delete-user',
    'edit-user'
])
const isEditing=ref(false)
const newName=ref(props.name)
const newAge=ref(props.age)
function saveUser() {
    emit(
        'edit-user',
        props.id,
        newName.value,
        newAge.value
    )
    isEditing.value=false
}
function deleteUser(){
    emit('delete-user',props.id)
}
</script>
<template>
    <div class="card">
        <div v-if="!isEditing">
            <h2>{{ name }}</h2>
            <p>
                Возраст: {{ age }}
            </p>
            <button @click="isEditing=true">Редактировать</button>
            <button @click="deleteUser">Удалить</button>
            <textarea name="" id=""></textarea>
        </div>
        <div v-else>
            <input type="text"
            v-model="newName"
            placeholder="Name">

            <input type="text"
            v-model="newAge"
            placeholder="Age">

            <button @click="saveUser">Сохранить</button>
            <button @click="isEditing=false">Отмена</button>
            
        </div>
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