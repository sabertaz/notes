import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/border-radius-CplrsCzR.png`,i={title:`Border`,tags:[`Web`,`CSS`,`Border`,`Outline`]};function a(e){return t()?n.jsxs(n.Fragment,{children:["## Radius [#radius]\n\n[`border-radius`](https://developer.mozilla.org/docs/Web/CSS/border-radius):\n\n- 不支持负值.\n- 圆角以外的区域不可点击, 无法响应 `click` 事件.\n- 没有继承性:\n  因此父元素设置 `border-radius`, 子元素依然是直角效果.\n  可以给父元素设置 `overflow:hidden` 让子元素视觉上表现为圆角.\n- 支持 `border-collapse` 设置为 `separate` 的\n  `table`/`inline-table`/`table-cell` 元素.\n- 每角都支持单独设置 `水平半径` `/` `垂直半径`:\n  `<length-percentage>{1, 4} [/ <length-percentage>{1,4}]?`.\n\n```css\n.box {\n  /* 左上 右上+左下 右下 / 左上 右上+左下 右下 */\n  border-radius: 10px 5px 2em / 20px 25px 30%;\n\n  /* 左上+右下 右上+左下 / 左上 右上 右下 左下 */\n  border-radius: 10px 5% / 20px 25em 30px 35em;\n\n  /* 水平半径 垂直半径 */\n  border-top-left-radius: 30px 50%;\n\n  /* 水平半径 垂直半径 */\n  border-bottom-left-radius: 20% 15px;\n}\n```\n\n![Border Radius](<",r.src??r,`> "Border Radius")

[圆角曲线重叠时](http://w3.org/TR/css3-background/#corner-overlap),
所有圆角半径都缩小至 $f$ 倍:

$$
f =
\\min\\left(
  \\frac{\\text{Length}_{\\text{horizontal}}}{\\sum^{\\text{horizontal}}_{\\text{radius}}},
  \\frac{\\text{Length}_{\\text{vertical}}}{\\sum^{\\text{vertical}}_{\\text{radius}}}
\\right)
$$

\`\`\`css
.w-150px-h-100px {
  /* f = min(0.50, 0.50) = 0.50 */
  border-radius: 100%;
  border-radius: 75px / 50px;

  /* f = min(0.50, 0.33) = 0.33 */
  border-radius: 150px;
  border-radius: 50px;
}
\`\`\`

## Color [#color]

### Alpha [#alpha]

半透明边框:

\`\`\`css
.box {
  background: white;
  background-clip: padding-box;
  border: 10px solid hsl(0deg 0% 100% / 50%);
}
\`\`\`

### Transparent [#transparent]

利用透明边框扩大元素点击区域,
并利用 \`background-clip: padding-box\` 隐藏边框:

\`\`\`css
.icon-clear {
  width: 16px;
  height: 16px;
  background-clip: padding-box;
  border: 11px solid transparent;
}
\`\`\`

## Style [#style]

利用 \`solid\` border 模拟链接下划线:

\`\`\`css
.link {
  padding-bottom: 5px;
  text-decoration: none;
  border-bottom: 1px solid;
}
\`\`\`

## Image [#image]

[\`border-image\`](https://developer.mozilla.org/docs/Web/CSS/border-image):

- 以九宫格为基本模式, \`content-box\` 为九宫格中间格子.
- 可以结合 \`clip-path\` 裁剪边框.
- 可用于实现自定义边框: 渐变边框, 条纹边框, 虚线边框.
- \`<'border-image-source'>\`
  || \`<'border-image-slice'> / <'border-image- width'> / <'border-image-outset'>\`
  || \`<'border-image-repeat'>\`.

\`\`\`css
.box {
  border-image: url('./grid-nine.svg') 54 33.33% 33.33% 54 / 10px 20px 30px 1 / 1 30px 20px 10px round space;
}
\`\`\`

\`\`\`css
.border-linear-gradient {
  border-style: solid;
  border-image: linear-gradient(deepskyblue, deeppink) 20 / 10px;
  clip-path: inset(0 round 10px);
}

.border-radial-gradient {
  border-style: solid;
  border-image: radial-gradient(deepskyblue, deeppink) 20 / 10px;
  clip-path: inset(0 round 10px);
}

.border-stripe {
  border: 12px solid;
  border-image: repeating-linear-gradient(-45deg, red, red 5px, transparent 5px, transparent 10px) 12;
}

.border-dashed {
  border: 1px dashed deepskyblue;
  border-image: repeating-linear-gradient(135deg, deepskyblue, deepskyblue 5px, transparent 5px, transparent 10px) 1;
}
\`\`\`

## Collapse [#collapse]

\`\`\`css
table,
tr,
td {
  border: 1px solid #666;
}

table {
  border-collapse: collapse;
}
\`\`\`

## Multiple [#multiple]

[Multiple border](https://css-tricks.com/animating-border):

- \`border\`.
- \`outline\`.
- \`background\` gradient:
  - \`linear-gradient\` [border](https://codepen.io/Chokcoco/pen/YzGdEMZ).
  - \`conic-gradient\` [border](https://codepen.io/Chokcoco/pen/dypaobm).
- \`box-shadow\`.
- \`clip-path\`.
- Pseudo element.
- SVG [\`stroke-dasharray\`](https://codepen.io/Chokcoco/pen/gOOKYmV).

## Outline [#outline]

[\`outline\`](https://developer.mozilla.org/docs/Web/CSS/outline):

- \`initial\` value: \`medium none currentcolor\`.
- \`outline\` do not take up space,
  it overlap margins and surrounding elements.
- \`outline\` do not change element \`size\` and \`position\`.
- \`outline\` is same on all sides.

\`\`\`css
.input {
  outline: none;
}

.input:focus {
  border-color: var(--highlight);
}

.button:focus-visible {
  outline: 1px solid #000;
  outline-offset: 3px;
}

.button:focus:not(:focus-visible) {
  outline: none;
}

.image:active {
  outline: 50px solid rgb(0 0 0 / 10%);
  outline-offset: -50px;
}
\`\`\`

## Box Decoration Break [#box-decoration-break]

[\`box-decoration-break\`](https://developer.mozilla.org/docs/Web/CSS/box-decoration-break):

- Control \`background\`/\`border\`/\`border-image\`/\`box-shadow\`/\`clip-path\`/\`margin\`/\`padding\`
  styles when lines break.
- \`slice\`: initial value, 断开部分样式直接切割.
- \`clone\`: 断开部分样式独立渲染.
`]}):null}var o=e=>[{content:`Radius`,id:`radius`},{content:"`border-radius`:"},{content:`不支持负值.`},{content:"圆角以外的区域不可点击, 无法响应 `click` 事件."},{content:"没有继承性:\n因此父元素设置 `border-radius`, 子元素依然是直角效果.\n可以给父元素设置 `overflow:hidden` 让子元素视觉上表现为圆角."},{content:"支持 `border-collapse` 设置为 `separate` 的\n`table`/`inline-table`/`table-cell` 元素."},{content:"每角都支持单独设置 `水平半径` `/` `垂直半径`:\n`<length-percentage>{1, 4} [/ <length-percentage>{1,4}]?`."},{content:`圆角曲线重叠时,
所有圆角半径都缩小至 $f$ 倍:`},{content:`Color`,id:`color`},{content:`Alpha`,id:`alpha`},{content:`半透明边框:`},{content:`Transparent`,id:`transparent`},{content:"利用透明边框扩大元素点击区域,\n并利用 `background-clip: padding-box` 隐藏边框:"},{content:`Style`,id:`style`},{content:"利用 `solid` border 模拟链接下划线:"},{content:`Image`,id:`image`},{content:"`border-image`:"},{content:"以九宫格为基本模式, `content-box` 为九宫格中间格子."},{content:"可以结合 `clip-path` 裁剪边框."},{content:`可用于实现自定义边框: 渐变边框, 条纹边框, 虚线边框.`},{content:"`<'border-image-source'>`\n|| `<'border-image-slice'> / <'border-image- width'> / <'border-image-outset'>`\n|| `<'border-image-repeat'>`."},{content:`Collapse`,id:`collapse`},{content:`Multiple`,id:`multiple`},{content:`Multiple border:`},{content:"`border`."},{content:"`outline`."},{content:"`background` gradient:"},{content:"`linear-gradient` border."},{content:"`conic-gradient` border."},{content:"`box-shadow`."},{content:"`clip-path`."},{content:`Pseudo element.`},{content:"SVG `stroke-dasharray`."},{content:`Outline`,id:`outline`},{content:"`outline`:"},{content:"`initial` value: `medium none currentcolor`."},{content:"`outline` do not take up space,\nit overlap margins and surrounding elements."},{content:"`outline` do not change element `size` and `position`."},{content:"`outline` is same on all sides."},{content:`Box Decoration Break`,id:`box-decoration-break`},{content:"`box-decoration-break`:"},{content:"Control `background`/`border`/`border-image`/`box-shadow`/`clip-path`/`margin`/`padding`\nstyles when lines break."},{content:"`slice`: initial value, 断开部分样式直接切割."},{content:"`clone`: 断开部分样式独立渲染."}],s=e=>[{depth:2,url:`#radius`,title:n.jsx(n.Fragment,{children:`Radius`})},{depth:2,url:`#color`,title:n.jsx(n.Fragment,{children:`Color`})},{depth:3,url:`#alpha`,title:n.jsx(n.Fragment,{children:`Alpha`})},{depth:3,url:`#transparent`,title:n.jsx(n.Fragment,{children:`Transparent`})},{depth:2,url:`#style`,title:n.jsx(n.Fragment,{children:`Style`})},{depth:2,url:`#image`,title:n.jsx(n.Fragment,{children:`Image`})},{depth:2,url:`#collapse`,title:n.jsx(n.Fragment,{children:`Collapse`})},{depth:2,url:`#multiple`,title:n.jsx(n.Fragment,{children:`Multiple`})},{depth:2,url:`#outline`,title:n.jsx(n.Fragment,{children:`Outline`})},{depth:2,url:`#box-decoration-break`,title:n.jsx(n.Fragment,{children:`Box Decoration Break`})}];function c(e){let t={a:`a`,annotation:`annotation`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,math:`math`,mfrac:`mfrac`,mi:`mi`,mo:`mo`,mrow:`mrow`,msub:`msub`,mtext:`mtext`,munderover:`munderover`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`radius`,children:`Radius`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/border-radius`,children:n.jsx(t.code,{children:`border-radius`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不支持负值.`}),`
`,n.jsxs(t.li,{children:[`圆角以外的区域不可点击, 无法响应 `,n.jsx(t.code,{children:`click`}),` 事件.`]}),`
`,n.jsxs(t.li,{children:[`没有继承性:
因此父元素设置 `,n.jsx(t.code,{children:`border-radius`}),`, 子元素依然是直角效果.
可以给父元素设置 `,n.jsx(t.code,{children:`overflow:hidden`}),` 让子元素视觉上表现为圆角.`]}),`
`,n.jsxs(t.li,{children:[`支持 `,n.jsx(t.code,{children:`border-collapse`}),` 设置为 `,n.jsx(t.code,{children:`separate`}),` 的
`,n.jsx(t.code,{children:`table`}),`/`,n.jsx(t.code,{children:`inline-table`}),`/`,n.jsx(t.code,{children:`table-cell`}),` 元素.`]}),`
`,n.jsxs(t.li,{children:[`每角都支持单独设置 `,n.jsx(t.code,{children:`水平半径`}),` `,n.jsx(t.code,{children:`/`}),` `,n.jsx(t.code,{children:`垂直半径`}),`:
`,n.jsx(t.code,{children:`<length-percentage>{1, 4} [/ <length-percentage>{1,4}]?`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 左上 右上+左下 右下 / 左上 右上+左下 右下 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px 5px 2em </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20px 25px 30%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 左上+右下 右上+左下 / 左上 右上 右下 左下 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px 5% </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20px 25em 30px 35em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 水平半径 垂直半径 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-top-left-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30px 50%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 水平半径 垂直半径 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-bottom-left-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20% 15px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Border Radius`,src:r,title:`Border Radius`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`http://w3.org/TR/css3-background/#corner-overlap`,children:`圆角曲线重叠时`}),`,
所有圆角半径都缩小至 `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsx(t.mrow,{children:n.jsx(t.mi,{children:`f`})}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`f`})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8889em`,verticalAlign:`-0.1944em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1076em`},children:`f`})]})})]}),` 倍:`]}),`
`,n.jsx(t.span,{className:`katex-display`,children:n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,display:`block`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`f`}),n.jsx(t.mo,{children:`=`}),n.jsx(t.mi,{children:`min`}),n.jsx(t.mo,{children:`⁡`}),n.jsxs(t.mrow,{children:[n.jsx(t.mo,{fence:`true`,children:`(`}),n.jsxs(t.mfrac,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mtext,{children:`Length`}),n.jsx(t.mtext,{children:`horizontal`})]}),n.jsxs(t.munderover,{children:[n.jsx(t.mo,{children:`∑`}),n.jsx(t.mtext,{children:`radius`}),n.jsx(t.mtext,{children:`horizontal`})]})]}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsxs(t.mfrac,{children:[n.jsxs(t.msub,{children:[n.jsx(t.mtext,{children:`Length`}),n.jsx(t.mtext,{children:`vertical`})]}),n.jsxs(t.munderover,{children:[n.jsx(t.mo,{children:`∑`}),n.jsx(t.mtext,{children:`radius`}),n.jsx(t.mtext,{children:`vertical`})]})]}),n.jsx(t.mo,{fence:`true`,children:`)`})]})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`f =
\\min\\left(
  \\frac{\\text{Length}_{\\text{horizontal}}}{\\sum^{\\text{horizontal}}_{\\text{radius}}},
  \\frac{\\text{Length}_{\\text{vertical}}}{\\sum^{\\text{vertical}}_{\\text{radius}}}
\\right)`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8889em`,verticalAlign:`-0.1944em`}}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1076em`},children:`f`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}}),n.jsx(t.span,{className:`mrel`,children:`=`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2778em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`3em`,verticalAlign:`-1.25em`}}),n.jsx(t.span,{className:`mop`,children:`min`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`minner`,children:[n.jsx(t.span,{className:`mopen delimcenter`,style:{top:`0em`},children:n.jsx(t.span,{className:`delimsizing size4`,children:`(`})}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mopen nulldelimiter`}),n.jsx(t.span,{className:`mfrac`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsxs(t.span,{className:`vlist`,style:{height:`1.3714em`},children:[n.jsxs(t.span,{style:{top:`-2.121em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`mord`,children:n.jsxs(t.span,{className:`mop`,children:[n.jsx(t.span,{className:`mop op-symbol small-op`,style:{position:`relative`,top:`0em`},children:`∑`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsxs(t.span,{className:`vlist`,style:{height:`0.989em`},children:[n.jsxs(t.span,{style:{top:`-2.4003em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`radius`})})})})]}),n.jsxs(t.span,{style:{top:`-3.2029em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`horizontal`})})})})]})]}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2997em`},children:n.jsx(t.span,{})})})]})})]})})]}),n.jsxs(t.span,{style:{top:`-3.23em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`frac-line`,style:{borderBottomWidth:`0.04em`}})]}),n.jsxs(t.span,{style:{top:`-3.677em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`mord`,children:n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`Length`})}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.242em`},children:n.jsxs(t.span,{style:{top:`-2.4559em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`horizontal`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2441em`},children:n.jsx(t.span,{})})})]})})]})})]})]}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`1.1787em`},children:n.jsx(t.span,{})})})]})}),n.jsx(t.span,{className:`mclose nulldelimiter`})]}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mopen nulldelimiter`}),n.jsx(t.span,{className:`mfrac`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsxs(t.span,{className:`vlist`,style:{height:`1.3714em`},children:[n.jsxs(t.span,{style:{top:`-2.121em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`mord`,children:n.jsxs(t.span,{className:`mop`,children:[n.jsx(t.span,{className:`mop op-symbol small-op`,style:{position:`relative`,top:`0em`},children:`∑`}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsxs(t.span,{className:`vlist`,style:{height:`0.989em`},children:[n.jsxs(t.span,{style:{top:`-2.4003em`,marginLeft:`0em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`radius`})})})})]}),n.jsxs(t.span,{style:{top:`-3.2029em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`vertical`})})})})]})]}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2997em`},children:n.jsx(t.span,{})})})]})})]})})]}),n.jsxs(t.span,{style:{top:`-3.23em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`frac-line`,style:{borderBottomWidth:`0.04em`}})]}),n.jsxs(t.span,{style:{top:`-3.677em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`3em`}}),n.jsx(t.span,{className:`mord`,children:n.jsxs(t.span,{className:`mord`,children:[n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`Length`})}),n.jsx(t.span,{className:`msupsub`,children:n.jsxs(t.span,{className:`vlist-t vlist-t2`,children:[n.jsxs(t.span,{className:`vlist-r`,children:[n.jsx(t.span,{className:`vlist`,style:{height:`0.242em`},children:n.jsxs(t.span,{style:{top:`-2.4559em`,marginRight:`0.05em`},children:[n.jsx(t.span,{className:`pstrut`,style:{height:`2.7em`}}),n.jsx(t.span,{className:`sizing reset-size6 size3 mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:n.jsx(t.span,{className:`mord text mtight`,children:n.jsx(t.span,{className:`mord mtight`,children:`vertical`})})})})]})}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`0.2441em`},children:n.jsx(t.span,{})})})]})})]})})]})]}),n.jsx(t.span,{className:`vlist-s`,children:`​`})]}),n.jsx(t.span,{className:`vlist-r`,children:n.jsx(t.span,{className:`vlist`,style:{height:`1.1787em`},children:n.jsx(t.span,{})})})]})}),n.jsx(t.span,{className:`mclose nulldelimiter`})]}),n.jsx(t.span,{className:`mclose delimcenter`,style:{top:`0em`},children:n.jsx(t.span,{className:`delimsizing size4`,children:`)`})})]})]})]})]})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.w-150px-h-100px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* f = min(0.50, 0.50) = 0.50 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">75px </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* f = min(0.50, 0.33) = 0.33 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">150px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-radius</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`color`,children:`Color`}),`
`,n.jsx(t.h3,{id:`alpha`,children:`Alpha`}),`
`,n.jsx(t.p,{children:`半透明边框:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-clip</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">padding-box</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">hsl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0deg 0% 100% </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`transparent`,children:`Transparent`}),`
`,n.jsxs(t.p,{children:[`利用透明边框扩大元素点击区域,
并利用 `,n.jsx(t.code,{children:`background-clip: padding-box`}),` 隐藏边框:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.icon-clear </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-clip</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">padding-box</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">11px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid transparent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`style`,children:`Style`}),`
`,n.jsxs(t.p,{children:[`利用 `,n.jsx(t.code,{children:`solid`}),` border 模拟链接下划线:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.link </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding-bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-decoration</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`image`,children:`Image`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/border-image`,children:n.jsx(t.code,{children:`border-image`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`以九宫格为基本模式, `,n.jsx(t.code,{children:`content-box`}),` 为九宫格中间格子.`]}),`
`,n.jsxs(t.li,{children:[`可以结合 `,n.jsx(t.code,{children:`clip-path`}),` 裁剪边框.`]}),`
`,n.jsx(t.li,{children:`可用于实现自定义边框: 渐变边框, 条纹边框, 虚线边框.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<'border-image-source'>`}),`
|| `,n.jsx(t.code,{children:`<'border-image-slice'> / <'border-image- width'> / <'border-image-outset'>`}),`
|| `,n.jsx(t.code,{children:`<'border-image-repeat'>`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./grid-nine.svg&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">54 33.33% 33.33% 54 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px 20px 30px 1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 30px 20px 10px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">round space</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.border-linear-gradient </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deepskyblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deeppink</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clip-path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">inset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">round </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.border-radial-gradient </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">radial-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deepskyblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deeppink</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clip-path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">inset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">round </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.border-stripe </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">repeating-linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-45deg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.border-dashed </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dashed deepskyblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">repeating-linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">135deg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deepskyblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">deepskyblue </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transparent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`collapse`,children:`Collapse`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">table</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">tr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">td </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#666</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">table </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-collapse</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">collapse</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`multiple`,children:`Multiple`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://css-tricks.com/animating-border`,children:`Multiple border`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background`}),` gradient:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`linear-gradient`}),` `,n.jsx(t.a,{href:`https://codepen.io/Chokcoco/pen/YzGdEMZ`,children:`border`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`conic-gradient`}),` `,n.jsx(t.a,{href:`https://codepen.io/Chokcoco/pen/dypaobm`,children:`border`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`box-shadow`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`clip-path`}),`.`]}),`
`,n.jsx(t.li,{children:`Pseudo element.`}),`
`,n.jsxs(t.li,{children:[`SVG `,n.jsx(t.a,{href:`https://codepen.io/Chokcoco/pen/gOOKYmV`,children:n.jsx(t.code,{children:`stroke-dasharray`})}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`outline`,children:`Outline`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/outline`,children:n.jsx(t.code,{children:`outline`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`initial`}),` value: `,n.jsx(t.code,{children:`medium none currentcolor`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),` do not take up space,
it overlap margins and surrounding elements.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),` do not change element `,n.jsx(t.code,{children:`size`}),` and `,n.jsx(t.code,{children:`position`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),` is same on all sides.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.input</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--highlight</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus-visible </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline-offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus:not</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus-visible</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.image</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline-offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-50px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`box-decoration-break`,children:`Box Decoration Break`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/box-decoration-break`,children:n.jsx(t.code,{children:`box-decoration-break`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Control `,n.jsx(t.code,{children:`background`}),`/`,n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`border-image`}),`/`,n.jsx(t.code,{children:`box-shadow`}),`/`,n.jsx(t.code,{children:`clip-path`}),`/`,n.jsx(t.code,{children:`margin`}),`/`,n.jsx(t.code,{children:`padding`}),`
styles when lines break.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`slice`}),`: initial value, 断开部分样式直接切割.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`clone`}),`: 断开部分样式独立渲染.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};