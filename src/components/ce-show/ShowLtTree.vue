<script setup>
import { useTemplateRef, ref, watch } from 'vue'
//import LttTree from '@/elements/LtTree.ce.vue'

const treeRef1 = useTemplateRef('treeRef1')
const treeRef2 = useTemplateRef('treeRef2')
const filterText = ref('')

const layoutSource = ref([
  {
    id: 1,
    label: 'Level one 1',
    children: [
      {
        id: 2,
        label: 'Level two 1-1',
        children: [
          {
            id: 3,
            label: 'Level three 1-1-1',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    label: 'Level one 2',
    children: [
      {
        id: 5,
        label: 'Level two 2-1',
        disabled: true,
        children: [
          {
            id: 6,
            label: 'Level three 2-1-1',
          },
        ],
      },
      {
        id: 7,
        label: 'Level two 2-2',
        children: [
          {
            id: 8,
            label: 'Level three 2-2-1',
          },
        ],
      },
    ],
  },
  {
    id: 9,
    label: 'Level one 3',
    children: [
      {
        id: 10,
        label: 'Level two 3-1',
        disabled: true,
        children: [
          {
            id: 11,
            label: 'Level three 3-1-1',
            disabled: true,
          },
        ],
      },
      {
        id: 12,
        label: 'Level two 3-2',
        children: [
          {
            id: 13,
            label: 'Level three 3-2-1',
          },
        ],
      },
    ],
  },
]);
const checkedKeys = ref();

const nodeClick = (data) => {
  console.log(data)
}
const alertCheckedNodes = () => {
  alert(JSON.stringify(treeRef1.value.ltGetCheckedNodes())) // 這裡會呼叫瀏覽器的 window.alert
}
const alertCheckedKeys = (data) => {
  alert(treeRef1.value.ltGetCheckedKeys()) // 這裡會呼叫瀏覽器的 window.alert
}
const setCheckedKeys = (data) => {
  treeRef1.value.ltSetCheckedKeys(data)
}
const resetChecked = () => {
  treeRef1.value.ltResetChecked()
}

watch(filterText, (val) => {
  treeRef2.value.ltFilter(val)
})
const filterNode = (value, data, node) => {
  if (!value) return true
  return data.label.toLowerCase().includes(value.toLowerCase())
}
const append = (data) => {
  const newChild = { id: Date.now(), label: 'testtest', children: [] }
  if (!data.children) {
    data.children = []
  }
  data.children.push(newChild)
  layoutSource.value = [...layoutSource.value]
}

const remove = (node, data) => {
  const parent = node.parent
  const children = parent?.data.children || parent?.data
  const index = children.findIndex((d) => d.id === data.id)
  children.splice(index, 1)
  layoutSource.value = [...layoutSource.value]
}
const renderContent = (h, node, data, store) => {
  //console.log("renderContent:", { node, data });
  return h(
    'div',
    {
      class: 'custom-tree-node',
    },
    [
      h('span', null, node.label),
      h('div', null, [
        h(
          'Button',
          {
            onClick: () => append(data),
          },
          'Append '
        ),
        h(
          'Button',
          {
            style: 'margin-left: 4px',
            onClick: () => remove(node, data),
          },
          'Delete'
        ),
      ]),
    ]
  )
}
</script>
<template>
  <h2>一、vue component</h2><p />
  
  <h2>二、web component、:lt-default-layout 給畫面、lt-default-checked-keys 預設選取、lt-default-expanded-keys 預設展開、@lt-node-click事件</h2><p />
  <lt-tree ref="treeRef1" 
        :lt-default-layout="layoutSource" lt-default-checked-keys='[3,4]' lt-default-expanded-keys='[1,5]'
        @lt-node-click="nodeClick" lt-show-checkbox="true" ></lt-tree>
  <p />
  <button @click="alertCheckedNodes">Get Checked Nodes</button>
  <button @click="alertCheckedKeys">Get Checked Keys</button>
  <button @click="setCheckedKeys([2,6])">Set Checked Keys to [2,6]</button>
  <button @click="resetChecked">Reset Checked</button><p />
  
  <h2>三、使用 :lt-model-layout + @update:ltModelLayout 雙向綁定、使用 :lt-model-checked-keys + @update:ltModelCheckedKeys 雙向綁定、lt-render-content自訂內容、filter功能</h2><p />
  <input id="filterText" v-model="filterText" placeholder="Type to filter nodes" /><p />
  <lt-tree ref="treeRef2" 
          :lt-model-layout="layoutSource" @update:ltModelLayout="layoutSource = $event.detail[0]" 
          :lt-model-checked-keys="checkedKeys" @update:ltModelCheckedKeys="checkedKeys = $event.detail[0]"
          lt-show-checkbox="true" lt-default-expand-all="true" lt-expand-on-click-node="false" lt-check-on-click-node="false"
          :lt-filter-node-method="filterNode" :lt-render-content="renderContent"
          lt-insert-style="
.custom-tree-node {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  padding-right: 8px;
}
          "></lt-tree><p />
    
</template>
<style>

</style>