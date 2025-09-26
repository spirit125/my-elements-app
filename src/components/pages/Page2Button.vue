<script setup>
//import LttButton from '@/elements/LtButton.ce.vue'
import '@/assets/my-elements.css'
import '@/assets/my-elements.cjs.js'

import { useGet } from "@/assets/my-vue-composables.es.js";
const { data: users, error, loading, get } = useGet();

function ltButtonClick1(data1) {
  console.log(data1.detail[0]);
  get("https://jsonplaceholder.typicode.com/users");
}

function ltButtonClick2(data1) {
  console.log(data1);
}
function ltButtonClick3(data1) {
  console.log(data1.detail[0]);
}
</script>

<template>
  <lt-button :lt-data="{ key: 'value-object' }" @lt-click="ltButtonClick1">Custom Text</lt-button><p></p>
  <lt-button lt-data='{"key":"value3-text"}' @lt-click="ltButtonClick3" lt-type="info" lt-plain="true" lt-round="true">Custom Text info</lt-button><p></p>
  <lt-button :lt-data="{ key: 'value3' }" lt-icon="Search" lt-circle="true" @lt-click="ltButtonClick3"></lt-button><p></p>
  <lt-button :lt-data="{ key: 'value3' }" lt-type="danger" lt-link="true" @lt-click="ltButtonClick3">Custom Text link</lt-button><p></p>

  <div v-if="loading">載入中...</div>
  <div v-else-if="error">❌ 錯誤：{{ error }}</div>
  <ul v-else>
    <li v-for="user in users" :key="user.id">{{ user.name }}</li>
  </ul>
</template>
