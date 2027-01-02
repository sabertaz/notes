import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Control Flow`,tags:[`Language`,`Java`,`Control Flow`]};function i(e){return t()?`合法语句: 赋值语句和方法调用语句

## 块作用域 [#块作用域]

- 不允许内层块与外层块变量同名(无 C 语言中的可见性)
- 块内声明变量不允许在块外使用: if 块、for 块、while 块、普通 block

## Switch [#switch]

case 标签变量类型: 字符型(包装类)、三整型(包装类)、枚举常量、字符串类

## Loop [#loop]

- 初始化部分(init_statement);
- 循环条件部分(test_explanation);
- 循环体部分(body_statement);
- 迭代部分(alter_statement):自加/自减运算符改变条件变量
- 结束后处理

### For Each [#for-each]

\`\`\`java
//只读遍历; 变量age只作用于for循环体
for (int age : arrayName) {}
\`\`\`

## Break [#break]

\`\`\`java
label:
{
break label;
} //可跳出任意语句块: 跳至标签块末尾
\`\`\`

## Continue [#continue]

\`\`\`java
  label:
  {
continue label;
} //跳至循环块首部
\`\`\`
`:null}var a=e=>[{content:`合法语句: 赋值语句和方法调用语句`},{content:`块作用域`,id:`块作用域`},{content:`不允许内层块与外层块变量同名(无 C 语言中的可见性)`},{content:`块内声明变量不允许在块外使用: if 块、for 块、while 块、普通 block`},{content:`Switch`,id:`switch`},{content:`case 标签变量类型: 字符型(包装类)、三整型(包装类)、枚举常量、字符串类`},{content:`Loop`,id:`loop`},{content:`初始化部分(init_statement);`},{content:`循环条件部分(test_explanation);`},{content:`循环体部分(body_statement);`},{content:`迭代部分(alter_statement):自加/自减运算符改变条件变量`},{content:`结束后处理`},{content:`For Each`,id:`for-each`},{content:`Break`,id:`break`},{content:`Continue`,id:`continue`}],o=e=>[{depth:2,url:`#块作用域`,title:n.jsx(n.Fragment,{children:`块作用域`})},{depth:2,url:`#switch`,title:n.jsx(n.Fragment,{children:`Switch`})},{depth:2,url:`#loop`,title:n.jsx(n.Fragment,{children:`Loop`})},{depth:3,url:`#for-each`,title:n.jsx(n.Fragment,{children:`For Each`})},{depth:2,url:`#break`,title:n.jsx(n.Fragment,{children:`Break`})},{depth:2,url:`#continue`,title:n.jsx(n.Fragment,{children:`Continue`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`合法语句: 赋值语句和方法调用语句`}),`
`,n.jsx(t.h2,{id:`块作用域`,children:`块作用域`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不允许内层块与外层块变量同名(无 C 语言中的可见性)`}),`
`,n.jsx(t.li,{children:`块内声明变量不允许在块外使用: if 块、for 块、while 块、普通 block`}),`
`]}),`
`,n.jsx(t.h2,{id:`switch`,children:`Switch`}),`
`,n.jsx(t.p,{children:`case 标签变量类型: 字符型(包装类)、三整型(包装类)、枚举常量、字符串类`}),`
`,n.jsx(t.h2,{id:`loop`,children:`Loop`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`初始化部分(init_statement);`}),`
`,n.jsx(t.li,{children:`循环条件部分(test_explanation);`}),`
`,n.jsx(t.li,{children:`循环体部分(body_statement);`}),`
`,n.jsxs(t.li,{children:[`迭代部分(alter_statement)`,`:自加`,`/自减运算符改变条件变量`]}),`
`,n.jsx(t.li,{children:`结束后处理`}),`
`]}),`
`,n.jsx(t.h3,{id:`for-each`,children:`For Each`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//只读遍历; 变量age只作用于for循环体</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">age </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arrayName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`break`,children:`Break`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">break </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//可跳出任意语句块: 跳至标签块末尾</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`continue`,children:`Continue`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">continue </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//跳至循环块首部</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};