<script setup>
import { onMounted } from 'vue'
onMounted(() => {
  changeTextColor()
})
const changeTextColor = () => {
  document.getElementById('page1-first').style.color = 'blue'
}
</script>

<template>
  <!-- <lt-first-element></lt-first-element><p></p> -->
  <div id="page1-first">這是 Page1First.vue 頁面</div>
</template>
