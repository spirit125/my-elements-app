//Node 的 build 腳本 自動掃描 components/*.vue，生成 routes 陣列
import fs from 'fs'
import path from 'path'

const pagesDir = path.resolve('./src/components/ce-show')
const outFile = path.resolve('./src/router/generatedRoutes.js')

const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.vue'))

const routes = files.map(file => {
  const name = path.basename(file, '.vue')
  // 將大寫首字母轉成小寫或保留，看你 router path 命名
  //const pathName = name === 'LinkPage' ? '/' : `/${name}`
  const pathName = name;
  return `{ path: '/${pathName}', component: () => import('../components/ce-show/${file}') }`
})

const content = `// ⚠️ 自動生成，勿手動修改
export const routes = [
    { path: '/', component: () => import('../components/LinkPage.vue') },
    ${routes.join(',\n  ')}
]`

fs.writeFileSync(outFile, content, 'utf-8')
console.log('Generated routes:', outFile)
