import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Optimization`,tags:[`CS`,`Compiler`,`Optimization`]};function i(e){return t()?`## Structure [#structure]

### Activation Record and Frame [#activation-record-and-frame]

AR:

用于管理过程活性(procedure activation)的信息:

- result: 置于记录的顶层, 便于访问此结果
- argument
- return address
- control link: 指向调用者(上级)

### 全局变量 [#全局变量]

不存于 AR 中, 存于静态数据段

### 堆区 [#堆区]

new/malloc 得到的变量/对象不存于 AR 中, 存于堆区

## Types [#types]

- Local optimizations
- Global optimizations
- Inter-procedural optimizations

## Local [#local]

- 常量折叠优化: 所有代入常量的地方全部代入常量 \`1 + 2 => 3\`
- 代数化简优化: \`a=1*b => a=b\` \`2*a=>a<<1\` (all tips from CSAPP)
- 复制传播(copy propagation)优化: 利用前面计算出来的结果, 直接替换后面所有出现在右边的已计算左式(寄存器)

## Global [#global]

### Dead Code [#dead-code]

- CFG 中(控制流分析) 死代码块删除优化

### Constant Propagation [#constant-propagation]

CFG 中(数据流分析-可达定义分析) 常量传播(constant propagation)优化:

- **forwards analysis**
- C(stm, x, in) = value of x before stm ; C(stm, x, out) = value of x after stm
- bottom < c < top => C(stm, x, in) = \`least_upper_bound{ C(prev_stm_i, x, out) }\`:
  - C(prev_stm, x, out) = top(nondeterministic) => C(stm, x, in) = top
  - C(prev_stm1, x, out) != C(prev_stm2, x, out) => C(stm, x, in) = top
  - C(prev_stm_i, x, out) = c/bottom(dead code) => C(stm, x, in) = c
- C(stm, x, in) = bottom => C(stm, x, out) = bottom
- C(x := c, x, out) = c
- C(x := f(), x, out) = top
- init: set entry to C = top, set anywhere else to C = bottom

### Liveness Analysis [#liveness-analysis]

CFG 中 数据流分析-活性分析(liveness analysis), 可用于复制传播优化与寄存器分配优化:

- backwards analysis
- L(stm, x, out) = \`V { L(next_stm, x, in) }\`
- L(... := f(x), x, in) = true
- L(x := e, x, in) = false
- L(none x, x, in) = L(none x, x, out)
- init: L(...) = false

### 寄存器分配 [#寄存器分配]

Register Allocation and Graph Coloring:

- 当 t1 与 t2 同时具有活性时, 不可共享寄存器; 反之, t1 与 t2 不同时具有活性, 可以共享寄存器
- 当 t1 与 t2 同时具有活性时, 添加一条边连接 t1 与 t2, 构建 register interference graph(RIG)
- colors number = registers number, k-colorable problem
`:null}var a=e=>[{content:`Structure`,id:`structure`},{content:`Activation Record and Frame`,id:`activation-record-and-frame`},{content:`AR:`},{content:`用于管理过程活性(procedure activation)的信息:`},{content:`result: 置于记录的顶层, 便于访问此结果`},{content:`argument`},{content:`return address`},{content:`control link: 指向调用者(上级)`},{content:`全局变量`,id:`全局变量`},{content:`不存于 AR 中, 存于静态数据段`},{content:`堆区`,id:`堆区`},{content:`new/malloc 得到的变量/对象不存于 AR 中, 存于堆区`},{content:`Types`,id:`types`},{content:`Local optimizations`},{content:`Global optimizations`},{content:`Inter-procedural optimizations`},{content:`Local`,id:`local`},{content:"常量折叠优化: 所有代入常量的地方全部代入常量 `1 + 2 => 3`"},{content:"代数化简优化: `a=1*b => a=b` `2*a=>a<<1` (all tips from CSAPP)"},{content:`复制传播(copy propagation)优化: 利用前面计算出来的结果, 直接替换后面所有出现在右边的已计算左式(寄存器)`},{content:`Global`,id:`global`},{content:`Dead Code`,id:`dead-code`},{content:`CFG 中(控制流分析) 死代码块删除优化`},{content:`Constant Propagation`,id:`constant-propagation`},{content:`CFG 中(数据流分析-可达定义分析) 常量传播(constant propagation)优化:`},{content:`**forwards analysis**`},{content:`C(stm, x, in) = value of x before stm ; C(stm, x, out) = value of x after stm`},{content:"bottom < c < top => C(stm, x, in) = `least_upper_bound{ C(prev_stm_i, x, out) }`:"},{content:`C(prev_stm, x, out) = top(nondeterministic) => C(stm, x, in) = top`},{content:`C(prev_stm1, x, out) != C(prev_stm2, x, out) => C(stm, x, in) = top`},{content:`C(prev_stm_i, x, out) = c/bottom(dead code) => C(stm, x, in) = c`},{content:`C(stm, x, in) = bottom => C(stm, x, out) = bottom`},{content:`C(x := c, x, out) = c`},{content:`C(x := f(), x, out) = top`},{content:`init: set entry to C = top, set anywhere else to C = bottom`},{content:`Liveness Analysis`,id:`liveness-analysis`},{content:`CFG 中 数据流分析-活性分析(liveness analysis), 可用于复制传播优化与寄存器分配优化:`},{content:`backwards analysis`},{content:"L(stm, x, out) = `V { L(next_stm, x, in) }`"},{content:`L(... := f(x), x, in) = true`},{content:`L(x := e, x, in) = false`},{content:`L(none x, x, in) = L(none x, x, out)`},{content:`init: L(...) = false`},{content:`寄存器分配`,id:`寄存器分配`},{content:`Register Allocation and Graph Coloring:`},{content:`当 t1 与 t2 同时具有活性时, 不可共享寄存器; 反之, t1 与 t2 不同时具有活性, 可以共享寄存器`},{content:`当 t1 与 t2 同时具有活性时, 添加一条边连接 t1 与 t2, 构建 register interference graph(RIG)`},{content:`colors number = registers number, k-colorable problem`}],o=e=>[{depth:2,url:`#structure`,title:n.jsx(n.Fragment,{children:`Structure`})},{depth:3,url:`#activation-record-and-frame`,title:n.jsx(n.Fragment,{children:`Activation Record and Frame`})},{depth:3,url:`#全局变量`,title:n.jsx(n.Fragment,{children:`全局变量`})},{depth:3,url:`#堆区`,title:n.jsx(n.Fragment,{children:`堆区`})},{depth:2,url:`#types`,title:n.jsx(n.Fragment,{children:`Types`})},{depth:2,url:`#local`,title:n.jsx(n.Fragment,{children:`Local`})},{depth:2,url:`#global`,title:n.jsx(n.Fragment,{children:`Global`})},{depth:3,url:`#dead-code`,title:n.jsx(n.Fragment,{children:`Dead Code`})},{depth:3,url:`#constant-propagation`,title:n.jsx(n.Fragment,{children:`Constant Propagation`})},{depth:3,url:`#liveness-analysis`,title:n.jsx(n.Fragment,{children:`Liveness Analysis`})},{depth:3,url:`#寄存器分配`,title:n.jsx(n.Fragment,{children:`寄存器分配`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`structure`,children:`Structure`}),`
`,n.jsx(t.h3,{id:`activation-record-and-frame`,children:`Activation Record and Frame`}),`
`,n.jsx(t.p,{children:`AR:`}),`
`,n.jsx(t.p,{children:`用于管理过程活性(procedure activation)的信息:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`result: 置于记录的顶层, 便于访问此结果`}),`
`,n.jsx(t.li,{children:`argument`}),`
`,n.jsx(t.li,{children:`return address`}),`
`,n.jsx(t.li,{children:`control link: 指向调用者(上级)`}),`
`]}),`
`,n.jsx(t.h3,{id:`全局变量`,children:`全局变量`}),`
`,n.jsx(t.p,{children:`不存于 AR 中, 存于静态数据段`}),`
`,n.jsx(t.h3,{id:`堆区`,children:`堆区`}),`
`,n.jsx(t.p,{children:`new/malloc 得到的变量/对象不存于 AR 中, 存于堆区`}),`
`,n.jsx(t.h2,{id:`types`,children:`Types`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Local optimizations`}),`
`,n.jsx(t.li,{children:`Global optimizations`}),`
`,n.jsx(t.li,{children:`Inter-procedural optimizations`}),`
`]}),`
`,n.jsx(t.h2,{id:`local`,children:`Local`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`常量折叠优化: 所有代入常量的地方全部代入常量 `,n.jsx(t.code,{children:`1 + 2 => 3`})]}),`
`,n.jsxs(t.li,{children:[`代数化简优化: `,n.jsx(t.code,{children:`a=1*b => a=b`}),` `,n.jsx(t.code,{children:`2*a=>a<<1`}),` (all tips from CSAPP)`]}),`
`,n.jsx(t.li,{children:`复制传播(copy propagation)优化: 利用前面计算出来的结果, 直接替换后面所有出现在右边的已计算左式(寄存器)`}),`
`]}),`
`,n.jsx(t.h2,{id:`global`,children:`Global`}),`
`,n.jsx(t.h3,{id:`dead-code`,children:`Dead Code`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CFG 中(控制流分析) 死代码块删除优化`}),`
`]}),`
`,n.jsx(t.h3,{id:`constant-propagation`,children:`Constant Propagation`}),`
`,n.jsx(t.p,{children:`CFG 中(数据流分析-可达定义分析) 常量传播(constant propagation)优化:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.strong,{children:`forwards analysis`})}),`
`,n.jsx(t.li,{children:`C(stm, x, in) = value of x before stm ; C(stm, x, out) = value of x after stm`}),`
`,n.jsxs(t.li,{children:[`bottom < c < top => C(stm, x, in) = `,n.jsx(t.code,{children:`least_upper_bound{ C(prev_stm_i, x, out) }`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`C(prev_stm, x, out) = top(nondeterministic) => C(stm, x, in) = top`}),`
`,n.jsx(t.li,{children:`C(prev_stm1, x, out) != C(prev_stm2, x, out) => C(stm, x, in) = top`}),`
`,n.jsx(t.li,{children:`C(prev_stm_i, x, out) = c/bottom(dead code) => C(stm, x, in) = c`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`C(stm, x, in) = bottom => C(stm, x, out) = bottom`}),`
`,n.jsx(t.li,{children:`C(x := c, x, out) = c`}),`
`,n.jsx(t.li,{children:`C(x := f(), x, out) = top`}),`
`,n.jsx(t.li,{children:`init: set entry to C = top, set anywhere else to C = bottom`}),`
`]}),`
`,n.jsx(t.h3,{id:`liveness-analysis`,children:`Liveness Analysis`}),`
`,n.jsx(t.p,{children:`CFG 中 数据流分析-活性分析(liveness analysis), 可用于复制传播优化与寄存器分配优化:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`backwards analysis`}),`
`,n.jsxs(t.li,{children:[`L(stm, x, out) = `,n.jsx(t.code,{children:`V { L(next_stm, x, in) }`})]}),`
`,n.jsx(t.li,{children:`L(... := f(x), x, in) = true`}),`
`,n.jsx(t.li,{children:`L(x := e, x, in) = false`}),`
`,n.jsx(t.li,{children:`L(none x, x, in) = L(none x, x, out)`}),`
`,n.jsx(t.li,{children:`init: L(...) = false`}),`
`]}),`
`,n.jsx(t.h3,{id:`寄存器分配`,children:`寄存器分配`}),`
`,n.jsx(t.p,{children:`Register Allocation and Graph Coloring:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当 t1 与 t2 同时具有活性时, 不可共享寄存器; 反之, t1 与 t2 不同时具有活性, 可以共享寄存器`}),`
`,n.jsx(t.li,{children:`当 t1 与 t2 同时具有活性时, 添加一条边连接 t1 与 t2, 构建 register interference graph(RIG)`}),`
`,n.jsx(t.li,{children:`colors number = registers number, k-colorable problem`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};