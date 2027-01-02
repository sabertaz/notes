import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Data Structure`,tags:[`CS`,`Algorithm`,`DataStructure`]};function i(e){return t()?`## Array [#array]

可以利用数组元素的正负性表示存在性 (或其他特殊意义).

### Two Pointers [#two-pointers]

- 可以在**有穷时间内**判断是否存在**循环**: 一个快指针, 一个慢指针, 当两者相遇时, 表示存在循环.
- Slide Window: \`window = [lo, hi]\`.

### Float Pointer [#float-pointer]

利用浮动指针解决相关问题:

- 字符串比较
- 连续区间问题(尺取法)

## List [#list]

Slow and fast pointer:

- Judge cycle.
- Find middle node.

## Stack [#stack]

### 单调栈 [#单调栈]

寻找下一个更小/更大 (Smaller/Greater) 元素.

\`\`\`ts
const stack: number[] = []
const greaterMap = new Map<number, number>()

for (const num of nums) {
  while (stack.length && stack[stack.length - 1] < num)
    greaterMap.set(stack.pop() as number, num)

  stack.push(num)
}
\`\`\`

## Map [#map]

- 用于 Hash 化
- 用于将字符串转为数字
- 用于计数

## Set [#set]

- 用于去重与查重 (\`Duplicate Problem\`, e.g. LeetCode 217/219/220).
- 用于集合运算题（交、并、差等）

## BitMap [#bitmap]

Bit presentation: 多用于状态枚举(1 bit 表示 1 个状态/开关), 表示状态集合.

> 可用于动态规划中压缩状态

\`\`\`cpp
0 // empty set
1 << i // just 1 bit on
(1 << n) - 1 // n bit on
if (S >> i & 1) // include nth(i) bit
S | 1 << i // insert nth(i) bit
S & ~(1 << i) // remove nth(1) bit
S | T // union
S & T // intersection

i & -i // last 1 bit
\`\`\`
`:null}var a=e=>[{content:`Array`,id:`array`},{content:`可以利用数组元素的正负性表示存在性 (或其他特殊意义).`},{content:`Two Pointers`,id:`two-pointers`},{content:`可以在**有穷时间内**判断是否存在**循环**: 一个快指针, 一个慢指针, 当两者相遇时, 表示存在循环.`},{content:"Slide Window: `window = [lo, hi]`."},{content:`Float Pointer`,id:`float-pointer`},{content:`利用浮动指针解决相关问题:`},{content:`字符串比较`},{content:`连续区间问题(尺取法)`},{content:`List`,id:`list`},{content:`Slow and fast pointer:`},{content:`Judge cycle.`},{content:`Find middle node.`},{content:`Stack`,id:`stack`},{content:`单调栈`,id:`单调栈`},{content:`寻找下一个更小/更大 (Smaller/Greater) 元素.`},{content:`Map`,id:`map`},{content:`用于 Hash 化`},{content:`用于将字符串转为数字`},{content:`用于计数`},{content:`Set`,id:`set`},{content:"用于去重与查重 (`Duplicate Problem`, e.g. LeetCode 217/219/220)."},{content:`用于集合运算题（交、并、差等）`},{content:`BitMap`,id:`bitmap`},{content:`Bit presentation: 多用于状态枚举(1 bit 表示 1 个状态/开关), 表示状态集合.`},{content:`> 可用于动态规划中压缩状态`}],o=e=>[{depth:2,url:`#array`,title:n.jsx(n.Fragment,{children:`Array`})},{depth:3,url:`#two-pointers`,title:n.jsx(n.Fragment,{children:`Two Pointers`})},{depth:3,url:`#float-pointer`,title:n.jsx(n.Fragment,{children:`Float Pointer`})},{depth:2,url:`#list`,title:n.jsx(n.Fragment,{children:`List`})},{depth:2,url:`#stack`,title:n.jsx(n.Fragment,{children:`Stack`})},{depth:3,url:`#单调栈`,title:n.jsx(n.Fragment,{children:`单调栈`})},{depth:2,url:`#map`,title:n.jsx(n.Fragment,{children:`Map`})},{depth:2,url:`#set`,title:n.jsx(n.Fragment,{children:`Set`})},{depth:2,url:`#bitmap`,title:n.jsx(n.Fragment,{children:`BitMap`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`array`,children:`Array`}),`
`,n.jsx(t.p,{children:`可以利用数组元素的正负性表示存在性 (或其他特殊意义).`}),`
`,n.jsx(t.h3,{id:`two-pointers`,children:`Two Pointers`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`可以在`,n.jsx(t.strong,{children:`有穷时间内`}),`判断是否存在`,n.jsx(t.strong,{children:`循环`}),`: 一个快指针, 一个慢指针, 当两者相遇时, 表示存在循环.`]}),`
`,n.jsxs(t.li,{children:[`Slide Window: `,n.jsx(t.code,{children:`window = [lo, hi]`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`float-pointer`,children:`Float Pointer`}),`
`,n.jsx(t.p,{children:`利用浮动指针解决相关问题:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`字符串比较`}),`
`,n.jsx(t.li,{children:`连续区间问题(尺取法)`}),`
`]}),`
`,n.jsx(t.h2,{id:`list`,children:`List`}),`
`,n.jsx(t.p,{children:`Slow and fast pointer:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Judge cycle.`}),`
`,n.jsx(t.li,{children:`Find middle node.`}),`
`]}),`
`,n.jsx(t.h2,{id:`stack`,children:`Stack`}),`
`,n.jsx(t.h3,{id:`单调栈`,children:`单调栈`}),`
`,n.jsx(t.p,{children:`寻找下一个更小/更大 (Smaller/Greater) 元素.`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greaterMap </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Map</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">num </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nums</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">num</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    greaterMap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stack</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pop</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">num</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  stack</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">push</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">num</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`map`,children:`Map`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`用于 Hash 化`}),`
`,n.jsx(t.li,{children:`用于将字符串转为数字`}),`
`,n.jsx(t.li,{children:`用于计数`}),`
`]}),`
`,n.jsx(t.h2,{id:`set`,children:`Set`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`用于去重与查重 (`,n.jsx(t.code,{children:`Duplicate Problem`}),`, e.g. LeetCode 217/219/220).`]}),`
`,n.jsx(t.li,{children:`用于集合运算题（交、并、差等）`}),`
`]}),`
`,n.jsx(t.h2,{id:`bitmap`,children:`BitMap`}),`
`,n.jsx(t.p,{children:`Bit presentation: 多用于状态枚举(1 bit 表示 1 个状态/开关), 表示状态集合.`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`可用于动态规划中压缩状态`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// empty set</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// just 1 bit on</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// n bit on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// include nth(i) bit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// insert nth(i) bit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; ~</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// remove nth(1) bit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// union</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// intersection</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; -</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// last 1 bit</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};