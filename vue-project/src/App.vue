<script setup lang="ts">
import{ref,computed} from 'vue'
import UserCard from './components/UserCard.vue'
type User={
    id:number
    name:string
    age:number
}
const users=ref<User[]>([
    {
    id:1,
    name:"Bobb",
    age:30
    },
    {
    id:2,
    name:"Aboba",
    age:20
    }
])

function removeId(id:number){
    users.value=users.value.filter(user=>user.id!==id)
}
</script>
<template>
  <v-app>
        <v-app-bar>
          <template v-slot:prepend>
            <v-app-bar-nav-icon></v-app-bar-nav-icon>
          </template>

          <v-app-bar-title>MySite</v-app-bar-title>

          <template v-slot:append>
            <v-btn :to="{name:'home'}" variant="text">Главная</v-btn>

            <v-btn :to="{name:'about'}" variant="text">О нас</v-btn>

            <v-btn :to="{name:'contacts'}" variant="text">Контакты</v-btn>
          </template>
        </v-app-bar>
        <v-main>
          <router-view/>
        </v-main>
        <v-footer border>
          frfr
        </v-footer>
</v-app>

</template>
<style scoped>

</style>
