import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Intermediate Representation`,tags:[`CS`,`Compiler`,`IR`,`Optimization`]};function i(e){return t()?`IR:

- 树与有向无环图(DAG)
- 三地址码(3-address code)
- 控制流图(CFG)
- 静态单赋值形式(SSA)
- 连续传递风格(CPS)

## 三地址码 [#三地址码]

- 原子表达式
- 简单控制流 cjmp/jmp
- 抽象的机器代码(伪代码)

## Block [#block]

- block_t: \`{ label_t; stm_list; jmp_t; }\`
- 扫描三地址码, 生成 blocks
- 图论算法:结点为 blocks, 边为跳转边

死基本块删除优化：删除遍历不到的语句块

## 数据流分析与程序重写 [#数据流分析与程序重写]

- 根据数据流分析得到的信息, 对三地址码/控制流图进行重写
- 后端的每一个阶段都可进行数据流分析

> 常量传播优化: 将赋值语句右端变量直接替换为常量, 减少访存

### 到达定义分析 [#到达定义分析]

分析变量的哪些定义点可以到达变量的使用点处, 若可达定义唯一则可进行常量传播优化:

- in set = prior out set
- out set = self set + in set - kill set(重复定义点)

### 活性分析 [#活性分析]

- 寄存器分配优化 活跃区间不相交的变量可共用一个寄存器
- 并行优化 使用区间并行的计算可并行执行
`:null}var a=e=>[{content:`IR:`},{content:`树与有向无环图(DAG)`},{content:`三地址码(3-address code)`},{content:`控制流图(CFG)`},{content:`静态单赋值形式(SSA)`},{content:`连续传递风格(CPS)`},{content:`三地址码`,id:`三地址码`},{content:`原子表达式`},{content:`简单控制流 cjmp/jmp`},{content:`抽象的机器代码(伪代码)`},{content:`Block`,id:`block`},{content:"block_t: `{ label_t; stm_list; jmp_t; }`"},{content:`扫描三地址码, 生成 blocks`},{content:`图论算法:结点为 blocks, 边为跳转边`},{content:`死基本块删除优化：删除遍历不到的语句块`},{content:`数据流分析与程序重写`,id:`数据流分析与程序重写`},{content:`根据数据流分析得到的信息, 对三地址码/控制流图进行重写`},{content:`后端的每一个阶段都可进行数据流分析`},{content:`> 常量传播优化: 将赋值语句右端变量直接替换为常量, 减少访存`},{content:`到达定义分析`,id:`到达定义分析`},{content:`分析变量的哪些定义点可以到达变量的使用点处, 若可达定义唯一则可进行常量传播优化:`},{content:`in set = prior out set`},{content:`out set = self set + in set - kill set(重复定义点)`},{content:`活性分析`,id:`活性分析`},{content:`寄存器分配优化 活跃区间不相交的变量可共用一个寄存器`},{content:`并行优化 使用区间并行的计算可并行执行`}],o=e=>[{depth:2,url:`#三地址码`,title:n.jsx(n.Fragment,{children:`三地址码`})},{depth:2,url:`#block`,title:n.jsx(n.Fragment,{children:`Block`})},{depth:2,url:`#数据流分析与程序重写`,title:n.jsx(n.Fragment,{children:`数据流分析与程序重写`})},{depth:3,url:`#到达定义分析`,title:n.jsx(n.Fragment,{children:`到达定义分析`})},{depth:3,url:`#活性分析`,title:n.jsx(n.Fragment,{children:`活性分析`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`IR:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`树与有向无环图(DAG)`}),`
`,n.jsx(t.li,{children:`三地址码(3-address code)`}),`
`,n.jsx(t.li,{children:`控制流图(CFG)`}),`
`,n.jsx(t.li,{children:`静态单赋值形式(SSA)`}),`
`,n.jsx(t.li,{children:`连续传递风格(CPS)`}),`
`]}),`
`,n.jsx(t.h2,{id:`三地址码`,children:`三地址码`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`原子表达式`}),`
`,n.jsx(t.li,{children:`简单控制流 cjmp/jmp`}),`
`,n.jsx(t.li,{children:`抽象的机器代码(伪代码)`}),`
`]}),`
`,n.jsx(t.h2,{id:`block`,children:`Block`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`block_t: `,n.jsx(t.code,{children:`{ label_t; stm_list; jmp_t; }`})]}),`
`,n.jsx(t.li,{children:`扫描三地址码, 生成 blocks`}),`
`,n.jsxs(t.li,{children:[`图论算法`,`:结点为`,` blocks, 边为跳转边`]}),`
`]}),`
`,n.jsx(t.p,{children:`死基本块删除优化：删除遍历不到的语句块`}),`
`,n.jsx(t.h2,{id:`数据流分析与程序重写`,children:`数据流分析与程序重写`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`根据数据流分析得到的信息, 对三地址码/控制流图进行重写`}),`
`,n.jsx(t.li,{children:`后端的每一个阶段都可进行数据流分析`}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`常量传播优化: 将赋值语句右端变量直接替换为常量, 减少访存`}),`
`]}),`
`,n.jsx(t.h3,{id:`到达定义分析`,children:`到达定义分析`}),`
`,n.jsx(t.p,{children:`分析变量的哪些定义点可以到达变量的使用点处, 若可达定义唯一则可进行常量传播优化:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`in set = prior out set`}),`
`,n.jsx(t.li,{children:`out set = self set + in set - kill set(重复定义点)`}),`
`]}),`
`,n.jsx(t.h3,{id:`活性分析`,children:`活性分析`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`寄存器分配优化 活跃区间不相交的变量可共用一个寄存器`}),`
`,n.jsx(t.li,{children:`并行优化 使用区间并行的计算可并行执行`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};