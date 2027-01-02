import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Inline Element`,tags:[`Web`,`CSS`,`Layout`,`Inline`]};function i(e){return t()?"## Height [#height]\n\n- 内联元素默认的高度完全受 `font-size` 大小控制.\n- 内联元素没有可视宽度和可视高度 (`clientHeight`/`clientWidth` always `0`),\n  垂直方向的行为表现完全受 `line-height` 和 `vertical-align` 的影响.\n\n## Baseline [#baseline]\n\n### Inline Block [#inline-block]\n\n`inline-block` element:\n\n- 内部没有内联元素, 或者 `overflow` not visible:\n  其基线为 `margin` 底边缘.\n- 内部存在内联元素:\n  其基线为最后一行内联元素的基线.\n\n### Vertical Align [#vertical-align]\n\nInline element 与父元素下边缘存在空隙,\n原因在于文字排版的基线 (`baseline`) 对齐机制:\n\n- 在标准模式中,\n  `Inline Formatting Context` 总是会包含类似字母 'g'/'f' 尾巴伸出部分空间 (针对下行字母).\n- `<img>`/`<a>` inline element 与父元素底部若干像素间隙,\n  实际上是此种情况下的**字母尾巴**预留机制:\n  行框盒子存在幽灵空白节点, 默认基于 `baseline` 对齐 (小写字母 `x` 底部).\n\n清除间隙的方法:\n\n- 清除 `Strut` 高度:\n  父元素 `font-size: 0` / `line-height: 0`,\n  设置 `Inline Formatting Context` 高度为 `0`.\n- 改变对齐方式:\n  子元素 `vertical-align` 设置为 `top`/`middle`/`bottom`.\n- 清除 `Strut` 节点:\n  子元素 `display` 设置为 `inline-block`/`block`,\n  创建 `Block Formatting Context`,\n  直接清除幽灵空白节点.\n\n可以用以上方法解决 `<img>` image 5px problem 或相似问题.\n\n## Margin [#margin]\n\n非主动触发位移的内联元素是不会位移至计算容器外部,\n内联元素 `margin-top` 设置过大时 `margin-top` 会直接失效,\n内联元素依然会处于基线对齐位置.\n\n## Padding [#padding]\n\n可以在不影响当前布局的情况下,\n通过增加垂直方向的 `padding`,\n增加链接 (`inline`) 或按钮 (`inline-block`) 的点击区域大小:\n\n```css\narticle a {\n  padding: 0.25rem 0;\n}\n```\n":null}var a=e=>[{content:`Height`,id:`height`},{content:"内联元素默认的高度完全受 `font-size` 大小控制."},{content:"内联元素没有可视宽度和可视高度 (`clientHeight`/`clientWidth` always `0`),\n垂直方向的行为表现完全受 `line-height` 和 `vertical-align` 的影响."},{content:`Baseline`,id:`baseline`},{content:`Inline Block`,id:`inline-block`},{content:"`inline-block` element:"},{content:"内部没有内联元素, 或者 `overflow` not visible:\n其基线为 `margin` 底边缘."},{content:`内部存在内联元素:
其基线为最后一行内联元素的基线.`},{content:`Vertical Align`,id:`vertical-align`},{content:"Inline element 与父元素下边缘存在空隙,\n原因在于文字排版的基线 (`baseline`) 对齐机制:"},{content:"在标准模式中,\n`Inline Formatting Context` 总是会包含类似字母 'g'/'f' 尾巴伸出部分空间 (针对下行字母)."},{content:"`<img>`/`<a>` inline element 与父元素底部若干像素间隙,\n实际上是此种情况下的**字母尾巴**预留机制:\n行框盒子存在幽灵空白节点, 默认基于 `baseline` 对齐 (小写字母 `x` 底部)."},{content:`清除间隙的方法:`},{content:"清除 `Strut` 高度:\n父元素 `font-size: 0` / `line-height: 0`,\n设置 `Inline Formatting Context` 高度为 `0`."},{content:"改变对齐方式:\n子元素 `vertical-align` 设置为 `top`/`middle`/`bottom`."},{content:"清除 `Strut` 节点:\n子元素 `display` 设置为 `inline-block`/`block`,\n创建 `Block Formatting Context`,\n直接清除幽灵空白节点."},{content:"可以用以上方法解决 `<img>` image 5px problem 或相似问题."},{content:`Margin`,id:`margin`},{content:"非主动触发位移的内联元素是不会位移至计算容器外部,\n内联元素 `margin-top` 设置过大时 `margin-top` 会直接失效,\n内联元素依然会处于基线对齐位置."},{content:`Padding`,id:`padding`},{content:"可以在不影响当前布局的情况下,\n通过增加垂直方向的 `padding`,\n增加链接 (`inline`) 或按钮 (`inline-block`) 的点击区域大小:"}],o=e=>[{depth:2,url:`#height`,title:n.jsx(n.Fragment,{children:`Height`})},{depth:2,url:`#baseline`,title:n.jsx(n.Fragment,{children:`Baseline`})},{depth:3,url:`#inline-block`,title:n.jsx(n.Fragment,{children:`Inline Block`})},{depth:3,url:`#vertical-align`,title:n.jsx(n.Fragment,{children:`Vertical Align`})},{depth:2,url:`#margin`,title:n.jsx(n.Fragment,{children:`Margin`})},{depth:2,url:`#padding`,title:n.jsx(n.Fragment,{children:`Padding`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`height`,children:`Height`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`内联元素默认的高度完全受 `,n.jsx(t.code,{children:`font-size`}),` 大小控制.`]}),`
`,n.jsxs(t.li,{children:[`内联元素没有可视宽度和可视高度 (`,n.jsx(t.code,{children:`clientHeight`}),`/`,n.jsx(t.code,{children:`clientWidth`}),` always `,n.jsx(t.code,{children:`0`}),`),
垂直方向的行为表现完全受 `,n.jsx(t.code,{children:`line-height`}),` 和 `,n.jsx(t.code,{children:`vertical-align`}),` 的影响.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`baseline`,children:`Baseline`}),`
`,n.jsx(t.h3,{id:`inline-block`,children:`Inline Block`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`inline-block`}),` element:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`内部没有内联元素, 或者 `,n.jsx(t.code,{children:`overflow`}),` not visible:
其基线为 `,n.jsx(t.code,{children:`margin`}),` 底边缘.`]}),`
`,n.jsx(t.li,{children:`内部存在内联元素:
其基线为最后一行内联元素的基线.`}),`
`]}),`
`,n.jsx(t.h3,{id:`vertical-align`,children:`Vertical Align`}),`
`,n.jsxs(t.p,{children:[`Inline element 与父元素下边缘存在空隙,
原因在于文字排版的基线 (`,n.jsx(t.code,{children:`baseline`}),`) 对齐机制:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`在标准模式中,
`,n.jsx(t.code,{children:`Inline Formatting Context`}),` 总是会包含类似字母 'g'/'f' 尾巴伸出部分空间 (针对下行字母).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img>`}),`/`,n.jsx(t.code,{children:`<a>`}),` inline element 与父元素底部若干像素间隙,
实际上是此种情况下的`,n.jsx(t.strong,{children:`字母尾巴`}),`预留机制:
行框盒子存在幽灵空白节点, 默认基于 `,n.jsx(t.code,{children:`baseline`}),` 对齐 (小写字母 `,n.jsx(t.code,{children:`x`}),` 底部).`]}),`
`]}),`
`,n.jsx(t.p,{children:`清除间隙的方法:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`清除 `,n.jsx(t.code,{children:`Strut`}),` 高度:
父元素 `,n.jsx(t.code,{children:`font-size: 0`}),` / `,n.jsx(t.code,{children:`line-height: 0`}),`,
设置 `,n.jsx(t.code,{children:`Inline Formatting Context`}),` 高度为 `,n.jsx(t.code,{children:`0`}),`.`]}),`
`,n.jsxs(t.li,{children:[`改变对齐方式:
子元素 `,n.jsx(t.code,{children:`vertical-align`}),` 设置为 `,n.jsx(t.code,{children:`top`}),`/`,n.jsx(t.code,{children:`middle`}),`/`,n.jsx(t.code,{children:`bottom`}),`.`]}),`
`,n.jsxs(t.li,{children:[`清除 `,n.jsx(t.code,{children:`Strut`}),` 节点:
子元素 `,n.jsx(t.code,{children:`display`}),` 设置为 `,n.jsx(t.code,{children:`inline-block`}),`/`,n.jsx(t.code,{children:`block`}),`,
创建 `,n.jsx(t.code,{children:`Block Formatting Context`}),`,
直接清除幽灵空白节点.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`可以用以上方法解决 `,n.jsx(t.code,{children:`<img>`}),` image 5px problem 或相似问题.`]}),`
`,n.jsx(t.h2,{id:`margin`,children:`Margin`}),`
`,n.jsxs(t.p,{children:[`非主动触发位移的内联元素是不会位移至计算容器外部,
内联元素 `,n.jsx(t.code,{children:`margin-top`}),` 设置过大时 `,n.jsx(t.code,{children:`margin-top`}),` 会直接失效,
内联元素依然会处于基线对齐位置.`]}),`
`,n.jsx(t.h2,{id:`padding`,children:`Padding`}),`
`,n.jsxs(t.p,{children:[`可以在不影响当前布局的情况下,
通过增加垂直方向的 `,n.jsx(t.code,{children:`padding`}),`,
增加链接 (`,n.jsx(t.code,{children:`inline`}),`) 或按钮 (`,n.jsx(t.code,{children:`inline-block`}),`) 的点击区域大小:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">article a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.25rem 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};