<script setup>
import { onMounted } from 'vue'
import ShowAll from './components/ce-show/ShowAll.vue'
// import Page1First from '@/components/pages/Page1First.vue'
// import Page2ShowAll from '@/components/pages/Page2ShowAll.vue'
import { Page1First, Page2Button, Page3ShowAll } from '@/components/pages/index.js' // 直接從 index.js 匯入所有元件

// 動態載入外部css檔（改用import方式）
const loadCss = (href) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}
// 動態載入外部js檔（改用import方式）
const loadJs = (src) => {
  const script = document.createElement('script');
  script.src = src;
  document.body.appendChild(script);
}

// 動態載入外部css檔與js檔，會有prop傳值的問題：:lt-data="{ key: 'value-object' }" 傳到子元件會變成字串 "[object Object]"，所以改用import方式
// onMounted(async () => {
//   console.log("CSS路徑", import.meta.env.VITE_COMPONENT_CSS);
//   loadCss(import.meta.env.VITE_COMPONENT_CSS)//動態載入外部css檔
//   console.log("JS路徑", import.meta.env.VITE_COMPONENT_SCRIPT);
//   loadJs(import.meta.env.VITE_COMPONENT_SCRIPT)//動態載入外部js檔
// })

// const Page2Button = defineAsyncComponent(() =>
//   import('@/entries/Page2Button.js')
// )
</script>

<template>
  <router-view></router-view>
  <!-- <lt-first-element></lt-first-element><p></p>
  <ShowAll /> -->
  <!-- <component :is="Page2Button" /> -->
  <!-- <Page1First />
  <Page2Button />
  <Page3ShowAll /> -->
</template>

<style scoped>
</style>
