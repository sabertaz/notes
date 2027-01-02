import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Operators`,tags:[`Language`,`Java`,`Operator`,`Expression`]};function i(e){return t()?`## 短路与或 [#短路与或]

- &&:第一个操作数为假不再向后运算
- ||:第一个操作数为真不再向后运算

## 移位符 [#移位符]

有符号右移>>:最高位补符号位 左操作数 int/long, 右操作数 mod32/mod64

> e.g. int a >> 33 即 int a >> 1

无符号右移>>>:最高位补 0

## 字符串连接 [#字符串连接]

\`+\`: 左右操作数 String 字符串/其他类型(自动被转化为 String)

## 判断 [#判断]

\`==\`:

- 基本类型值相等, 引用类型引用相等
- 基本类型: 转换后比较; boolean 型不与 int 型比较
- 引用类型: 指向两个不同对象实例的变量不相等;若判断两个对象实例内容是否相等, 必须调用 equals()方法

## 强制类型转换 [#强制类型转换]

\`()\`

- 只能在继承层次内进行强制类型转换(同一家族)
- 将父类转换为子类前, 应使用 instanceof 运算符进行检查

## 表达式 [#表达式]

- 整数提升:算术运算前 byte,short,char 提升为 int
- 没有","运算符和表达式语句
`:null}var a=e=>[{content:`短路与或`,id:`短路与或`},{content:`&&:第一个操作数为假不再向后运算`},{content:`||:第一个操作数为真不再向后运算`},{content:`移位符`,id:`移位符`},{content:`有符号右移>>:最高位补符号位 左操作数 int/long, 右操作数 mod32/mod64`},{content:`> e.g. int a >> 33 即 int a >> 1`},{content:`无符号右移>>>:最高位补 0`},{content:`字符串连接`,id:`字符串连接`},{content:"`+`: 左右操作数 String 字符串/其他类型(自动被转化为 String)"},{content:`判断`,id:`判断`},{content:"`==`:"},{content:`基本类型值相等, 引用类型引用相等`},{content:`基本类型: 转换后比较; boolean 型不与 int 型比较`},{content:`引用类型: 指向两个不同对象实例的变量不相等;若判断两个对象实例内容是否相等, 必须调用 equals()方法`},{content:`强制类型转换`,id:`强制类型转换`},{content:"`()`"},{content:`只能在继承层次内进行强制类型转换(同一家族)`},{content:`将父类转换为子类前, 应使用 instanceof 运算符进行检查`},{content:`表达式`,id:`表达式`},{content:`整数提升:算术运算前 byte,short,char 提升为 int`},{content:`没有","运算符和表达式语句`}],o=e=>[{depth:2,url:`#短路与或`,title:n.jsx(n.Fragment,{children:`短路与或`})},{depth:2,url:`#移位符`,title:n.jsx(n.Fragment,{children:`移位符`})},{depth:2,url:`#字符串连接`,title:n.jsx(n.Fragment,{children:`字符串连接`})},{depth:2,url:`#判断`,title:n.jsx(n.Fragment,{children:`判断`})},{depth:2,url:`#强制类型转换`,title:n.jsx(n.Fragment,{children:`强制类型转换`})},{depth:2,url:`#表达式`,title:n.jsx(n.Fragment,{children:`表达式`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`短路与或`,children:`短路与或`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`&&`,`:第一个操作数为假不再向后运算`]}),`
`,n.jsxs(t.li,{children:[`||`,`:第一个操作数为真不再向后运算`]}),`
`]}),`
`,n.jsx(t.h2,{id:`移位符`,children:`移位符`}),`
`,n.jsxs(t.p,{children:[`有符号右移>>`,`:最高位补符号位`,` 左操作数 int/long, 右操作数 mod32/mod64`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`e.g. int a >> 33 即 int a >> 1`}),`
`]}),`
`,n.jsxs(t.p,{children:[`无符号右移>>>`,`:最高位补`,` 0`]}),`
`,n.jsx(t.h2,{id:`字符串连接`,children:`字符串连接`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`+`}),`: 左右操作数 String 字符串/其他类型(自动被转化为 String)`]}),`
`,n.jsx(t.h2,{id:`判断`,children:`判断`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`==`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`基本类型值相等, 引用类型引用相等`}),`
`,n.jsx(t.li,{children:`基本类型: 转换后比较; boolean 型不与 int 型比较`}),`
`,n.jsx(t.li,{children:`引用类型: 指向两个不同对象实例的变量不相等;若判断两个对象实例内容是否相等, 必须调用 equals()方法`}),`
`]}),`
`,n.jsx(t.h2,{id:`强制类型转换`,children:`强制类型转换`}),`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`()`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只能在继承层次内进行强制类型转换(同一家族)`}),`
`,n.jsx(t.li,{children:`将父类转换为子类前, 应使用 instanceof 运算符进行检查`}),`
`]}),`
`,n.jsx(t.h2,{id:`表达式`,children:`表达式`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`整数提升`,`:算术运算前`,` byte,short,char 提升为 int`]}),`
`,n.jsx(t.li,{children:`没有","运算符和表达式语句`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};