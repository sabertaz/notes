import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Operators`,tags:[`Language`,`C++`,`Operator`,`Overload`]};function i(e){return t()?`## 左/右值运算符 [#左右值运算符]

- 左值运算符: 前置 \`++\`/\`--\`, \`=\`/\`+=\`/\`*=\`/\`&=\`/\`op=\`.
- 右值运算符: 强制类型转换(不可对其运算结果进行取地址), \`+\`/\`*\`/\`binary\`.

## sizeof [#sizeof]

\`\`\`cpp
sizeof 数值
sizeof(数值)
sizeof(类型)

sizeof(printf("abcd")); // 无输出
\`\`\`

## Overload [#overload]

| 运算符                      | 重载方式                                |
| :-------------------------- | :-------------------------------------- |
| \`sizeof\` \`.\` \`.*\` \`::\` \`?:\` | 不可重载                                |
| \`=\` \`->\` \`()\` \`[]\`          | (必须有 this 指针)普通函数成员          |
| \`new\` \`delete\`              | (不可有 this 指针)静态函数成员 普通函数 |
| 其他运算符                  | 普通函数成员 普通函数                   |

### 原则 [#原则]

- 若运算符为左值运算符, 则重载返回类型为非 const 引用类型
- 若运算符为非左值运算符, 则重载返回类型为普通类型(栈内存)或 const 类型
- 重载为普通函数成员, this 占据第一个参数位置
- 重载不改变运算符的优先级与结合性

### 自增/减运算符 [#自增减运算符]

\`\`\`cpp
A &A::operator++();     ///< 前置++
A A::operator++(int);   ///< 后置++, int 参数只起区分作用
\`\`\`

### 成员运算符 [#成员运算符]

只能重载为普通函数成员, 只有一个参数(+ this), 返回类型必须为指针/引用类型

\`\`\`cpp
struct A {
    int a;
};

class B {
    A x;
public:
    A *operator->() {
        return &x;
    }
};

int main(void) {
    B b;
    int i = b->a;               // i = b.x.a
    i = (*b.operator->()).a;    // i = b.x.a
    i = b.operator->()->a;      // i = b.x.a
}
\`\`\`

### 赋值运算符 [#赋值运算符]

- 所有对象都有默认的 = 重载: 浅拷贝赋值运算

### 强制类型转换 [#强制类型转换]

- 当定义只有一个参数的构造函数时, 进行运算时会自动发生类型转换(利用右值调用此构造函数, 生成中间变量赋给左值)

\`\`\`cpp
Complex m;
m + 2 => m + 2.0 => m + Complex(2.0);
\`\`\`
`:null}var a=e=>[{content:`左/右值运算符`,id:`左右值运算符`},{content:"左值运算符: 前置 `++`/`--`, `=`/`+=`/`*=`/`&=`/`op=`."},{content:"右值运算符: 强制类型转换(不可对其运算结果进行取地址), `+`/`*`/`binary`."},{content:`sizeof`,id:`sizeof`},{content:`Overload`,id:`overload`},{content:"| 运算符                         | 重载方式 |\n| --------------------------- | ---- |\n| `sizeof` `.` `.*` `::` `?:` | 不可重载 |",table:`table-0`},{content:"| 运算符                | 重载方式                |\n| ------------------ | ------------------- |\n| `=` `->` `()` `[]` | (必须有 this 指针)普通函数成员 |",table:`table-0`},{content:"| 运算符            | 重载方式                     |\n| -------------- | ------------------------ |\n| `new` `delete` | (不可有 this 指针)静态函数成员 普通函数 |",table:`table-0`},{content:`| 运算符   | 重载方式        |
| ----- | ----------- |
| 其他运算符 | 普通函数成员 普通函数 |`,table:`table-0`},{content:`原则`,id:`原则`},{content:`若运算符为左值运算符, 则重载返回类型为非 const 引用类型`},{content:`若运算符为非左值运算符, 则重载返回类型为普通类型(栈内存)或 const 类型`},{content:`重载为普通函数成员, this 占据第一个参数位置`},{content:`重载不改变运算符的优先级与结合性`},{content:`自增/减运算符`,id:`自增减运算符`},{content:`成员运算符`,id:`成员运算符`},{content:`只能重载为普通函数成员, 只有一个参数(+ this), 返回类型必须为指针/引用类型`},{content:`赋值运算符`,id:`赋值运算符`},{content:`所有对象都有默认的 = 重载: 浅拷贝赋值运算`},{content:`强制类型转换`,id:`强制类型转换`},{content:`当定义只有一个参数的构造函数时, 进行运算时会自动发生类型转换(利用右值调用此构造函数, 生成中间变量赋给左值)`}],o=e=>[{depth:2,url:`#左右值运算符`,title:n.jsx(n.Fragment,{children:`左/右值运算符`})},{depth:2,url:`#sizeof`,title:n.jsx(n.Fragment,{children:`sizeof`})},{depth:2,url:`#overload`,title:n.jsx(n.Fragment,{children:`Overload`})},{depth:3,url:`#原则`,title:n.jsx(n.Fragment,{children:`原则`})},{depth:3,url:`#自增减运算符`,title:n.jsx(n.Fragment,{children:`自增/减运算符`})},{depth:3,url:`#成员运算符`,title:n.jsx(n.Fragment,{children:`成员运算符`})},{depth:3,url:`#赋值运算符`,title:n.jsx(n.Fragment,{children:`赋值运算符`})},{depth:3,url:`#强制类型转换`,title:n.jsx(n.Fragment,{children:`强制类型转换`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`左右值运算符`,children:`左/右值运算符`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`左值运算符: 前置 `,n.jsx(t.code,{children:`++`}),`/`,n.jsx(t.code,{children:`--`}),`, `,n.jsx(t.code,{children:`=`}),`/`,n.jsx(t.code,{children:`+=`}),`/`,n.jsx(t.code,{children:`*=`}),`/`,n.jsx(t.code,{children:`&=`}),`/`,n.jsx(t.code,{children:`op=`}),`.`]}),`
`,n.jsxs(t.li,{children:[`右值运算符: 强制类型转换(不可对其运算结果进行取地址), `,n.jsx(t.code,{children:`+`}),`/`,n.jsx(t.code,{children:`*`}),`/`,n.jsx(t.code,{children:`binary`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`sizeof`,children:`sizeof`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">数值</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">数值</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">类型</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">sizeof</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;abcd&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 无输出</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`overload`,children:`Overload`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`运算符`}),n.jsx(t.th,{style:{textAlign:`left`},children:`重载方式`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`sizeof`}),` `,n.jsx(t.code,{children:`.`}),` `,n.jsx(t.code,{children:`.*`}),` `,n.jsx(t.code,{children:`::`}),` `,n.jsx(t.code,{children:`?:`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:`不可重载`})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`=`}),` `,n.jsx(t.code,{children:`->`}),` `,n.jsx(t.code,{children:`()`}),` `,n.jsx(t.code,{children:`[]`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:`(必须有 this 指针)普通函数成员`})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`new`}),` `,n.jsx(t.code,{children:`delete`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:`(不可有 this 指针)静态函数成员 普通函数`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`其他运算符`}),n.jsx(t.td,{style:{textAlign:`left`},children:`普通函数成员 普通函数`})]})]})]}),`
`,n.jsx(t.h3,{id:`原则`,children:`原则`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`若运算符为左值运算符, 则重载返回类型为非 const 引用类型`}),`
`,n.jsx(t.li,{children:`若运算符为非左值运算符, 则重载返回类型为普通类型(栈内存)或 const 类型`}),`
`,n.jsx(t.li,{children:`重载为普通函数成员, this 占据第一个参数位置`}),`
`,n.jsx(t.li,{children:`重载不改变运算符的优先级与结合性`}),`
`]}),`
`,n.jsx(t.h3,{id:`自增减运算符`,children:`自增/减运算符`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">operator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 前置++</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">operator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 后置++, int 参数只起区分作用</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`成员运算符`,children:`成员运算符`}),`
`,n.jsx(t.p,{children:`只能重载为普通函数成员, 只有一个参数(+ this), 返回类型必须为指针/引用类型`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    A </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">operator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    B </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;               </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// i = b.x.a</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">operator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// i = b.x.a</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">operator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// i = b.x.a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`赋值运算符`,children:`赋值运算符`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`所有对象都有默认的 = 重载: 浅拷贝赋值运算`}),`
`]}),`
`,n.jsx(t.h3,{id:`强制类型转换`,children:`强制类型转换`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当定义只有一个参数的构造函数时, 进行运算时会自动发生类型转换(利用右值调用此构造函数, 生成中间变量赋给左值)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Complex </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Complex</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};