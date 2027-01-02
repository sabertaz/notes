import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/low-code-components-CbVGscZ8.png`,i=`/notes/assets/low-code-editor-BFWSwlJV.png`,a=`/notes/assets/low-code-schema-bNY0Nrjg.png`,o={title:`Toolchain`,tags:[`Web`,`React`,`Toolchain`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`## Micro Frontends [#micro-frontends]

通过 \`single-spa\` 包装的主应用是一个基座,
它提供相应的协议,
子应用按照协议进行包装就可以接入主应用.
主应用就像插座,
子应用就像不同的电器,
只要遵循某种协议就可以轻松实现可插拔操作.

:::tip[Single SPA Lifecycle]

- Register.
- Load.
- Bootstrap.
- Mount.
- Unmount.
- Unload.

:::

\`single-spa\` 子项目的的挂载、更新、卸载等操作,
并不是 \`single-spa\` 原生提供的,
用户可以根据自己的需要来自行实现子应用的挂载, 卸载及更新等逻辑.
\`single-spa\` 通过 \`reroute\` 和路由控制来调用子应用.
在 \`single-spa\` 的开发过程中,
需要自己手动去写调用子应用的方法.

### EntryPoint [#entrypoint]

- HTML Entry (\`import-html-entry\` from \`qiankun\`).
- JavaScript Entry.

### Styles [#styles]

- Shadow DOM container.
- CSS module.
- CSS scoped namespace.
- CSS selector renaming.
- CSS in JS.

### Scripts [#scripts]

- Snapshot sandbox: 类似中断恢复机制, 备份快照 -> 子应用挂载/运行/卸载 -> 恢复快照.
- Proxy sandbox: \`window\` proxy (\`fakeWindow\` for every sub-app).
- Runtime sandbox.

### Communication [#communication]

- Pub-Sub Pattern.
- Callback registration.
- Global store.

## Low-Code [#low-code]

### Components [#components]

利用静态解析 (\`react-docgen-typescript\`) 与动态解析 (\`parse-prop-types\`)
从原始组件生成属性文件, 匹配低代码物料协议
[\`assets.json\`](https://github.com/alibaba/lowcode-engine/blob/main/packages/types/src/assets.ts),
从而将原始组件转化为低代码组件.

![Low-Code Components](<`,r.src??r,`> "Low-Code Components")

### Editor [#editor]

低代码编辑器目标:

- Layout :低代码组件布局设置.
- Configure: 低代码组件属性设置.
- Interactive: 低代码组件逻辑设置.

低代码编辑器功能:

- 容器节点功能.
- 节点设置功能.
- 节点增删功能.
- 节点移动功能:
  通过 \`__reactInternalInstance$\` 找到组件对应的 \`fiberNode\`,
  通过 \`fiberNode\` 上的 \`stateNode\` 获取 DOM 实例,
  调用 \`getBoundingClientRect\` 得到具体位置信息,
  实现拖拽定位功能.
- 节点在画布上的辅助功能: e.g. \`hover\`/\`select\`/\`resize\`/\`drag\`/\`drop\`.
- 设计态和渲染态的坐标系转换: e.g. 滚动监听.
- 快捷键功能.
- 历史功能: 撤销和重做.
- 结构化的插件扩展功能.
- 原地编辑功能.

![Low-Code Editor](<`,i.src??i,'> "Low-Code Editor")\n\n经过 `Editor` 设置后, 生成符合业务需求的\n[`schema.json`](https://github.com/alibaba/lowcode-engine/blob/main/packages/types/src/schema.ts):\n\n- 项目模型 (`Project`).\n- 文档模型 (`DocumentModel`).\n- 节点模型 (`Node`):\n  - `ReactElement` 变种.\n  - 管理 `Props`/`Node` tree.\n  - 操作 `schema.json` 的最低粒度.\n- 属性模型 (`Prop`):\n  - `ReactProp` 变种.\n  - 每一个 `Prop` 对应 `schema.json` `props` 的一个字段.\n\n一个 `Project` 包含若干个 `DocumentModel` 实例,\n每个 `DocumentModel` 包含一组 `Node` 构成一颗树,\n每个 `Node` 通过 `Props` 实例管理所有 `Prop`:\n\n![Low-Code Schema](<',a.src??a,`> "Low-Code Schema")

### Renderer [#renderer]

\`低代码渲染\`: 将 \`schema.json\` 通过 \`Renderer\` 渲染生成业务页面.

### Generator [#generator]

\`低代码出码\`: 将 \`schema.json\` 通过 \`Generator\` 转化生成业务代码.

## React Compiler [#react-compiler]

React compiler use \`useMemoCache\` hook to
memoize variables, handlers and elements automatically.

\`\`\`tsx
export default function Hello() {
  const name = 'Jack'

  return (
    <div>
      <p>
        Hi:
        {name}
      </p>
      <strong>Static Content</strong>
    </div>
  )
}
\`\`\`

Compiles to:

\`\`\`tsx
import { unstable_useMemoCache as useMemoCache } from 'react'

export default function Hello() {
  const $ = useMemoCache(1)
  let t0

  if ($[0] === Symbol.for('react.memo_cache_sentinel')) {
    t0 = __jsx(
      'div',
      null,
      __jsx('p', null, 'Hi:', 'Jack'),
      __jsx('strong', null, 'Static Content')
    )
    $[0] = t0
  } else {
    t0 = $[0]
  }

  return t0
}
\`\`\`

## References [#references]

- Low-Code engine [technical white paper](https://developer.aliyun.com/ebook/7507).
`]}):null}var c=e=>[{content:`Micro Frontends`,id:`micro-frontends`},{content:`通过 \`single-spa\` 包装的主应用是一个基座,
它提供相应的协议,
子应用按照协议进行包装就可以接入主应用.
主应用就像插座,
子应用就像不同的电器,
只要遵循某种协议就可以轻松实现可插拔操作.`},{content:`Register.`},{content:`Load.`},{content:`Bootstrap.`},{content:`Mount.`},{content:`Unmount.`},{content:`Unload.`},{content:"`single-spa` 子项目的的挂载、更新、卸载等操作,\n并不是 `single-spa` 原生提供的,\n用户可以根据自己的需要来自行实现子应用的挂载, 卸载及更新等逻辑.\n`single-spa` 通过 `reroute` 和路由控制来调用子应用.\n在 `single-spa` 的开发过程中,\n需要自己手动去写调用子应用的方法."},{content:`EntryPoint`,id:`entrypoint`},{content:"HTML Entry (`import-html-entry` from `qiankun`)."},{content:`JavaScript Entry.`},{content:`Styles`,id:`styles`},{content:`Shadow DOM container.`},{content:`CSS module.`},{content:`CSS scoped namespace.`},{content:`CSS selector renaming.`},{content:`CSS in JS.`},{content:`Scripts`,id:`scripts`},{content:`Snapshot sandbox: 类似中断恢复机制, 备份快照 -> 子应用挂载/运行/卸载 -> 恢复快照.`},{content:"Proxy sandbox: `window` proxy (`fakeWindow` for every sub-app)."},{content:`Runtime sandbox.`},{content:`Communication`,id:`communication`},{content:`Pub-Sub Pattern.`},{content:`Callback registration.`},{content:`Global store.`},{content:`Low-Code`,id:`low-code`},{content:`Components`,id:`components`},{content:"利用静态解析 (`react-docgen-typescript`) 与动态解析 (`parse-prop-types`)\n从原始组件生成属性文件, 匹配低代码物料协议\n`assets.json`,\n从而将原始组件转化为低代码组件."},{content:`Editor`,id:`editor`},{content:`低代码编辑器目标:`},{content:`Layout :低代码组件布局设置.`},{content:`Configure: 低代码组件属性设置.`},{content:`Interactive: 低代码组件逻辑设置.`},{content:`低代码编辑器功能:`},{content:`容器节点功能.`},{content:`节点设置功能.`},{content:`节点增删功能.`},{content:"节点移动功能:\n通过 `__reactInternalInstance$` 找到组件对应的 `fiberNode`,\n通过 `fiberNode` 上的 `stateNode` 获取 DOM 实例,\n调用 `getBoundingClientRect` 得到具体位置信息,\n实现拖拽定位功能."},{content:"节点在画布上的辅助功能: e.g. `hover`/`select`/`resize`/`drag`/`drop`."},{content:`设计态和渲染态的坐标系转换: e.g. 滚动监听.`},{content:`快捷键功能.`},{content:`历史功能: 撤销和重做.`},{content:`结构化的插件扩展功能.`},{content:`原地编辑功能.`},{content:"经过 `Editor` 设置后, 生成符合业务需求的\n`schema.json`:"},{content:"项目模型 (`Project`)."},{content:"文档模型 (`DocumentModel`)."},{content:"节点模型 (`Node`):"},{content:"`ReactElement` 变种."},{content:"管理 `Props`/`Node` tree."},{content:"操作 `schema.json` 的最低粒度."},{content:"属性模型 (`Prop`):"},{content:"`ReactProp` 变种."},{content:"每一个 `Prop` 对应 `schema.json` `props` 的一个字段."},{content:"一个 `Project` 包含若干个 `DocumentModel` 实例,\n每个 `DocumentModel` 包含一组 `Node` 构成一颗树,\n每个 `Node` 通过 `Props` 实例管理所有 `Prop`:"},{content:`Renderer`,id:`renderer`},{content:"`低代码渲染`: 将 `schema.json` 通过 `Renderer` 渲染生成业务页面."},{content:`Generator`,id:`generator`},{content:"`低代码出码`: 将 `schema.json` 通过 `Generator` 转化生成业务代码."},{content:`React Compiler`,id:`react-compiler`},{content:"React compiler use `useMemoCache` hook to\nmemoize variables, handlers and elements automatically."},{content:`Compiles to:`},{content:`References`,id:`references`},{content:`Low-Code engine technical white paper.`}],l=e=>[{depth:2,url:`#micro-frontends`,title:n.jsx(n.Fragment,{children:`Micro Frontends`})},{depth:3,url:`#entrypoint`,title:n.jsx(n.Fragment,{children:`EntryPoint`})},{depth:3,url:`#styles`,title:n.jsx(n.Fragment,{children:`Styles`})},{depth:3,url:`#scripts`,title:n.jsx(n.Fragment,{children:`Scripts`})},{depth:3,url:`#communication`,title:n.jsx(n.Fragment,{children:`Communication`})},{depth:2,url:`#low-code`,title:n.jsx(n.Fragment,{children:`Low-Code`})},{depth:3,url:`#components`,title:n.jsx(n.Fragment,{children:`Components`})},{depth:3,url:`#editor`,title:n.jsx(n.Fragment,{children:`Editor`})},{depth:3,url:`#renderer`,title:n.jsx(n.Fragment,{children:`Renderer`})},{depth:3,url:`#generator`,title:n.jsx(n.Fragment,{children:`Generator`})},{depth:2,url:`#react-compiler`,title:n.jsx(n.Fragment,{children:`React Compiler`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function u(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:o,CalloutDescription:s,CalloutTitle:c}=t;return o||f(`CalloutContainer`,!0),s||f(`CalloutDescription`,!0),c||f(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`micro-frontends`,children:`Micro Frontends`}),`
`,n.jsxs(t.p,{children:[`通过 `,n.jsx(t.code,{children:`single-spa`}),` 包装的主应用是一个基座,
它提供相应的协议,
子应用按照协议进行包装就可以接入主应用.
主应用就像插座,
子应用就像不同的电器,
只要遵循某种协议就可以轻松实现可插拔操作.`]}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Single SPA Lifecycle`}),n.jsx(s,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Register.`}),`
`,n.jsx(t.li,{children:`Load.`}),`
`,n.jsx(t.li,{children:`Bootstrap.`}),`
`,n.jsx(t.li,{children:`Mount.`}),`
`,n.jsx(t.li,{children:`Unmount.`}),`
`,n.jsx(t.li,{children:`Unload.`}),`
`]})})]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`single-spa`}),` 子项目的的挂载、更新、卸载等操作,
并不是 `,n.jsx(t.code,{children:`single-spa`}),` 原生提供的,
用户可以根据自己的需要来自行实现子应用的挂载, 卸载及更新等逻辑.
`,n.jsx(t.code,{children:`single-spa`}),` 通过 `,n.jsx(t.code,{children:`reroute`}),` 和路由控制来调用子应用.
在 `,n.jsx(t.code,{children:`single-spa`}),` 的开发过程中,
需要自己手动去写调用子应用的方法.`]}),`
`,n.jsx(t.h3,{id:`entrypoint`,children:`EntryPoint`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`HTML Entry (`,n.jsx(t.code,{children:`import-html-entry`}),` from `,n.jsx(t.code,{children:`qiankun`}),`).`]}),`
`,n.jsx(t.li,{children:`JavaScript Entry.`}),`
`]}),`
`,n.jsx(t.h3,{id:`styles`,children:`Styles`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Shadow DOM container.`}),`
`,n.jsx(t.li,{children:`CSS module.`}),`
`,n.jsx(t.li,{children:`CSS scoped namespace.`}),`
`,n.jsx(t.li,{children:`CSS selector renaming.`}),`
`,n.jsx(t.li,{children:`CSS in JS.`}),`
`]}),`
`,n.jsx(t.h3,{id:`scripts`,children:`Scripts`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Snapshot sandbox: 类似中断恢复机制, 备份快照 -> 子应用挂载/运行/卸载 -> 恢复快照.`}),`
`,n.jsxs(t.li,{children:[`Proxy sandbox: `,n.jsx(t.code,{children:`window`}),` proxy (`,n.jsx(t.code,{children:`fakeWindow`}),` for every sub-app).`]}),`
`,n.jsx(t.li,{children:`Runtime sandbox.`}),`
`]}),`
`,n.jsx(t.h3,{id:`communication`,children:`Communication`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Pub-Sub Pattern.`}),`
`,n.jsx(t.li,{children:`Callback registration.`}),`
`,n.jsx(t.li,{children:`Global store.`}),`
`]}),`
`,n.jsx(t.h2,{id:`low-code`,children:`Low-Code`}),`
`,n.jsx(t.h3,{id:`components`,children:`Components`}),`
`,n.jsxs(t.p,{children:[`利用静态解析 (`,n.jsx(t.code,{children:`react-docgen-typescript`}),`) 与动态解析 (`,n.jsx(t.code,{children:`parse-prop-types`}),`)
从原始组件生成属性文件, 匹配低代码物料协议
`,n.jsx(t.a,{href:`https://github.com/alibaba/lowcode-engine/blob/main/packages/types/src/assets.ts`,children:n.jsx(t.code,{children:`assets.json`})}),`,
从而将原始组件转化为低代码组件.`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Low-Code Components`,src:r,title:`Low-Code Components`})}),`
`,n.jsx(t.h3,{id:`editor`,children:`Editor`}),`
`,n.jsx(t.p,{children:`低代码编辑器目标:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Layout `,`:低代码组件布局设置`,`.`]}),`
`,n.jsx(t.li,{children:`Configure: 低代码组件属性设置.`}),`
`,n.jsx(t.li,{children:`Interactive: 低代码组件逻辑设置.`}),`
`]}),`
`,n.jsx(t.p,{children:`低代码编辑器功能:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`容器节点功能.`}),`
`,n.jsx(t.li,{children:`节点设置功能.`}),`
`,n.jsx(t.li,{children:`节点增删功能.`}),`
`,n.jsxs(t.li,{children:[`节点移动功能:
通过 `,n.jsx(t.code,{children:`__reactInternalInstance$`}),` 找到组件对应的 `,n.jsx(t.code,{children:`fiberNode`}),`,
通过 `,n.jsx(t.code,{children:`fiberNode`}),` 上的 `,n.jsx(t.code,{children:`stateNode`}),` 获取 DOM 实例,
调用 `,n.jsx(t.code,{children:`getBoundingClientRect`}),` 得到具体位置信息,
实现拖拽定位功能.`]}),`
`,n.jsxs(t.li,{children:[`节点在画布上的辅助功能: e.g. `,n.jsx(t.code,{children:`hover`}),`/`,n.jsx(t.code,{children:`select`}),`/`,n.jsx(t.code,{children:`resize`}),`/`,n.jsx(t.code,{children:`drag`}),`/`,n.jsx(t.code,{children:`drop`}),`.`]}),`
`,n.jsx(t.li,{children:`设计态和渲染态的坐标系转换: e.g. 滚动监听.`}),`
`,n.jsx(t.li,{children:`快捷键功能.`}),`
`,n.jsx(t.li,{children:`历史功能: 撤销和重做.`}),`
`,n.jsx(t.li,{children:`结构化的插件扩展功能.`}),`
`,n.jsx(t.li,{children:`原地编辑功能.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Low-Code Editor`,src:i,title:`Low-Code Editor`})}),`
`,n.jsxs(t.p,{children:[`经过 `,n.jsx(t.code,{children:`Editor`}),` 设置后, 生成符合业务需求的
`,n.jsx(t.a,{href:`https://github.com/alibaba/lowcode-engine/blob/main/packages/types/src/schema.ts`,children:n.jsx(t.code,{children:`schema.json`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`项目模型 (`,n.jsx(t.code,{children:`Project`}),`).`]}),`
`,n.jsxs(t.li,{children:[`文档模型 (`,n.jsx(t.code,{children:`DocumentModel`}),`).`]}),`
`,n.jsxs(t.li,{children:[`节点模型 (`,n.jsx(t.code,{children:`Node`}),`):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactElement`}),` 变种.`]}),`
`,n.jsxs(t.li,{children:[`管理 `,n.jsx(t.code,{children:`Props`}),`/`,n.jsx(t.code,{children:`Node`}),` tree.`]}),`
`,n.jsxs(t.li,{children:[`操作 `,n.jsx(t.code,{children:`schema.json`}),` 的最低粒度.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`属性模型 (`,n.jsx(t.code,{children:`Prop`}),`):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactProp`}),` 变种.`]}),`
`,n.jsxs(t.li,{children:[`每一个 `,n.jsx(t.code,{children:`Prop`}),` 对应 `,n.jsx(t.code,{children:`schema.json`}),` `,n.jsx(t.code,{children:`props`}),` 的一个字段.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`一个 `,n.jsx(t.code,{children:`Project`}),` 包含若干个 `,n.jsx(t.code,{children:`DocumentModel`}),` 实例,
每个 `,n.jsx(t.code,{children:`DocumentModel`}),` 包含一组 `,n.jsx(t.code,{children:`Node`}),` 构成一颗树,
每个 `,n.jsx(t.code,{children:`Node`}),` 通过 `,n.jsx(t.code,{children:`Props`}),` 实例管理所有 `,n.jsx(t.code,{children:`Prop`}),`:`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Low-Code Schema`,src:a,title:`Low-Code Schema`})}),`
`,n.jsx(t.h3,{id:`renderer`,children:`Renderer`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`低代码渲染`}),`: 将 `,n.jsx(t.code,{children:`schema.json`}),` 通过 `,n.jsx(t.code,{children:`Renderer`}),` 渲染生成业务页面.`]}),`
`,n.jsx(t.h3,{id:`generator`,children:`Generator`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`低代码出码`}),`: 将 `,n.jsx(t.code,{children:`schema.json`}),` 通过 `,n.jsx(t.code,{children:`Generator`}),` 转化生成业务代码.`]}),`
`,n.jsx(t.h2,{id:`react-compiler`,children:`React Compiler`}),`
`,n.jsxs(t.p,{children:[`React compiler use `,n.jsx(t.code,{children:`useMemoCache`}),` hook to
memoize variables, handlers and elements automatically.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hello</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Jack&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        Hi:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        {</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">strong</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Static Content</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">strong</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Compiles to:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unstable_useMemoCache </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">useMemoCache </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hello</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">useMemoCache</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Symbol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">for</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react.memo_cache_sentinel&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    t0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">__jsx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      &#x27;div&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      __jsx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;p&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Hi:&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Jack&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      __jsx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;strong&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Static Content&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    )</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    $</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    t0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Low-Code engine `,n.jsx(t.a,{href:`https://developer.aliyun.com/ebook/7507`,children:`technical white paper`}),`.`]}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}function f(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var p=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,p as lastModified,c as structuredData,l as toc};