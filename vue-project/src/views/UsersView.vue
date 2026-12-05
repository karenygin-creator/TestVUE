<script setup lang="ts">
import {users} from '../data/users'
import { computed } from 'vue';
import {useRoute,useRouter} from 'vue-router'
const route=useRoute()
const router=useRouter()
const cities=[
    'Все',
    'Krasnodar',
    'Sochi',
    'Москва'
]
const filtersUsers=computed(()=>{
    const city=route.query.city
    if(!city){
        return users
    }
    return users.filter(
        user=>user.city===city
    )
})
function selectCity(city:string){
    if(city==='Все'){
        router.push({
            name:'users'
        })
        return
    }
    router.push({
        name:'users',
        query:{
            city:city
        }
    })
}
</script>
<template>
    <v-container>
        <h1 class="mb-6">
            Пользователи
        </h1>
        <div class="d-flex ga-2 mb-5">
            <v-btn
            v-for="city in cities"
            :key="city"
            @click="selectCity(city)">
                {{ city }}
            </v-btn>
        </div>
        <v-row>
            <v-col
            v-for="user in filtersUsers"
            :key="user.id"
            cols="12"
            md="6"
            lg="4">
            <v-card>
                <v-card-title>
                    {{ user.name }}
                </v-card-title>
                <v-card-text>
                    <p>Возраст: {{ user.age }}</p>
                    <p>Город: {{ user.city}}</p>
                </v-card-text>
                <v-card-actions>
                    <v-btn
                    color="primary"
                    :to="{name:'user',
                        params:{
                            id:user.id
                        }
                    }">
                        Подробнее
                    </v-btn>
                </v-card-actions>

            </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>