import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/float-layout-B_aTjzYD.png`,i=`/notes/assets/float-element-CC_UKQni.png`,a=`/notes/assets/float-clear-fix-C3sTJmQY.png`,o={title:`Float`,tags:[`Web`,`CSS`,`Layout`,`Float`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`## Element [#element]

- 包裹性:
  - 宽度受子元素影响.
  - 宽度受 containing block 影响.
- 块状化并格式化上下文.
- 没有任何 \`margin\` 合并.
- 破坏文档流: 父级高度塌陷.
- 浮动元素的浮动参考 (\`float reference\`) 是行框盒子:
  - 浮动元素在[当前行框盒子内定位](https://meowni.ca/posts/float-layout).
  - \`float: left\` box is positioned at begin of line box.
  - \`float: right\` box is positioned at end of line box.
  - Non-floaty flow (text) is laid out along edges of floating boxes.
- 浮动元素与行框盒子不可重叠:
  行框盒子会缩短以容纳浮动盒子, 会形成文字环绕效果.

[![Float Layout](<`,r.src??r,`>)](https://meowni.ca/posts/float-layout)

浮动元素与 BFC 一起布局时,
BFC 会收缩以容纳浮动盒子,
此时会忽略自己的边界必须接触包含块边界的规则.
可用此特性创建[自适应布局](./column.md):

[![Float Element](<`,i.src??i,">)](https://developer.mozilla.org/docs/Web/CSS/CSS_Flow_Layout/Intro_to_formatting_contexts)\n\n## Block Formatting Context [#block-formatting-context]\n\n`float` make element specified value of `display`:\n\n- `inline-table` computed to `table`.\n- `inline-flex` computed to `flex`.\n- `inline-grid` computed to `grid`.\n- `inline`/`inline-block`/`table-*` computed to `block`.\n\n## Fixed Parent [#fixed-parent]\n\nFloating won't work inside `fixed` or `absolute` `div` unless specify width:\n\n```css\n.parent {\n  position: fixed;\n  top: 5px;\n  left: 0;\n  width: 100%;\n}\n```\n\n## Clear Fix [#clear-fix]\n\n为父容器 (`.row`) 添加 `.clearfix`:\n\n- [`clear`](https://developer.mozilla.org/docs/Web/CSS/clear)\n  只能作用于 block level element:\n  `::before`/`::after` 默认为 inline level element,\n  `display: table` 将 `::before`/`::after` 转换为 block level element.\n- [`clear: both`](https://css-tricks.com/snippets/css/clear-fix)\n  本质是让自身不和浮动元素在同一行排列,\n  并没有真正意义上地清除浮动元素的 `float` (仍然脱离文档流):\n  `::after` 伪元素不与浮动元素在同一行,\n  其形成的盒子自然而然地撑起了父容器的高度,\n  使得**因浮动元素脱离文档流而塌陷**的父容器恢复正常高度.\n\n```css\n.clearfix::before,\n.clearfix::after {\n  display: table;\n  content: '';\n}\n\n.clearfix::after {\n  clear: both;\n}\n\n.clearfix {\n  *zoom: 1; /* display: inline-block BFC creation for IE7 */\n}\n```\n\n![Float Clear Fix](<",a.src??a,`> "Float Clear Fix")
`]}):null}var c=e=>[{content:`Element`,id:`element`},{content:`包裹性:`},{content:`宽度受子元素影响.`},{content:`宽度受 containing block 影响.`},{content:`块状化并格式化上下文.`},{content:"没有任何 `margin` 合并."},{content:`破坏文档流: 父级高度塌陷.`},{content:"浮动元素的浮动参考 (`float reference`) 是行框盒子:"},{content:`浮动元素在当前行框盒子内定位.`},{content:"`float: left` box is positioned at begin of line box."},{content:"`float: right` box is positioned at end of line box."},{content:`Non-floaty flow (text) is laid out along edges of floating boxes.`},{content:`浮动元素与行框盒子不可重叠:
行框盒子会缩短以容纳浮动盒子, 会形成文字环绕效果.`},{content:`浮动元素与 BFC 一起布局时,
BFC 会收缩以容纳浮动盒子,
此时会忽略自己的边界必须接触包含块边界的规则.
可用此特性创建自适应布局:`},{content:`Block Formatting Context`,id:`block-formatting-context`},{content:"`float` make element specified value of `display`:"},{content:"`inline-table` computed to `table`."},{content:"`inline-flex` computed to `flex`."},{content:"`inline-grid` computed to `grid`."},{content:"`inline`/`inline-block`/`table-*` computed to `block`."},{content:`Fixed Parent`,id:`fixed-parent`},{content:"Floating won't work inside `fixed` or `absolute` `div` unless specify width:"},{content:`Clear Fix`,id:`clear-fix`},{content:"为父容器 (`.row`) 添加 `.clearfix`:"},{content:"`clear`\n只能作用于 block level element:\n`::before`/`::after` 默认为 inline level element,\n`display: table` 将 `::before`/`::after` 转换为 block level element."},{content:"`clear: both`\n本质是让自身不和浮动元素在同一行排列,\n并没有真正意义上地清除浮动元素的 `float` (仍然脱离文档流):\n`::after` 伪元素不与浮动元素在同一行,\n其形成的盒子自然而然地撑起了父容器的高度,\n使得**因浮动元素脱离文档流而塌陷**的父容器恢复正常高度."}],l=e=>[{depth:2,url:`#element`,title:n.jsx(n.Fragment,{children:`Element`})},{depth:2,url:`#block-formatting-context`,title:n.jsx(n.Fragment,{children:`Block Formatting Context`})},{depth:2,url:`#fixed-parent`,title:n.jsx(n.Fragment,{children:`Fixed Parent`})},{depth:2,url:`#clear-fix`,title:n.jsx(n.Fragment,{children:`Clear Fix`})}];function u(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`element`,children:`Element`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`包裹性:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`宽度受子元素影响.`}),`
`,n.jsx(t.li,{children:`宽度受 containing block 影响.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`块状化并格式化上下文.`}),`
`,n.jsxs(t.li,{children:[`没有任何 `,n.jsx(t.code,{children:`margin`}),` 合并.`]}),`
`,n.jsx(t.li,{children:`破坏文档流: 父级高度塌陷.`}),`
`,n.jsxs(t.li,{children:[`浮动元素的浮动参考 (`,n.jsx(t.code,{children:`float reference`}),`) 是行框盒子:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`浮动元素在`,n.jsx(t.a,{href:`https://meowni.ca/posts/float-layout`,children:`当前行框盒子内定位`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float: left`}),` box is positioned at begin of line box.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float: right`}),` box is positioned at end of line box.`]}),`
`,n.jsx(t.li,{children:`Non-floaty flow (text) is laid out along edges of floating boxes.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`浮动元素与行框盒子不可重叠:
行框盒子会缩短以容纳浮动盒子, 会形成文字环绕效果.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://meowni.ca/posts/float-layout`,children:n.jsx(t.img,{alt:`Float Layout`,src:r})})}),`
`,n.jsxs(t.p,{children:[`浮动元素与 BFC 一起布局时,
BFC 会收缩以容纳浮动盒子,
此时会忽略自己的边界必须接触包含块边界的规则.
可用此特性创建`,n.jsx(t.a,{href:`/web/css/column`,children:`自适应布局`}),`:`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Flow_Layout/Intro_to_formatting_contexts`,children:n.jsx(t.img,{alt:`Float Element`,src:i})})}),`
`,n.jsx(t.h2,{id:`block-formatting-context`,children:`Block Formatting Context`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`float`}),` make element specified value of `,n.jsx(t.code,{children:`display`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-table`}),` computed to `,n.jsx(t.code,{children:`table`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-flex`}),` computed to `,n.jsx(t.code,{children:`flex`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-grid`}),` computed to `,n.jsx(t.code,{children:`grid`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline`}),`/`,n.jsx(t.code,{children:`inline-block`}),`/`,n.jsx(t.code,{children:`table-*`}),` computed to `,n.jsx(t.code,{children:`block`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`fixed-parent`,children:`Fixed Parent`}),`
`,n.jsxs(t.p,{children:[`Floating won't work inside `,n.jsx(t.code,{children:`fixed`}),` or `,n.jsx(t.code,{children:`absolute`}),` `,n.jsx(t.code,{children:`div`}),` unless specify width:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.parent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fixed</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`clear-fix`,children:`Clear Fix`}),`
`,n.jsxs(t.p,{children:[`为父容器 (`,n.jsx(t.code,{children:`.row`}),`) 添加 `,n.jsx(t.code,{children:`.clearfix`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/clear`,children:n.jsx(t.code,{children:`clear`})}),`
只能作用于 block level element:
`,n.jsx(t.code,{children:`::before`}),`/`,n.jsx(t.code,{children:`::after`}),` 默认为 inline level element,
`,n.jsx(t.code,{children:`display: table`}),` 将 `,n.jsx(t.code,{children:`::before`}),`/`,n.jsx(t.code,{children:`::after`}),` 转换为 block level element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://css-tricks.com/snippets/css/clear-fix`,children:n.jsx(t.code,{children:`clear: both`})}),`
本质是让自身不和浮动元素在同一行排列,
并没有真正意义上地清除浮动元素的 `,n.jsx(t.code,{children:`float`}),` (仍然脱离文档流):
`,n.jsx(t.code,{children:`::after`}),` 伪元素不与浮动元素在同一行,
其形成的盒子自然而然地撑起了父容器的高度,
使得`,n.jsx(t.strong,{children:`因浮动元素脱离文档流而塌陷`}),`的父容器恢复正常高度.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.clearfix</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.clearfix</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">table</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.clearfix</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clear</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">both</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.clearfix </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">zoom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* display: inline-block BFC creation for IE7 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Float Clear Fix`,src:a,title:`Float Clear Fix`})})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}var f=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,f as lastModified,c as structuredData,l as toc};