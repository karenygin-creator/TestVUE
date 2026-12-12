import { defineStore } from "pinia"
import {ref} from 'vue'
export const useUserStore=defineStore('user',()=>{

    const users=ref([
        {
        id:1,
        name:"Bobb",
        age:30,
        city:"Krasnodar",
        email:"bob@mail.ru"
        },
        {
            id:2,
            name:"Aboba",
            age:23,
            city:"Sochi",
            email:"aboba@mail.ru"
            },
            {
                id:3,
                name:"Вася",
                age:15,
                city:"Москва",
                email:"vasya@mail.ru"
                },
    ])
    return {
        users
    }
})