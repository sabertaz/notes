import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Array`,tags:[`Language`,`Java`,`Array`]};function i(e){return t()?`## Declaration [#declaration]

- 类型(包括类/对象) + \`[]\` + 标识符.
- 类型(包括类/对象) + 标识符 + \`[]\`.
- \`int a[N]\` 非法 数组是引用类型.
- 不可对数组名进行自增操作(尽管 \`[]\` 与 \`*\` 具有类似作用).

## Initialization [#initialization]

- 默认初始化数值类型为 \`0\`/\`false\`, 引用类型为 \`null\`.
- 使用 \`new\` 分配内存单元.

两种不同初始化方式:

- 声明时: \`MyDate[] dates = {new MyDate(),……};\`
- 赋值时: \`MyDate[] dates = new MyDate[] (匿名数组){new MyDate(),…..};\`

## APIs [#apis]

- 属性:arrayName.length
- 打印:arrays.toString 方法
- 复制:arrayName.Copy( source, 0, destination, 0, source.length);

\`\`\`java
Arrays.copyOf(ArrayName, Array.length); //可用来增长数组长度
\`\`\`

- 比较:Arrays.equals(type[] a,type[] b);

## Command Line [#command-line]

字符串数组 String[] args,
args 数组不包括程序名.

## Sort [#sort]

Arrays.sort(ArrayName)快速排序方法

## Multiple Dimension [#multiple-dimension]

- 多维数组的声明和初始化应按从高维到低维的顺序进行:
  - 声明与初始化: \`int[][] t = new int[3][];\`.
  - 子数组交换: \`temp = a[i];a[i]=a[i+1];a[i+1]=temp;\`.
- 子数组长度可不一致: 可先构造一维长度, 再使用循环构造子数组各自长度.
`:null}var a=e=>[{content:`Declaration`,id:`declaration`},{content:"类型(包括类/对象) + `[]` + 标识符."},{content:"类型(包括类/对象) + 标识符 + `[]`."},{content:"`int a[N]` 非法 数组是引用类型."},{content:"不可对数组名进行自增操作(尽管 `[]` 与 `*` 具有类似作用)."},{content:`Initialization`,id:`initialization`},{content:"默认初始化数值类型为 `0`/`false`, 引用类型为 `null`."},{content:"使用 `new` 分配内存单元."},{content:`两种不同初始化方式:`},{content:"声明时: `MyDate[] dates = {new MyDate(),……};`"},{content:"赋值时: `MyDate[] dates = new MyDate[] (匿名数组){new MyDate(),…..};`"},{content:`APIs`,id:`apis`},{content:`属性:arrayName.length`},{content:`打印:arrays.toString 方法`},{content:`复制:arrayName.Copy( source, 0, destination, 0, source.length);`},{content:`比较:Arrays.equals(type[] a,type[] b);`},{content:`Command Line`,id:`command-line`},{content:`字符串数组 String[] args,
args 数组不包括程序名.`},{content:`Sort`,id:`sort`},{content:`Arrays.sort(ArrayName)快速排序方法`},{content:`Multiple Dimension`,id:`multiple-dimension`},{content:`多维数组的声明和初始化应按从高维到低维的顺序进行:`},{content:"声明与初始化: `int[][] t = new int[3][];`."},{content:"子数组交换: `temp = a[i];a[i]=a[i+1];a[i+1]=temp;`."},{content:`子数组长度可不一致: 可先构造一维长度, 再使用循环构造子数组各自长度.`}],o=e=>[{depth:2,url:`#declaration`,title:n.jsx(n.Fragment,{children:`Declaration`})},{depth:2,url:`#initialization`,title:n.jsx(n.Fragment,{children:`Initialization`})},{depth:2,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:2,url:`#command-line`,title:n.jsx(n.Fragment,{children:`Command Line`})},{depth:2,url:`#sort`,title:n.jsx(n.Fragment,{children:`Sort`})},{depth:2,url:`#multiple-dimension`,title:n.jsx(n.Fragment,{children:`Multiple Dimension`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`declaration`,children:`Declaration`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`类型(包括类/对象) + `,n.jsx(t.code,{children:`[]`}),` + 标识符.`]}),`
`,n.jsxs(t.li,{children:[`类型(包括类/对象) + 标识符 + `,n.jsx(t.code,{children:`[]`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`int a[N]`}),` 非法 数组是引用类型.`]}),`
`,n.jsxs(t.li,{children:[`不可对数组名进行自增操作(尽管 `,n.jsx(t.code,{children:`[]`}),` 与 `,n.jsx(t.code,{children:`*`}),` 具有类似作用).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`默认初始化数值类型为 `,n.jsx(t.code,{children:`0`}),`/`,n.jsx(t.code,{children:`false`}),`, 引用类型为 `,n.jsx(t.code,{children:`null`}),`.`]}),`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`new`}),` 分配内存单元.`]}),`
`]}),`
`,n.jsx(t.p,{children:`两种不同初始化方式:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`声明时: `,n.jsx(t.code,{children:`MyDate[] dates = {new MyDate(),……};`})]}),`
`,n.jsxs(t.li,{children:[`赋值时: `,n.jsx(t.code,{children:`MyDate[] dates = new MyDate[] (匿名数组){new MyDate(),…..};`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`apis`,children:`APIs`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`属性`,`:arrayName`,`.length`]}),`
`,n.jsxs(t.li,{children:[`打印`,`:arrays`,`.toString 方法`]}),`
`,n.jsxs(t.li,{children:[`复制`,`:arrayName`,`.Copy( source, 0, destination, 0, source.length);`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Arrays</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">copyOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ArrayName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Array</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//可用来增长数组长度</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`比较`,`:Arrays`,`.equals(type[] a,type[] b);`]}),`
`]}),`
`,n.jsx(t.h2,{id:`command-line`,children:`Command Line`}),`
`,n.jsx(t.p,{children:`字符串数组 String[] args,
args 数组不包括程序名.`}),`
`,n.jsx(t.h2,{id:`sort`,children:`Sort`}),`
`,n.jsx(t.p,{children:`Arrays.sort(ArrayName)快速排序方法`}),`
`,n.jsx(t.h2,{id:`multiple-dimension`,children:`Multiple Dimension`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`多维数组的声明和初始化应按从高维到低维的顺序进行:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`声明与初始化: `,n.jsx(t.code,{children:`int[][] t = new int[3][];`}),`.`]}),`
`,n.jsxs(t.li,{children:[`子数组交换: `,n.jsx(t.code,{children:`temp = a[i];a[i]=a[i+1];a[i+1]=temp;`}),`.`]}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`子数组长度可不一致: 可先构造一维长度, 再使用循环构造子数组各自长度.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};