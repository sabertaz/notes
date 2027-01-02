import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Diff`,tags:[`Web`,`React`,`Internals`,`Reconciler`]};function i(e){return t()?`Reconciler:

- O(n) incomplete tree comparison: only compare same level nodes.
- \`ReactElement\` + Old Children Fiber -> New Children Fiber.
- Create new children fiber (non exist/need update),
  drop useless children fiber,
  reuse old children fiber,
  set \`fiber.flags\`: \`Placement\`/\`Deletion\`.
  prepare for \`Commit\` stage.
- \`key\` prop to hint for Fiber nodes reuse.
- Detailed diff [algorithm](https://7kms.github.io/react-illustration-series/algorithm/diff).

## Different Types [#different-types]

- Rebuild element and children.

## Same Type DOM [#same-type-dom]

- Only update changed attributes.
- Use \`key\` attribute to match children.

:::tip[Best Practice]

Give \`key\` to \`<li>/<tr>/<tc>\` elements
(stable, predictable, unique and not array indexed).

:::

## Same Type Component [#same-type-component]

- Update props to match new element.

## Array [#array]

- 第一次循环: 比较公共序列:
  - 从左到右逐一遍历, 遇到一个无法复用的节点则退出循环.
- 第二次循环: 比较非公共序列
  - 在第一次循环的基础上, 如果 oldFiber 队列遍历完成, 证明 newChildren 队列中剩余的对象全部都是新增.
  - 此时继续遍历剩余的 newChildren 队列即可, 没有额外的 diff 比较.
  - 在第一次循环的基础上, 如果 oldFiber 队列没有遍历完,
    需要将 oldFiber 队列中剩余的对象都添加到一个 Map 集合中, 以 oldFiber.key 作为键.
  - 此时继续遍历剩余的 newChildren 队列, 需要用 newChild.key 到 Map 集合中进行查找,
    将匹配上的 oldFiber 取出与 newChild 进行 diff 比较.
- 清理工作:
  - 在第二次循环结束后,
    若 Map 集合中还有剩余的 oldFiber,
    则说明 oldFiber 都是被删除的节点, 需要打上删除标记 (\`Deletion\`).
`:null}var a=e=>[{content:`Reconciler:`},{content:`O(n) incomplete tree comparison: only compare same level nodes.`},{content:"`ReactElement` + Old Children Fiber -> New Children Fiber."},{content:"Create new children fiber (non exist/need update),\ndrop useless children fiber,\nreuse old children fiber,\nset `fiber.flags`: `Placement`/`Deletion`.\nprepare for `Commit` stage."},{content:"`key` prop to hint for Fiber nodes reuse."},{content:`Detailed diff algorithm.`},{content:`Different Types`,id:`different-types`},{content:`Rebuild element and children.`},{content:`Same Type DOM`,id:`same-type-dom`},{content:`Only update changed attributes.`},{content:"Use `key` attribute to match children."},{content:"Give `key` to `<li>/<tr>/<tc>` elements\n(stable, predictable, unique and not array indexed)."},{content:`Same Type Component`,id:`same-type-component`},{content:`Update props to match new element.`},{content:`Array`,id:`array`},{content:`第一次循环: 比较公共序列:`},{content:`从左到右逐一遍历, 遇到一个无法复用的节点则退出循环.`},{content:`第二次循环: 比较非公共序列`},{content:`在第一次循环的基础上, 如果 oldFiber 队列遍历完成, 证明 newChildren 队列中剩余的对象全部都是新增.`},{content:`此时继续遍历剩余的 newChildren 队列即可, 没有额外的 diff 比较.`},{content:`在第一次循环的基础上, 如果 oldFiber 队列没有遍历完,
需要将 oldFiber 队列中剩余的对象都添加到一个 Map 集合中, 以 oldFiber.key 作为键.`},{content:`此时继续遍历剩余的 newChildren 队列, 需要用 newChild.key 到 Map 集合中进行查找,
将匹配上的 oldFiber 取出与 newChild 进行 diff 比较.`},{content:`清理工作:`},{content:`在第二次循环结束后,
若 Map 集合中还有剩余的 oldFiber,
则说明 oldFiber 都是被删除的节点, 需要打上删除标记 (\`Deletion\`).`}],o=e=>[{depth:2,url:`#different-types`,title:n.jsx(n.Fragment,{children:`Different Types`})},{depth:2,url:`#same-type-dom`,title:n.jsx(n.Fragment,{children:`Same Type DOM`})},{depth:2,url:`#same-type-component`,title:n.jsx(n.Fragment,{children:`Same Type Component`})},{depth:2,url:`#array`,title:n.jsx(n.Fragment,{children:`Array`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Reconciler:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`O(n) incomplete tree comparison: only compare same level nodes.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ReactElement`}),` + Old Children Fiber -> New Children Fiber.`]}),`
`,n.jsxs(t.li,{children:[`Create new children fiber (non exist/need update),
drop useless children fiber,
reuse old children fiber,
set `,n.jsx(t.code,{children:`fiber.flags`}),`: `,n.jsx(t.code,{children:`Placement`}),`/`,n.jsx(t.code,{children:`Deletion`}),`.
prepare for `,n.jsx(t.code,{children:`Commit`}),` stage.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`key`}),` prop to hint for Fiber nodes reuse.`]}),`
`,n.jsxs(t.li,{children:[`Detailed diff `,n.jsx(t.a,{href:`https://7kms.github.io/react-illustration-series/algorithm/diff`,children:`algorithm`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`different-types`,children:`Different Types`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Rebuild element and children.`}),`
`]}),`
`,n.jsx(t.h2,{id:`same-type-dom`,children:`Same Type DOM`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Only update changed attributes.`}),`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.code,{children:`key`}),` attribute to match children.`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Best Practice`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`Give `,n.jsx(t.code,{children:`key`}),` to `,n.jsx(t.code,{children:`<li>/<tr>/<tc>`}),` elements
(stable, predictable, unique and not array indexed).`]})})]}),`
`,n.jsx(t.h2,{id:`same-type-component`,children:`Same Type Component`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Update props to match new element.`}),`
`]}),`
`,n.jsx(t.h2,{id:`array`,children:`Array`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`第一次循环: 比较公共序列:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`从左到右逐一遍历, 遇到一个无法复用的节点则退出循环.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`第二次循环: 比较非公共序列`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在第一次循环的基础上, 如果 oldFiber 队列遍历完成, 证明 newChildren 队列中剩余的对象全部都是新增.`}),`
`,n.jsx(t.li,{children:`此时继续遍历剩余的 newChildren 队列即可, 没有额外的 diff 比较.`}),`
`,n.jsx(t.li,{children:`在第一次循环的基础上, 如果 oldFiber 队列没有遍历完,
需要将 oldFiber 队列中剩余的对象都添加到一个 Map 集合中, 以 oldFiber.key 作为键.`}),`
`,n.jsx(t.li,{children:`此时继续遍历剩余的 newChildren 队列, 需要用 newChild.key 到 Map 集合中进行查找,
将匹配上的 oldFiber 取出与 newChild 进行 diff 比较.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`清理工作:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`在第二次循环结束后,
若 Map 集合中还有剩余的 oldFiber,
则说明 oldFiber 都是被删除的节点, 需要打上删除标记 (`,n.jsx(t.code,{children:`Deletion`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};