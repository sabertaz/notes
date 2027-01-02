import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Refactoring`,tags:[`Programming`,`DevOps`,`Design Pattern`,`Refactoring`]};function i(e){return t()?`- Extract function: 复用代码.
- Inline function: 简化代码.
- Extract variable: 引入解释性变量.
- Inline variable: 简化代码.
- Change function declaration: 优化可读性.
- Rename variable: 优化可读性.

## Encapsulation [#encapsulation]

- Introduce parameter object: 减少函数参数, 封装数据.
- Encapsulate record: 将键值对封装成对象.
- Encapsulate Collection: 将集合封装成对象.
- Encapsulate primitive: 将基本类型封装成对象.
- Combine function into class.
- Combine function into transform.
- Extract class: 模块化代码.
- 字段与方法的上移: 复用代码.
- 字段与方法的下移: 接口隔离.
- 用组合 (Composite) 与委托 (Delegate) 代替继承 (Extend):
  将紧耦合转化为松耦合.

## Condition [#condition]

- Decompose conditional statement: 引入解释性条件语句或函数.
- Use guard clause and assertion: 消除复杂嵌套条件语句.
- 消除不必要条件语句:
  - Introduce special case.
  - Polymorphism: e.g. strategy pattern.

## API [#api]

- Split query from modifier: 提取副作用语句.
- Parameterize function:
  两个函数逻辑非常相似, 只有一些字面量值不同,
  可以将其合并成一个函数, 以参数的形式传入不同的值, 从而消除重复代码.
- Remove flag argument:
  针对参数的每一种可能值, 新建一个明确函数, 优化可读性.
- Factory pattern: 封装构造函数.
- command pattern: 封装普通函数.
`:null}var a=e=>[{content:`Extract function: 复用代码.`},{content:`Inline function: 简化代码.`},{content:`Extract variable: 引入解释性变量.`},{content:`Inline variable: 简化代码.`},{content:`Change function declaration: 优化可读性.`},{content:`Rename variable: 优化可读性.`},{content:`Encapsulation`,id:`encapsulation`},{content:`Introduce parameter object: 减少函数参数, 封装数据.`},{content:`Encapsulate record: 将键值对封装成对象.`},{content:`Encapsulate Collection: 将集合封装成对象.`},{content:`Encapsulate primitive: 将基本类型封装成对象.`},{content:`Combine function into class.`},{content:`Combine function into transform.`},{content:`Extract class: 模块化代码.`},{content:`字段与方法的上移: 复用代码.`},{content:`字段与方法的下移: 接口隔离.`},{content:`用组合 (Composite) 与委托 (Delegate) 代替继承 (Extend):
将紧耦合转化为松耦合.`},{content:`Condition`,id:`condition`},{content:`Decompose conditional statement: 引入解释性条件语句或函数.`},{content:`Use guard clause and assertion: 消除复杂嵌套条件语句.`},{content:`消除不必要条件语句:`},{content:`Introduce special case.`},{content:`Polymorphism: e.g. strategy pattern.`},{content:`API`,id:`api`},{content:`Split query from modifier: 提取副作用语句.`},{content:`Parameterize function:
两个函数逻辑非常相似, 只有一些字面量值不同,
可以将其合并成一个函数, 以参数的形式传入不同的值, 从而消除重复代码.`},{content:`Remove flag argument:
针对参数的每一种可能值, 新建一个明确函数, 优化可读性.`},{content:`Factory pattern: 封装构造函数.`},{content:`command pattern: 封装普通函数.`}],o=e=>[{depth:2,url:`#encapsulation`,title:n.jsx(n.Fragment,{children:`Encapsulation`})},{depth:2,url:`#condition`,title:n.jsx(n.Fragment,{children:`Condition`})},{depth:2,url:`#api`,title:n.jsx(n.Fragment,{children:`API`})}];function s(e){let t={h2:`h2`,li:`li`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Extract function: 复用代码.`}),`
`,n.jsx(t.li,{children:`Inline function: 简化代码.`}),`
`,n.jsx(t.li,{children:`Extract variable: 引入解释性变量.`}),`
`,n.jsx(t.li,{children:`Inline variable: 简化代码.`}),`
`,n.jsx(t.li,{children:`Change function declaration: 优化可读性.`}),`
`,n.jsx(t.li,{children:`Rename variable: 优化可读性.`}),`
`]}),`
`,n.jsx(t.h2,{id:`encapsulation`,children:`Encapsulation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Introduce parameter object: 减少函数参数, 封装数据.`}),`
`,n.jsx(t.li,{children:`Encapsulate record: 将键值对封装成对象.`}),`
`,n.jsx(t.li,{children:`Encapsulate Collection: 将集合封装成对象.`}),`
`,n.jsx(t.li,{children:`Encapsulate primitive: 将基本类型封装成对象.`}),`
`,n.jsx(t.li,{children:`Combine function into class.`}),`
`,n.jsx(t.li,{children:`Combine function into transform.`}),`
`,n.jsx(t.li,{children:`Extract class: 模块化代码.`}),`
`,n.jsx(t.li,{children:`字段与方法的上移: 复用代码.`}),`
`,n.jsx(t.li,{children:`字段与方法的下移: 接口隔离.`}),`
`,n.jsx(t.li,{children:`用组合 (Composite) 与委托 (Delegate) 代替继承 (Extend):
将紧耦合转化为松耦合.`}),`
`]}),`
`,n.jsx(t.h2,{id:`condition`,children:`Condition`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Decompose conditional statement: 引入解释性条件语句或函数.`}),`
`,n.jsx(t.li,{children:`Use guard clause and assertion: 消除复杂嵌套条件语句.`}),`
`,n.jsxs(t.li,{children:[`消除不必要条件语句:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Introduce special case.`}),`
`,n.jsx(t.li,{children:`Polymorphism: e.g. strategy pattern.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`api`,children:`API`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Split query from modifier: 提取副作用语句.`}),`
`,n.jsx(t.li,{children:`Parameterize function:
两个函数逻辑非常相似, 只有一些字面量值不同,
可以将其合并成一个函数, 以参数的形式传入不同的值, 从而消除重复代码.`}),`
`,n.jsx(t.li,{children:`Remove flag argument:
针对参数的每一种可能值, 新建一个明确函数, 优化可读性.`}),`
`,n.jsx(t.li,{children:`Factory pattern: 封装构造函数.`}),`
`,n.jsx(t.li,{children:`command pattern: 封装普通函数.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};