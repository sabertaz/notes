import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Scope`,tags:[`Language`,`C++`,`Scope`]};function i(e){return t()?`- 标识符的作用域越小,访问的优先级别越高
- 单目运算符 \`::\` 可访问全局符号 e.g. \`::process++ // 自加全局变量 process\`

## 面向过程 [#面向过程]

- 作用于表达式内
- 作用于函数内
- 作用于程序文件内
- 作用于整个程序

## 面向对象 [#面向对象]

- 作用于**函数成员**内
- 作用于**类/派生类**内
- 作用于**基类**内
- 作用于**虚基类**内

## 命名空间 [#命名空间]

- 指定一个完全的命名空间时, 不会将任何标识符加入当前作用域. 可**重新定义**同名局部符号

\`\`\`cpp
namespace A {
    int a = 0;
    namespace B {
        int a = 0;
    }
    namespace C {

    }
    namespace D {

    }
    using namespace B;
    using namespace C;
}

using namespace A;
int a = 5;      ///< Right: 全局变量 a 与 A中的a 同名
\`\`\`

- 指定一个命名空间的具体成员时, 会将成员符号加入当前作用域

\`\`\`cpp
namespace A {
    float a = 0,
          b = 0;
    float d(float y) {
        return y;
    }
}

namespace B {
    void g(void) {
        cout<<"B\\n";
    }
}

int main(void) {
    using A::a;
    using A::d;
    using B::g;

    long a = 1;     ///< Error: a 已被加入当前 main 函数作用域(A::a), 不可重复定义
    a = d(2.1);     ///< Right: A::a = A::d(2.1);

    return 0;
}
\`\`\`

- 可以为嵌套命名空间定义别名

\`\`\`cpp
namespace A {
    namespace B {
        namespace C {
            int k = 4;
        }
    }
}

namespace ABCD = A::B::C;

using ABCD::k;      ///< refer to A::B::C::k
\`\`\`
`:null}var a=e=>[{content:`标识符的作用域越小,访问的优先级别越高`},{content:"单目运算符 `::` 可访问全局符号 e.g. `::process++ // 自加全局变量 process`"},{content:`面向过程`,id:`面向过程`},{content:`作用于表达式内`},{content:`作用于函数内`},{content:`作用于程序文件内`},{content:`作用于整个程序`},{content:`面向对象`,id:`面向对象`},{content:`作用于**函数成员**内`},{content:`作用于**类/派生类**内`},{content:`作用于**基类**内`},{content:`作用于**虚基类**内`},{content:`命名空间`,id:`命名空间`},{content:`指定一个完全的命名空间时, 不会将任何标识符加入当前作用域. 可**重新定义**同名局部符号`},{content:`指定一个命名空间的具体成员时, 会将成员符号加入当前作用域`},{content:`可以为嵌套命名空间定义别名`}],o=e=>[{depth:2,url:`#面向过程`,title:n.jsx(n.Fragment,{children:`面向过程`})},{depth:2,url:`#面向对象`,title:n.jsx(n.Fragment,{children:`面向对象`})},{depth:2,url:`#命名空间`,title:n.jsx(n.Fragment,{children:`命名空间`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`标识符的作用域越小,访问的优先级别越高`}),`
`,n.jsxs(t.li,{children:[`单目运算符 `,n.jsx(t.code,{children:`::`}),` 可访问全局符号 e.g. `,n.jsx(t.code,{children:`::process++ // 自加全局变量 process`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`面向过程`,children:`面向过程`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`作用于表达式内`}),`
`,n.jsx(t.li,{children:`作用于函数内`}),`
`,n.jsx(t.li,{children:`作用于程序文件内`}),`
`,n.jsx(t.li,{children:`作用于整个程序`}),`
`]}),`
`,n.jsx(t.h2,{id:`面向对象`,children:`面向对象`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`作用于`,n.jsx(t.strong,{children:`函数成员`}),`内`]}),`
`,n.jsxs(t.li,{children:[`作用于`,n.jsx(t.strong,{children:`类/派生类`}),`内`]}),`
`,n.jsxs(t.li,{children:[`作用于`,n.jsx(t.strong,{children:`基类`}),`内`]}),`
`,n.jsxs(t.li,{children:[`作用于`,n.jsx(t.strong,{children:`虚基类`}),`内`]}),`
`]}),`
`,n.jsx(t.h2,{id:`命名空间`,children:`命名空间`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`指定一个完全的命名空间时, 不会将任何标识符加入当前作用域. 可`,n.jsx(t.strong,{children:`重新定义`}),`同名局部符号`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">C </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">D </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    using namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    using namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">C</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; Right: 全局变量 a 与 A中的a 同名</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`指定一个命名空间的具体成员时, 会将成员符号加入当前作用域`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">          b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    float </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">d</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">float </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">g</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        cout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;B</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">g</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    long </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; Error: a 已被加入当前 main 函数作用域(A::a), 不可重复定义</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">d</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; Right: A::a = A::d(2.1);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可以为嵌套命名空间定义别名`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">C </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">namespace </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ABCD </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">C</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">using </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ABCD</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">k</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; refer to A::B::C::k</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};