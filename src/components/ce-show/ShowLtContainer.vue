<script setup>
//import LttContainer from '@/elements/LtContainer.ce.vue'

</script>
<template>
  <div>
    <h2>一、vue component</h2><p />

    <h2>二、web component + slots</h2><p />
    <lt-container lt-layout='[{ "Name" : "header" },{ "Name" : "div", "Child" : [{ "Name" : "aside", "Width": "200px" },{ "Name" : "div", "Child" : [{ "Name" : "main" },{ "Name" : "footer" }] }] }]'
            style="--el-header-padding: 0px; --el-footer-padding: 0px;">
        <span slot="header"><div class="lt-header full"><h1>Header Content B</h1></div></span>
        <span slot="aside"><div class="lt-aside full"><h1>Aside Content</h1></div></span>
        <span slot="main"><div class="lt-main full"><h1>Main Content</h1></div></span>
        <span slot="footer"><div class="lt-footer full"><h1>Footer Content</h1></div></span>
    </lt-container>
  </div>
</template>
<style>

.common-layout .el-header, .common-layout .el-footer, .lt-header, .lt-footer {
    background-color: rgb(198,226,255);
    color: #303133;
    text-align: center;
}
.common-layout .el-aside, .lt-aside {
    background-color: rgb(217,236,255);
    color: #303133;
    text-align: center;
}
.common-layout .el-main, .lt-main {
    background-color: rgb(236,245,255);
    color: #303133;
    text-align: center;
    height: 150px;
}
.full {
    width: 100%;
    height: 100%;
}
</style>