<script setup>
import{ref} from 'vue'

import UserCard from './components/UserCard.vue';
const users=ref([
    {
        id:1,
        name:"Aboba",
        age:20,
        
    },
    {
        id:2,
        name:"Aboba2",
        age:22,
        
    },
    {
        id:3,
        name:"Aboba3",
        age:23,
        
    }
])
function removeUser(id){
    users.value=users.value.filter(user=>user.id!==id)
}
</script>
<template>
<h1>
    Пользователи
</h1>
<UserCard
      v-for="user in users"
      :key="user.id"
      :id="user.id"
      :name="user.name"
      :age="user.age"
      @delete-user="removeUser"
      />
</template>
<style scoped>

</style>
