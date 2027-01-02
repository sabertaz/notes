import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Assembly`,tags:[`Language`,`Assembly`]};function i(e){return t()?`## Execution Model [#execution-model]

Load-ALU-Store 模式 - 读入寄存器，算术逻辑单元运算，回写至内存

## Bitwise [#bitwise]

- \`^\`：无进位
- \`p && *p++\` : NULL 检查

编码：2^n e.g. 一副牌的编码 2 位牌色位+4 位数字位

## Address [#address]

- \`movX src dest\`: X 可为 b/w/l/q （1/2/4/8 字节）
- \`D(Rb, Ri, S)\`: \`MEM[ Reg[Rb] + S * Reg[Ri] + D]\`.
- \`leal\` 命令:
  - \`leal D(Rb, Ri, S) dest\` - 将地址模式表达式的址存入 dest.
    作用为快速给指针赋值\`p = &x[i]\` 即\`Mem[Reg[x] + i * size]->(x, size, I)\`,
    快速计算二次多项式 \`x + i * k\`.

## Read [#read]

内存数据重复读入寄存器 - 使得汇编代码与上下文无关,减少 BUG 产生可能性

\`\`\`cpp
R1 = MEM[SP + 8]
……
R1 = MEM[SP + 8]
……
R1 = MEM[SP + 8]
……
\`\`\`

## Jump [#jump]

Flags

- CF：Carry Flag(unsigned) 进位标志——当有进位时设为 1
- OF：OverFlow Flag(signed) 溢出标志——当补码溢出时设为 1
- SF：Sign Flag(signed) 符号标志——当 \`t < 0\` 时设为 1
- ZF：Zero Flag 零标志——当 \`t == 0\` 时设为 1

cmpX 命令: \`cmpl Src2, Src1\`,
根据 Src1 – Src2(subl Src2, Src1)的结果设置标志寄存器的值

testX 命令: \`testl Src2, Src1\`,
根据 Src1 & Src2(andl Src2, Src1)的结果设置标志寄存器的值

e.g. testl %eax, %eax 实现符号函数

setX 命令: \`setX dest\`,
根据标志寄存器运算值，将值存入 dest

## If [#if]

\`cmovC src, dest\`(C 表示 Conditional——e/ne 等)
当条件成立时，src->dest src 与 dest 可分别用于存放两种情况的值

## Switch [#switch]

**Jump Table**:

\`break; → leave\`
\`ret\`

- fallThrough(without break)
- mixing(连冒号)
- missing case

## Stack Frame [#stack-frame]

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

## Array [#array]

\`\`\`cpp
int get_sea_digit(int index, int dig) {
    return sea[index][dig];
}
\`\`\`

\`\`\`cpp
# 访问二维数组元素
# %ecx = dig
# %eax = index
leal 0(,%ecx,4), %edx        # 4 * dig
leal (%eax,%eax,4), %eax     # 5 * index
movl sea(%edx,%eax,4), %eax  # * (sea + 4 * dig + 20 * index)
\`\`\`

## Gcc [#gcc]

- \`gcc -01/-02/-03 source.c\` —— 编译优化等级
- \`gcc -S source.c\` —— 编译成汇编代码(文本文件)
- \`gcc -o source.c\` —— 编译成 Object 代码(二进制文件)

## Gdb [#gdb]

- \`si\` 单指令执行
- \`x/i $pc\` 执行 si 命令时打印汇编代码
- \`disas\` 显示汇编代码
- \`bt\` 查看函数堆栈
- \`step1\` 下一条汇编指令
- \`info register\`
- \`x /numsizeformat $pc/rsp/rbp\`

## Masm [#masm]

\`\`\`bash
masm /Zi/Zd src dist
masm /I(path)           // 引用 标准库/宏
masm /I..\\include
\`\`\`

## Link [#link]

\`\`\`bash
link /DEBUG src
\`\`\`

## Turbo Debugger [#turbo-debugger]

- \`tab\` 切换分区
- \`alt\` 功能键
- \`ctrl\` 子功能键
- \`F2\`: break
- \`F7\`: step into
- \`F8\`: step over

### Alt [#alt]

- \`Alt+F5\` : 临时跳转至 dos 界面
- \`Alt+Enter\`: 全屏
- \`Alt+X\` : 退出

### 代码区 [#代码区]

- \`<C-A>\` Assemble: 临时修改汇编指令
- \`<C-C>\` Caller : 从子程序处跳回至 Caller 处
- \`<C-F>\` Follow : 查看 CALL/JMP/INT 跳转至的子程序处
- \`<C-O>\` Origin : 跳转至 cs:ip 指向指令处

### 数据区 [#数据区]

- \`<C-C>\` Change: 临时修改数据
- \`<C-D>\` Display: 选择显示格式 e.g. Byte/Word/Long/Comp/Float/Real/Double/Extended
- \`<C-G>\` Goto: 跳转至指定地址区

## Make [#make]

- \`$<\`: 源文件名
- \`$?\`: 所有源文件名
- \`$@\`: 全路径的目标文件
- \`$*\`: 除去扩展名的全路径的目标文件

\`\`\`makefile
EXE = $(NAME).exe
OBJS = $(NAME).obj
SRCS = $(NAME).asm
SIMPLE_MODE = ;

LINK_FLAG = /subsystem:windows
ML_FLAG = /c/coff/Zi
MASM_FLAG = /Zi/Zd

$(EXE): $(OBJS)
    link $(LINK_FLAG) $(OBJS) $(SIMPLE_MODE)

$(OBJS): $(SRCS)
    masm $(MASM_FLAG) $(SRCS) $(SIMPLE_MODE)

clean:
    del *.obj
    del *.tr

test:
    td $(EXE)
\`\`\`

## Objdump [#objdump]

\`AT&T\`反汇编工具
`:null}var a=e=>[{content:`Execution Model`,id:`execution-model`},{content:`Load-ALU-Store 模式 - 读入寄存器，算术逻辑单元运算，回写至内存`},{content:`Bitwise`,id:`bitwise`},{content:"`^`：无进位"},{content:"`p && *p++` : NULL 检查"},{content:`编码：2^n e.g. 一副牌的编码 2 位牌色位+4 位数字位`},{content:`Address`,id:`address`},{content:"`movX src dest`: X 可为 b/w/l/q （1/2/4/8 字节）"},{content:"`D(Rb, Ri, S)`: `MEM[ Reg[Rb] + S * Reg[Ri] + D]`."},{content:"`leal` 命令:"},{content:"`leal D(Rb, Ri, S) dest` - 将地址模式表达式的址存入 dest.\n作用为快速给指针赋值`p = &x[i]` 即`Mem[Reg[x] + i * size]->(x, size, I)`,\n快速计算二次多项式 `x + i * k`."},{content:`Read`,id:`read`},{content:`内存数据重复读入寄存器 - 使得汇编代码与上下文无关,减少 BUG 产生可能性`},{content:`Jump`,id:`jump`},{content:`Flags`},{content:`CF：Carry Flag(unsigned) 进位标志——当有进位时设为 1`},{content:`OF：OverFlow Flag(signed) 溢出标志——当补码溢出时设为 1`},{content:"SF：Sign Flag(signed) 符号标志——当 `t < 0` 时设为 1"},{content:"ZF：Zero Flag 零标志——当 `t == 0` 时设为 1"},{content:"cmpX 命令: `cmpl Src2, Src1`,\n根据 Src1 – Src2(subl Src2, Src1)的结果设置标志寄存器的值"},{content:"testX 命令: `testl Src2, Src1`,\n根据 Src1 & Src2(andl Src2, Src1)的结果设置标志寄存器的值"},{content:`e.g. testl %eax, %eax 实现符号函数`},{content:"setX 命令: `setX dest`,\n根据标志寄存器运算值，将值存入 dest"},{content:`If`,id:`if`},{content:"`cmovC src, dest`(C 表示 Conditional——e/ne 等)\n当条件成立时，src->dest src 与 dest 可分别用于存放两种情况的值"},{content:`Switch`,id:`switch`},{content:`**Jump Table**:`},{content:"`break; → leave`\n`ret`"},{content:`fallThrough(without break)`},{content:`mixing(连冒号)`},{content:`missing case`},{content:`Stack Frame`,id:`stack-frame`},{content:`Array`,id:`array`},{content:`Gcc`,id:`gcc`},{content:"`gcc -01/-02/-03 source.c` —— 编译优化等级"},{content:"`gcc -S source.c` —— 编译成汇编代码(文本文件)"},{content:"`gcc -o source.c` —— 编译成 Object 代码(二进制文件)"},{content:`Gdb`,id:`gdb`},{content:"`si` 单指令执行"},{content:"`x/i $pc` 执行 si 命令时打印汇编代码"},{content:"`disas` 显示汇编代码"},{content:"`bt` 查看函数堆栈"},{content:"`step1` 下一条汇编指令"},{content:"`info register`"},{content:"`x /numsizeformat $pc/rsp/rbp`"},{content:`Masm`,id:`masm`},{content:`Link`,id:`link`},{content:`Turbo Debugger`,id:`turbo-debugger`},{content:"`tab` 切换分区"},{content:"`alt` 功能键"},{content:"`ctrl` 子功能键"},{content:"`F2`: break"},{content:"`F7`: step into"},{content:"`F8`: step over"},{content:`Alt`,id:`alt`},{content:"`Alt+F5` : 临时跳转至 dos 界面"},{content:"`Alt+Enter`: 全屏"},{content:"`Alt+X` : 退出"},{content:`代码区`,id:`代码区`},{content:"`<C-A>` Assemble: 临时修改汇编指令"},{content:"`<C-C>` Caller : 从子程序处跳回至 Caller 处"},{content:"`<C-F>` Follow : 查看 CALL/JMP/INT 跳转至的子程序处"},{content:"`<C-O>` Origin : 跳转至 cs:ip 指向指令处"},{content:`数据区`,id:`数据区`},{content:"`<C-C>` Change: 临时修改数据"},{content:"`<C-D>` Display: 选择显示格式 e.g. Byte/Word/Long/Comp/Float/Real/Double/Extended"},{content:"`<C-G>` Goto: 跳转至指定地址区"},{content:`Make`,id:`make`},{content:"`$<`: 源文件名"},{content:"`$?`: 所有源文件名"},{content:"`$@`: 全路径的目标文件"},{content:"`$*`: 除去扩展名的全路径的目标文件"},{content:`Objdump`,id:`objdump`},{content:"`AT&T`反汇编工具"}],o=e=>[{depth:2,url:`#execution-model`,title:n.jsx(n.Fragment,{children:`Execution Model`})},{depth:2,url:`#bitwise`,title:n.jsx(n.Fragment,{children:`Bitwise`})},{depth:2,url:`#address`,title:n.jsx(n.Fragment,{children:`Address`})},{depth:2,url:`#read`,title:n.jsx(n.Fragment,{children:`Read`})},{depth:2,url:`#jump`,title:n.jsx(n.Fragment,{children:`Jump`})},{depth:2,url:`#if`,title:n.jsx(n.Fragment,{children:`If`})},{depth:2,url:`#switch`,title:n.jsx(n.Fragment,{children:`Switch`})},{depth:2,url:`#stack-frame`,title:n.jsx(n.Fragment,{children:`Stack Frame`})},{depth:2,url:`#array`,title:n.jsx(n.Fragment,{children:`Array`})},{depth:2,url:`#gcc`,title:n.jsx(n.Fragment,{children:`Gcc`})},{depth:2,url:`#gdb`,title:n.jsx(n.Fragment,{children:`Gdb`})},{depth:2,url:`#masm`,title:n.jsx(n.Fragment,{children:`Masm`})},{depth:2,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:2,url:`#turbo-debugger`,title:n.jsx(n.Fragment,{children:`Turbo Debugger`})},{depth:3,url:`#alt`,title:n.jsx(n.Fragment,{children:`Alt`})},{depth:3,url:`#代码区`,title:n.jsx(n.Fragment,{children:`代码区`})},{depth:3,url:`#数据区`,title:n.jsx(n.Fragment,{children:`数据区`})},{depth:2,url:`#make`,title:n.jsx(n.Fragment,{children:`Make`})},{depth:2,url:`#objdump`,title:n.jsx(n.Fragment,{children:`Objdump`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`execution-model`,children:`Execution Model`}),`
`,n.jsx(t.p,{children:`Load-ALU-Store 模式 - 读入寄存器，算术逻辑单元运算，回写至内存`}),`
`,n.jsx(t.h2,{id:`bitwise`,children:`Bitwise`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`^`}),`：无进位`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`p && *p++`}),` : NULL 检查`]}),`
`]}),`
`,n.jsx(t.p,{children:`编码：2^n e.g. 一副牌的编码 2 位牌色位+4 位数字位`}),`
`,n.jsx(t.h2,{id:`address`,children:`Address`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`movX src dest`}),`: X 可为 b/w/l/q （1/2/4/8 字节）`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`D(Rb, Ri, S)`}),`: `,n.jsx(t.code,{children:`MEM[ Reg[Rb] + S * Reg[Ri] + D]`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`leal`}),` 命令:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`leal D(Rb, Ri, S) dest`}),` - 将地址模式表达式的址存入 dest.
作用为快速给指针赋值`,n.jsx(t.code,{children:`p = &x[i]`}),` 即`,n.jsx(t.code,{children:`Mem[Reg[x] + i * size]->(x, size, I)`}),`,
快速计算二次多项式 `,n.jsx(t.code,{children:`x + i * k`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`read`,children:`Read`}),`
`,n.jsx(t.p,{children:`内存数据重复读入寄存器 - 使得汇编代码与上下文无关,减少 BUG 产生可能性`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">MEM</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SP </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">……</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">MEM</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SP </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">……</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">R1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">MEM</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SP </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">……</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`jump`,children:`Jump`}),`
`,n.jsx(t.p,{children:`Flags`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CF：Carry Flag(unsigned) 进位标志——当有进位时设为 1`}),`
`,n.jsx(t.li,{children:`OF：OverFlow Flag(signed) 溢出标志——当补码溢出时设为 1`}),`
`,n.jsxs(t.li,{children:[`SF：Sign Flag(signed) 符号标志——当 `,n.jsx(t.code,{children:`t < 0`}),` 时设为 1`]}),`
`,n.jsxs(t.li,{children:[`ZF：Zero Flag 零标志——当 `,n.jsx(t.code,{children:`t == 0`}),` 时设为 1`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`cmpX 命令: `,n.jsx(t.code,{children:`cmpl Src2, Src1`}),`,
根据 Src1 – Src2(subl Src2, Src1)的结果设置标志寄存器的值`]}),`
`,n.jsxs(t.p,{children:[`testX 命令: `,n.jsx(t.code,{children:`testl Src2, Src1`}),`,
根据 Src1 & Src2(andl Src2, Src1)的结果设置标志寄存器的值`]}),`
`,n.jsx(t.p,{children:`e.g. testl %eax, %eax 实现符号函数`}),`
`,n.jsxs(t.p,{children:[`setX 命令: `,n.jsx(t.code,{children:`setX dest`}),`,
根据标志寄存器运算值，将值存入 dest`]}),`
`,n.jsx(t.h2,{id:`if`,children:`If`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`cmovC src, dest`}),`(C 表示 Conditional——e/ne 等)
当条件成立时，src->dest src 与 dest 可分别用于存放两种情况的值`]}),`
`,n.jsx(t.h2,{id:`switch`,children:`Switch`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Jump Table`}),`:`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`break; → leave`}),`
`,n.jsx(t.code,{children:`ret`})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`fallThrough(without break)`}),`
`,n.jsx(t.li,{children:`mixing(连冒号)`}),`
`,n.jsx(t.li,{children:`missing case`}),`
`]}),`
`,n.jsx(t.h2,{id:`stack-frame`,children:`Stack Frame`}),`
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
`,n.jsx(t.h2,{id:`array`,children:`Array`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_sea_digit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dig</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sea</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dig</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># 访问二维数组元素</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># %ecx = dig</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># %eax = index</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">leal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ecx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">edx        </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dig</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">leal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eax</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eax</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eax     </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">movl </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sea</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">edx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eax</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eax  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># * </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sea </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dig </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`gcc`,children:`Gcc`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gcc -01/-02/-03 source.c`}),` —— 编译优化等级`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gcc -S source.c`}),` —— 编译成汇编代码(文本文件)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gcc -o source.c`}),` —— 编译成 Object 代码(二进制文件)`]}),`
`]}),`
`,n.jsx(t.h2,{id:`gdb`,children:`Gdb`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`si`}),` 单指令执行`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`x/i $pc`}),` 执行 si 命令时打印汇编代码`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`disas`}),` 显示汇编代码`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bt`}),` 查看函数堆栈`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`step1`}),` 下一条汇编指令`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`info register`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`x /numsizeformat $pc/rsp/rbp`})}),`
`]}),`
`,n.jsx(t.h2,{id:`masm`,children:`Masm`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">masm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/Zi/Zd src dist</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">masm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/I</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)           </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">// 引用 标准库/宏</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">masm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/I..\\include</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`link`,children:`Link`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">link </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/DEBUG src</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`turbo-debugger`,children:`Turbo Debugger`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`tab`}),` 切换分区`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`alt`}),` 功能键`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ctrl`}),` 子功能键`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`F2`}),`: break`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`F7`}),`: step into`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`F8`}),`: step over`]}),`
`]}),`
`,n.jsx(t.h3,{id:`alt`,children:`Alt`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt+F5`}),` : 临时跳转至 dos 界面`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt+Enter`}),`: 全屏`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt+X`}),` : 退出`]}),`
`]}),`
`,n.jsx(t.h3,{id:`代码区`,children:`代码区`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-A>`}),` Assemble: 临时修改汇编指令`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-C>`}),` Caller : 从子程序处跳回至 Caller 处`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-F>`}),` Follow : 查看 CALL/JMP/INT 跳转至的子程序处`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-O>`}),` Origin : 跳转至 cs`,`:ip`,` 指向指令处`]}),`
`]}),`
`,n.jsx(t.h3,{id:`数据区`,children:`数据区`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-C>`}),` Change: 临时修改数据`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-D>`}),` Display: 选择显示格式 e.g. Byte/Word/Long/Comp/Float/Real/Double/Extended`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-G>`}),` Goto: 跳转至指定地址区`]}),`
`]}),`
`,n.jsx(t.h2,{id:`make`,children:`Make`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$<`}),`: 源文件名`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$?`}),`: 所有源文件名`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$@`}),`: 全路径的目标文件`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$*`}),`: 除去扩展名的全路径的目标文件`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">EXE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NAME</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.exe</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OBJS </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NAME</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.obj</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SRCS </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NAME</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.asm</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SIMPLE_MODE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LINK_FLAG </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/subsystem:windows</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ML_FLAG </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/c/coff/Zi</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MASM_FLAG </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/Zi/Zd</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">EXE</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OBJS</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    link </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LINK_FLAG</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">) $(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OBJS</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">) $(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SIMPLE_MODE</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OBJS</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SRCS</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    masm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MASM_FLAG</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">) $(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SRCS</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">) $(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SIMPLE_MODE</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clean</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    del *.obj</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    del *.tr</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    td </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">EXE</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`objdump`,children:`Objdump`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`AT&T`}),`反汇编工具`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};