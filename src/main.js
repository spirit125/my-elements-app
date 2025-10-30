import './assets/main.css'
//會給vite打包進去
//import './assets/my-elements.css'
//import './assets/my-elements.cjs.js'
 await import('./assets/my-elements.css')//動態載入 Web Component 樣式檔。用 await 讓它獨立包成一個檔
 await import('./assets/my-elements.cjs.js')//動態載入 Web Component 模組。用 await 讓它獨立包成一個檔

// await import('http://127.0.0.1:5501/dist/my-elements.css');
// await import(/* @vite-ignore */ import.meta.env.VITE_COMPONENT_SCRIPT)

import { createApp } from 'vue'
import App from './App.vue'

import LinkPage from './components/LinkPage.vue'
import ShowAll from './components/ce-show/ShowAll.vue'
import ShowLtButton from './components/ce-show/ShowLtButton.vue'
import ShowLtContainer from './components/ce-show/ShowLtContainer.vue'

import { createRouter, createWebHistory } from 'vue-router' 
import { routes } from './router/generatedRoutes.js'

//console.log("BASE_URL", import.meta.env.BASE_URL)///test-my-elements-app/

// 指定 URL 與對應的元件 
// const routes = [ 
//     { path: '/', component: LinkPage }, 
//     { path: '/ShowAll', component: ShowAll }, 
//     { path: '/ShowLtButton', component: ShowLtButton }, 
//     { path: '/ShowLtContainer', component: ShowLtContainer }, 
// ] 

// 建立 VueRouter 實體物件 
const router = createRouter({ 
    //history: createWebHistory(import.meta.env.BASE_URL), //'/test-my-elements-app/'
    history: createWebHistory('/test-my-elements-app/'),
    routes: routes, 
});


createApp(App)
.use(router)// 透過 app.use(router) 使 app 的所有子元件都能存取 this.$router 與 this.$route
.mount('#app')
