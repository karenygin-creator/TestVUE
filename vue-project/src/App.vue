<script setup>
import{ref,computed} from 'vue'
const students=ref([
    {
        id:1,
        name:"Aboba",
        pos:true
    },
    {
    id:2,
    name:"Aboba2",
    pos:false
}
])
function addStudent(){
    students.value.push({
    id:3,
    name:"Aboba3"
})
}
function deleteStudent(id){
students.value=students.value.filter(student=>student.id!==id)
}
</script>
<template>
    <div v-for="student in students":key="student.id">
      <span v-if="student.pos">{{ student.name }}</span> 
      <button @click="deleteStudent(student.id)">Delete Student</button>
        <p v-for="(value,key) in student":key="key">
            {{ key }}:{{ value }}
        </p>
    </div>
    <button @click="addStudent">Add Student</button>
</template>
<style scoped>
h1{
    color: blueviolet;
}
</style>