import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Error`,tags:[`Language`,`C++`,`Error`,`Exception`]};function i(e){return t()?`- class 体内声明为 friend/static/virtual 方法, class 体外实现时**不加 friend/static/virtual 关键字**
- const/static 使用错误

\`\`\`cpp
static int x;
A(x++, y++); // 若 A 中改变x, 会使得 x++ 无效化
\`\`\`

- 不可以**new 抽象类(堆实例)/构造抽象类的栈实例**, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为**抽象类的引用/指针**
- 返回类型不匹配错误
- 初始化构造函数不存在(基类定义有参构造函数, 派生类必须显示调用父类构造函数)错误
- 引用/const/对象成员初始化错误
- 访问控制权限错误(e.g. 在全局声明一个只有私有构造函数的类实例)
- 派生控制权限错误(只可恢复原先权限, 不可任意修改父类成员权限)
- 运算符重载分类错误(不可重载, 只可重载为...)
- 成员指针与普通指针(静态成员指针)的混用错误
- 单参数构造函数与强制类型转换重载函数在表达式中的隐式调用错误
- 指针不可指向引用等引用类型的特性错误
  - 引用变量不分配存储单元: 不能引用 引用变量, 不能作为指针所指对象, 不能作为数组元素
  - 引用变量的值按字节(指针/地址)编码: 不能引用位段(无法按字节编码)
  - 引用变量不能引用引用变量, 只能引用另一个引用变量所引用的变量/地址
  - 引用变量可以引用 register 变量, 编译器会将其自动转为 auto 变量(为其分配地址)

## Exception [#exception]

异常对象的析构:

catch (\`const A *a\`) 形式
`:null}var a=e=>[{content:`class 体内声明为 friend/static/virtual 方法, class 体外实现时**不加 friend/static/virtual 关键字**`},{content:`const/static 使用错误`},{content:`不可以**new 抽象类(堆实例)/构造抽象类的栈实例**, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为**抽象类的引用/指针**`},{content:`返回类型不匹配错误`},{content:`初始化构造函数不存在(基类定义有参构造函数, 派生类必须显示调用父类构造函数)错误`},{content:`引用/const/对象成员初始化错误`},{content:`访问控制权限错误(e.g. 在全局声明一个只有私有构造函数的类实例)`},{content:`派生控制权限错误(只可恢复原先权限, 不可任意修改父类成员权限)`},{content:`运算符重载分类错误(不可重载, 只可重载为...)`},{content:`成员指针与普通指针(静态成员指针)的混用错误`},{content:`单参数构造函数与强制类型转换重载函数在表达式中的隐式调用错误`},{content:`指针不可指向引用等引用类型的特性错误`},{content:`引用变量不分配存储单元: 不能引用 引用变量, 不能作为指针所指对象, 不能作为数组元素`},{content:`引用变量的值按字节(指针/地址)编码: 不能引用位段(无法按字节编码)`},{content:`引用变量不能引用引用变量, 只能引用另一个引用变量所引用的变量/地址`},{content:`引用变量可以引用 register 变量, 编译器会将其自动转为 auto 变量(为其分配地址)`},{content:`Exception`,id:`exception`},{content:`异常对象的析构:`},{content:"catch (`const A *a`) 形式"}],o=e=>[{depth:2,url:`#exception`,title:n.jsx(n.Fragment,{children:`Exception`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`class 体内声明为 friend/static/virtual 方法, class 体外实现时`,n.jsx(t.strong,{children:`不加 friend/static/virtual 关键字`})]}),`
`,n.jsx(t.li,{children:`const/static 使用错误`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 若 A 中改变x, 会使得 x++ 无效化</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`不可以`,n.jsx(t.strong,{children:`new 抽象类(堆实例)/构造抽象类的栈实例`}),`, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为`,n.jsx(t.strong,{children:`抽象类的引用/指针`})]}),`
`,n.jsx(t.li,{children:`返回类型不匹配错误`}),`
`,n.jsx(t.li,{children:`初始化构造函数不存在(基类定义有参构造函数, 派生类必须显示调用父类构造函数)错误`}),`
`,n.jsx(t.li,{children:`引用/const/对象成员初始化错误`}),`
`,n.jsx(t.li,{children:`访问控制权限错误(e.g. 在全局声明一个只有私有构造函数的类实例)`}),`
`,n.jsx(t.li,{children:`派生控制权限错误(只可恢复原先权限, 不可任意修改父类成员权限)`}),`
`,n.jsx(t.li,{children:`运算符重载分类错误(不可重载, 只可重载为...)`}),`
`,n.jsx(t.li,{children:`成员指针与普通指针(静态成员指针)的混用错误`}),`
`,n.jsx(t.li,{children:`单参数构造函数与强制类型转换重载函数在表达式中的隐式调用错误`}),`
`,n.jsxs(t.li,{children:[`指针不可指向引用等引用类型的特性错误`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`引用变量不分配存储单元: 不能引用 引用变量, 不能作为指针所指对象, 不能作为数组元素`}),`
`,n.jsx(t.li,{children:`引用变量的值按字节(指针/地址)编码: 不能引用位段(无法按字节编码)`}),`
`,n.jsx(t.li,{children:`引用变量不能引用引用变量, 只能引用另一个引用变量所引用的变量/地址`}),`
`,n.jsx(t.li,{children:`引用变量可以引用 register 变量, 编译器会将其自动转为 auto 变量(为其分配地址)`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`exception`,children:`Exception`}),`
`,n.jsx(t.p,{children:`异常对象的析构:`}),`
`,n.jsxs(t.p,{children:[`catch (`,n.jsx(t.code,{children:`const A *a`}),`) 形式`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};