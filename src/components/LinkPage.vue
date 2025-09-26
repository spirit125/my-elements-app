<script setup>
import { routes } from '../router/generatedRoutes.js'
</script>
<template>
    <!-- <router-link to="./ShowAll">ShowAll</router-link>
    <router-link to="./ShowLtButton">ShowLtButton</router-link>
    <router-link to="./ShowLtContainer">ShowLtContainer</router-link> -->
  <nav>
    <div v-for="route in routes" :key="route.path">
      <router-link :to="route.path">
        {{ route.path === '/' ? 'LinkPage' : route.path.slice(1) }}
      </router-link>
    </div>
  </nav>
</template>
