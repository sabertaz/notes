import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/alpha-svg-mask-CqMgf07J.webp`,i=`/notes/assets/luminance-svg-mask-CwsOr5qB.webp`,a=`/notes/assets/alpha-gradient-mask-CCDbrJu5.webp`,o=`/notes/assets/luminance-gradient-mask-Bq9MrY5k.webp`,s={title:`Mask`,tags:[`Web`,`CSS`,`Shape`,`Mask`]};function c(e){return t()?n.jsxs(n.Fragment,{children:["[`mask`](https://developer.mozilla.org/docs/Web/CSS/mask):\n\n- 元素应用 `mask` 属性遮罩效果后, 透明部分仍然可以响应点击事件.\n\n## Image [#image]\n\n[`mask-image`](https://developer.mozilla.org/docs/Web/CSS/mask-image):\n\n- `none`.\n- `<url>#`.\n- `<gradient>#`.\n- `<image()>`.\n- `<image-set()>`.\n- `<paint()>`.\n- `<element()>`.\n- `<cross-fade()>`.\n\n## Mode [#mode]\n\n[`mask-mode`](https://developer.mozilla.org/docs/Web/CSS/mask-mode):\n\n- `match-source`:\n  根据 `mask-image` 类型自动选择模式,\n  SVG `<mask>` 元素 (`url(#mask-id)`) 为 `luminance` 模式,\n  其余场景 (包括 `url('mask.svg')`) 为 `alpha` 模式.\n- `alpha`:\n  基于透明度进行遮罩,\n  `alpha(100%)` for show,\n  `transparent` for hidden.\n- `luminance`:\n  基于亮度进行遮罩,\n  `alpha(100%)` 且为亮色 for show,\n  `alpha(100%)` 且为暗色 for hidden,\n  `transparent` for hidden.\n\n[![Alpha SVG Mask](<",r.src??r,`>)](https://css-tricks.com/almanac/properties/m/mask-mode/#aa-alpha-masks)

[![Luminance SVG Mask](<`,i.src??i,`>)](https://css-tricks.com/almanac/properties/m/mask-mode/#aa-luminance-masks)

\`\`\`css
img.alpha-mask {
  mask-image: linear-gradient(black, transparent);
  mask-mode: alpha;
}
\`\`\`

[![Alpha Gradient Mask](<`,a.src??a,`>)](https://css-tricks.com/almanac/properties/m/mask-mode/#aa-alpha-masks)

[![Luminance Gradient Mask](<`,o.src??o,">)](https://css-tricks.com/almanac/properties/m/mask-mode/#aa-luminance-masks)\n\n## Type [#type]\n\n[`mask-type`](https://developer.mozilla.org/docs/Web/CSS/mask-type),\n用于设置 SVG `<mask>` 元素的遮罩模式:\n\n- `luminance`.\n- `mask`.\n\n## Repeat [#repeat]\n\n[`mask-repeat`](https://developer.mozilla.org/docs/Web/CSS/mask-repeat):\n\n| Single Value | Two Value Equivalent  |\n| ------------ | --------------------- |\n| `no-repeat`  | `no-repeat no-repeat` |\n| `repeat-x`   | `repeat no-repeat`    |\n| `repeat-y`   | `no-repeat repeat`    |\n| `repeat`     | `repeat repeat`       |\n| `space`      | `space space`         |\n| `round`      | `round round`         |\n\n## Position [#position]\n\n[`mask-position`](https://developer.mozilla.org/docs/Web/CSS/mask-position):\n\n```css\n.mask-position {\n  /* Keyword values */\n  mask-position: center;\n  mask-position: top right;\n  mask-position: bottom left;\n\n  /* <length-percentage> values */\n  mask-position: 25% 75%;\n  mask-position: 0 0;\n  mask-position: 10% 8em;\n}\n```\n\n## Clip [#clip]\n\n[`mask-clip`](https://developer.mozilla.org/docs/Web/CSS/mask-clip):\n\n- `border-box`.\n- `padding-box`.\n- `content-box`.\n- `margin-box`.\n- `fill-box`.\n- `stroke-box`.\n- `view-box`.\n- `no-clip`.\n\n## Origin [#origin]\n\n[`mask-origin`](https://developer.mozilla.org/docs/Web/CSS/mask-origin):\n\n- `border-box`.\n- `padding-box`.\n- `content-box`.\n- `margin-box`.\n- `fill-box`.\n- `stroke-box`.\n- `view-box`.\n\n## Size [#size]\n\n[`mask-size`](https://developer.mozilla.org/docs/Web/CSS/mask-size)\n\n- `auto{1,2}`.\n- `cover`.\n- `contain`.\n- `<length-percentage>{12}`.\n\n## Composite [#composite]\n\n[`mask-composite`](https://developer.mozilla.org/docs/Web/CSS/mask-composite):\n\n- `add`:\n  所有遮罩图片直接合成一个完整的遮罩.\n- `subtract`:\n  顶层遮罩图片中, 与底层遮罩图片重合的区域不显示遮罩.\n- `intersect`:\n  顶层遮罩图片中, 与底层遮罩图片重合的区域才显示遮罩.\n- `exclude`:\n  遮罩图片重合的区域被当作透明区域 (`transparent`),\n  其余区域直接合成一个完整的遮罩 (`add`).\n- `mask-image` 中语法越靠后的遮罩图片层叠等级越低.\n\n```css\n.masked {\n  width: 100px;\n  height: 100px;\n  background-color: #8cffa0;\n  mask-image:\n    url('https://mdn.mozillademos.org/files/12668/MDN.svg'), url('https://mdn.mozillademos.org/files/12676/star.svg');\n  mask-size: 100% 100%;\n  mask-composite: add;\n}\n```\n"]}):null}var l=e=>[{content:"`mask`:"},{content:"元素应用 `mask` 属性遮罩效果后, 透明部分仍然可以响应点击事件."},{content:`Image`,id:`image`},{content:"`mask-image`:"},{content:"`none`."},{content:"`<url>#`."},{content:"`<gradient>#`."},{content:"`<image()>`."},{content:"`<image-set()>`."},{content:"`<paint()>`."},{content:"`<element()>`."},{content:"`<cross-fade()>`."},{content:`Mode`,id:`mode`},{content:"`mask-mode`:"},{content:"`match-source`:\n根据 `mask-image` 类型自动选择模式,\nSVG `<mask>` 元素 (`url(#mask-id)`) 为 `luminance` 模式,\n其余场景 (包括 `url('mask.svg')`) 为 `alpha` 模式."},{content:"`alpha`:\n基于透明度进行遮罩,\n`alpha(100%)` for show,\n`transparent` for hidden."},{content:"`luminance`:\n基于亮度进行遮罩,\n`alpha(100%)` 且为亮色 for show,\n`alpha(100%)` 且为暗色 for hidden,\n`transparent` for hidden."},{content:`Type`,id:`type`},{content:"`mask-type`,\n用于设置 SVG `<mask>` 元素的遮罩模式:"},{content:"`luminance`."},{content:"`mask`."},{content:`Repeat`,id:`repeat`},{content:"`mask-repeat`:"},{content:"| Single Value | Two Value Equivalent  |\n| ------------ | --------------------- |\n| `no-repeat`  | `no-repeat no-repeat` |",table:`table-0`},{content:"| Single Value | Two Value Equivalent |\n| ------------ | -------------------- |\n| `repeat-x`   | `repeat no-repeat`   |",table:`table-0`},{content:"| Single Value | Two Value Equivalent |\n| ------------ | -------------------- |\n| `repeat-y`   | `no-repeat repeat`   |",table:`table-0`},{content:"| Single Value | Two Value Equivalent |\n| ------------ | -------------------- |\n| `repeat`     | `repeat repeat`      |",table:`table-0`},{content:"| Single Value | Two Value Equivalent |\n| ------------ | -------------------- |\n| `space`      | `space space`        |",table:`table-0`},{content:"| Single Value | Two Value Equivalent |\n| ------------ | -------------------- |\n| `round`      | `round round`        |",table:`table-0`},{content:`Position`,id:`position`},{content:"`mask-position`:"},{content:`Clip`,id:`clip`},{content:"`mask-clip`:"},{content:"`border-box`."},{content:"`padding-box`."},{content:"`content-box`."},{content:"`margin-box`."},{content:"`fill-box`."},{content:"`stroke-box`."},{content:"`view-box`."},{content:"`no-clip`."},{content:`Origin`,id:`origin`},{content:"`mask-origin`:"},{content:"`border-box`."},{content:"`padding-box`."},{content:"`content-box`."},{content:"`margin-box`."},{content:"`fill-box`."},{content:"`stroke-box`."},{content:"`view-box`."},{content:`Size`,id:`size`},{content:"`mask-size`"},{content:"`auto{1,2}`."},{content:"`cover`."},{content:"`contain`."},{content:"`<length-percentage>{12}`."},{content:`Composite`,id:`composite`},{content:"`mask-composite`:"},{content:"`add`:\n所有遮罩图片直接合成一个完整的遮罩."},{content:"`subtract`:\n顶层遮罩图片中, 与底层遮罩图片重合的区域不显示遮罩."},{content:"`intersect`:\n顶层遮罩图片中, 与底层遮罩图片重合的区域才显示遮罩."},{content:"`exclude`:\n遮罩图片重合的区域被当作透明区域 (`transparent`),\n其余区域直接合成一个完整的遮罩 (`add`)."},{content:"`mask-image` 中语法越靠后的遮罩图片层叠等级越低."}],u=e=>[{depth:2,url:`#image`,title:n.jsx(n.Fragment,{children:`Image`})},{depth:2,url:`#mode`,title:n.jsx(n.Fragment,{children:`Mode`})},{depth:2,url:`#type`,title:n.jsx(n.Fragment,{children:`Type`})},{depth:2,url:`#repeat`,title:n.jsx(n.Fragment,{children:`Repeat`})},{depth:2,url:`#position`,title:n.jsx(n.Fragment,{children:`Position`})},{depth:2,url:`#clip`,title:n.jsx(n.Fragment,{children:`Clip`})},{depth:2,url:`#origin`,title:n.jsx(n.Fragment,{children:`Origin`})},{depth:2,url:`#size`,title:n.jsx(n.Fragment,{children:`Size`})},{depth:2,url:`#composite`,title:n.jsx(n.Fragment,{children:`Composite`})}];function d(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask`,children:n.jsx(t.code,{children:`mask`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`元素应用 `,n.jsx(t.code,{children:`mask`}),` 属性遮罩效果后, 透明部分仍然可以响应点击事件.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`image`,children:`Image`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-image`,children:n.jsx(t.code,{children:`mask-image`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`none`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<url>#`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<gradient>#`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<image()>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<image-set()>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<paint()>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<element()>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<cross-fade()>`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`mode`,children:`Mode`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-mode`,children:n.jsx(t.code,{children:`mask-mode`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`match-source`}),`:
根据 `,n.jsx(t.code,{children:`mask-image`}),` 类型自动选择模式,
SVG `,n.jsx(t.code,{children:`<mask>`}),` 元素 (`,n.jsx(t.code,{children:`url(#mask-id)`}),`) 为 `,n.jsx(t.code,{children:`luminance`}),` 模式,
其余场景 (包括 `,n.jsx(t.code,{children:`url('mask.svg')`}),`) 为 `,n.jsx(t.code,{children:`alpha`}),` 模式.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`alpha`}),`:
基于透明度进行遮罩,
`,n.jsx(t.code,{children:`alpha(100%)`}),` for show,
`,n.jsx(t.code,{children:`transparent`}),` for hidden.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`luminance`}),`:
基于亮度进行遮罩,
`,n.jsx(t.code,{children:`alpha(100%)`}),` 且为亮色 for show,
`,n.jsx(t.code,{children:`alpha(100%)`}),` 且为暗色 for hidden,
`,n.jsx(t.code,{children:`transparent`}),` for hidden.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://css-tricks.com/almanac/properties/m/mask-mode/#aa-alpha-masks`,children:n.jsx(t.img,{alt:`Alpha SVG Mask`,src:r})})}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://css-tricks.com/almanac/properties/m/mask-mode/#aa-luminance-masks`,children:n.jsx(t.img,{alt:`Luminance SVG Mask`,src:i})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.alpha-mask </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-mode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">alpha</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://css-tricks.com/almanac/properties/m/mask-mode/#aa-alpha-masks`,children:n.jsx(t.img,{alt:`Alpha Gradient Mask`,src:a})})}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://css-tricks.com/almanac/properties/m/mask-mode/#aa-luminance-masks`,children:n.jsx(t.img,{alt:`Luminance Gradient Mask`,src:o})})}),`
`,n.jsx(t.h2,{id:`type`,children:`Type`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-type`,children:n.jsx(t.code,{children:`mask-type`})}),`,
用于设置 SVG `,n.jsx(t.code,{children:`<mask>`}),` 元素的遮罩模式:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`luminance`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`mask`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`repeat`,children:`Repeat`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-repeat`,children:n.jsx(t.code,{children:`mask-repeat`})}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Single Value`}),n.jsx(t.th,{children:`Two Value Equivalent`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`no-repeat`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`no-repeat no-repeat`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`repeat-x`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`repeat no-repeat`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`repeat-y`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`no-repeat repeat`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`repeat`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`repeat repeat`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`space`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`space space`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`round`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`round round`})})]})]})]}),`
`,n.jsx(t.h2,{id:`position`,children:`Position`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-position`,children:n.jsx(t.code,{children:`mask-position`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.mask-position </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Keyword values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">center</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">top right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bottom left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* &lt;length-percentage&gt; values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">25% 75%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10% 8em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`clip`,children:`Clip`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-clip`,children:n.jsx(t.code,{children:`mask-clip`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`content-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`margin-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fill-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stroke-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`view-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`no-clip`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`origin`,children:`Origin`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-origin`,children:n.jsx(t.code,{children:`mask-origin`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`content-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`margin-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fill-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stroke-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`view-box`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`size`,children:`Size`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-size`,children:n.jsx(t.code,{children:`mask-size`})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto{1,2}`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cover`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`contain`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<length-percentage>{12}`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`composite`,children:`Composite`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/mask-composite`,children:n.jsx(t.code,{children:`mask-composite`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`add`}),`:
所有遮罩图片直接合成一个完整的遮罩.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`subtract`}),`:
顶层遮罩图片中, 与底层遮罩图片重合的区域不显示遮罩.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`intersect`}),`:
顶层遮罩图片中, 与底层遮罩图片重合的区域才显示遮罩.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`exclude`}),`:
遮罩图片重合的区域被当作透明区域 (`,n.jsx(t.code,{children:`transparent`}),`),
其余区域直接合成一个完整的遮罩 (`,n.jsx(t.code,{children:`add`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`mask-image`}),` 中语法越靠后的遮罩图片层叠等级越低.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.masked </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#8cffa0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://mdn.mozillademos.org/files/12668/MDN.svg&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;https://mdn.mozillademos.org/files/12676/star.svg&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% 100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  mask-composite</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">add</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function f(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(d,{...e})}):d(e)}var p=new Date(1798796683e3);export{c as _markdown,f as default,s as frontmatter,p as lastModified,l as structuredData,u as toc};