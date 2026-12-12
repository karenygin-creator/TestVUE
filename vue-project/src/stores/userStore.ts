import { defineStore } from "pinia"
import {ref,computed} from 'vue'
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
    const getUsersByCity=computed(()=>{
        return(city?:string)=>{
            if(!city){
                return users.value
            }
            return users.value.filter(
                user=>user.city===city
            )
        }
        
    })
    function addUser(
        name:string,
        age:number,
        city:string,
        email:string
    ){
        users.value.push({
            id:Date.now(),
            name,
            age,
            city,
            email
        })
    }
    function deleteUser(id:number){
        users.value=users.value.filter(
            user=>user.id!==id
        )
    }
    function editUser(
        id:number,
        name:string,
        age:number,
        city:string,
        email:string
    ){
        const user=users.value.find(
            user=>user.id===id)
        if(user){
            user.name=name
            user.age=age
            user.city=city
            user.email=email
        }
    }
    return {
        users,
        getUsersByCity,
        addUser,
        deleteUser,
        editUser
    }
})