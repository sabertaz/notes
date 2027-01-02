import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Effective CSS`,tags:[`Web`,`Performance`,`CSS`]};function i(e){return t()?`## Will Change [#will-change]

告知浏览器该元素会有哪些变化的方法,
浏览器可在元素属性真正发生变化之前提前做好对应的优化准备工作:

\`\`\`css
.will-change-parent:hover .will-change {
  will-change: auto;
  will-change: scroll-position;
  will-change: contents;

  /* <custom-ident> */
  will-change: transform;
  will-change: opacity;
  will-change: left, top;
}
\`\`\`

## Contain [#contain]

[CSS containment](https://developer.chrome.com/blog/css-containment):

- \`contain\` 属性允许开发者声明当前元素和它的内容尽可能的独立于 DOM 树的其他部分.
  这使得浏览器在重新计算布局/样式/绘图或它们的组合的时候, 只会影响到有限的 DOM 区域, 而不是整个页面:
  \`none | strict | content | [ size || layout || style || paint ]\`.
- \`size\` containment:
  声明这个元素的尺寸会变化, 不需要去检查它依赖关系中的尺寸变化.
- \`layout\` containment:
  声明没有外部元素可以影响它内部的布局, 反之亦然.
- \`style\` containment:
  声明那些同时会影响这个元素和其子孙元素的属性, 都在这个元素的包含范围内.
- \`paint\` containment:
  声明这个元素的子孙节点不会在它边缘外显示.
  如果一个元素在视窗外或因其他原因导致不可见, 则同样保证它的子孙节点不会被显示.

\`\`\`css
.box {
  /* 无布局包含 */
  contain: none;

  /* 布局包含 size/layout/style/paint */
  contain: strict;

  /* 布局包含 layout/style/paint */
  contain: content;

  /* 布局包含 size */
  contain: size;

  /* 布局包含 layout */
  contain: layout;

  /* 布局包含 style */
  contain: style;

  /* 布局包含 paint */
  contain: paint;
}
\`\`\`

## Content Visibility [#content-visibility]

[\`content-visibility\`](https://developer.mozilla.org/docs/Web/CSS/content-visibility):

- \`visible\`:
  element contents are laid out and rendered as normal.
- \`hidden\`:
  hide element while **preserving its rendering state**,
  if there are any changes that need to happen,
  they only happen when the element is shown again
  (i.e. \`content-visibility: hidden\` property is removed).
  \`display: none\` destroys element rendering state,
  \`visibility: hidden\` doesn't truly remove element.
- \`auto\`:
  element turns on \`layout\`, \`style\` and \`paint\` containment,
  可用于实现 **lazy loading**, **virtualized list**.

\`\`\`css
.content {
  /* <length> values */
  contain-intrinsic-size: 1000px;
  contain-intrinsic-size: 10rem;

  /* Keyword values */
  content-visibility: visible;
  content-visibility: hidden;
  content-visibility: auto;
}

.p {
  contain-intrinsic-size: 320px; /* 预设高度, 防止滚动条频繁抖动 */
  content-visibility: auto;
}
\`\`\`

[Prevent jittery scrollbar](https://infrequently.org/2020/12/resize-resilient-deferred-rendering):

\`\`\`ts
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    if (entry.target.getBoundingClientRect().height > 0) {
      observer.unobserve(entry.target)
      entry.target.classList.remove('content-visibility-auto')
    }
  }
})

for (const element of document.querySelectorAll('.content-visibility-auto'))
  observer.observe(element)
\`\`\`

## Selectors [#selectors]

减少选择器的复杂性, 与构造样式本身的其他工作相比,
选择器复杂性可以占用计算元素样式所需时间的 50%以上:

- 避免使用统配选择器:
  \`*\`.
- 避免使用后代选择器 (开销较高):
  \`.anchor .link\` -> \`.anchor-link\`.
- 避免使用标签子代选择器:
  \`.list > li\` -> \`.list > .item\` (better) -> \`.list-item\` (best).

## Triggers [#triggers]

- CSS triggers [list](https://github.com/GoogleChromeLabs/css-triggers).
- JavaScript triggers [list](https://gist.github.com/paulirish/5d52fb081b3570c81e3a).

Avoid to frequently change CSS property
and call JavaScript API triggering layout stage (\`reflow\`):

- \`Layout\` stage triggers:
  - \`display\`.
  - \`position\`.
  - \`float\`.
  - \`top\`/\`bottom\`/\`left\`/\`right\`.
  - \`width\`.
  - \`height\`.
  - \`min-height\`.
  - \`margin\`.
  - \`padding\`.
  - \`border\`/\`border-width\`.
  - \`overflow\`/\`overflow-y\`.
  - \`font-family\`
  - \`font-size\`.
  - \`font-weight\`.
  - \`white-space\`.
  - \`line-height\`.
  - \`vertical-align\`.
  - \`text-align\`.
  - \`clear\`.
- \`Paint\` stage triggers:
  - \`background\`/\`background-image\`/\`background-repeat\`/\`background-position\`/\`background-size\`
  - \`border-radius\`/\`border-style\`.
  - \`box-shadow\`.
  - \`outline\`/\`outline-width\`/\`outline-style\`/\`outline-color\`.
  - \`color\`.
  - \`text-decoration\`.
  - \`visibility\`.
- \`Composite\` stage triggers:
  - \`cursor\`.
  - \`opacity\`.
  - \`transform\`.
  - \`z-index\`.

## Loading [#loading]

- Avoid \`@import\`:
  - In HTML.
  - In CSS especially;
  - Beware of oddities with the \`PreLoad Scanner\`.
- Be wary of synchronous CSS and JavaScript order:
  - JavaScript defined after CSS won't run until CSSOM is completed.
  - If JavaScript doesn't depend on CSS: load it before CSS.
  - If JavaScript does depend on CSS: load it after CSS.
- Load CSS as the DOM needs it:
  - Unblocks \`Start Render\` and allows progressive rendering.
  - Avoid **flash of un-styled content**.
  - Avoid **re-rendering and repaint** for initial page:
    put \`Critical CSS\` in HTML footer will lead to
    entire DOM re-rendering and repaint.
- Lazyload any CSS not needed for \`Start Render\`:
  - Only load \`Critical CSS\` in \`<head>\`.
  - Splitting CSS into \`Media Queries\`.

\`\`\`html
<!-- Doesn't block rendering -->
<link rel="preload" href="/path/to/split.css" as="style" />

<!-- Loading media query -->
<link rel="stylesheet" href="/path/to/split.css" media="print" onload="this.media = 'all'" />
\`\`\`

## Animation [#animation]

[High performance animations](http://web.dev/articles/animations-guide):

- CSS 高性能动画三要素:
  - \`absolute\` position: 脱离文档流, 不会导致其他元素重排或重绘.
  - \`opacity\`: high performance trigger.
  - \`transform\`: high performance trigger.
- Animation performance [tier list](http://motion.dev/blog/web-animation-performance-tier-list):
  - All animation: \`keyframe\` animation or \`transitions\` is best.
  - JS-based animation: \`requestAnimationFrame\` is better than \`setTimeout\`/\`setInterval\`.
  - Position animation: \`transform: translate(npx, npx)\` is better than \`top\`/\`right\`/\`bottom\`/\`left\`.
  - Scale animation: \`transform: scale(n)\` better than \`width\`/\`height\`.
  - Rotation animation: \`transform: rotate(deg)\` is better.
  - Opacity/visibility animation: \`opacity: 0...1\` is better.

### Frame [#frame]

\`window.requestAnimationFrame\`:

- Reflow: \`JavaScript -> Style -> Layout -> Paint -> Composite\`.
- Repaint: \`Paint -> Composite\`.

告诉浏览器希望执行动画并请求浏览器在下一次重绘之前调用指定的函数来更新动画.
该方法使用一个回调函数作为参数, 这个回调函数会在浏览器重绘之前调用.

> 若想要在下次重绘时产生另一个动画画面, callback 必须调用 requestAnimationFrame.

\`\`\`ts
let start = null
const element = document.getElementById('SomeElementYouWantToAnimate')
element.style.position = 'absolute'

function step(timestamp) {
  if (!start)
    start = timestamp

  const progress = timestamp - start
  element.style.left = \`\${Math.min(progress / 10, 200)}px\`

  if (progress < 2000)
    window.requestAnimationFrame(step)
}

window.requestAnimationFrame(step)
\`\`\`

### DevTools [#devtools]

[DevTools](https://calibreapp.com/blog/investigate-animation-performance-with-devtools)
for animation performance:

- Slower CPU simulation in \`performance\` panel.
- Enable paint instrumentation in \`performance\` panel.
- FPS meter in \`rendering\` panel.
- Paint flashing in \`rendering\` panel.
- \`layers\` panel.

## Imports [#imports]

\`link\` is parallel, \`@import\` isn't parallel.

## References [#references]

- CSS optimization [guide](https://kinsta.com/blog/optimize-css).
`:null}var a=e=>[{content:`Will Change`,id:`will-change`},{content:`告知浏览器该元素会有哪些变化的方法,
浏览器可在元素属性真正发生变化之前提前做好对应的优化准备工作:`},{content:`Contain`,id:`contain`},{content:`CSS containment:`},{content:"`contain` 属性允许开发者声明当前元素和它的内容尽可能的独立于 DOM 树的其他部分.\n这使得浏览器在重新计算布局/样式/绘图或它们的组合的时候, 只会影响到有限的 DOM 区域, 而不是整个页面:\n`none | strict | content | [ size || layout || style || paint ]`."},{content:"`size` containment:\n声明这个元素的尺寸会变化, 不需要去检查它依赖关系中的尺寸变化."},{content:"`layout` containment:\n声明没有外部元素可以影响它内部的布局, 反之亦然."},{content:"`style` containment:\n声明那些同时会影响这个元素和其子孙元素的属性, 都在这个元素的包含范围内."},{content:`\`paint\` containment:
声明这个元素的子孙节点不会在它边缘外显示.
如果一个元素在视窗外或因其他原因导致不可见, 则同样保证它的子孙节点不会被显示.`},{content:`Content Visibility`,id:`content-visibility`},{content:"`content-visibility`:"},{content:"`visible`:\nelement contents are laid out and rendered as normal."},{content:"`hidden`:\nhide element while **preserving its rendering state**,\nif there are any changes that need to happen,\nthey only happen when the element is shown again\n(i.e. `content-visibility: hidden` property is removed).\n`display: none` destroys element rendering state,\n`visibility: hidden` doesn't truly remove element."},{content:"`auto`:\nelement turns on `layout`, `style` and `paint` containment,\n可用于实现 **lazy loading**, **virtualized list**."},{content:`Prevent jittery scrollbar:`},{content:`Selectors`,id:`selectors`},{content:`减少选择器的复杂性, 与构造样式本身的其他工作相比,
选择器复杂性可以占用计算元素样式所需时间的 50%以上:`},{content:"避免使用统配选择器:\n`*`."},{content:"避免使用后代选择器 (开销较高):\n`.anchor .link` -> `.anchor-link`."},{content:"避免使用标签子代选择器:\n`.list > li` -> `.list > .item` (better) -> `.list-item` (best)."},{content:`Triggers`,id:`triggers`},{content:`CSS triggers list.`},{content:`JavaScript triggers list.`},{content:"Avoid to frequently change CSS property\nand call JavaScript API triggering layout stage (`reflow`):"},{content:"`Layout` stage triggers:"},{content:"`display`."},{content:"`position`."},{content:"`float`."},{content:"`top`/`bottom`/`left`/`right`."},{content:"`width`."},{content:"`height`."},{content:"`min-height`."},{content:"`margin`."},{content:"`padding`."},{content:"`border`/`border-width`."},{content:"`overflow`/`overflow-y`."},{content:"`font-family`"},{content:"`font-size`."},{content:"`font-weight`."},{content:"`white-space`."},{content:"`line-height`."},{content:"`vertical-align`."},{content:"`text-align`."},{content:"`clear`."},{content:"`Paint` stage triggers:"},{content:"`background`/`background-image`/`background-repeat`/`background-position`/`background-size`"},{content:"`border-radius`/`border-style`."},{content:"`box-shadow`."},{content:"`outline`/`outline-width`/`outline-style`/`outline-color`."},{content:"`color`."},{content:"`text-decoration`."},{content:"`visibility`."},{content:"`Composite` stage triggers:"},{content:"`cursor`."},{content:"`opacity`."},{content:"`transform`."},{content:"`z-index`."},{content:`Loading`,id:`loading`},{content:"Avoid `@import`:"},{content:`In HTML.`},{content:`In CSS especially;`},{content:"Beware of oddities with the `PreLoad Scanner`."},{content:`Be wary of synchronous CSS and JavaScript order:`},{content:`JavaScript defined after CSS won't run until CSSOM is completed.`},{content:`If JavaScript doesn't depend on CSS: load it before CSS.`},{content:`If JavaScript does depend on CSS: load it after CSS.`},{content:`Load CSS as the DOM needs it:`},{content:"Unblocks `Start Render` and allows progressive rendering."},{content:`Avoid **flash of un-styled content**.`},{content:`Avoid **re-rendering and repaint** for initial page:
put \`Critical CSS\` in HTML footer will lead to
entire DOM re-rendering and repaint.`},{content:"Lazyload any CSS not needed for `Start Render`:"},{content:"Only load `Critical CSS` in `<head>`."},{content:"Splitting CSS into `Media Queries`."},{content:`Animation`,id:`animation`},{content:`High performance animations:`},{content:`CSS 高性能动画三要素:`},{content:"`absolute` position: 脱离文档流, 不会导致其他元素重排或重绘."},{content:"`opacity`: high performance trigger."},{content:"`transform`: high performance trigger."},{content:`Animation performance tier list:`},{content:"All animation: `keyframe` animation or `transitions` is best."},{content:"JS-based animation: `requestAnimationFrame` is better than `setTimeout`/`setInterval`."},{content:"Position animation: `transform: translate(npx, npx)` is better than `top`/`right`/`bottom`/`left`."},{content:"Scale animation: `transform: scale(n)` better than `width`/`height`."},{content:"Rotation animation: `transform: rotate(deg)` is better."},{content:"Opacity/visibility animation: `opacity: 0...1` is better."},{content:`Frame`,id:`frame`},{content:"`window.requestAnimationFrame`:"},{content:"Reflow: `JavaScript -> Style -> Layout -> Paint -> Composite`."},{content:"Repaint: `Paint -> Composite`."},{content:`告诉浏览器希望执行动画并请求浏览器在下一次重绘之前调用指定的函数来更新动画.
该方法使用一个回调函数作为参数, 这个回调函数会在浏览器重绘之前调用.`},{content:`> 若想要在下次重绘时产生另一个动画画面, callback 必须调用 requestAnimationFrame.`},{content:`DevTools`,id:`devtools`},{content:`DevTools
for animation performance:`},{content:"Slower CPU simulation in `performance` panel."},{content:"Enable paint instrumentation in `performance` panel."},{content:"FPS meter in `rendering` panel."},{content:"Paint flashing in `rendering` panel."},{content:"`layers` panel."},{content:`Imports`,id:`imports`},{content:"`link` is parallel, `@import` isn't parallel."},{content:`References`,id:`references`},{content:`CSS optimization guide.`}],o=e=>[{depth:2,url:`#will-change`,title:n.jsx(n.Fragment,{children:`Will Change`})},{depth:2,url:`#contain`,title:n.jsx(n.Fragment,{children:`Contain`})},{depth:2,url:`#content-visibility`,title:n.jsx(n.Fragment,{children:`Content Visibility`})},{depth:2,url:`#selectors`,title:n.jsx(n.Fragment,{children:`Selectors`})},{depth:2,url:`#triggers`,title:n.jsx(n.Fragment,{children:`Triggers`})},{depth:2,url:`#loading`,title:n.jsx(n.Fragment,{children:`Loading`})},{depth:2,url:`#animation`,title:n.jsx(n.Fragment,{children:`Animation`})},{depth:3,url:`#frame`,title:n.jsx(n.Fragment,{children:`Frame`})},{depth:3,url:`#devtools`,title:n.jsx(n.Fragment,{children:`DevTools`})},{depth:2,url:`#imports`,title:n.jsx(n.Fragment,{children:`Imports`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`will-change`,children:`Will Change`}),`
`,n.jsx(t.p,{children:`告知浏览器该元素会有哪些变化的方法,
浏览器可在元素属性真正发生变化之前提前做好对应的优化准备工作:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.will-change-parent</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.will-change </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scroll-position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">contents</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* &lt;custom-ident&gt; */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">opacity</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  will-change</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`contain`,children:`Contain`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.chrome.com/blog/css-containment`,children:`CSS containment`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`contain`}),` 属性允许开发者声明当前元素和它的内容尽可能的独立于 DOM 树的其他部分.
这使得浏览器在重新计算布局/样式/绘图或它们的组合的时候, 只会影响到有限的 DOM 区域, 而不是整个页面:
`,n.jsx(t.code,{children:`none | strict | content | [ size || layout || style || paint ]`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`size`}),` containment:
声明这个元素的尺寸会变化, 不需要去检查它依赖关系中的尺寸变化.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`layout`}),` containment:
声明没有外部元素可以影响它内部的布局, 反之亦然.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`style`}),` containment:
声明那些同时会影响这个元素和其子孙元素的属性, 都在这个元素的包含范围内.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`paint`}),` containment:
声明这个元素的子孙节点不会在它边缘外显示.
如果一个元素在视窗外或因其他原因导致不可见, 则同样保证它的子孙节点不会被显示.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 无布局包含 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 size/layout/style/paint */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">strict</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 layout/style/paint */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 size */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 layout */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">layout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 style */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 布局包含 paint */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">paint</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`content-visibility`,children:`Content Visibility`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/content-visibility`,children:n.jsx(t.code,{children:`content-visibility`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`visible`}),`:
element contents are laid out and rendered as normal.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`hidden`}),`:
hide element while `,n.jsx(t.strong,{children:`preserving its rendering state`}),`,
if there are any changes that need to happen,
they only happen when the element is shown again
(i.e. `,n.jsx(t.code,{children:`content-visibility: hidden`}),` property is removed).
`,n.jsx(t.code,{children:`display: none`}),` destroys element rendering state,
`,n.jsx(t.code,{children:`visibility: hidden`}),` doesn't truly remove element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`:
element turns on `,n.jsx(t.code,{children:`layout`}),`, `,n.jsx(t.code,{children:`style`}),` and `,n.jsx(t.code,{children:`paint`}),` containment,
可用于实现 `,n.jsx(t.strong,{children:`lazy loading`}),`, `,n.jsx(t.strong,{children:`virtualized list`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.content </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* &lt;length&gt; values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain-intrinsic-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1000px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain-intrinsic-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Keyword values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content-visibility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">visible</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content-visibility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">hidden</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content-visibility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contain-intrinsic-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">320px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 预设高度, 防止滚动条频繁抖动 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content-visibility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://infrequently.org/2020/12/resize-resilient-deferred-rendering`,children:`Prevent jittery scrollbar`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">observer </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ResizeObserver</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entries</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entry </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entries</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getBoundingClientRect</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">height </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      observer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unobserve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">target</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      entry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">classList</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">remove</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;content-visibility-auto&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">querySelectorAll</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.content-visibility-auto&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  observer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">observe</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`selectors`,children:`Selectors`}),`
`,n.jsx(t.p,{children:`减少选择器的复杂性, 与构造样式本身的其他工作相比,
选择器复杂性可以占用计算元素样式所需时间的 50%以上:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`避免使用统配选择器:
`,n.jsx(t.code,{children:`*`}),`.`]}),`
`,n.jsxs(t.li,{children:[`避免使用后代选择器 (开销较高):
`,n.jsx(t.code,{children:`.anchor .link`}),` -> `,n.jsx(t.code,{children:`.anchor-link`}),`.`]}),`
`,n.jsxs(t.li,{children:[`避免使用标签子代选择器:
`,n.jsx(t.code,{children:`.list > li`}),` -> `,n.jsx(t.code,{children:`.list > .item`}),` (better) -> `,n.jsx(t.code,{children:`.list-item`}),` (best).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`triggers`,children:`Triggers`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`CSS triggers `,n.jsx(t.a,{href:`https://github.com/GoogleChromeLabs/css-triggers`,children:`list`}),`.`]}),`
`,n.jsxs(t.li,{children:[`JavaScript triggers `,n.jsx(t.a,{href:`https://gist.github.com/paulirish/5d52fb081b3570c81e3a`,children:`list`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`Avoid to frequently change CSS property
and call JavaScript API triggering layout stage (`,n.jsx(t.code,{children:`reflow`}),`):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Layout`}),` stage triggers:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`position`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`top`}),`/`,n.jsx(t.code,{children:`bottom`}),`/`,n.jsx(t.code,{children:`left`}),`/`,n.jsx(t.code,{children:`right`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`width`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`height`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`min-height`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`margin`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`border-width`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`overflow`}),`/`,n.jsx(t.code,{children:`overflow-y`}),`.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`font-family`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`font-size`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`font-weight`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`white-space`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`line-height`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`vertical-align`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text-align`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`clear`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Paint`}),` stage triggers:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background`}),`/`,n.jsx(t.code,{children:`background-image`}),`/`,n.jsx(t.code,{children:`background-repeat`}),`/`,n.jsx(t.code,{children:`background-position`}),`/`,n.jsx(t.code,{children:`background-size`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border-radius`}),`/`,n.jsx(t.code,{children:`border-style`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`box-shadow`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),`/`,n.jsx(t.code,{children:`outline-width`}),`/`,n.jsx(t.code,{children:`outline-style`}),`/`,n.jsx(t.code,{children:`outline-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text-decoration`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`visibility`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Composite`}),` stage triggers:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cursor`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`opacity`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`transform`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`z-index`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`loading`,children:`Loading`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Avoid `,n.jsx(t.code,{children:`@import`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`In HTML.`}),`
`,n.jsx(t.li,{children:`In CSS especially;`}),`
`,n.jsxs(t.li,{children:[`Beware of oddities with the `,n.jsx(t.code,{children:`PreLoad Scanner`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Be wary of synchronous CSS and JavaScript order:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`JavaScript defined after CSS won't run until CSSOM is completed.`}),`
`,n.jsx(t.li,{children:`If JavaScript doesn't depend on CSS: load it before CSS.`}),`
`,n.jsx(t.li,{children:`If JavaScript does depend on CSS: load it after CSS.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Load CSS as the DOM needs it:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Unblocks `,n.jsx(t.code,{children:`Start Render`}),` and allows progressive rendering.`]}),`
`,n.jsxs(t.li,{children:[`Avoid `,n.jsx(t.strong,{children:`flash of un-styled content`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Avoid `,n.jsx(t.strong,{children:`re-rendering and repaint`}),` for initial page:
put `,n.jsx(t.code,{children:`Critical CSS`}),` in HTML footer will lead to
entire DOM re-rendering and repaint.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Lazyload any CSS not needed for `,n.jsx(t.code,{children:`Start Render`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Only load `,n.jsx(t.code,{children:`Critical CSS`}),` in `,n.jsx(t.code,{children:`<head>`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Splitting CSS into `,n.jsx(t.code,{children:`Media Queries`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Doesn&#x27;t block rendering --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">link </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;preload&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/path/to/split.css&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">as</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;style&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Loading media query --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">link </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;stylesheet&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/path/to/split.css&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">media</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;print&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">onload</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;this.media = &#x27;all&#x27;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`animation`,children:`Animation`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`http://web.dev/articles/animations-guide`,children:`High performance animations`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`CSS 高性能动画三要素:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`absolute`}),` position: 脱离文档流, 不会导致其他元素重排或重绘.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`opacity`}),`: high performance trigger.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`transform`}),`: high performance trigger.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Animation performance `,n.jsx(t.a,{href:`http://motion.dev/blog/web-animation-performance-tier-list`,children:`tier list`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`All animation: `,n.jsx(t.code,{children:`keyframe`}),` animation or `,n.jsx(t.code,{children:`transitions`}),` is best.`]}),`
`,n.jsxs(t.li,{children:[`JS-based animation: `,n.jsx(t.code,{children:`requestAnimationFrame`}),` is better than `,n.jsx(t.code,{children:`setTimeout`}),`/`,n.jsx(t.code,{children:`setInterval`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Position animation: `,n.jsx(t.code,{children:`transform: translate(npx, npx)`}),` is better than `,n.jsx(t.code,{children:`top`}),`/`,n.jsx(t.code,{children:`right`}),`/`,n.jsx(t.code,{children:`bottom`}),`/`,n.jsx(t.code,{children:`left`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Scale animation: `,n.jsx(t.code,{children:`transform: scale(n)`}),` better than `,n.jsx(t.code,{children:`width`}),`/`,n.jsx(t.code,{children:`height`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Rotation animation: `,n.jsx(t.code,{children:`transform: rotate(deg)`}),` is better.`]}),`
`,n.jsxs(t.li,{children:[`Opacity/visibility animation: `,n.jsx(t.code,{children:`opacity: 0...1`}),` is better.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`frame`,children:`Frame`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`window.requestAnimationFrame`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Reflow: `,n.jsx(t.code,{children:`JavaScript -> Style -> Layout -> Paint -> Composite`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Repaint: `,n.jsx(t.code,{children:`Paint -> Composite`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:`告诉浏览器希望执行动画并请求浏览器在下一次重绘之前调用指定的函数来更新动画.
该方法使用一个回调函数作为参数, 这个回调函数会在浏览器重绘之前调用.`}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`若想要在下次重绘时产生另一个动画画面, callback 必须调用 requestAnimationFrame.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getElementById</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;SomeElementYouWantToAnimate&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">element</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">position </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;absolute&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timestamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    start </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timestamp</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">progress </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timestamp </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">start</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  element</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Math</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">min</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">progress </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">px\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">progress </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2000</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">requestAnimationFrame</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">requestAnimationFrame</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`devtools`,children:`DevTools`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://calibreapp.com/blog/investigate-animation-performance-with-devtools`,children:`DevTools`}),`
for animation performance:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Slower CPU simulation in `,n.jsx(t.code,{children:`performance`}),` panel.`]}),`
`,n.jsxs(t.li,{children:[`Enable paint instrumentation in `,n.jsx(t.code,{children:`performance`}),` panel.`]}),`
`,n.jsxs(t.li,{children:[`FPS meter in `,n.jsx(t.code,{children:`rendering`}),` panel.`]}),`
`,n.jsxs(t.li,{children:[`Paint flashing in `,n.jsx(t.code,{children:`rendering`}),` panel.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`layers`}),` panel.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`imports`,children:`Imports`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`link`}),` is parallel, `,n.jsx(t.code,{children:`@import`}),` isn't parallel.`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`CSS optimization `,n.jsx(t.a,{href:`https://kinsta.com/blog/optimize-css`,children:`guide`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};