import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/stack-frame-DdKX2CS-.png`,i={title:`Architecture`,tags:[`CS`,`System`,`OS`,`Architecture`,`Optimization`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## 浮点数 [#浮点数]

规格化浮点数: 1.xxx _ 2^(exp - 127) - e.g. \`5 = 5.0 = 1.25 _ 2^(129 - 127)\`

- xxx: 尾数
- exp: 阶码

## Stack Frame [#stack-frame]

![Stack Frame](<`,r.src??r,`> "Stack Frame")

\`\`\`cpp
# 准备阶段
# Caller-Save: %eax %ecx %edx
# Callee-Save: %ebx %esi %edi
# 传参顺序: rdi, dsi, rdx, rcx, r8, r9, stack

pushl %ebp
movl %esp, %ebp
pushl %ebx

# 结束阶段

movl -4(%ebp), %ebx
movl %ebp, %esp
popl %ebp
ret
\`\`\`

\`x86_64\`: 可使用超出 Stack Pointer 128 bytes 的内存区域, 称为 Red Zone.

## Control Signal [#control-signal]

| State     | Signal                     |
| :-------- | :------------------------- |
| Fetch     | icode,ifun rA,rB valC,valP |
| Decode    | valA,srcA valB,srcB        |
| Execute   | valE Condition             |
| Memory    | valM read/write            |
| WriteBack | E port,dstE M port,dstM    |
| PCUpdate  | PC                         |

### Special [#special]

- handle ret: \`IRET in {D_icode, E_icode, M_icode}\`
- load/use hazard: \`E_icode in {IMRMOVL, IPOPL} && E_dstM in {d_srcA, d_srcB}\`
- mispredicted branch: \`E_icode in {IJXX} && !e_Cnd\`
- exception: \`m_stat in {SADR, SINS, SHLT} || W_stat in {SADR, SINS, SHLT}\`

### Procedure [#procedure]

Branch, Loop, Jump:

PrectPC | \`W_valM\`(无法预测) | \`M_valP/M_valA\`
(在译码阶段合并信号量 valA 与 valP: PCUpdate 位于 Fetch,无需传递 valP, 只剩 call/jump 需要 valP)

- AT: always taken
- NT: never taken
- BTFNT: backward taken forward not taken

## Forwarding [#forwarding]

流水线中最早阶段的转发源, 优先级最高 execute > memory > write

\`\`\`verilog
int d_valA = [
    D_icode in {ICALL, IJXX}: D_valP;

    d_srcA == e_dstE : e_valE;
    d_srcA == M_dstM : m_valM;
    d_srcA == M_dstE : M_valE;
    d_srcA == W_dstM : W_valM;
    d_srcA == W_dstE : W_valE;

    # register file
    1 : d_rvalA;
];
\`\`\`

## Exception [#exception]

流水线中最深的指令引起的异常, 优先级最高 e.g. 访存阶段地址越界异常优先级高于取指阶段地址越界异常优先级

## Efficiency [#efficiency]

CPI = 1.0 + lp + mp + rp:

- lp: load penalty(load/use hazard)
- mp: mispredicted branch penalty
- rp: return penalty

## Optimization [#optimization]

### Principles [#principles]

- 合适的算法和数据结构
- 编写编译器能够有效优化的代码 e.g. 寄存器别名,存储器别名,函数的副作用 导致编译器无法(不敢)合并/删除冗余代码
- 提高代码的并行性
- 消除不必要的访存 e.g. 多次访存(可用中间量优化), 多次函数调用(可用宏/内联函数优化)

### Replacement [#replacement]

- 用多条 Shift/Add/Sub 指令, 代替 Mul/Div

### Branching [#branching]

- 利用条件表达式代替条件分支语句: 降低预测错误惩罚

### Code Motion [#code-motion]

- 将不变测试条件/常变量的计算从循环中移出
- 将多次访存利用中间自动/寄存器变量改写成一次访存

### Unrolling [#unrolling]

循环展开 (Duff's Device), 增大循环的步长, e.g. 以 7 为步长:

- 提升循环的运行效率
- 一次循环内: 可先将所有数据先读出来(Memory State),将进行计算(Execute State), 从而消除 Load/Use 冒险而产生的 Bubble
`]}):null}var o=e=>[{content:`浮点数`,id:`浮点数`},{content:"规格化浮点数: 1.xxx _ 2^(exp - 127) - e.g. `5 = 5.0 = 1.25 _ 2^(129 - 127)`"},{content:`xxx: 尾数`},{content:`exp: 阶码`},{content:`Stack Frame`,id:`stack-frame`},{content:"`x86_64`: 可使用超出 Stack Pointer 128 bytes 的内存区域, 称为 Red Zone."},{content:`Control Signal`,id:`control-signal`},{content:`| State | Signal                     |
| ----- | -------------------------- |
| Fetch | icode,ifun rA,rB valC,valP |`,table:`table-0`},{content:`| State  | Signal              |
| ------ | ------------------- |
| Decode | valA,srcA valB,srcB |`,table:`table-0`},{content:`| State   | Signal         |
| ------- | -------------- |
| Execute | valE Condition |`,table:`table-0`},{content:`| State  | Signal          |
| ------ | --------------- |
| Memory | valM read/write |`,table:`table-0`},{content:`| State     | Signal                  |
| --------- | ----------------------- |
| WriteBack | E port,dstE M port,dstM |`,table:`table-0`},{content:`| State    | Signal |
| -------- | ------ |
| PCUpdate | PC     |`,table:`table-0`},{content:`Special`,id:`special`},{content:"handle ret: `IRET in {D_icode, E_icode, M_icode}`"},{content:"load/use hazard: `E_icode in {IMRMOVL, IPOPL} && E_dstM in {d_srcA, d_srcB}`"},{content:"mispredicted branch: `E_icode in {IJXX} && !e_Cnd`"},{content:"exception: `m_stat in {SADR, SINS, SHLT} || W_stat in {SADR, SINS, SHLT}`"},{content:`Procedure`,id:`procedure`},{content:`Branch, Loop, Jump:`},{content:"PrectPC | `W_valM`(无法预测) | `M_valP/M_valA`\n(在译码阶段合并信号量 valA 与 valP: PCUpdate 位于 Fetch,无需传递 valP, 只剩 call/jump 需要 valP)"},{content:`AT: always taken`},{content:`NT: never taken`},{content:`BTFNT: backward taken forward not taken`},{content:`Forwarding`,id:`forwarding`},{content:`流水线中最早阶段的转发源, 优先级最高 execute > memory > write`},{content:`Exception`,id:`exception`},{content:`流水线中最深的指令引起的异常, 优先级最高 e.g. 访存阶段地址越界异常优先级高于取指阶段地址越界异常优先级`},{content:`Efficiency`,id:`efficiency`},{content:`CPI = 1.0 + lp + mp + rp:`},{content:`lp: load penalty(load/use hazard)`},{content:`mp: mispredicted branch penalty`},{content:`rp: return penalty`},{content:`Optimization`,id:`optimization`},{content:`Principles`,id:`principles`},{content:`合适的算法和数据结构`},{content:`编写编译器能够有效优化的代码 e.g. 寄存器别名,存储器别名,函数的副作用 导致编译器无法(不敢)合并/删除冗余代码`},{content:`提高代码的并行性`},{content:`消除不必要的访存 e.g. 多次访存(可用中间量优化), 多次函数调用(可用宏/内联函数优化)`},{content:`Replacement`,id:`replacement`},{content:`用多条 Shift/Add/Sub 指令, 代替 Mul/Div`},{content:`Branching`,id:`branching`},{content:`利用条件表达式代替条件分支语句: 降低预测错误惩罚`},{content:`Code Motion`,id:`code-motion`},{content:`将不变测试条件/常变量的计算从循环中移出`},{content:`将多次访存利用中间自动/寄存器变量改写成一次访存`},{content:`Unrolling`,id:`unrolling`},{content:`循环展开 (Duff's Device), 增大循环的步长, e.g. 以 7 为步长:`},{content:`提升循环的运行效率`},{content:`一次循环内: 可先将所有数据先读出来(Memory State),将进行计算(Execute State), 从而消除 Load/Use 冒险而产生的 Bubble`}],s=e=>[{depth:2,url:`#浮点数`,title:n.jsx(n.Fragment,{children:`浮点数`})},{depth:2,url:`#stack-frame`,title:n.jsx(n.Fragment,{children:`Stack Frame`})},{depth:2,url:`#control-signal`,title:n.jsx(n.Fragment,{children:`Control Signal`})},{depth:3,url:`#special`,title:n.jsx(n.Fragment,{children:`Special`})},{depth:3,url:`#procedure`,title:n.jsx(n.Fragment,{children:`Procedure`})},{depth:2,url:`#forwarding`,title:n.jsx(n.Fragment,{children:`Forwarding`})},{depth:2,url:`#exception`,title:n.jsx(n.Fragment,{children:`Exception`})},{depth:2,url:`#efficiency`,title:n.jsx(n.Fragment,{children:`Efficiency`})},{depth:2,url:`#optimization`,title:n.jsx(n.Fragment,{children:`Optimization`})},{depth:3,url:`#principles`,title:n.jsx(n.Fragment,{children:`Principles`})},{depth:3,url:`#replacement`,title:n.jsx(n.Fragment,{children:`Replacement`})},{depth:3,url:`#branching`,title:n.jsx(n.Fragment,{children:`Branching`})},{depth:3,url:`#code-motion`,title:n.jsx(n.Fragment,{children:`Code Motion`})},{depth:3,url:`#unrolling`,title:n.jsx(n.Fragment,{children:`Unrolling`})}];function c(e){let t={code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`浮点数`,children:`浮点数`}),`
`,n.jsxs(t.p,{children:[`规格化浮点数: 1.xxx _ 2^(exp - 127) - e.g. `,n.jsx(t.code,{children:`5 = 5.0 = 1.25 _ 2^(129 - 127)`})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`xxx: 尾数`}),`
`,n.jsx(t.li,{children:`exp: 阶码`}),`
`]}),`
`,n.jsx(t.h2,{id:`stack-frame`,children:`Stack Frame`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Stack Frame`,src:r,title:`Stack Frame`})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># 准备阶段</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># Caller-Save: %eax %ecx %edx</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># Callee-Save: %ebx %esi %edi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># 传参顺序: rdi, dsi, rdx, rcx, r8, r9, stack</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pushl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebp</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">movl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">esp</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebp</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pushl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># 结束阶段</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">movl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebx</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">movl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebp</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">esp</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">popl </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ebp</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ret</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`x86_64`}),`: 可使用超出 Stack Pointer 128 bytes 的内存区域, 称为 Red Zone.`]}),`
`,n.jsx(t.h2,{id:`control-signal`,children:`Control Signal`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`State`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Signal`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Fetch`}),n.jsx(t.td,{style:{textAlign:`left`},children:`icode,ifun rA,rB valC,valP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Decode`}),n.jsx(t.td,{style:{textAlign:`left`},children:`valA,srcA valB,srcB`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Execute`}),n.jsx(t.td,{style:{textAlign:`left`},children:`valE Condition`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Memory`}),n.jsx(t.td,{style:{textAlign:`left`},children:`valM read/write`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`WriteBack`}),n.jsx(t.td,{style:{textAlign:`left`},children:`E port,dstE M port,dstM`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`PCUpdate`}),n.jsx(t.td,{style:{textAlign:`left`},children:`PC`})]})]})]}),`
`,n.jsx(t.h3,{id:`special`,children:`Special`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`handle ret: `,n.jsx(t.code,{children:`IRET in {D_icode, E_icode, M_icode}`})]}),`
`,n.jsxs(t.li,{children:[`load/use hazard: `,n.jsx(t.code,{children:`E_icode in {IMRMOVL, IPOPL} && E_dstM in {d_srcA, d_srcB}`})]}),`
`,n.jsxs(t.li,{children:[`mispredicted branch: `,n.jsx(t.code,{children:`E_icode in {IJXX} && !e_Cnd`})]}),`
`,n.jsxs(t.li,{children:[`exception: `,n.jsx(t.code,{children:`m_stat in {SADR, SINS, SHLT} || W_stat in {SADR, SINS, SHLT}`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`procedure`,children:`Procedure`}),`
`,n.jsx(t.p,{children:`Branch, Loop, Jump:`}),`
`,n.jsxs(t.p,{children:[`PrectPC | `,n.jsx(t.code,{children:`W_valM`}),`(无法预测) | `,n.jsx(t.code,{children:`M_valP/M_valA`}),`
(在译码阶段合并信号量 valA 与 valP: PCUpdate 位于 Fetch,无需传递 valP, 只剩 call/jump 需要 valP)`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`AT: always taken`}),`
`,n.jsx(t.li,{children:`NT: never taken`}),`
`,n.jsx(t.li,{children:`BTFNT: backward taken forward not taken`}),`
`]}),`
`,n.jsx(t.h2,{id:`forwarding`,children:`Forwarding`}),`
`,n.jsx(t.p,{children:`流水线中最早阶段的转发源, 优先级最高 execute > memory > write`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d_valA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    D_icode </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ICALL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">IJXX</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">D_valP</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    d_srcA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e_dstE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e_valE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    d_srcA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">M_dstM </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m_valM</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    d_srcA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">M_dstE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">M_valE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    d_srcA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">W_dstM </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">W_valM</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    d_srcA </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">W_dstE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">W_valE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">register </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d_rvalA</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`exception`,children:`Exception`}),`
`,n.jsx(t.p,{children:`流水线中最深的指令引起的异常, 优先级最高 e.g. 访存阶段地址越界异常优先级高于取指阶段地址越界异常优先级`}),`
`,n.jsx(t.h2,{id:`efficiency`,children:`Efficiency`}),`
`,n.jsx(t.p,{children:`CPI = 1.0 + lp + mp + rp:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`lp: load penalty(load/use hazard)`}),`
`,n.jsx(t.li,{children:`mp: mispredicted branch penalty`}),`
`,n.jsx(t.li,{children:`rp: return penalty`}),`
`]}),`
`,n.jsx(t.h2,{id:`optimization`,children:`Optimization`}),`
`,n.jsx(t.h3,{id:`principles`,children:`Principles`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`合适的算法和数据结构`}),`
`,n.jsx(t.li,{children:`编写编译器能够有效优化的代码 e.g. 寄存器别名,存储器别名,函数的副作用 导致编译器无法(不敢)合并/删除冗余代码`}),`
`,n.jsx(t.li,{children:`提高代码的并行性`}),`
`,n.jsx(t.li,{children:`消除不必要的访存 e.g. 多次访存(可用中间量优化), 多次函数调用(可用宏/内联函数优化)`}),`
`]}),`
`,n.jsx(t.h3,{id:`replacement`,children:`Replacement`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`用多条 Shift/Add/Sub 指令, 代替 Mul/Div`}),`
`]}),`
`,n.jsx(t.h3,{id:`branching`,children:`Branching`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`利用条件表达式代替条件分支语句: 降低预测错误惩罚`}),`
`]}),`
`,n.jsx(t.h3,{id:`code-motion`,children:`Code Motion`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`将不变测试条件/常变量的计算从循环中移出`}),`
`,n.jsx(t.li,{children:`将多次访存利用中间自动/寄存器变量改写成一次访存`}),`
`]}),`
`,n.jsx(t.h3,{id:`unrolling`,children:`Unrolling`}),`
`,n.jsx(t.p,{children:`循环展开 (Duff's Device), 增大循环的步长, e.g. 以 7 为步长:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`提升循环的运行效率`}),`
`,n.jsx(t.li,{children:`一次循环内: 可先将所有数据先读出来(Memory State),将进行计算(Execute State), 从而消除 Load/Use 冒险而产生的 Bubble`}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};