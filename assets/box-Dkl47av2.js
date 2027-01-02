import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/inline-box-model-CyMTvB2N.png`,i=`/notes/assets/margin-collapse-9pw1ICaX.svg`,a=`/notes/assets/vertical-align-uHL245kP.png`,o=`/notes/assets/stacking-order-SGc3txjF.png`,s={title:`Box Model`,tags:[`Web`,`CSS`,`Layout`,`Box`]};function c(e){return t()?n.jsxs(n.Fragment,{children:["[Box model](https://learn.shayhowe.com/html-css/opening-the-box-model):\n\n- [Inline-level box](https://developer.mozilla.org/docs/Web/HTML/Inline_elements):\n  `display` 属性为 `inline`, `inline-block`, `inline-table` 的元素,\n  会生成 inline-level box, 并且参与 `Inline Formatting Context` (IFC).\n- [Block-level box](https://developer.mozilla.org/docs/Web/HTML/Block-level_elements):\n  `display` 属性为 `block`, `list-item`, `table` 的元素,\n  会生成 block-level box, 并且参与 `Block Formatting Context` (BFC).\n- `Flex Formatting Context` (FFC).\n- `Grid Formatting Context` (GFC).\n\n## Inline [#inline]\n\n[Inline box model](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model#the_box_model_and_inline_boxes):\n\n- Not break onto a new line.\n- `width` and `height` properties will not apply.\n- Vertical `padding`, `border` and `margin` will not push away other inline boxes.\n- Horizontal `padding`, `border` and `margin` will push away other inline boxes.\n\n[![Inline Box Model](<",r.src??r,">)](https://developer.mozilla.org/docs/Web/CSS/CSS_Flow_Layout/Intro_to_formatting_contexts#inline_formatting_contexts)\n\n:::caution[Inline Block Element]\n\n[`display: inline-block`](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model#using_display_inline-block):\n\n- Not break onto a new line.\n- `width` and `height` properties are respected.\n- `padding`, `border` and `margin` will push away other elements.\n\n:::\n\n### Content Area [#content-area]\n\nCharacter box/em-box/selection box:\n\n一种围绕文字看不见的盒子,\n其大小仅受字符本身特性控制,\n一般将选中区域等价于此盒子.\n\n### Inline Box [#inline-box]\n\n- 内联元素形成外部内联盒子, 让元素不成块显示, 而是排成一行.\n- 水平间距可通过 `padding-inline`/`border-inline`/`margin-inline` 调整,\n  垂直间距可通过 `line-height`/`vertical-align` 调整,\n  垂直间距**不受** `padding-block`/`border-block`/`margin-block` 影响.\n- `<span>`/`<a>`/`<em>` tag 会产生一般内联盒子.\n- Bare text 会产生匿名内联盒子.\n\n```css\n::first-line {\n  color: white;\n  background: red;\n}\n```\n\n### Decoration Break [#decoration-break]\n\nInline elements can wrap across lines, and their box is \"sliced\" at line breaks:\n\n- `box-decoration-break: slice` (default): Box is sliced at line breaks\n- `box-decoration-break: clone`: Each line segment gets its own complete box\n\n```css\nspan {\n  box-decoration-break: clone;\n}\n```\n\nUseful for inline elements with borders/backgrounds that wrap across multiple lines.\n\n### Line Box [#line-box]\n\n- 每一行会形成一个行框盒子.\n- 每个行框盒子的前面有一个[**幽灵空白节点**](https://www.w3.org/TR/CSS22/visudet.html#strut)\n  (zero-width inline box with the element's `font` and `line height` properties).\n  父元素的 `line-height` 会幽灵空白节点产生作用.\n- 将内联元素设置为 `display: inline-block` 可以消除幽灵空白节点.\n\n### Lines Containing Box [#lines-containing-box]\n\n`<p>` tag 会形成一个包含盒子, 此盒子由一行一行的行框盒子组成.\n\n:::tip[Box Height]\n\n在很多情况下, 容器高度**莫名奇妙**变大,\n都是行框盒子幽灵空白节点 (`Strut`), `line-height`, `vertical-align` 共同作用的结果:\n\n- 容器内部除了显式的内联元素外, 每行还存在幽灵空白节点 (`Strut`).\n- `line-height` 可继承, 且基于 `font-size` 进行计算.\n- `vertical-align` 默认对齐方式为基线对齐 (`baseline`).\n\n常见例子有:\n\n- `<div><span></span></div>` 高度不为 `0`:\n  `Strut` 撑高容器.\n- `<div class=\"leading-8\"><span class=\"text-2xl\">文字</span></div>`\n  高度不为 `32px` (`leading-8`):\n  当 `Struct` `font-size` 与内联元素 `font-size` 差距过大时,\n  进行文字对齐时会撑高容器.\n- `<div><img src=\"1.jpg\"></div>` 下边缘存在空隙:\n  `Strut` 默认基于[基线对齐](./inline.md#baseline).\n\n:::\n\n## Block [#block]\n\n[Block box model](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model):\n\n- Break onto a new line.\n- Extend in inline direction to fill space available in its container.\n- `width` and `height` properties are respected.\n- `padding`, `border` and `margin` will push away other elements.\n\n### Block Formatting Context [#block-formatting-context]\n\nBFC 包含创建该上下文元素的所有子元素 (包含性):\n\n- 包含内部所有元素的上下外边距:\n  它们不会跟 BFC 外部的元素产生外边距折叠 (avoid margin collapse).\n- 包含内部所有的浮动元素:\n  计算 BFC 的高度时, 浮动元素也参与计算 (avoid height collapse).\n- 不包含创建了新 BFC 的子元素的内部元素.\n\nBFC 是页面上的一个隔离的独立容器 (隔离性):\n\n- BFC 不会跟外部的浮动元素 (`float box`) 重叠:\n  可用于实现[自适应布局](./column.md).\n- BFC 内部的元素与外部的元素相互隔离, 无法相互影响.\n- 一个元素不能同时存在于两个 BFC 中.\n- 内部的 Box 会在垂直方向, 一个接一个地放置.\n- 每个元素的 `margin box` 的左边, 与包含块 `border box` 的左边相接触.\n- 某些情况下，BFC 中的内容可能会与其他 BFC 中的内容重叠:\n  - 内容太宽, 溢出了容器.\n  - 设置负外边距, 导致内容被拉到容器外部.\n\nCreating BFC:\n\n- 根元素或其它包含它的元素.\n- `overflow`: not `visible` (e.g. `hidden`).\n- `position`: not `static`/`relative` (e.g. `absolute`/`fixed`).\n- `float` elements.\n- `display`: `inline-block`.\n- `display`: `table-cell`/`table-caption`/`table-*h`.\n- `display`: `flow-root`.\n- Flex items: direct children of `flex`/`inline-flex` box.\n- Grid items: direct children of `grid`/`inline-grid` box.\n\n```css\n.bfc-1 {\n  overflow: hidden;\n}\n\n.bfc-2 {\n  display: table-cell;\n  *display: inline-block; /* For IE7 */\n  width: 9999px;\n  *width: auto; /* For IE7 */\n}\n```\n\n## Sizing [#sizing]\n\n`box-sizing`:\n\n- `content-box` (`initial` value).\n- `padding-box`.\n- `border-box`.\n\n```css\n:root {\n  box-sizing: border-box;\n}\n\n*,\n::before,\n::after {\n  box-sizing: inherit;\n}\n```\n\nBox sizing:\n\n- `Intrinsic Sizing` (内在尺寸):\n  表示元素最终的尺寸表现是由内容决定的,\n  e.g. `fit-content`/`min-content`/`max-content`.\n- `Extrinsic Sizing` (外在尺寸):\n  表示元素最终的尺寸表现是由上下文决定的,\n  e.g. `stretch`/`-moz-available`/`-webkit-fill-available`.\n\n## Display [#display]\n\nThe `display` property can have **two parts**: an outer and an inner value:\n\n```css\n/**\n * Modern equivalent of inline-block\n * Outer value: how element behaves with other elements (inline, block)\n * Inner value: how element behaves with its own content (flow, flow-root, grid, flex)\n */\n.display {\n  display: inline flow-root;\n}\n```\n\n- `inline-block` is legacy syntax for `inline flow-root`\n- `display: grid` = `block grid` (outer `block` inferred)\n- `display: inline` = `inline flow` (inner `flow` inferred)\n- `flow-root` creates a new block formatting context explicitly\n\n## Width [#width]\n\n`width`:\n\n- `auto`: initial value.\n- `<length>`.\n- `<percentage>`.\n- `min-content | max-content | fit-content | fit-content(<length-percentage>)`.\n\n`%` width calculate by `containing box` width:\n\n- 普通元素的百分比宽度是相对于父元素 `content box` 宽度计算.\n- 绝对定位元素的百分比宽度是相对于第一个 `position` 不为 `static` 的祖先元素 `padding box` 宽度计算.\n\n### Auto Flow [#auto-flow]\n\nAuto flow with `css-sizing`,\n`fit-content`/`min-content`/`max-content`/`stretch`\nfor `width`/`min-width`/`max-width`/`height`/`min-height`/`max-height`/\n`grid-template-rows`/`grid-template-columns`/`flex-basis`:\n\n- `fit-content`: grow but not overflow.\n\n```css\n.content {\n  width: fit-content;\n  margin: auto;\n}\n\n.button {\n  box-sizing: border-box;\n  width: calc(100% - 30px);\n  width: stretch;\n  height: 40px;\n  margin-right: 15px;\n  margin-left: 15px;\n}\n\n.table {\n  box-sizing: border-box;\n  width: 100%;\n  width: stretch;\n  table-layout: fixed;\n}\n```\n\n### Size Limits [#size-limits]\n\n`min-width` > `max-width` > `width !important`:\n\n```css\n/* 480px */\n.box-1 {\n  min-width: 480px;\n  max-width: 256px;\n}\n\n/* 256px */\n.box-2 {\n  width: 480px !important;\n  max-width: 256px;\n}\n```\n\n## Height [#height]\n\n`%` height calculate by `containing box` height:\n\n- 容器高度为 `auto` (`initial` value) 时, 其高度通常由子元素高度决定:\n  浏览器为避免高度计算死循环, 会忽略子元素百分比高度声明.\n- 容器高度为一个明确值时, 子元素百分比高度才会生效.\n\n### Flow [#flow]\n\n普通文档流是为限定的宽度和无限的高度设计的 (网页元素的默认布局行为):\n\n- 行内元素跟随文字的方向从左到右排列, 当到达容器边缘时会换行.\n- 块级元素会占据完整的一行, 前后都有换行.\n\n这导致处理元素高度的方式跟处理宽度不一样:\n\n`box-sizing` 仍然会影响高度, 但最好避免给元素指定明确的高度.\n容器的高度由内容 (子元素) 天然地决定, 而不是容器自己决定.\n\n### Viewport [#viewport]\n\n```css\n.my-element {\n  height: 100vh; /* Fallback for browsers that do not support Custom Properties */\n  height: calc(var(--vh, 1vh) * 100);\n}\n```\n\n```ts\nwindow.addEventListener('resize', () => {\n  // Get viewport height and multiple it by 1% to get a value for a vh unit\n  const vh = window.innerHeight * 0.01\n  document.documentElement.style.setProperty('--vh', `${vh}px`)\n})\n```\n\n:::tip[`dvh`]\n\n`dvh` 在移动端上会产生抖动问题, 当用户从首屏开始滚动时, 导航栏的消失会导致 `100dvh` 的值发生突变.\n因此, 只有在不需要上下滚动的页面才用 `dvh`.\n\n:::\n\n## Aspect Ratio [#aspect-ratio]\n\nThings can break [`aspect-ratio`](https://frontendmasters.com/blog/things-that-can-break-aspect-ratio-in-css):\n\n- Setting both dimensions: setting `inline-size` and `block-size` simultaneously.\n- Stretching element: `align-items: stretch`.\n- Content that forces height: inner elements may force the height of the parent.\n\n## Margin [#margin]\n\n`%` margin calculate by `containing block` inline size (`width`),\ninclude `margin-top` and `margin-bottom`.\n\n### Auto [#auto]\n\nCSS2 visual formatting model:\n\n- If both margin-left and margin-right are auto,\n  their used values are equal.\n- If margin-top, or margin-bottom are auto,\n  their used value is 0.\n\n### Negative [#negative]\n\nNegative `margin` change layout flow:\n\n- Negative `margin-top`/`margin-left`: pull self up/left.\n- Negative `margin-bottom`/`margin-right`: pull sibling up/left, overlapping self.\n- Negative `margin` along `float` direction: pull self.\n- Negative `margin` opposite `float` direction: pull sibling.\n\n```css\n.content {\n  float: left;\n  width: 100%;\n  margin-right: -200px;\n}\n\n.sidebar {\n  float: left;\n  width: 200px;\n}\n```\n\nNegative horizontal `margin` on `initial` width element make `width` **stretch**\n(just like positive `padding`):\n\n```css\n/* ul width = 100% + 20px */\nul {\n  margin-right: -20px;\n}\n\nul > li {\n  float: left;\n  width: 100px;\n  margin-right: 20px;\n}\n\n.blockquote {\n  margin: 2rem -2rem;\n}\n```\n\n### Collapse [#collapse]\n\n[`margin` collapsing occasion](https://developer.mozilla.org/docs/Web/CSS/CSS_Box_Model/Mastering_margin_collapsing):\n\n- Adjacent siblings: 1's `margin-bottom` with 2's `margin-top`.\n- No content separating parent and descendants:\n  - No `border`/`padding`/`inline part`/`BFC created`/`clear`:\n    can't separate parents `margin-top` from its descendant blocks `margin-top`.\n  - No `border`/`padding`/`inline content`/`height`/`min-height`:\n    can't separate parents `margin-bottom` from its descendant blocks `margin-bottom`.\n  - Collapsed `margin` ends up **outside the parent**.\n- Empty blocks:\n  no `border`/`padding`/`inline content`/`height`/`min-height`\n  to separate block's `margin-top` from its `margin-bottom`.\n\n[![Margin Collapse](<",i.src??i,">)](https://www.jonathan-harrell.com/blog/what%E2%80%99s-the-deal-with-margin-collapse)\n\n`margin` collapsing calculation:\n\n- 正正取大值.\n- 正负值相加.\n- 负负最负值.\n\n`margin` collapsing prevention:\n\n- BFC creation: add `overflow: auto` to container.\n- Add `padding`.\n- Add `border`.\n\n:::tip[Never Collapse]\n\nMargin collapsing only happen to **normal** block box **vertical** direction:\n\n- [Line box](#line-box) margin **never collapse**.\n- `float` box margin **never collapse**.\n- `absolute`/`fixed` positioned box margin **never collapse**.\n- `flex` children.\n- `grid` children.\n\n:::\n\n### Invalid [#invalid]\n\n- `display: inline` 非替换元素 vertical `margin` 无效.\n- `display: table-cell`/`display: table-row` 元素 `margin` 无效: e.g. `<tr>`, `<td>`.\n- `position: absolute` 绝对定位元素未定位方向 (`auto`) `margin`:\n  `.absolute { top: 10%; left: 30%; }` `margin-right` 与 `margin-bottom` 改变了外部尺寸,\n  但无法影响兄弟元素布局.\n- 定高容器**子元素**的 `margin-bottom` 或者定宽容器**子元素**的 `margin-right` 的定位作用失效.\n\n## Padding [#padding]\n\n`%` padding calculate by `containing block` inline size (`width`),\ninclude `padding-top` and `padding-bottom`:\n\n```css\n.box {\n  position: relative;\n  padding: 10% 50%;\n}\n\n.box > img {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n}\n```\n\n## Overflow [#overflow]\n\n[`overflow`](https://developer.mozilla.org/docs/Web/CSS/overflow):\n\n- `visible`.\n- `hidden`: 溢出隐藏基于 `padding box`.\n- `clip`.\n- `scroll`.\n- `auto`.\n\n## Line Height [#line-height]\n\n### Inline Element [#inline-element]\n\n行间距:\n\n- 半行间距 = `(line-height * font-size - font-size) / 2`.\n- 行间距 = 第一行下半行间距 + 第二行上半行间距.\n\n### Inheritance [#inheritance]\n\n`line-height` 继承:\n\n- `%` 与 `em` 继承计算值, `number` 继承数值.\n- `line-height` 最好使用 `number`, 使得子代继承 `line-height` 时文字正常排版,\n  不会出现 `line-height` `<` `font-size` 导致文字重叠的现象.\n- Inline level element:\n  由于 `line-height` 可继承, 一般给父元素设置 `line-height` 即可,\n  会自动作用至容器内所有内联元素.\n- Block level element:\n  由于行框盒子幽灵空白节点的存在,\n  `line-height * font-size` 会决定 block level element 内部元素的最小高度,\n  e.g. `<div><span></span></div>` 高度不为 `0`.\n\n## Vertical Align [#vertical-align]\n\n`vertical-align`:\n\n- 线类: `baseline`, `top`, `middle`, `bottom`.\n- 文本类: `text-top`, `text-bottom`.\n- 上标下标类: `sub`, `super`.\n- 数值: 基于 `baseline` 上移 (正数) / 下移 (负数).\n- 百分比: calculate by `line-height`.\n\n[![Vertical Align](<",a.src??a,'>)](https://developer.mozilla.org/docs/Web/CSS/vertical-align)\n\n### Middle [#middle]\n\nThe `middle` value is **not** exact middle of line:\n\n```css\n/* middle = baseline + (x-height / 2) */\n.text {\n  vertical-align: middle;\n}\n```\n\nIt\'s calculated from `font` metrics and `line-height`,\nso it may not align exactly at center.\n\n### Applicable Elements [#applicable-elements]\n\n`vertical-align` 作用元素:\n\n- [Inline level element](https://developer.mozilla.org/docs/Web/HTML/Inline_elements):\n  - `<span>`/`<strong>`/`<em>`.\n  - `<img>`/`<button>`/`<input>`.\n  - `::before`/`::after`.\n- `display: table-cell` 元素.\n- 用 `display: inline-*` 或 `display: table-cell` **以外**的方式\n  创建 `Box Formatting Context` 后,\n  `vertical-align` 不再起作用.\n- 当 `line-height` 过小时, `vertical-align` 在视觉上失效,\n  调整 `line-height` 至足够大时, `vertical-align` 正常起作用.\n\n## Stacking [#stacking]\n\n### Level [#level]\n\nPositioned element (non-`static` `position`), `flex` box, `grid` box\ncan use the `z-index` property to adjust its stacking level:\n\n数值越大, 处于可视的优先级越大.\n\n### Context [#context]\n\n[Stacking context creation](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context):\n\n- The root element `<html>` forms the `root stacking context`.\n- `absolute`/`relative` element with non-`auto` `z-index`.\n- `fixed`/`sticky` element.\n- `flex` children with non-`auto` `z-index`.\n- `grid` children with non-`auto` `z-index`.\n- `opacity` `<` $100\\%$ element.\n- non-`normal` `mix-blend-mode` element.\n- `transform` element.\n- `perspective` element.\n- `clip-path` element.\n- `mask`/`mask-image`/`mask-border` element.\n- `filter` element.\n- `backdrop-filter` element.\n- `isolation: isolate` element.\n- `container-type` set to `size` or `inline-size` (container queries).\n- `will-change` above properties element.\n- `contain` `strict`/`content`/`layout`/`paint` element.\n\n:::tip[Explicit Stacking Context]\n\n`isolation: isolate` is the most **explicit** way to create a new stacking context:\n\n```css\n.container {\n  isolation: isolate;\n}\n```\n\nThis is useful when you want to create a stacking context without side effects from other properties like `opacity` or `transform`.\n\n:::\n\nThe `z-index` of elements inside of a `stacking context`\nare always **relative to parent** current order in its own `stacking context`.\n\n```html\n<!-- .bottom > .inner is on top -->\n<div class="top">\n  <div class="inner"></div>\n</div>\n<div class="bottom">\n  <div class="inner"></div>\n</div>\n\n<style>\n  .top,\n  .bottom {\n    position: relative;\n    width: 250px;\n    padding: 80px 20px;\n  }\n\n  .top {\n    z-index: 1;\n  }\n\n  .bottom {\n    z-index: 2;\n  }\n\n  .top > .inner {\n    z-index: 999;\n  }\n\n  .bottom > .inner {\n    z-index: 2;\n  }\n</style>\n```\n\n### Order [#order]\n\n- The background and borders of the root element.\n- Descendant non-positioned blocks, in order of **appearance in the HTML**.\n- Descendant positioned elements, in order of **appearance in the HTML**.\n\n[![Stacking Order](<',o.src??o,`>)](https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index/Stacking_without_z-index)

\`\`\`css
.box {
  /* 创建层叠上下文 */
  position: relative;
  z-index: 0;
  background-image: url('1.png');
}

.box::before,
.box::after {
  position: absolute;
  z-index: -1;
  content: '';
}

.box::before {
  background-image: url('2.png');
}

.box::after {
  background-image: url('3.png');
}
\`\`\`

\`\`\`html
<div class="container">
  <div class="page">标题和内容</div>
</div>

<style>
  .container {
    /* 创建层叠上下文 */
    position: relative;
    z-index: 0;
    background-color: #666;
  }

  .page {
    position: relative;
    background-color: #f4f39e;
  }

  /* 边角卷边阴影 */
  .page::before,
  .page::after {
    /* 层叠上下文（灰色背景）之上, 定位元素（黄色纸张）之下 */
    position: absolute;
    z-index: -1;
    width: 90%;
    height: 20%;
    content: '';
    box-shadow: 0 8px 16px rgb(0 0 0 / 30%);
  }

  /* 边角卷边阴影定位和角度控制 */
  .page::before {
    bottom: 0;
    left: 0;
    transform: skew(-15deg) rotate(-5deg);
    transform-origin: left bottom;
  }

  .page::after {
    right: 0;
    bottom: 0;
    transform: skew(15deg) rotate(5deg);
    transform-origin: right bottom;
  }
</style>
\`\`\`

## Layout [#layout]

CSS has **multiple layout algorithms**:

- Normal flow (default)
- Positioning (\`relative\`, \`absolute\`, \`fixed\`, \`sticky\`)
- Flexbox
- Grid
- Table layout (legacy)
- Float (legacy)
- Multi-column

Specific properties let you opt into different layout algorithms.

:::tip[Gall's Law]

> All complex systems that work evolved from simple systems that worked.

CSS Layout started with a single layout algorithm called **normal flow**.
All subsequent layout algorithms (positioning, Flexbox, Grid) built upon these foundational concepts.

:::

## References [#references]

- Box [model](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model).
- Layout [fundamentals](https://polypane.app/blog/understanding-the-fundamentals-of-css-layout).
`]}):null}var l=e=>[{content:`Box model:`},{content:"Inline-level box:\n`display` 属性为 `inline`, `inline-block`, `inline-table` 的元素,\n会生成 inline-level box, 并且参与 `Inline Formatting Context` (IFC)."},{content:"Block-level box:\n`display` 属性为 `block`, `list-item`, `table` 的元素,\n会生成 block-level box, 并且参与 `Block Formatting Context` (BFC)."},{content:"`Flex Formatting Context` (FFC)."},{content:"`Grid Formatting Context` (GFC)."},{content:`Inline`,id:`inline`},{content:`Inline box model:`},{content:`Not break onto a new line.`},{content:"`width` and `height` properties will not apply."},{content:"Vertical `padding`, `border` and `margin` will not push away other inline boxes."},{content:"Horizontal `padding`, `border` and `margin` will push away other inline boxes."},{content:"`display: inline-block`:"},{content:`Not break onto a new line.`},{content:"`width` and `height` properties are respected."},{content:"`padding`, `border` and `margin` will push away other elements."},{content:`Content Area`,id:`content-area`},{content:`Character box/em-box/selection box:`},{content:`一种围绕文字看不见的盒子,
其大小仅受字符本身特性控制,
一般将选中区域等价于此盒子.`},{content:`Inline Box`,id:`inline-box`},{content:`内联元素形成外部内联盒子, 让元素不成块显示, 而是排成一行.`},{content:"水平间距可通过 `padding-inline`/`border-inline`/`margin-inline` 调整,\n垂直间距可通过 `line-height`/`vertical-align` 调整,\n垂直间距**不受** `padding-block`/`border-block`/`margin-block` 影响."},{content:"`<span>`/`<a>`/`<em>` tag 会产生一般内联盒子."},{content:`Bare text 会产生匿名内联盒子.`},{content:`Decoration Break`,id:`decoration-break`},{content:`Inline elements can wrap across lines, and their box is "sliced" at line breaks:`},{content:"`box-decoration-break: slice` (default): Box is sliced at line breaks"},{content:"`box-decoration-break: clone`: Each line segment gets its own complete box"},{content:`Useful for inline elements with borders/backgrounds that wrap across multiple lines.`},{content:`Line Box`,id:`line-box`},{content:`每一行会形成一个行框盒子.`},{content:"每个行框盒子的前面有一个**幽灵空白节点**\n(zero-width inline box with the element's `font` and `line height` properties).\n父元素的 `line-height` 会幽灵空白节点产生作用."},{content:"将内联元素设置为 `display: inline-block` 可以消除幽灵空白节点."},{content:`Lines Containing Box`,id:`lines-containing-box`},{content:"`<p>` tag 会形成一个包含盒子, 此盒子由一行一行的行框盒子组成."},{content:"在很多情况下, 容器高度**莫名奇妙**变大,\n都是行框盒子幽灵空白节点 (`Strut`), `line-height`, `vertical-align` 共同作用的结果:"},{content:"容器内部除了显式的内联元素外, 每行还存在幽灵空白节点 (`Strut`)."},{content:"`line-height` 可继承, 且基于 `font-size` 进行计算."},{content:"`vertical-align` 默认对齐方式为基线对齐 (`baseline`)."},{content:`常见例子有:`},{content:"`<div><span></span></div>` 高度不为 `0`:\n`Strut` 撑高容器."},{content:'`<div class="leading-8"><span class="text-2xl">文字</span></div>`\n高度不为 `32px` (`leading-8`):\n当 `Struct` `font-size` 与内联元素 `font-size` 差距过大时,\n进行文字对齐时会撑高容器.'},{content:'`<div><img src="1.jpg"></div>` 下边缘存在空隙:\n`Strut` 默认基于基线对齐.'},{content:`Block`,id:`block`},{content:`Block box model:`},{content:`Break onto a new line.`},{content:`Extend in inline direction to fill space available in its container.`},{content:"`width` and `height` properties are respected."},{content:"`padding`, `border` and `margin` will push away other elements."},{content:`Block Formatting Context`,id:`block-formatting-context`},{content:`BFC 包含创建该上下文元素的所有子元素 (包含性):`},{content:`包含内部所有元素的上下外边距:
它们不会跟 BFC 外部的元素产生外边距折叠 (avoid margin collapse).`},{content:`包含内部所有的浮动元素:
计算 BFC 的高度时, 浮动元素也参与计算 (avoid height collapse).`},{content:`不包含创建了新 BFC 的子元素的内部元素.`},{content:`BFC 是页面上的一个隔离的独立容器 (隔离性):`},{content:"BFC 不会跟外部的浮动元素 (`float box`) 重叠:\n可用于实现自适应布局."},{content:`BFC 内部的元素与外部的元素相互隔离, 无法相互影响.`},{content:`一个元素不能同时存在于两个 BFC 中.`},{content:`内部的 Box 会在垂直方向, 一个接一个地放置.`},{content:"每个元素的 `margin box` 的左边, 与包含块 `border box` 的左边相接触."},{content:`某些情况下，BFC 中的内容可能会与其他 BFC 中的内容重叠:`},{content:`内容太宽, 溢出了容器.`},{content:`设置负外边距, 导致内容被拉到容器外部.`},{content:`Creating BFC:`},{content:`根元素或其它包含它的元素.`},{content:"`overflow`: not `visible` (e.g. `hidden`)."},{content:"`position`: not `static`/`relative` (e.g. `absolute`/`fixed`)."},{content:"`float` elements."},{content:"`display`: `inline-block`."},{content:"`display`: `table-cell`/`table-caption`/`table-*h`."},{content:"`display`: `flow-root`."},{content:"Flex items: direct children of `flex`/`inline-flex` box."},{content:"Grid items: direct children of `grid`/`inline-grid` box."},{content:`Sizing`,id:`sizing`},{content:"`box-sizing`:"},{content:"`content-box` (`initial` value)."},{content:"`padding-box`."},{content:"`border-box`."},{content:`Box sizing:`},{content:"`Intrinsic Sizing` (内在尺寸):\n表示元素最终的尺寸表现是由内容决定的,\ne.g. `fit-content`/`min-content`/`max-content`."},{content:"`Extrinsic Sizing` (外在尺寸):\n表示元素最终的尺寸表现是由上下文决定的,\ne.g. `stretch`/`-moz-available`/`-webkit-fill-available`."},{content:`Display`,id:`display`},{content:"The `display` property can have **two parts**: an outer and an inner value:"},{content:"`inline-block` is legacy syntax for `inline flow-root`"},{content:"`display: grid` = `block grid` (outer `block` inferred)"},{content:"`display: inline` = `inline flow` (inner `flow` inferred)"},{content:"`flow-root` creates a new block formatting context explicitly"},{content:`Width`,id:`width`},{content:"`width`:"},{content:"`auto`: initial value."},{content:"`<length>`."},{content:"`<percentage>`."},{content:"`min-content | max-content | fit-content | fit-content(<length-percentage>)`."},{content:"`%` width calculate by `containing box` width:"},{content:"普通元素的百分比宽度是相对于父元素 `content box` 宽度计算."},{content:"绝对定位元素的百分比宽度是相对于第一个 `position` 不为 `static` 的祖先元素 `padding box` 宽度计算."},{content:`Auto Flow`,id:`auto-flow`},{content:"Auto flow with `css-sizing`,\n`fit-content`/`min-content`/`max-content`/`stretch`\nfor `width`/`min-width`/`max-width`/`height`/`min-height`/`max-height`/\n`grid-template-rows`/`grid-template-columns`/`flex-basis`:"},{content:"`fit-content`: grow but not overflow."},{content:`Size Limits`,id:`size-limits`},{content:"`min-width` > `max-width` > `width !important`:"},{content:`Height`,id:`height`},{content:"`%` height calculate by `containing box` height:"},{content:"容器高度为 `auto` (`initial` value) 时, 其高度通常由子元素高度决定:\n浏览器为避免高度计算死循环, 会忽略子元素百分比高度声明."},{content:`容器高度为一个明确值时, 子元素百分比高度才会生效.`},{content:`Flow`,id:`flow`},{content:`普通文档流是为限定的宽度和无限的高度设计的 (网页元素的默认布局行为):`},{content:`行内元素跟随文字的方向从左到右排列, 当到达容器边缘时会换行.`},{content:`块级元素会占据完整的一行, 前后都有换行.`},{content:`这导致处理元素高度的方式跟处理宽度不一样:`},{content:"`box-sizing` 仍然会影响高度, 但最好避免给元素指定明确的高度.\n容器的高度由内容 (子元素) 天然地决定, 而不是容器自己决定."},{content:`Viewport`,id:`viewport`},{content:"`dvh` 在移动端上会产生抖动问题, 当用户从首屏开始滚动时, 导航栏的消失会导致 `100dvh` 的值发生突变.\n因此, 只有在不需要上下滚动的页面才用 `dvh`."},{content:`Aspect Ratio`,id:`aspect-ratio`},{content:"Things can break `aspect-ratio`:"},{content:"Setting both dimensions: setting `inline-size` and `block-size` simultaneously."},{content:"Stretching element: `align-items: stretch`."},{content:`Content that forces height: inner elements may force the height of the parent.`},{content:`Margin`,id:`margin`},{content:"`%` margin calculate by `containing block` inline size (`width`),\ninclude `margin-top` and `margin-bottom`."},{content:`Auto`,id:`auto`},{content:`CSS2 visual formatting model:`},{content:`If both margin-left and margin-right are auto,
their used values are equal.`},{content:`If margin-top, or margin-bottom are auto,
their used value is 0.`},{content:`Negative`,id:`negative`},{content:"Negative `margin` change layout flow:"},{content:"Negative `margin-top`/`margin-left`: pull self up/left."},{content:"Negative `margin-bottom`/`margin-right`: pull sibling up/left, overlapping self."},{content:"Negative `margin` along `float` direction: pull self."},{content:"Negative `margin` opposite `float` direction: pull sibling."},{content:"Negative horizontal `margin` on `initial` width element make `width` **stretch**\n(just like positive `padding`):"},{content:`Collapse`,id:`collapse`},{content:"`margin` collapsing occasion:"},{content:"Adjacent siblings: 1's `margin-bottom` with 2's `margin-top`."},{content:`No content separating parent and descendants:`},{content:"No `border`/`padding`/`inline part`/`BFC created`/`clear`:\ncan't separate parents `margin-top` from its descendant blocks `margin-top`."},{content:"No `border`/`padding`/`inline content`/`height`/`min-height`:\ncan't separate parents `margin-bottom` from its descendant blocks `margin-bottom`."},{content:"Collapsed `margin` ends up **outside the parent**."},{content:"Empty blocks:\nno `border`/`padding`/`inline content`/`height`/`min-height`\nto separate block's `margin-top` from its `margin-bottom`."},{content:"`margin` collapsing calculation:"},{content:`正正取大值.`},{content:`正负值相加.`},{content:`负负最负值.`},{content:"`margin` collapsing prevention:"},{content:"BFC creation: add `overflow: auto` to container."},{content:"Add `padding`."},{content:"Add `border`."},{content:`Margin collapsing only happen to **normal** block box **vertical** direction:`},{content:`Line box margin **never collapse**.`},{content:"`float` box margin **never collapse**."},{content:"`absolute`/`fixed` positioned box margin **never collapse**."},{content:"`flex` children."},{content:"`grid` children."},{content:`Invalid`,id:`invalid`},{content:"`display: inline` 非替换元素 vertical `margin` 无效."},{content:"`display: table-cell`/`display: table-row` 元素 `margin` 无效: e.g. `<tr>`, `<td>`."},{content:"`position: absolute` 绝对定位元素未定位方向 (`auto`) `margin`:\n`.absolute { top: 10%; left: 30%; }` `margin-right` 与 `margin-bottom` 改变了外部尺寸,\n但无法影响兄弟元素布局."},{content:"定高容器**子元素**的 `margin-bottom` 或者定宽容器**子元素**的 `margin-right` 的定位作用失效."},{content:`Padding`,id:`padding`},{content:"`%` padding calculate by `containing block` inline size (`width`),\ninclude `padding-top` and `padding-bottom`:"},{content:`Overflow`,id:`overflow`},{content:"`overflow`:"},{content:"`visible`."},{content:"`hidden`: 溢出隐藏基于 `padding box`."},{content:"`clip`."},{content:"`scroll`."},{content:"`auto`."},{content:`Line Height`,id:`line-height`},{content:`Inline Element`,id:`inline-element`},{content:`行间距:`},{content:"半行间距 = `(line-height * font-size - font-size) / 2`."},{content:`行间距 = 第一行下半行间距 + 第二行上半行间距.`},{content:`Inheritance`,id:`inheritance`},{content:"`line-height` 继承:"},{content:"`%` 与 `em` 继承计算值, `number` 继承数值."},{content:"`line-height` 最好使用 `number`, 使得子代继承 `line-height` 时文字正常排版,\n不会出现 `line-height` `<` `font-size` 导致文字重叠的现象."},{content:"Inline level element:\n由于 `line-height` 可继承, 一般给父元素设置 `line-height` 即可,\n会自动作用至容器内所有内联元素."},{content:"Block level element:\n由于行框盒子幽灵空白节点的存在,\n`line-height * font-size` 会决定 block level element 内部元素的最小高度,\ne.g. `<div><span></span></div>` 高度不为 `0`."},{content:`Vertical Align`,id:`vertical-align`},{content:"`vertical-align`:"},{content:"线类: `baseline`, `top`, `middle`, `bottom`."},{content:"文本类: `text-top`, `text-bottom`."},{content:"上标下标类: `sub`, `super`."},{content:"数值: 基于 `baseline` 上移 (正数) / 下移 (负数)."},{content:"百分比: calculate by `line-height`."},{content:`Middle`,id:`middle`},{content:"The `middle` value is **not** exact middle of line:"},{content:"It's calculated from `font` metrics and `line-height`,\nso it may not align exactly at center."},{content:`Applicable Elements`,id:`applicable-elements`},{content:"`vertical-align` 作用元素:"},{content:`Inline level element:`},{content:"`<span>`/`<strong>`/`<em>`."},{content:"`<img>`/`<button>`/`<input>`."},{content:"`::before`/`::after`."},{content:"`display: table-cell` 元素."},{content:"用 `display: inline-*` 或 `display: table-cell` **以外**的方式\n创建 `Box Formatting Context` 后,\n`vertical-align` 不再起作用."},{content:"当 `line-height` 过小时, `vertical-align` 在视觉上失效,\n调整 `line-height` 至足够大时, `vertical-align` 正常起作用."},{content:`Stacking`,id:`stacking`},{content:`Level`,id:`level`},{content:"Positioned element (non-`static` `position`), `flex` box, `grid` box\ncan use the `z-index` property to adjust its stacking level:"},{content:`数值越大, 处于可视的优先级越大.`},{content:`Context`,id:`context`},{content:`Stacking context creation:`},{content:"The root element `<html>` forms the `root stacking context`."},{content:"`absolute`/`relative` element with non-`auto` `z-index`."},{content:"`fixed`/`sticky` element."},{content:"`flex` children with non-`auto` `z-index`."},{content:"`grid` children with non-`auto` `z-index`."},{content:"`opacity` `<` $100\\%$ element."},{content:"non-`normal` `mix-blend-mode` element."},{content:"`transform` element."},{content:"`perspective` element."},{content:"`clip-path` element."},{content:"`mask`/`mask-image`/`mask-border` element."},{content:"`filter` element."},{content:"`backdrop-filter` element."},{content:"`isolation: isolate` element."},{content:"`container-type` set to `size` or `inline-size` (container queries)."},{content:"`will-change` above properties element."},{content:"`contain` `strict`/`content`/`layout`/`paint` element."},{content:"`isolation: isolate` is the most **explicit** way to create a new stacking context:"},{content:"This is useful when you want to create a stacking context without side effects from other properties like `opacity` or `transform`."},{content:"The `z-index` of elements inside of a `stacking context`\nare always **relative to parent** current order in its own `stacking context`."},{content:`Order`,id:`order`},{content:`The background and borders of the root element.`},{content:`Descendant non-positioned blocks, in order of **appearance in the HTML**.`},{content:`Descendant positioned elements, in order of **appearance in the HTML**.`},{content:`Layout`,id:`layout`},{content:`CSS has **multiple layout algorithms**:`},{content:`Normal flow (default)`},{content:"Positioning (`relative`, `absolute`, `fixed`, `sticky`)"},{content:`Flexbox`},{content:`Grid`},{content:`Table layout (legacy)`},{content:`Float (legacy)`},{content:`Multi-column`},{content:`Specific properties let you opt into different layout algorithms.`},{content:`> All complex systems that work evolved from simple systems that worked.`},{content:`CSS Layout started with a single layout algorithm called **normal flow**.
All subsequent layout algorithms (positioning, Flexbox, Grid) built upon these foundational concepts.`},{content:`References`,id:`references`},{content:`Box model.`},{content:`Layout fundamentals.`}],u=e=>[{depth:2,url:`#inline`,title:n.jsx(n.Fragment,{children:`Inline`})},{depth:3,url:`#content-area`,title:n.jsx(n.Fragment,{children:`Content Area`})},{depth:3,url:`#inline-box`,title:n.jsx(n.Fragment,{children:`Inline Box`})},{depth:3,url:`#decoration-break`,title:n.jsx(n.Fragment,{children:`Decoration Break`})},{depth:3,url:`#line-box`,title:n.jsx(n.Fragment,{children:`Line Box`})},{depth:3,url:`#lines-containing-box`,title:n.jsx(n.Fragment,{children:`Lines Containing Box`})},{depth:2,url:`#block`,title:n.jsx(n.Fragment,{children:`Block`})},{depth:3,url:`#block-formatting-context`,title:n.jsx(n.Fragment,{children:`Block Formatting Context`})},{depth:2,url:`#sizing`,title:n.jsx(n.Fragment,{children:`Sizing`})},{depth:2,url:`#display`,title:n.jsx(n.Fragment,{children:`Display`})},{depth:2,url:`#width`,title:n.jsx(n.Fragment,{children:`Width`})},{depth:3,url:`#auto-flow`,title:n.jsx(n.Fragment,{children:`Auto Flow`})},{depth:3,url:`#size-limits`,title:n.jsx(n.Fragment,{children:`Size Limits`})},{depth:2,url:`#height`,title:n.jsx(n.Fragment,{children:`Height`})},{depth:3,url:`#flow`,title:n.jsx(n.Fragment,{children:`Flow`})},{depth:3,url:`#viewport`,title:n.jsx(n.Fragment,{children:`Viewport`})},{depth:2,url:`#aspect-ratio`,title:n.jsx(n.Fragment,{children:`Aspect Ratio`})},{depth:2,url:`#margin`,title:n.jsx(n.Fragment,{children:`Margin`})},{depth:3,url:`#auto`,title:n.jsx(n.Fragment,{children:`Auto`})},{depth:3,url:`#negative`,title:n.jsx(n.Fragment,{children:`Negative`})},{depth:3,url:`#collapse`,title:n.jsx(n.Fragment,{children:`Collapse`})},{depth:3,url:`#invalid`,title:n.jsx(n.Fragment,{children:`Invalid`})},{depth:2,url:`#padding`,title:n.jsx(n.Fragment,{children:`Padding`})},{depth:2,url:`#overflow`,title:n.jsx(n.Fragment,{children:`Overflow`})},{depth:2,url:`#line-height`,title:n.jsx(n.Fragment,{children:`Line Height`})},{depth:3,url:`#inline-element`,title:n.jsx(n.Fragment,{children:`Inline Element`})},{depth:3,url:`#inheritance`,title:n.jsx(n.Fragment,{children:`Inheritance`})},{depth:2,url:`#vertical-align`,title:n.jsx(n.Fragment,{children:`Vertical Align`})},{depth:3,url:`#middle`,title:n.jsx(n.Fragment,{children:`Middle`})},{depth:3,url:`#applicable-elements`,title:n.jsx(n.Fragment,{children:`Applicable Elements`})},{depth:2,url:`#stacking`,title:n.jsx(n.Fragment,{children:`Stacking`})},{depth:3,url:`#level`,title:n.jsx(n.Fragment,{children:`Level`})},{depth:3,url:`#context`,title:n.jsx(n.Fragment,{children:`Context`})},{depth:3,url:`#order`,title:n.jsx(n.Fragment,{children:`Order`})},{depth:2,url:`#layout`,title:n.jsx(n.Fragment,{children:`Layout`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function d(e){let t={a:`a`,annotation:`annotation`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,math:`math`,mi:`mi`,mn:`mn`,mrow:`mrow`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:s,CalloutDescription:c,CalloutTitle:l}=t;return s||p(`CalloutContainer`,!0),c||p(`CalloutDescription`,!0),l||p(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://learn.shayhowe.com/html-css/opening-the-box-model`,children:`Box model`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTML/Inline_elements`,children:`Inline-level box`}),`:
`,n.jsx(t.code,{children:`display`}),` 属性为 `,n.jsx(t.code,{children:`inline`}),`, `,n.jsx(t.code,{children:`inline-block`}),`, `,n.jsx(t.code,{children:`inline-table`}),` 的元素,
会生成 inline-level box, 并且参与 `,n.jsx(t.code,{children:`Inline Formatting Context`}),` (IFC).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTML/Block-level_elements`,children:`Block-level box`}),`:
`,n.jsx(t.code,{children:`display`}),` 属性为 `,n.jsx(t.code,{children:`block`}),`, `,n.jsx(t.code,{children:`list-item`}),`, `,n.jsx(t.code,{children:`table`}),` 的元素,
会生成 block-level box, 并且参与 `,n.jsx(t.code,{children:`Block Formatting Context`}),` (BFC).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Flex Formatting Context`}),` (FFC).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Grid Formatting Context`}),` (GFC).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`inline`,children:`Inline`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model#the_box_model_and_inline_boxes`,children:`Inline box model`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Not break onto a new line.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`width`}),` and `,n.jsx(t.code,{children:`height`}),` properties will not apply.`]}),`
`,n.jsxs(t.li,{children:[`Vertical `,n.jsx(t.code,{children:`padding`}),`, `,n.jsx(t.code,{children:`border`}),` and `,n.jsx(t.code,{children:`margin`}),` will not push away other inline boxes.`]}),`
`,n.jsxs(t.li,{children:[`Horizontal `,n.jsx(t.code,{children:`padding`}),`, `,n.jsx(t.code,{children:`border`}),` and `,n.jsx(t.code,{children:`margin`}),` will push away other inline boxes.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Flow_Layout/Intro_to_formatting_contexts#inline_formatting_contexts`,children:n.jsx(t.img,{alt:`Inline Box Model`,src:r})})}),`
`,n.jsxs(s,{type:`warning`,children:[n.jsx(l,{children:`Inline Block Element`}),n.jsxs(c,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model#using_display_inline-block`,children:n.jsx(t.code,{children:`display: inline-block`})}),`:`]}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Not break onto a new line.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`width`}),` and `,n.jsx(t.code,{children:`height`}),` properties are respected.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding`}),`, `,n.jsx(t.code,{children:`border`}),` and `,n.jsx(t.code,{children:`margin`}),` will push away other elements.`]}),`
`]})]})]}),`
`,n.jsx(t.h3,{id:`content-area`,children:`Content Area`}),`
`,n.jsx(t.p,{children:`Character box/em-box/selection box:`}),`
`,n.jsx(t.p,{children:`一种围绕文字看不见的盒子,
其大小仅受字符本身特性控制,
一般将选中区域等价于此盒子.`}),`
`,n.jsx(t.h3,{id:`inline-box`,children:`Inline Box`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内联元素形成外部内联盒子, 让元素不成块显示, 而是排成一行.`}),`
`,n.jsxs(t.li,{children:[`水平间距可通过 `,n.jsx(t.code,{children:`padding-inline`}),`/`,n.jsx(t.code,{children:`border-inline`}),`/`,n.jsx(t.code,{children:`margin-inline`}),` 调整,
垂直间距可通过 `,n.jsx(t.code,{children:`line-height`}),`/`,n.jsx(t.code,{children:`vertical-align`}),` 调整,
垂直间距`,n.jsx(t.strong,{children:`不受`}),` `,n.jsx(t.code,{children:`padding-block`}),`/`,n.jsx(t.code,{children:`border-block`}),`/`,n.jsx(t.code,{children:`margin-block`}),` 影响.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<span>`}),`/`,n.jsx(t.code,{children:`<a>`}),`/`,n.jsx(t.code,{children:`<em>`}),` tag 会产生一般内联盒子.`]}),`
`,n.jsx(t.li,{children:`Bare text 会产生匿名内联盒子.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::first-line </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`decoration-break`,children:`Decoration Break`}),`
`,n.jsx(t.p,{children:`Inline elements can wrap across lines, and their box is "sliced" at line breaks:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`box-decoration-break: slice`}),` (default): Box is sliced at line breaks`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`box-decoration-break: clone`}),`: Each line segment gets its own complete box`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-decoration-break</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">clone</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Useful for inline elements with borders/backgrounds that wrap across multiple lines.`}),`
`,n.jsx(t.h3,{id:`line-box`,children:`Line Box`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`每一行会形成一个行框盒子.`}),`
`,n.jsxs(t.li,{children:[`每个行框盒子的前面有一个`,n.jsx(t.a,{href:`https://www.w3.org/TR/CSS22/visudet.html#strut`,children:n.jsx(t.strong,{children:`幽灵空白节点`})}),`
(zero-width inline box with the element's `,n.jsx(t.code,{children:`font`}),` and `,n.jsx(t.code,{children:`line height`}),` properties).
父元素的 `,n.jsx(t.code,{children:`line-height`}),` 会幽灵空白节点产生作用.`]}),`
`,n.jsxs(t.li,{children:[`将内联元素设置为 `,n.jsx(t.code,{children:`display: inline-block`}),` 可以消除幽灵空白节点.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`lines-containing-box`,children:`Lines Containing Box`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`<p>`}),` tag 会形成一个包含盒子, 此盒子由一行一行的行框盒子组成.`]}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:`Box Height`}),n.jsxs(c,{children:[n.jsxs(t.p,{children:[`在很多情况下, 容器高度`,n.jsx(t.strong,{children:`莫名奇妙`}),`变大,
都是行框盒子幽灵空白节点 (`,n.jsx(t.code,{children:`Strut`}),`), `,n.jsx(t.code,{children:`line-height`}),`, `,n.jsx(t.code,{children:`vertical-align`}),` 共同作用的结果:`]}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`容器内部除了显式的内联元素外, 每行还存在幽灵空白节点 (`,n.jsx(t.code,{children:`Strut`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`line-height`}),` 可继承, 且基于 `,n.jsx(t.code,{children:`font-size`}),` 进行计算.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`vertical-align`}),` 默认对齐方式为基线对齐 (`,n.jsx(t.code,{children:`baseline`}),`).`]}),`
`]}),n.jsx(t.p,{children:`常见例子有:`}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<div><span></span></div>`}),` 高度不为 `,n.jsx(t.code,{children:`0`}),`:
`,n.jsx(t.code,{children:`Strut`}),` 撑高容器.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<div class="leading-8"><span class="text-2xl">文字</span></div>`}),`
高度不为 `,n.jsx(t.code,{children:`32px`}),` (`,n.jsx(t.code,{children:`leading-8`}),`):
当 `,n.jsx(t.code,{children:`Struct`}),` `,n.jsx(t.code,{children:`font-size`}),` 与内联元素 `,n.jsx(t.code,{children:`font-size`}),` 差距过大时,
进行文字对齐时会撑高容器.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<div><img src="1.jpg"></div>`}),` 下边缘存在空隙:
`,n.jsx(t.code,{children:`Strut`}),` 默认基于`,n.jsx(t.a,{href:`/web/css/inline#baseline`,children:`基线对齐`}),`.`]}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`block`,children:`Block`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model`,children:`Block box model`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Break onto a new line.`}),`
`,n.jsx(t.li,{children:`Extend in inline direction to fill space available in its container.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`width`}),` and `,n.jsx(t.code,{children:`height`}),` properties are respected.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding`}),`, `,n.jsx(t.code,{children:`border`}),` and `,n.jsx(t.code,{children:`margin`}),` will push away other elements.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`block-formatting-context`,children:`Block Formatting Context`}),`
`,n.jsx(t.p,{children:`BFC 包含创建该上下文元素的所有子元素 (包含性):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`包含内部所有元素的上下外边距:
它们不会跟 BFC 外部的元素产生外边距折叠 (avoid margin collapse).`}),`
`,n.jsx(t.li,{children:`包含内部所有的浮动元素:
计算 BFC 的高度时, 浮动元素也参与计算 (avoid height collapse).`}),`
`,n.jsx(t.li,{children:`不包含创建了新 BFC 的子元素的内部元素.`}),`
`]}),`
`,n.jsx(t.p,{children:`BFC 是页面上的一个隔离的独立容器 (隔离性):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`BFC 不会跟外部的浮动元素 (`,n.jsx(t.code,{children:`float box`}),`) 重叠:
可用于实现`,n.jsx(t.a,{href:`/web/css/column`,children:`自适应布局`}),`.`]}),`
`,n.jsx(t.li,{children:`BFC 内部的元素与外部的元素相互隔离, 无法相互影响.`}),`
`,n.jsx(t.li,{children:`一个元素不能同时存在于两个 BFC 中.`}),`
`,n.jsx(t.li,{children:`内部的 Box 会在垂直方向, 一个接一个地放置.`}),`
`,n.jsxs(t.li,{children:[`每个元素的 `,n.jsx(t.code,{children:`margin box`}),` 的左边, 与包含块 `,n.jsx(t.code,{children:`border box`}),` 的左边相接触.`]}),`
`,n.jsxs(t.li,{children:[`某些情况下，BFC 中的内容可能会与其他 BFC 中的内容重叠:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内容太宽, 溢出了容器.`}),`
`,n.jsx(t.li,{children:`设置负外边距, 导致内容被拉到容器外部.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:`Creating BFC:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`根元素或其它包含它的元素.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`overflow`}),`: not `,n.jsx(t.code,{children:`visible`}),` (e.g. `,n.jsx(t.code,{children:`hidden`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`position`}),`: not `,n.jsx(t.code,{children:`static`}),`/`,n.jsx(t.code,{children:`relative`}),` (e.g. `,n.jsx(t.code,{children:`absolute`}),`/`,n.jsx(t.code,{children:`fixed`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float`}),` elements.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display`}),`: `,n.jsx(t.code,{children:`inline-block`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display`}),`: `,n.jsx(t.code,{children:`table-cell`}),`/`,n.jsx(t.code,{children:`table-caption`}),`/`,n.jsx(t.code,{children:`table-*h`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display`}),`: `,n.jsx(t.code,{children:`flow-root`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Flex items: direct children of `,n.jsx(t.code,{children:`flex`}),`/`,n.jsx(t.code,{children:`inline-flex`}),` box.`]}),`
`,n.jsxs(t.li,{children:[`Grid items: direct children of `,n.jsx(t.code,{children:`grid`}),`/`,n.jsx(t.code,{children:`inline-grid`}),` box.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.bfc-1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  overflow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">hidden</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.bfc-2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">table-cell</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inline-block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* For IE7 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9999px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* For IE7 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`sizing`,children:`Sizing`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`box-sizing`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`content-box`}),` (`,n.jsx(t.code,{children:`initial`}),` value).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`padding-box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border-box`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:root </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-sizing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">border-box</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-sizing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inherit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Box sizing:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Intrinsic Sizing`}),` (内在尺寸):
表示元素最终的尺寸表现是由内容决定的,
e.g. `,n.jsx(t.code,{children:`fit-content`}),`/`,n.jsx(t.code,{children:`min-content`}),`/`,n.jsx(t.code,{children:`max-content`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Extrinsic Sizing`}),` (外在尺寸):
表示元素最终的尺寸表现是由上下文决定的,
e.g. `,n.jsx(t.code,{children:`stretch`}),`/`,n.jsx(t.code,{children:`-moz-available`}),`/`,n.jsx(t.code,{children:`-webkit-fill-available`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`display`,children:`Display`}),`
`,n.jsxs(t.p,{children:[`The `,n.jsx(t.code,{children:`display`}),` property can have `,n.jsx(t.strong,{children:`two parts`}),`: an outer and an inner value:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * Modern equivalent of inline-block</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * Outer value: how element behaves with other elements (inline, block)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * Inner value: how element behaves with its own content (flow, flow-root, grid, flex)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.display </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inline flow-root</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-block`}),` is legacy syntax for `,n.jsx(t.code,{children:`inline flow-root`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display: grid`}),` = `,n.jsx(t.code,{children:`block grid`}),` (outer `,n.jsx(t.code,{children:`block`}),` inferred)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display: inline`}),` = `,n.jsx(t.code,{children:`inline flow`}),` (inner `,n.jsx(t.code,{children:`flow`}),` inferred)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flow-root`}),` creates a new block formatting context explicitly`]}),`
`]}),`
`,n.jsx(t.h2,{id:`width`,children:`Width`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`width`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`: initial value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<length>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<percentage>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`min-content | max-content | fit-content | fit-content(<length-percentage>)`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`%`}),` width calculate by `,n.jsx(t.code,{children:`containing box`}),` width:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`普通元素的百分比宽度是相对于父元素 `,n.jsx(t.code,{children:`content box`}),` 宽度计算.`]}),`
`,n.jsxs(t.li,{children:[`绝对定位元素的百分比宽度是相对于第一个 `,n.jsx(t.code,{children:`position`}),` 不为 `,n.jsx(t.code,{children:`static`}),` 的祖先元素 `,n.jsx(t.code,{children:`padding box`}),` 宽度计算.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`auto-flow`,children:`Auto Flow`}),`
`,n.jsxs(t.p,{children:[`Auto flow with `,n.jsx(t.code,{children:`css-sizing`}),`,
`,n.jsx(t.code,{children:`fit-content`}),`/`,n.jsx(t.code,{children:`min-content`}),`/`,n.jsx(t.code,{children:`max-content`}),`/`,n.jsx(t.code,{children:`stretch`}),`
for `,n.jsx(t.code,{children:`width`}),`/`,n.jsx(t.code,{children:`min-width`}),`/`,n.jsx(t.code,{children:`max-width`}),`/`,n.jsx(t.code,{children:`height`}),`/`,n.jsx(t.code,{children:`min-height`}),`/`,n.jsx(t.code,{children:`max-height`}),`/
`,n.jsx(t.code,{children:`grid-template-rows`}),`/`,n.jsx(t.code,{children:`grid-template-columns`}),`/`,n.jsx(t.code,{children:`flex-basis`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fit-content`}),`: grow but not overflow.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.content </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fit-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-sizing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">border-box</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">calc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30px</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">stretch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">40px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">15px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">15px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.table </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-sizing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">border-box</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">stretch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  table-layout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fixed</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`size-limits`,children:`Size Limits`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`min-width`}),` > `,n.jsx(t.code,{children:`max-width`}),` > `,n.jsx(t.code,{children:`width !important`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 480px */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box-1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  min-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">480px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">256px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 256px */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box-2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">480px </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!important</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">256px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`height`,children:`Height`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`%`}),` height calculate by `,n.jsx(t.code,{children:`containing box`}),` height:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`容器高度为 `,n.jsx(t.code,{children:`auto`}),` (`,n.jsx(t.code,{children:`initial`}),` value) 时, 其高度通常由子元素高度决定:
浏览器为避免高度计算死循环, 会忽略子元素百分比高度声明.`]}),`
`,n.jsx(t.li,{children:`容器高度为一个明确值时, 子元素百分比高度才会生效.`}),`
`]}),`
`,n.jsx(t.h3,{id:`flow`,children:`Flow`}),`
`,n.jsx(t.p,{children:`普通文档流是为限定的宽度和无限的高度设计的 (网页元素的默认布局行为):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`行内元素跟随文字的方向从左到右排列, 当到达容器边缘时会换行.`}),`
`,n.jsx(t.li,{children:`块级元素会占据完整的一行, 前后都有换行.`}),`
`]}),`
`,n.jsx(t.p,{children:`这导致处理元素高度的方式跟处理宽度不一样:`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`box-sizing`}),` 仍然会影响高度, 但最好避免给元素指定明确的高度.
容器的高度由内容 (子元素) 天然地决定, 而不是容器自己决定.`]}),`
`,n.jsx(t.h3,{id:`viewport`,children:`Viewport`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.my-element </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100vh</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Fallback for browsers that do not support Custom Properties */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">calc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--vh</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1vh</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">addEventListener</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;resize&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Get viewport height and multiple it by 1% to get a value for a vh unit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vh </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">innerHeight </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.01</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  document</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">documentElement</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setProperty</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;--vh&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vh</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">px\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>`}})})}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:n.jsx(t.code,{children:`dvh`})}),n.jsx(c,{children:n.jsxs(t.p,{children:[n.jsx(t.code,{children:`dvh`}),` 在移动端上会产生抖动问题, 当用户从首屏开始滚动时, 导航栏的消失会导致 `,n.jsx(t.code,{children:`100dvh`}),` 的值发生突变.
因此, 只有在不需要上下滚动的页面才用 `,n.jsx(t.code,{children:`dvh`}),`.`]})})]}),`
`,n.jsx(t.h2,{id:`aspect-ratio`,children:`Aspect Ratio`}),`
`,n.jsxs(t.p,{children:[`Things can break `,n.jsx(t.a,{href:`https://frontendmasters.com/blog/things-that-can-break-aspect-ratio-in-css`,children:n.jsx(t.code,{children:`aspect-ratio`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Setting both dimensions: setting `,n.jsx(t.code,{children:`inline-size`}),` and `,n.jsx(t.code,{children:`block-size`}),` simultaneously.`]}),`
`,n.jsxs(t.li,{children:[`Stretching element: `,n.jsx(t.code,{children:`align-items: stretch`}),`.`]}),`
`,n.jsx(t.li,{children:`Content that forces height: inner elements may force the height of the parent.`}),`
`]}),`
`,n.jsx(t.h2,{id:`margin`,children:`Margin`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`%`}),` margin calculate by `,n.jsx(t.code,{children:`containing block`}),` inline size (`,n.jsx(t.code,{children:`width`}),`),
include `,n.jsx(t.code,{children:`margin-top`}),` and `,n.jsx(t.code,{children:`margin-bottom`}),`.`]}),`
`,n.jsx(t.h3,{id:`auto`,children:`Auto`}),`
`,n.jsx(t.p,{children:`CSS2 visual formatting model:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`If both margin-left and margin-right are auto,
their used values are equal.`}),`
`,n.jsx(t.li,{children:`If margin-top, or margin-bottom are auto,
their used value is 0.`}),`
`]}),`
`,n.jsx(t.h3,{id:`negative`,children:`Negative`}),`
`,n.jsxs(t.p,{children:[`Negative `,n.jsx(t.code,{children:`margin`}),` change layout flow:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Negative `,n.jsx(t.code,{children:`margin-top`}),`/`,n.jsx(t.code,{children:`margin-left`}),`: pull self up/left.`]}),`
`,n.jsxs(t.li,{children:[`Negative `,n.jsx(t.code,{children:`margin-bottom`}),`/`,n.jsx(t.code,{children:`margin-right`}),`: pull sibling up/left, overlapping self.`]}),`
`,n.jsxs(t.li,{children:[`Negative `,n.jsx(t.code,{children:`margin`}),` along `,n.jsx(t.code,{children:`float`}),` direction: pull self.`]}),`
`,n.jsxs(t.li,{children:[`Negative `,n.jsx(t.code,{children:`margin`}),` opposite `,n.jsx(t.code,{children:`float`}),` direction: pull sibling.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.content </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  float</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-200px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.sidebar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  float</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Negative horizontal `,n.jsx(t.code,{children:`margin`}),` on `,n.jsx(t.code,{children:`initial`}),` width element make `,n.jsx(t.code,{children:`width`}),` `,n.jsx(t.strong,{children:`stretch`}),`
(just like positive `,n.jsx(t.code,{children:`padding`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* ul width = 100% + 20px */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-20px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  float</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.blockquote </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2rem -2rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`collapse`,children:`Collapse`}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Box_Model/Mastering_margin_collapsing`,children:[n.jsx(t.code,{children:`margin`}),` collapsing occasion`]}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Adjacent siblings: 1's `,n.jsx(t.code,{children:`margin-bottom`}),` with 2's `,n.jsx(t.code,{children:`margin-top`}),`.`]}),`
`,n.jsxs(t.li,{children:[`No content separating parent and descendants:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`No `,n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`padding`}),`/`,n.jsx(t.code,{children:`inline part`}),`/`,n.jsx(t.code,{children:`BFC created`}),`/`,n.jsx(t.code,{children:`clear`}),`:
can't separate parents `,n.jsx(t.code,{children:`margin-top`}),` from its descendant blocks `,n.jsx(t.code,{children:`margin-top`}),`.`]}),`
`,n.jsxs(t.li,{children:[`No `,n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`padding`}),`/`,n.jsx(t.code,{children:`inline content`}),`/`,n.jsx(t.code,{children:`height`}),`/`,n.jsx(t.code,{children:`min-height`}),`:
can't separate parents `,n.jsx(t.code,{children:`margin-bottom`}),` from its descendant blocks `,n.jsx(t.code,{children:`margin-bottom`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Collapsed `,n.jsx(t.code,{children:`margin`}),` ends up `,n.jsx(t.strong,{children:`outside the parent`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Empty blocks:
no `,n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`padding`}),`/`,n.jsx(t.code,{children:`inline content`}),`/`,n.jsx(t.code,{children:`height`}),`/`,n.jsx(t.code,{children:`min-height`}),`
to separate block's `,n.jsx(t.code,{children:`margin-top`}),` from its `,n.jsx(t.code,{children:`margin-bottom`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.jonathan-harrell.com/blog/what%E2%80%99s-the-deal-with-margin-collapse`,children:n.jsx(t.img,{alt:`Margin Collapse`,src:i})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`margin`}),` collapsing calculation:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`正正取大值.`}),`
`,n.jsx(t.li,{children:`正负值相加.`}),`
`,n.jsx(t.li,{children:`负负最负值.`}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`margin`}),` collapsing prevention:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`BFC creation: add `,n.jsx(t.code,{children:`overflow: auto`}),` to container.`]}),`
`,n.jsxs(t.li,{children:[`Add `,n.jsx(t.code,{children:`padding`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Add `,n.jsx(t.code,{children:`border`}),`.`]}),`
`]}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:`Never Collapse`}),n.jsxs(c,{children:[n.jsxs(t.p,{children:[`Margin collapsing only happen to `,n.jsx(t.strong,{children:`normal`}),` block box `,n.jsx(t.strong,{children:`vertical`}),` direction:`]}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`#line-box`,children:`Line box`}),` margin `,n.jsx(t.strong,{children:`never collapse`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float`}),` box margin `,n.jsx(t.strong,{children:`never collapse`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`absolute`}),`/`,n.jsx(t.code,{children:`fixed`}),` positioned box margin `,n.jsx(t.strong,{children:`never collapse`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex`}),` children.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`grid`}),` children.`]}),`
`]})]})]}),`
`,n.jsx(t.h3,{id:`invalid`,children:`Invalid`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display: inline`}),` 非替换元素 vertical `,n.jsx(t.code,{children:`margin`}),` 无效.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display: table-cell`}),`/`,n.jsx(t.code,{children:`display: table-row`}),` 元素 `,n.jsx(t.code,{children:`margin`}),` 无效: e.g. `,n.jsx(t.code,{children:`<tr>`}),`, `,n.jsx(t.code,{children:`<td>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`position: absolute`}),` 绝对定位元素未定位方向 (`,n.jsx(t.code,{children:`auto`}),`) `,n.jsx(t.code,{children:`margin`}),`:
`,n.jsx(t.code,{children:`.absolute { top: 10%; left: 30%; }`}),` `,n.jsx(t.code,{children:`margin-right`}),` 与 `,n.jsx(t.code,{children:`margin-bottom`}),` 改变了外部尺寸,
但无法影响兄弟元素布局.`]}),`
`,n.jsxs(t.li,{children:[`定高容器`,n.jsx(t.strong,{children:`子元素`}),`的 `,n.jsx(t.code,{children:`margin-bottom`}),` 或者定宽容器`,n.jsx(t.strong,{children:`子元素`}),`的 `,n.jsx(t.code,{children:`margin-right`}),` 的定位作用失效.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`padding`,children:`Padding`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`%`}),` padding calculate by `,n.jsx(t.code,{children:`containing block`}),` inline size (`,n.jsx(t.code,{children:`width`}),`),
include `,n.jsx(t.code,{children:`padding-top`}),` and `,n.jsx(t.code,{children:`padding-bottom`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10% 50%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">absolute</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`overflow`,children:`Overflow`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/overflow`,children:n.jsx(t.code,{children:`overflow`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`visible`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`hidden`}),`: 溢出隐藏基于 `,n.jsx(t.code,{children:`padding box`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`clip`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`scroll`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`line-height`,children:`Line Height`}),`
`,n.jsx(t.h3,{id:`inline-element`,children:`Inline Element`}),`
`,n.jsx(t.p,{children:`行间距:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`半行间距 = `,n.jsx(t.code,{children:`(line-height * font-size - font-size) / 2`}),`.`]}),`
`,n.jsx(t.li,{children:`行间距 = 第一行下半行间距 + 第二行上半行间距.`}),`
`]}),`
`,n.jsx(t.h3,{id:`inheritance`,children:`Inheritance`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`line-height`}),` 继承:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`%`}),` 与 `,n.jsx(t.code,{children:`em`}),` 继承计算值, `,n.jsx(t.code,{children:`number`}),` 继承数值.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`line-height`}),` 最好使用 `,n.jsx(t.code,{children:`number`}),`, 使得子代继承 `,n.jsx(t.code,{children:`line-height`}),` 时文字正常排版,
不会出现 `,n.jsx(t.code,{children:`line-height`}),` `,n.jsx(t.code,{children:`<`}),` `,n.jsx(t.code,{children:`font-size`}),` 导致文字重叠的现象.`]}),`
`,n.jsxs(t.li,{children:[`Inline level element:
由于 `,n.jsx(t.code,{children:`line-height`}),` 可继承, 一般给父元素设置 `,n.jsx(t.code,{children:`line-height`}),` 即可,
会自动作用至容器内所有内联元素.`]}),`
`,n.jsxs(t.li,{children:[`Block level element:
由于行框盒子幽灵空白节点的存在,
`,n.jsx(t.code,{children:`line-height * font-size`}),` 会决定 block level element 内部元素的最小高度,
e.g. `,n.jsx(t.code,{children:`<div><span></span></div>`}),` 高度不为 `,n.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`vertical-align`,children:`Vertical Align`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`vertical-align`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`线类: `,n.jsx(t.code,{children:`baseline`}),`, `,n.jsx(t.code,{children:`top`}),`, `,n.jsx(t.code,{children:`middle`}),`, `,n.jsx(t.code,{children:`bottom`}),`.`]}),`
`,n.jsxs(t.li,{children:[`文本类: `,n.jsx(t.code,{children:`text-top`}),`, `,n.jsx(t.code,{children:`text-bottom`}),`.`]}),`
`,n.jsxs(t.li,{children:[`上标下标类: `,n.jsx(t.code,{children:`sub`}),`, `,n.jsx(t.code,{children:`super`}),`.`]}),`
`,n.jsxs(t.li,{children:[`数值: 基于 `,n.jsx(t.code,{children:`baseline`}),` 上移 (正数) / 下移 (负数).`]}),`
`,n.jsxs(t.li,{children:[`百分比: calculate by `,n.jsx(t.code,{children:`line-height`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/vertical-align`,children:n.jsx(t.img,{alt:`Vertical Align`,src:a})})}),`
`,n.jsx(t.h3,{id:`middle`,children:`Middle`}),`
`,n.jsxs(t.p,{children:[`The `,n.jsx(t.code,{children:`middle`}),` value is `,n.jsx(t.strong,{children:`not`}),` exact middle of line:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* middle = baseline + (x-height / 2) */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  vertical-align</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">middle</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`It's calculated from `,n.jsx(t.code,{children:`font`}),` metrics and `,n.jsx(t.code,{children:`line-height`}),`,
so it may not align exactly at center.`]}),`
`,n.jsx(t.h3,{id:`applicable-elements`,children:`Applicable Elements`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`vertical-align`}),` 作用元素:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/HTML/Inline_elements`,children:`Inline level element`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<span>`}),`/`,n.jsx(t.code,{children:`<strong>`}),`/`,n.jsx(t.code,{children:`<em>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<img>`}),`/`,n.jsx(t.code,{children:`<button>`}),`/`,n.jsx(t.code,{children:`<input>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::before`}),`/`,n.jsx(t.code,{children:`::after`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`display: table-cell`}),` 元素.`]}),`
`,n.jsxs(t.li,{children:[`用 `,n.jsx(t.code,{children:`display: inline-*`}),` 或 `,n.jsx(t.code,{children:`display: table-cell`}),` `,n.jsx(t.strong,{children:`以外`}),`的方式
创建 `,n.jsx(t.code,{children:`Box Formatting Context`}),` 后,
`,n.jsx(t.code,{children:`vertical-align`}),` 不再起作用.`]}),`
`,n.jsxs(t.li,{children:[`当 `,n.jsx(t.code,{children:`line-height`}),` 过小时, `,n.jsx(t.code,{children:`vertical-align`}),` 在视觉上失效,
调整 `,n.jsx(t.code,{children:`line-height`}),` 至足够大时, `,n.jsx(t.code,{children:`vertical-align`}),` 正常起作用.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`stacking`,children:`Stacking`}),`
`,n.jsx(t.h3,{id:`level`,children:`Level`}),`
`,n.jsxs(t.p,{children:[`Positioned element (non-`,n.jsx(t.code,{children:`static`}),` `,n.jsx(t.code,{children:`position`}),`), `,n.jsx(t.code,{children:`flex`}),` box, `,n.jsx(t.code,{children:`grid`}),` box
can use the `,n.jsx(t.code,{children:`z-index`}),` property to adjust its stacking level:`]}),`
`,n.jsx(t.p,{children:`数值越大, 处于可视的优先级越大.`}),`
`,n.jsx(t.h3,{id:`context`,children:`Context`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index/The_stacking_context`,children:`Stacking context creation`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`The root element `,n.jsx(t.code,{children:`<html>`}),` forms the `,n.jsx(t.code,{children:`root stacking context`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`absolute`}),`/`,n.jsx(t.code,{children:`relative`}),` element with non-`,n.jsx(t.code,{children:`auto`}),` `,n.jsx(t.code,{children:`z-index`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fixed`}),`/`,n.jsx(t.code,{children:`sticky`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex`}),` children with non-`,n.jsx(t.code,{children:`auto`}),` `,n.jsx(t.code,{children:`z-index`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`grid`}),` children with non-`,n.jsx(t.code,{children:`auto`}),` `,n.jsx(t.code,{children:`z-index`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`opacity`}),` `,n.jsx(t.code,{children:`<`}),` `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mn,{children:`100`}),n.jsx(t.mi,{mathvariant:`normal`,children:`%`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`100\\%`})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.8056em`,verticalAlign:`-0.0556em`}}),n.jsx(t.span,{className:`mord`,children:`100%`})]})})]}),` element.`]}),`
`,n.jsxs(t.li,{children:[`non-`,n.jsx(t.code,{children:`normal`}),` `,n.jsx(t.code,{children:`mix-blend-mode`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`transform`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`perspective`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`clip-path`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`mask`}),`/`,n.jsx(t.code,{children:`mask-image`}),`/`,n.jsx(t.code,{children:`mask-border`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`filter`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`backdrop-filter`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`isolation: isolate`}),` element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`container-type`}),` set to `,n.jsx(t.code,{children:`size`}),` or `,n.jsx(t.code,{children:`inline-size`}),` (container queries).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`will-change`}),` above properties element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`contain`}),` `,n.jsx(t.code,{children:`strict`}),`/`,n.jsx(t.code,{children:`content`}),`/`,n.jsx(t.code,{children:`layout`}),`/`,n.jsx(t.code,{children:`paint`}),` element.`]}),`
`]}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:`Explicit Stacking Context`}),n.jsxs(c,{children:[n.jsxs(t.p,{children:[n.jsx(t.code,{children:`isolation: isolate`}),` is the most `,n.jsx(t.strong,{children:`explicit`}),` way to create a new stacking context:`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  isolation</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">isolate</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),n.jsxs(t.p,{children:[`This is useful when you want to create a stacking context without side effects from other properties like `,n.jsx(t.code,{children:`opacity`}),` or `,n.jsx(t.code,{children:`transform`}),`.`]})]})]}),`
`,n.jsxs(t.p,{children:[`The `,n.jsx(t.code,{children:`z-index`}),` of elements inside of a `,n.jsx(t.code,{children:`stacking context`}),`
are always `,n.jsx(t.strong,{children:`relative to parent`}),` current order in its own `,n.jsx(t.code,{children:`stacking context`}),`.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- .bottom &gt; .inner is on top --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;top&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;inner&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bottom&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;inner&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bottom </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">250px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80px 20px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .top </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bottom </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .top </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.inner </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">999</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bottom </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.inner </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`order`,children:`Order`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`The background and borders of the root element.`}),`
`,n.jsxs(t.li,{children:[`Descendant non-positioned blocks, in order of `,n.jsx(t.strong,{children:`appearance in the HTML`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Descendant positioned elements, in order of `,n.jsx(t.strong,{children:`appearance in the HTML`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Positioning/Understanding_z_index/Stacking_without_z-index`,children:n.jsx(t.img,{alt:`Stacking Order`,src:o})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 创建层叠上下文 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;1.png&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">absolute</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;2.png&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.box</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-image</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;3.png&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;container&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;page&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">标题和内容</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    /* 创建层叠上下文 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#666</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .page </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f4f39e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 边角卷边阴影 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .page</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .page</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    /* 层叠上下文（灰色背景）之上, 定位元素（黄色纸张）之下 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">absolute</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    z-index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">90%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 8px 16px </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 边角卷边阴影定位和角度控制 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .page</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">skew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-15deg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rotate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-5deg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    transform-origin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">left bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .page</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">skew</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">15deg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rotate</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5deg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    transform-origin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">right bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`layout`,children:`Layout`}),`
`,n.jsxs(t.p,{children:[`CSS has `,n.jsx(t.strong,{children:`multiple layout algorithms`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Normal flow (default)`}),`
`,n.jsxs(t.li,{children:[`Positioning (`,n.jsx(t.code,{children:`relative`}),`, `,n.jsx(t.code,{children:`absolute`}),`, `,n.jsx(t.code,{children:`fixed`}),`, `,n.jsx(t.code,{children:`sticky`}),`)`]}),`
`,n.jsx(t.li,{children:`Flexbox`}),`
`,n.jsx(t.li,{children:`Grid`}),`
`,n.jsx(t.li,{children:`Table layout (legacy)`}),`
`,n.jsx(t.li,{children:`Float (legacy)`}),`
`,n.jsx(t.li,{children:`Multi-column`}),`
`]}),`
`,n.jsx(t.p,{children:`Specific properties let you opt into different layout algorithms.`}),`
`,n.jsxs(s,{type:`info`,children:[n.jsx(l,{children:`Gall's Law`}),n.jsxs(c,{children:[n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`All complex systems that work evolved from simple systems that worked.`}),`
`]}),n.jsxs(t.p,{children:[`CSS Layout started with a single layout algorithm called `,n.jsx(t.strong,{children:`normal flow`}),`.
All subsequent layout algorithms (positioning, Flexbox, Grid) built upon these foundational concepts.`]})]})]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Box `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/The_box_model`,children:`model`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Layout `,n.jsx(t.a,{href:`https://polypane.app/blog/understanding-the-fundamentals-of-css-layout`,children:`fundamentals`}),`.`]}),`
`]})]})}function f(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(d,{...e})}):d(e)}function p(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var m=new Date(1798796683e3);export{c as _markdown,f as default,s as frontmatter,m as lastModified,l as structuredData,u as toc};