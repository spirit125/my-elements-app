<script setup>
import ShowLtButton from './ShowLtButton.vue'
import ShowLtContainer from './ShowLtContainer.vue'
//import ShowLtDynamicElement from './ShowLtDynamicElement.vue';
import ShowLtTable from './ShowLtTable.vue';
//import ShowLtTableFailSlot from './ShowLtTableFailSlot.vue';
import ShowLtTree from './ShowLtTree.vue';
import ShowLtTabs from './ShowLtTabs.vue';
// import { useGet } from "@/composables/CallApi";
import { useMouse } from '@/assets/my-vue-composables.es.js';

//const { data: users, error, loading, get } = useGet();
const { x, y } = useMouse()
</script>

<template>
    <lt-first-element></lt-first-element><p></p>
    <hr></hr><p></p>
    <h1>lt-button</h1><p></p>
    <ShowLtButton /><p></p>
    
    <hr></hr><p></p>
    <h1>lt-container</h1><p></p>
    <ShowLtContainer /><p></p>

    <!-- <hr></hr><p></p>
    <h1>lt-dynamic-element</h1><p></p>
    <ShowLtDynamicElement /><p></p> -->

    <hr></hr><p></p>
    <h1>lt-table</h1><p></p>
    <ShowLtTable /><p></p>

    <hr></hr><p></p>
    <h1>lt-tree</h1><p></p>
    <ShowLtTree /><p></p>

    <hr></hr><p></p>
    <h1>lt-tabs</h1><p></p>
    <ShowLtTabs /><p></p>
    <!-- <ShowLtTableFailSlot /><p></p> -->

    <p>Mouse position is at: {{ x }}, {{ y }}</p>
</template>

<style>
  /* 樣式不會影響到 Web Component */
  h1{ color: green; }
  
    hr {
        height: 2px;
        border-top: 1px solid #ccc;
        margin: 10px;
    }
</style>
