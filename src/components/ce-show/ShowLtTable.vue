<script setup>
//import LttTable from '@/elements/LtTable.ce.vue'
const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-08',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-06',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-07',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
]
//範例自定義formatter函式
const formatter = (row, column) => {
  if (column.property === 'date') {
    return row[column.property].split('-').join('/');
  }
  return row[column.property];
}
//自訂Tooltip格式
const tooltipFormatter = (data) => {
  return `Tooltip: ${data.cellValue}: table formatter`;
}

function header_btn_click(message) {
  alert("header_btn_click");
}

</script>
<template>
    <h2>一、vue component</h2><p />


    <!-- <lt-table lt-data='[{"date":"2016-05-03","name":"Tom","address":"No. 189, Grove St, Los Angeles"},{"date":"2016-05-02","name":"Tom","address":"No. 189, Grove St, Los Angeles"},{"date":"2016-05-04","name":"Tom","address":"No. 189, Grove St, Los Angeles"}]'>
        <div slot="header"><b>Web Component 自訂表頭</b></div>
        <div slot="cell"><b>Web Component 自訂item</b></div>
    </lt-table><p /> -->
    <h2>二、web component、使用 lt-default-data 給 Data、slots header 自訂表頭、lt-formatter 自訂顯示內容、lt-tooltip-formatter 自訂tooltip</h2><p />
    <lt-table lt-default-data='[{"date":"2016-05-03","name":"Tom","address":"No. 189, Grove St, Los Angeles"},{"date":"2016-05-02","name":"Tom","address":"No. 189, Grove St, Los Angeles"},{"date":"2016-05-04","name":"Tom","address":"No. 189, Grove St, Los Angeles"}]' 
            lt-height="200" lt-stripe="true" lt-border="false" lt-show-header="true" lt-show-summary="true" lt-table-layout="fixed" lt-show-overflow-tooltip="true"
            lt-columns='[{ "Name": "date" }, { "Name": "name" }, { "Name": "address", "ShowOverflowTooltip": "true" }]'
            :lt-formatter="formatter" :lt-tooltip-formatter="tooltipFormatter"
            lt-slots='["header-date"]'>
        <span slot="header-date"><button onclick="header_btn_click('這裡無法取得header_btn_click')">Header Button</button><h1>自訂表頭</h1></span>
    </lt-table><p />
    <h2>三、web component、使用 :lt-model-data + @update:ltModelData 雙向綁定</h2><p />
    <lt-table 
            :lt-model-data="tableData" @update:ltModelData="tableData = $event.detail[0];"
            lt-height="200" lt-stripe="true" lt-border="false" lt-show-header="true" lt-show-summary="true" lt-table-layout="fixed" lt-show-overflow-tooltip="true"
            lt-columns='[{ "Name": "date" }, { "Name": "name" }, { "Name": "address", "ShowOverflowTooltip": "true" }]'
            >
    </lt-table><p />
</template>
<style>
/* @import 'element-plus/dist/index.css'; 引入 Element-plus 的 CSS 樣式（解決樣式問題） */


</style>