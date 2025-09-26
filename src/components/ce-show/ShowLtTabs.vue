<script setup>
//import LttTabs from '@/elements/LtTabs.ce.vue'
import { ref, reactive, useTemplateRef } from 'vue';

const tabsRef1 = useTemplateRef('tabsRef1')
const tabsRef2 = useTemplateRef('tabsRef2')
const layoutSource = reactive([
    { name: 'first', title: 'User', titleSlot: 'userTitle', contentSlot: 'user' },
    { name: 'second', title: 'Config', titleSlot: 'secondTitle', contentSlot: 'second' },
    { name: 'third', title: '<b>Role</b>', contentHtml: '<b>Role</b> Content' },
    { name: 'fourth', title: 'Task', contentHtml: 'Task Content' },
]);
const activeName = ref();
const tabType = ref("border-card")
const tabPosition = ref('top')

const handleTabClick = (tab, event) => {
  //console.log(tab, event)
}

const alertActiveName = () => {
    //alert(tabsRef1.value.ltGetActiveName());
    alert(activeName.value);
}
const SetActiveName = (name) => {
    tabsRef2.value.ltSetActiveName(name);
}
const alertLayoutSource = () => {
    alert(JSON.stringify(layoutSource));
}
const handleAdd = (event) => {
    const ltAddItem = event.detail[0];
    //console.log("handleAdd", ltAddItem);
    if (tabsRef2.value) {
        const newTabName = `newTab${Date.now()}`;
        const newTab = { title: 'New Tab', name: newTabName, contentHtml: 'New Tab Content' };
        ltAddItem(newTab);//等同 tabsRef2.value.ltAddItem(newTab);
    }
};
const handleRemove = (event) => {
    const oldTab = event.detail[0];
    // //console.log("handleRemove:", targetName);
    alert(`已關閉標籤頁: ${oldTab.title}`); // 顯示被關閉的標籤頁名稱
};

</script>
<template>
    <h2>一、vue component</h2><p />
    
    <h2>二、web component、:lt-default-layout 給畫面、lt-model-active-name 預設選取、:lt-type 樣式、:lt-tab-position、@lt-tab-click 事件</h2><p />
    <lt-tabs ref="tabsRef1" 
        :lt-default-layout="layoutSource" lt-model-active-name="third" 
        :lt-type="tabType" 
        lt-height="200px" :lt-tab-position="tabPosition"
        @lt-tab-click="handleTabClick">
        <div slot="userTitle">
            <div style="padding: 10px;">
                <h3>User Slot Title</h3>
            </div>
        </div>
        <div slot="user">
            <div style="padding: 10px;">
                <h3>User Slot Content（web component）</h3>
                <p>This content is provided via the 'user' slot.</p>
            </div>
        </div>
        <div slot="secondTitle">
            <div style="padding: 10px;">
                <h3>Second Slot Title</h3>
            </div>
        </div>
        <div slot="second">
            <div style="padding: 10px;">
                <h3>Second Slot Content（web component）</h3>
                <p>This content is provided via the 'second' slot.</p>
            </div>
        </div>
    </lt-tabs><p />
    <div>
        <select id="tabType" v-model="tabType" style="width: 200px;">
            <option value="border-card">border-card</option>
            <option value="card">card</option>
            <option value="">無</option>
        </select>
        <select id="tabPosition" v-model="tabPosition" style="width: 200px;">
            <option value="top">Top</option>
            <option value="bottom">Bottom</option>
            <option value="left">Left</option>
            <option value="right">Right</option>
        </select>
    </div>
    <p />
    <h2>三、使用 :lt-model-layout + @update:ltModelLayout 雙向綁定、使用 :lt-model-active-name + @update:ltModelActiveName 雙向綁定、lt-addable 新增tab + lt-closable 關閉tab</h2><p />
    <lt-tabs ref="tabsRef2" 
        :lt-model-layout="layoutSource" @update:ltModelLayout="layoutSource = $event.detail[0];" 
        :lt-model-active-name="activeName" @update:ltModelActiveName="activeName = $event.detail[0];"
        lt-addable="true" @lt-tab-add="handleAdd" lt-closable="true" @lt-tab-remove="handleRemove"
        @lt-tab-click="handleTabClick" lt-height="200px" >
        <div slot="userTitle">
            <h3>User Slot Title</h3>
        </div>
        <div slot="user">
            <h3>User Slot Content（web component）</h3>
        </div>
        <div slot="secondTitle">
            <h3>Second Slot Title</h3>
        </div>
        <div slot="second">
            <h3>Second Slot Content（web component）</h3>
        </div>
    </lt-tabs><p />
    <button @click="alertActiveName" style="width: 200px;">Get Active Name</button>
    <button @click="SetActiveName('third')" style="width: 200px;">Set Active third</button>
    <button @click="alertLayoutSource" style="width: 200px;">Get layoutSource</button>
</template>