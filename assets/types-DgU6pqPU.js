import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Data Types`,tags:[`Language`,`Java`,`Types`,`Primitive`]};function i(e){return t()?`## 整型 [#整型]

### 类型 [#类型]

- byte 型:1 字节 -128~127
- short 型:2 字节 -2^15~2^15 -1
- int 型:4 字节 -2^31~2^31 -1(20 亿)
- long 型:8 字节 -2^63~2^63 -1

### 前/后缀 [#前后缀]

- 二进制前缀 0b/0B
- 八进制前缀 0
- 十六进制前缀 0x/0X
- 长整型后缀 l/L

## 浮点型 [#浮点型]

### float 型 [#float-型]

后缀 F:4 字节 \`-3403E38\` ~ \`3.403E38\` (有效位数 6 ~ 7 位)

\`\`\`java
float f = 1.2;    //ERROR
float f = 1.2F;   //OK
\`\`\`

### double 型 [#double-型]

后缀 D(默认型):8 字节 -1798E308~1.798E308(有效位数 15 位)

科学计数法: 指数均为十进制, 符号为 e(尾数为十进制)/p(尾数为十六进制)

Double.POSITIVE_INFINITY, Double.NEGATIVE_INFINITY, Double.isNaN() 检测 NaN 值

千分位下划线分隔法 e.g. 123_456.789_000

## 字符型 [#字符型]

- 1 个 char 型占 2 个字节(Unicode 编码)
- ''(定界符)内可用八/十六进制转义字符表示字符

- 八: \`\\xxx\`
- 十六: \`\\uxxxx\` (\`\\u\` 转义序列可出现在任何地方) e.g. \`'\\u0061'\`

改进的 Unicode 字符集:

- 代码点(前缀 U+)分为 17 个代码级别(code plane)
- 第一个级别为经典 Unicode 代码,
- 其余附加级别 U+10000 至 U+10FFFF.

## 布尔型 [#布尔型]

只允许赋值为 true、false(不可取 0 或非 0 值), 不可与整型相互转换

## 引用类型 [#引用类型]

### Array [#array]

字符串 String: 不可变性(需要修改变量名所引用值, 必须重新创建一个 String 对象例)

旧的对象实例若被判定为垃圾便会被系统自动回收

### Class [#class]

### Interface [#interface]
`:null}var a=e=>[{content:`整型`,id:`整型`},{content:`类型`,id:`类型`},{content:`byte 型:1 字节 -128~127`},{content:`short 型:2 字节 -2^15~2^15 -1`},{content:`int 型:4 字节 -2^31~2^31 -1(20 亿)`},{content:`long 型:8 字节 -2^63~2^63 -1`},{content:`前/后缀`,id:`前后缀`},{content:`二进制前缀 0b/0B`},{content:`八进制前缀 0`},{content:`十六进制前缀 0x/0X`},{content:`长整型后缀 l/L`},{content:`浮点型`,id:`浮点型`},{content:`float 型`,id:`float-型`},{content:"后缀 F:4 字节 `-3403E38` ~ `3.403E38` (有效位数 6 ~ 7 位)"},{content:`double 型`,id:`double-型`},{content:`后缀 D(默认型):8 字节 -1798E308~1.798E308(有效位数 15 位)`},{content:`科学计数法: 指数均为十进制, 符号为 e(尾数为十进制)/p(尾数为十六进制)`},{content:`Double.POSITIVE_INFINITY, Double.NEGATIVE_INFINITY, Double.isNaN() 检测 NaN 值`},{content:`千分位下划线分隔法 e.g. 123_456.789_000`},{content:`字符型`,id:`字符型`},{content:`1 个 char 型占 2 个字节(Unicode 编码)`},{content:`''(定界符)内可用八/十六进制转义字符表示字符`},{content:"八: `\\xxx`"},{content:"十六: `\\uxxxx` (`\\u` 转义序列可出现在任何地方) e.g. `'\\u0061'`"},{content:`改进的 Unicode 字符集:`},{content:`代码点(前缀 U+)分为 17 个代码级别(code plane)`},{content:`第一个级别为经典 Unicode 代码,`},{content:`其余附加级别 U+10000 至 U+10FFFF.`},{content:`布尔型`,id:`布尔型`},{content:`只允许赋值为 true、false(不可取 0 或非 0 值), 不可与整型相互转换`},{content:`引用类型`,id:`引用类型`},{content:`Array`,id:`array`},{content:`字符串 String: 不可变性(需要修改变量名所引用值, 必须重新创建一个 String 对象例)`},{content:`旧的对象实例若被判定为垃圾便会被系统自动回收`},{content:`Class`,id:`class`},{content:`Interface`,id:`interface`}],o=e=>[{depth:2,url:`#整型`,title:n.jsx(n.Fragment,{children:`整型`})},{depth:3,url:`#类型`,title:n.jsx(n.Fragment,{children:`类型`})},{depth:3,url:`#前后缀`,title:n.jsx(n.Fragment,{children:`前/后缀`})},{depth:2,url:`#浮点型`,title:n.jsx(n.Fragment,{children:`浮点型`})},{depth:3,url:`#float-型`,title:n.jsx(n.Fragment,{children:`float 型`})},{depth:3,url:`#double-型`,title:n.jsx(n.Fragment,{children:`double 型`})},{depth:2,url:`#字符型`,title:n.jsx(n.Fragment,{children:`字符型`})},{depth:2,url:`#布尔型`,title:n.jsx(n.Fragment,{children:`布尔型`})},{depth:2,url:`#引用类型`,title:n.jsx(n.Fragment,{children:`引用类型`})},{depth:3,url:`#array`,title:n.jsx(n.Fragment,{children:`Array`})},{depth:3,url:`#class`,title:n.jsx(n.Fragment,{children:`Class`})},{depth:3,url:`#interface`,title:n.jsx(n.Fragment,{children:`Interface`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`整型`,children:`整型`}),`
`,n.jsx(t.h3,{id:`类型`,children:`类型`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`byte 型`,`:1`,` 字节 -128~127`]}),`
`,n.jsxs(t.li,{children:[`short 型`,`:2`,` 字节 -2^15~2^15 -1`]}),`
`,n.jsxs(t.li,{children:[`int 型`,`:4`,` 字节 -2^31~2^31 -1(20 亿)`]}),`
`,n.jsxs(t.li,{children:[`long 型`,`:8`,` 字节 -2^63~2^63 -1`]}),`
`]}),`
`,n.jsx(t.h3,{id:`前后缀`,children:`前/后缀`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`二进制前缀 0b/0B`}),`
`,n.jsx(t.li,{children:`八进制前缀 0`}),`
`,n.jsx(t.li,{children:`十六进制前缀 0x/0X`}),`
`,n.jsx(t.li,{children:`长整型后缀 l/L`}),`
`]}),`
`,n.jsx(t.h2,{id:`浮点型`,children:`浮点型`}),`
`,n.jsx(t.h3,{id:`float-型`,children:`float 型`}),`
`,n.jsxs(t.p,{children:[`后缀 F`,`:4`,` 字节 `,n.jsx(t.code,{children:`-3403E38`}),` ~ `,n.jsx(t.code,{children:`3.403E38`}),` (有效位数 6 ~ 7 位)`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//ERROR</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//OK</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`double-型`,children:`double 型`}),`
`,n.jsxs(t.p,{children:[`后缀 D(默认型)`,`:8`,` 字节 -1798E308~1.798E308(有效位数 15 位)`]}),`
`,n.jsx(t.p,{children:`科学计数法: 指数均为十进制, 符号为 e(尾数为十进制)/p(尾数为十六进制)`}),`
`,n.jsx(t.p,{children:`Double.POSITIVE_INFINITY, Double.NEGATIVE_INFINITY, Double.isNaN() 检测 NaN 值`}),`
`,n.jsx(t.p,{children:`千分位下划线分隔法 e.g. 123_456.789_000`}),`
`,n.jsx(t.h2,{id:`字符型`,children:`字符型`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`1 个 char 型占 2 个字节(Unicode 编码)`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`''(定界符)内可用八/十六进制转义字符表示字符`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[`八: `,n.jsx(t.code,{children:`\\xxx`})]}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsxs(t.p,{children:[`十六: `,n.jsx(t.code,{children:`\\uxxxx`}),` (`,n.jsx(t.code,{children:`\\u`}),` 转义序列可出现在任何地方) e.g. `,n.jsx(t.code,{children:`'\\u0061'`})]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:`改进的 Unicode 字符集:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`代码点(前缀 U+)分为 17 个代码级别(code plane)`}),`
`,n.jsx(t.li,{children:`第一个级别为经典 Unicode 代码,`}),`
`,n.jsx(t.li,{children:`其余附加级别 U+10000 至 U+10FFFF.`}),`
`]}),`
`,n.jsx(t.h2,{id:`布尔型`,children:`布尔型`}),`
`,n.jsx(t.p,{children:`只允许赋值为 true、false(不可取 0 或非 0 值), 不可与整型相互转换`}),`
`,n.jsx(t.h2,{id:`引用类型`,children:`引用类型`}),`
`,n.jsx(t.h3,{id:`array`,children:`Array`}),`
`,n.jsx(t.p,{children:`字符串 String: 不可变性(需要修改变量名所引用值, 必须重新创建一个 String 对象例)`}),`
`,n.jsx(t.p,{children:`旧的对象实例若被判定为垃圾便会被系统自动回收`}),`
`,n.jsx(t.h3,{id:`class`,children:`Class`}),`
`,n.jsx(t.h3,{id:`interface`,children:`Interface`})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};