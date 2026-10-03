<script setup>
import{ref,computed} from 'vue'

const tasks=ref([])
const filter=ref('all') // 'all'|'active'|'done'
const newTask=ref('')
const visibleTasks=computed(()=>{
    if(filter.value==='active')return tasks.value.filter(t=>!t.done)
    if(filter.value==='done')return tasks.value.filter(t=>t.done)
    return tasks.value
})
const stats=computed(()=>({
    total:tasks.value.length,
    done:tasks.value.filter(t=>t.done).length,
}))
function addTask(){
    if(newTask.value.trim()==='')return
    tasks.value.push({
        id:Date.now(),
        text:newTask.value,
        done:false,
    })
    newTask.value=''
}
function removeTask(id){
    tasks.value=tasks.value.filter(t=>t.id!==id)
}
</script>

<template>
    <h1>Мои дела</h1>
    <input v-model="newTask" placeholder="Новое задание" @keyup.enter="addTask"/>
    <button @click="addTask">Добавить</button>
    <button @click="filter='all'">Все</button>
    <button @click="filter='active'">Активные</button>
    <button @click="filter='done'">Выполненые</button>
    <p>Выполнено: {{ stats.done }} из {{ stats.total }}</p>
    <ul>
        <li v-for="task in visibleTasks" :key="task.id">
            <input type="checkbox" v-model="task.done"/>
            <span :style="{textDecoration:task.done?'line-through':'none'}">
                {{ task.text }}
            </span>
             <button @click="removeTask(task.id)">Remove</button>
        </li>
    </ul>

</template>
<style scoped>
h1{
    color: blueviolet;
}
</style>