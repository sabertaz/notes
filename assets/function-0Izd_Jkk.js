import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Function`,tags:[`Language`,`C++`,`Function`]};function i(e){return t()?`## Default Parameters [#default-parameters]

- 不能在 **函数原型声明** 与 **函数定义** 中 **同时** 定义参数的默认值,会产生默认值冲突
- 所有缺省参数必须位于参数列表右边
- 不能用前一个参数初始化后一个参数
- 当同时有 \`int g(void)\` \`int g(int x = 1)\` 时, 不能调用 g() (具有二义性)

\`\`\`cpp
int bar(int x , int y = 5, int z = m(u,v));
int foo(int x, int y = x++);    // error
\`\`\`

## Inline [#inline]

以下情况会造成内联失败:

- 内联函数中使用 分支/循环/开关/函数调用
- 内联函数定义出现在调用后面(先调用后定义)
- 其他函数访问了内联函数入口地址
- 内联函数定义为(纯)虚函数

内联最终结果:

- 内联成功后, 原函数会被编译器清除
- 不管内联是否成功, 内联函数作用域局限于当前源文件
- 全局 extern main 函数不能定义为内联函数(否则会使得主函数作用域变小, 操作系统无法访问主函数)
- 在类体内实现的任何函数自动变为内联函数
`:null}var a=e=>[{content:`Default Parameters`,id:`default-parameters`},{content:`不能在 **函数原型声明** 与 **函数定义** 中 **同时** 定义参数的默认值,会产生默认值冲突`},{content:`所有缺省参数必须位于参数列表右边`},{content:`不能用前一个参数初始化后一个参数`},{content:"当同时有 `int g(void)` `int g(int x = 1)` 时, 不能调用 g() (具有二义性)"},{content:`Inline`,id:`inline`},{content:`以下情况会造成内联失败:`},{content:`内联函数中使用 分支/循环/开关/函数调用`},{content:`内联函数定义出现在调用后面(先调用后定义)`},{content:`其他函数访问了内联函数入口地址`},{content:`内联函数定义为(纯)虚函数`},{content:`内联最终结果:`},{content:`内联成功后, 原函数会被编译器清除`},{content:`不管内联是否成功, 内联函数作用域局限于当前源文件`},{content:`全局 extern main 函数不能定义为内联函数(否则会使得主函数作用域变小, 操作系统无法访问主函数)`},{content:`在类体内实现的任何函数自动变为内联函数`}],o=e=>[{depth:2,url:`#default-parameters`,title:n.jsx(n.Fragment,{children:`Default Parameters`})},{depth:2,url:`#inline`,title:n.jsx(n.Fragment,{children:`Inline`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`default-parameters`,children:`Default Parameters`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`不能在 `,n.jsx(t.strong,{children:`函数原型声明`}),` 与 `,n.jsx(t.strong,{children:`函数定义`}),` 中 `,n.jsx(t.strong,{children:`同时`}),` 定义参数的默认值,会产生默认值冲突`]}),`
`,n.jsx(t.li,{children:`所有缺省参数必须位于参数列表右边`}),`
`,n.jsx(t.li,{children:`不能用前一个参数初始化后一个参数`}),`
`,n.jsxs(t.li,{children:[`当同时有 `,n.jsx(t.code,{children:`int g(void)`}),` `,n.jsx(t.code,{children:`int g(int x = 1)`}),` 时, 不能调用 g() (具有二义性)`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">z </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">foo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// error</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`inline`,children:`Inline`}),`
`,n.jsx(t.p,{children:`以下情况会造成内联失败:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内联函数中使用 分支/循环/开关/函数调用`}),`
`,n.jsx(t.li,{children:`内联函数定义出现在调用后面(先调用后定义)`}),`
`,n.jsx(t.li,{children:`其他函数访问了内联函数入口地址`}),`
`,n.jsx(t.li,{children:`内联函数定义为(纯)虚函数`}),`
`]}),`
`,n.jsx(t.p,{children:`内联最终结果:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内联成功后, 原函数会被编译器清除`}),`
`,n.jsx(t.li,{children:`不管内联是否成功, 内联函数作用域局限于当前源文件`}),`
`,n.jsx(t.li,{children:`全局 extern main 函数不能定义为内联函数(否则会使得主函数作用域变小, 操作系统无法访问主函数)`}),`
`,n.jsx(t.li,{children:`在类体内实现的任何函数自动变为内联函数`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};