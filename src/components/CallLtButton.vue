<script setup>
import { useGet, useMouse } from "../assets/my-vue-composables.es.js";
const { data: users, error, loading, get } = useGet();
const { x, y } = useMouse()

function ltButtonClick1(data1) {
  console.log(data1.detail[0]);
  get("https://jsonplaceholder.typicode.com/users");
}
</script>

<template>
    <lt-Button :lt-text="'Custom Text'" :lt-data="{ key: 'value' }" @lt-click="ltButtonClick1"></lt-Button>

    <div v-if="loading">載入中...</div>
    <div v-else-if="error">❌ 錯誤：{{ error }}</div>
    <ul v-else>
        <li v-for="user in users" :key="user.id">{{ user.name }}</li>
    </ul>
    
  <p>Mouse position is at: {{ x }}, {{ y }}</p>
</template>
