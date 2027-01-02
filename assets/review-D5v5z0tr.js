import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Code Review`,tags:[`Programming`,`DevOps`,`Design Pattern`,`Code Review`]};function i(e){return t()?`- 逻辑正确.
- 简单易懂.
- 编程规范 (Linter).
- 模块化.
- 多余或重复: 代码/日志/测试.
- 重复轮子: 可被基本库替换.
- 无必要的全局变量.
- 代码误注释.
- 死循环: 边界检查.

## Smell [#smell]

Bad code smell:

- Mysterious name.
- Duplicated code.
- Long function.
- Long parameter list.
- Large class.
- Global data.
- Mutable data.
- Divergent change (发散式变化):
  某个模块经常因为不同的原因在不同的方向上发生变化.
- Shotgun surgery (霰弹式修改):
  每遇到某种变化, 必须在许多不同的类内做出许多小修改.

## Security [#security]

- 所有的数据输入是否都进行了检查 (检测正确的类型, 长度, 格式和范围) 并且进行了编码?
- 在哪里使用了第三方工具, 返回的错误是否被捕获?
- 输出的值是否进行了检查并且编码?
- 无效的参数值是否能够处理?

## Documents [#documents]

## Comments [#comments]

- 数据结构.
- 计量单位.
- 描述代码意图.
- 函数块.
- 非常规行为/边界检查.
- \`TODO\` 标记.
- \`FIXME\` 标记.
- 第三方库文档.

## Tests [#tests]

- 代码是否可以测试? 比如, 不要添加太多的或是隐藏的依赖关系, 不能够初始化对象, 测试框架可以使用方法等.
- 是否存在测试, 它们是否可以被理解? 比如, 至少达到你满意的代码覆盖 (code coverage).
- 单元测试是否真正的测试了代码是否可以完成预期的功能?
- 是否检查了数组的\`越界\`错误?
- 是否有可以被已经存在的 API 所替代的测.
`:null}var a=e=>[{content:`逻辑正确.`},{content:`简单易懂.`},{content:`编程规范 (Linter).`},{content:`模块化.`},{content:`多余或重复: 代码/日志/测试.`},{content:`重复轮子: 可被基本库替换.`},{content:`无必要的全局变量.`},{content:`代码误注释.`},{content:`死循环: 边界检查.`},{content:`Smell`,id:`smell`},{content:`Bad code smell:`},{content:`Mysterious name.`},{content:`Duplicated code.`},{content:`Long function.`},{content:`Long parameter list.`},{content:`Large class.`},{content:`Global data.`},{content:`Mutable data.`},{content:`Divergent change (发散式变化):
某个模块经常因为不同的原因在不同的方向上发生变化.`},{content:`Shotgun surgery (霰弹式修改):
每遇到某种变化, 必须在许多不同的类内做出许多小修改.`},{content:`Security`,id:`security`},{content:`所有的数据输入是否都进行了检查 (检测正确的类型, 长度, 格式和范围) 并且进行了编码?`},{content:`在哪里使用了第三方工具, 返回的错误是否被捕获?`},{content:`输出的值是否进行了检查并且编码?`},{content:`无效的参数值是否能够处理?`},{content:`Documents`,id:`documents`},{content:`Comments`,id:`comments`},{content:`数据结构.`},{content:`计量单位.`},{content:`描述代码意图.`},{content:`函数块.`},{content:`非常规行为/边界检查.`},{content:"`TODO` 标记."},{content:"`FIXME` 标记."},{content:`第三方库文档.`},{content:`Tests`,id:`tests`},{content:`代码是否可以测试? 比如, 不要添加太多的或是隐藏的依赖关系, 不能够初始化对象, 测试框架可以使用方法等.`},{content:`是否存在测试, 它们是否可以被理解? 比如, 至少达到你满意的代码覆盖 (code coverage).`},{content:`单元测试是否真正的测试了代码是否可以完成预期的功能?`},{content:"是否检查了数组的`越界`错误?"},{content:`是否有可以被已经存在的 API 所替代的测.`}],o=e=>[{depth:2,url:`#smell`,title:n.jsx(n.Fragment,{children:`Smell`})},{depth:2,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#documents`,title:n.jsx(n.Fragment,{children:`Documents`})},{depth:2,url:`#comments`,title:n.jsx(n.Fragment,{children:`Comments`})},{depth:2,url:`#tests`,title:n.jsx(n.Fragment,{children:`Tests`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`逻辑正确.`}),`
`,n.jsx(t.li,{children:`简单易懂.`}),`
`,n.jsx(t.li,{children:`编程规范 (Linter).`}),`
`,n.jsx(t.li,{children:`模块化.`}),`
`,n.jsx(t.li,{children:`多余或重复: 代码/日志/测试.`}),`
`,n.jsx(t.li,{children:`重复轮子: 可被基本库替换.`}),`
`,n.jsx(t.li,{children:`无必要的全局变量.`}),`
`,n.jsx(t.li,{children:`代码误注释.`}),`
`,n.jsx(t.li,{children:`死循环: 边界检查.`}),`
`]}),`
`,n.jsx(t.h2,{id:`smell`,children:`Smell`}),`
`,n.jsx(t.p,{children:`Bad code smell:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Mysterious name.`}),`
`,n.jsx(t.li,{children:`Duplicated code.`}),`
`,n.jsx(t.li,{children:`Long function.`}),`
`,n.jsx(t.li,{children:`Long parameter list.`}),`
`,n.jsx(t.li,{children:`Large class.`}),`
`,n.jsx(t.li,{children:`Global data.`}),`
`,n.jsx(t.li,{children:`Mutable data.`}),`
`,n.jsx(t.li,{children:`Divergent change (发散式变化):
某个模块经常因为不同的原因在不同的方向上发生变化.`}),`
`,n.jsx(t.li,{children:`Shotgun surgery (霰弹式修改):
每遇到某种变化, 必须在许多不同的类内做出许多小修改.`}),`
`]}),`
`,n.jsx(t.h2,{id:`security`,children:`Security`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`所有的数据输入是否都进行了检查 (检测正确的类型, 长度, 格式和范围) 并且进行了编码?`}),`
`,n.jsx(t.li,{children:`在哪里使用了第三方工具, 返回的错误是否被捕获?`}),`
`,n.jsx(t.li,{children:`输出的值是否进行了检查并且编码?`}),`
`,n.jsx(t.li,{children:`无效的参数值是否能够处理?`}),`
`]}),`
`,n.jsx(t.h2,{id:`documents`,children:`Documents`}),`
`,n.jsx(t.h2,{id:`comments`,children:`Comments`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`数据结构.`}),`
`,n.jsx(t.li,{children:`计量单位.`}),`
`,n.jsx(t.li,{children:`描述代码意图.`}),`
`,n.jsx(t.li,{children:`函数块.`}),`
`,n.jsx(t.li,{children:`非常规行为/边界检查.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`TODO`}),` 标记.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`FIXME`}),` 标记.`]}),`
`,n.jsx(t.li,{children:`第三方库文档.`}),`
`]}),`
`,n.jsx(t.h2,{id:`tests`,children:`Tests`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`代码是否可以测试? 比如, 不要添加太多的或是隐藏的依赖关系, 不能够初始化对象, 测试框架可以使用方法等.`}),`
`,n.jsx(t.li,{children:`是否存在测试, 它们是否可以被理解? 比如, 至少达到你满意的代码覆盖 (code coverage).`}),`
`,n.jsx(t.li,{children:`单元测试是否真正的测试了代码是否可以完成预期的功能?`}),`
`,n.jsxs(t.li,{children:[`是否检查了数组的`,n.jsx(t.code,{children:`越界`}),`错误?`]}),`
`,n.jsx(t.li,{children:`是否有可以被已经存在的 API 所替代的测.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};