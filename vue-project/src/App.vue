<script setup>
import{ref} from 'vue'

import UserCard from './components/UserCard.vue';
import AddUser from './components/AddUser.vue';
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
function editUser(id,newName,newAge){
    const user=users.value.find(user=>user.id===id)
    if(user){
        user.name=newName
        user.age=newAge
    }
    
}
function addUser(name,age){
    const newUser={
        id:users.value.length+1,
        name:name,
        age:age
    }
    users.value.push(newUser)
}
</script>
<template>
    <h1>
        Пользователи
    </h1>
    <AddUser
        @add-user="addUser"
    />
    <UserCard
        v-for="user in users"
        :key="user.id"
        :id="user.id"
        :name="user.name"
        :age="user.age"
        @delete-user="removeUser"
        @edit-user="editUser"
      />
</template>
<style scoped>

</style>
