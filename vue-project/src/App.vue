<script setup>
import{ref,computed} from 'vue'

import NoteList from './components/NoteList.vue'
import NoteEditor from './components/NoteEditor.vue'
const notes=ref([
    {
        id:1,
        title:"Первая запись",
        text:"Текст первой записи"
        
    },
    {
        id:2,
        title:"Планы",
        text:"Изучить Vue 3"
        
    }
])
const selectedId=ref(null)
const search=ref('')
const selectedNote=computed(()=>{
    return notes.value.find(note=>note.id===selectedId.value)
})
function selectNote(id){
    selectedId.value=id
}
function removeNote(id){
    notes.value=notes.value.filter(note=>note.id!==id)
}
function updateNote(id,title,text){
    const note=notes.value.find(note=>note.id===id)
    if(note){
        note.title=title
        note.text=text
    }
    
}
function addNote(){
    const newNote={
        id:notes.value.length+1,
        title:'Новая запись',
        text:''
    }
    notes.value.push(newNote)
    selectedId.value=newNote.id
}
</script>
<template>
    <div class="app">
        <h1>
        Блокнот
        </h1>
        <input type="text"
        placeholder="Поиск записей">
        <div class="blocknot">
            <NoteList
            :select-id="selectedId"
            @select-note="selectNote"
            @delete-note="removeNote"
            />
            <NoteEditor
            v-if="selectedNote"
            :note="selectedNote"
            @update-note="updateNote"/>
        </div>
    </div>
    
    
</template>
<style scoped>
.blocknot{
    display: flex;
    gap: 30;
}
</style>
