import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Dataflow`,tags:[`Language`,`Verilog`,`Dataflow`]};function i(t){return e()?`- assign net = net/reg: **左式只能是 net**

## Operators [#operators]

- [Operators List](https://hom-wang.gitbooks.io/verilog-hdl/content/Chapter_04.html)

\`\`\`verilog
赋值: <=, =
>, <, <=, >=
!=. ==
[ ]. { }
<<, >>
+, -, *, /, %
\`\`\`

## 整数提升 [#整数提升]

- 表达式所有中间取 最大位宽(最长(左/右)操作数)

### Pattern Matching [#pattern-matching]

\`{ }\` 可实现 haskell 中的**模式匹配**:

\`\`\`verilog
// 连接运算符
A = { 1'b0, 1'b1};                // A = 2'b01
A = { B[1:0], C[0], D[2] };    // A = B[1], B[2], C[0], D[2]
A = { 2{2'b01} };                  // A = 4'b0101
A = { 3'b101, 2{1'b0} };        // A = 5'b101_00
\`\`\`
`:null}var a=t=>[{content:`assign net = net/reg: **左式只能是 net**`},{content:`Operators`,id:`operators`},{content:`Operators List`},{content:`整数提升`,id:`整数提升`},{content:`表达式所有中间取 最大位宽(最长(左/右)操作数)`},{content:`Pattern Matching`,id:`pattern-matching`},{content:"`{ }` 可实现 haskell 中的**模式匹配**:"}],o=t=>[{depth:2,url:`#operators`,title:n.jsx(n.Fragment,{children:`Operators`})},{depth:2,url:`#整数提升`,title:n.jsx(n.Fragment,{children:`整数提升`})},{depth:3,url:`#pattern-matching`,title:n.jsx(n.Fragment,{children:`Pattern Matching`})}];function s(t){let e={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`assign net = net/reg: `,n.jsx(e.strong,{children:`左式只能是 net`})]}),`
`]}),`
`,n.jsx(e.h2,{id:`operators`,children:`Operators`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:n.jsx(e.a,{href:`https://hom-wang.gitbooks.io/verilog-hdl/content/Chapter_04.html`,children:`Operators List`})}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">赋值</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;=</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;=</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;=</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!=</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">==</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ ]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">. </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`整数提升`,children:`整数提升`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`表达式所有中间取 最大位宽(最长(左/右)操作数)`}),`
`]}),`
`,n.jsx(e.h3,{id:`pattern-matching`,children:`Pattern Matching`}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:`{ }`}),` 可实现 haskell 中的`,n.jsx(e.strong,{children:`模式匹配`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 连接运算符</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;                </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A = 2&#x27;b01</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">D</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A = B[1], B[2], C[0], D[2]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2&#x27;b01</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;                  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A = 4&#x27;b0101</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3&#x27;b101</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;        </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A = 5&#x27;b101_00</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};