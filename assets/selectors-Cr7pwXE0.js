import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/selectors-DBi1v3gL.png`,i={title:`Selectors`,tags:[`Web`,`CSS`,`Selector`,`Pseudo-class`,`Pseudo-element`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`[![CSS Selectors](<`,r.src??r,`>)](https://developer.mozilla.org/docs/Web/CSS/CSS_Selectors)

## Universal [#universal]

\`*\`:

- 不影响选择器优先级.
- 匹配自定义元素, \`<script>\`, \`<style>\`, \`<title>\`.
- 不匹配伪元素.

## Type [#type]

\`\`\`css
p {
  margin-bottom: 1em;
  line-height: 1.5em;
}
\`\`\`

## Attribute [#attribute]

\`E[attr]\`:

\`\`\`css
/* 定位页面里所有具有必填属性 "required" 的 input */
input[required] {
  border: 1px solid #f00;
}
\`\`\`

\`E[attr=value]\` match \`value\`:

\`\`\`css
/* 定位页面里的密码输入框 */
input[type='password'] {
  border: 1px solid #aaa;
}
\`\`\`

\`E[attr|=value]\` match \`value\`/\`value-\`:

\`\`\`css
/**
 * 定位页面里所有的 pre 里具有 class 属性且属性值为 language 或是 language- 开头的
 * 比如 class="language", class="language-tsx"
 */
pre[class|='language'] {
  color: #333;
}
\`\`\`

\`E[attr~=value]\` match \`value\`/\`* value *\`:

\`\`\`css
/**
 * 定位页面里所有具有属性 title 且属性值里拥有完整单词 english 的 div 容器
 * 比如 title="english", title="a english"
 */
div[title~='english'] {
  color: #f88;
}
\`\`\`

\`E[attr^=value]\` match \`^value\`:

\`\`\`css
/**
 * 定位页面里具有属性 class 且属性值以 a 开头的 div 容器
 * 比如 class="a", class="ab"
 */
div[class^='a'] {
  color: #666;
}
\`\`\`

\`E[attr$=value]\` match \`value$\`:

\`\`\`css
/**
 * 定位页面里具有属性 class 且属性值以 a 结尾的 div 容器
 * 比如 class="nba", class="cba"
 */
div[class$='a'] {
  color: #f00;
}
\`\`\`

\`E[attr*=value]\` match \`*value*\`:

\`\`\`css
/* 定位所有 title 里具有 link 字符串的 a 链接 */
a[title*='link'] {
  text-decoration: underline;
}
\`\`\`

## Descendant [#descendant]

\`E F\` 后代选择器:

\`\`\`css
ul li {
  margin-bottom: 0.5em;
}
\`\`\`

Using the descendant selector without more specificity can be really expensive.
The browser is going to check every descendant element for a match
because the relationship isn't restricted to parent and child.

For \`.container ul li a\` selector:

- match every \`<a>\` on the page
- find every \`<a>\` contained in a \`<li>\`
- use the previous matches and narrow down to
  the ones contained in a \`<ul>\`
- finally, filter down the above selection to
  the ones contained in an element with the class \`.container\`

## Child [#child]

\`E > F\` 子代选择器:

\`\`\`css
ul > li {
  list-style: none;
} /* 仅限ul的直接子元素li, 忽略嵌套子元素 */
\`\`\`

## General Sibling [#general-sibling]

\`E ~ F\` 一般兄弟选择器:

\`\`\`css
/* p before h1 */
p {
  color: #fff;
}

/* 定位具有相同父元素的, h1标签之后的所有p标签 */
h1 ~ p {
  color: #f00;
}
\`\`\`

Checkbox \`input\` as hidden \`click\` event listener:

\`\`\`css
input.checkbox {
  visibility: hidden;
  opacity: 0;
}

nav {
  transform: scale(0);
}

input.checkbox:checked ~ nav {
  transform: scale(1);
}
\`\`\`

## Adjacent Sibling [#adjacent-sibling]

\`E + F\` 相邻兄弟选择器:

\`\`\`css
* + * {
  margin-top: 1.5em;
}
\`\`\`

\`\`\`css
li + li {
  border-top: 1px solid #ddd;
}
\`\`\`

## Location [#location]

### Link [#link]

\`:link\`:

- 只匹配未访问的 \`<a href>\`.
- 可用 \`a\`/\`[href]\` 选择器代替.

### Visited [#visited]

\`:visited\`:

- 只匹配访问过的 \`<a href>\`.
- 只支持设置颜色:
  \`color\`/\`background-color\`/\`outline-color\`/\`border-color\`/\`column-rule-color\`/\`text-decoration-color\`.
- 不支持颜色透明度 (\`alpha\`).
- 只支持重置已有颜色, 不能新增设置样式.
- \`window.getComputedStyle\` 无法获取到 \`:visited\` 设置颜色.

### Any Link [#any-link]

\`:any-link\`:

- 同时匹配 \`:link\` 与 \`:visited\` 元素.
- 匹配所有设置了 \`[href]\` 的链接元素: \`<a href>\`/\`<link href>\`/\`<area href>\`.

### Target [#target]

\`:target\`:

- 该选择器定位当前活动页面内定位点的目标元素 (#anchor-name) \`#info:target {font-size:24px;}\`.
- 可用于实现 [tab](https://codepen.io/Chokcoco/pen/mrxQBv)/[modal](https://codepen.io/peiche/pen/kQwYVJ)/[carousel](https://codepen.io/FabianK/pen/zJLLrR)/gallery/slide:
  - 利用 \`display:none\` 隐藏 \`#id\` 元素,
    不会触发页面滚动 (防止页面抖动),
    可以触发 \`:target\` 伪类匹配.
  - \`:target ~ .content\` 控制实际内容切换.

\`\`\`html
<a href="#p1">p1</a>
<div id="p1">p1</div>

<style>
  div:target {
    background-color: purple;
  }
</style>
\`\`\`

\`\`\`css
.anchor {
  display: none;
}

.content {
  max-height: 0;
}

.anchor:target ~ .content {
  max-height: 100%;
}
\`\`\`

\`:target-within\`:

- Selected when any children targeted.

## User Action [#user-action]

### Hover [#hover]

[\`:hover\`](https://codepen.io/Chokcoco/pen/rRLJrR):

- 鼠标移动到容器时的状态.
- 不仅限于链接, 可用于页面中的任何元素.

### Active [#active]

\`:active\`:

- **点击** (mouse click/screen touch) 时的状态.
- 键盘访问无法激活 \`:active\`.
- 不仅限于链接, 可用于任何具有 \`tabindex\` 属性的元素.

\`:link\` —> \`:visited\` —> \`:hover\` —> \`:active\` links:

\`\`\`css
/* Unvisited links */
a:link {
  color: blue;
}

/* Visited links */
a:visited {
  color: purple;
}

/* Hovered links */
a:hover {
  background: yellow;
}

/* Active links */
a:active {
  color: red;
}
\`\`\`

\`\`\`css
[href]:active,
button:active,
[type='button']:active,
[type='reset']:active,
[type='submit']:active {
  outline: 999px solid rgb(0 0 0 / 5%);
  outline-offset: -999px;
  background: linear-gradient(rgb(0 0 0 / 5%), rgb(0 0 0 / 5%));
  box-shadow: inset 0 0 0 999px rgb(0 0 0 / 5%);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}
\`\`\`

### Focus [#focus]

\`:focus\`:

- 获得焦点时的状态 (包括键盘访问).
- 不仅限于 \`<a href>\`/\`<button>\`/\`<input>\`/\`<select>\`/\`<area>\`/\`<summary>\`,
  可用于任何具有 \`tabindex\`/\`contenteditable\` 属性的元素.

\`:focus-visible\`:

- Selected when \`Tab\` (keyboard) focused.
- 可用于区分鼠标与键盘激活样式.

Separate focus styles:

\`\`\`css
/* Tab Focus Style */
.button:focus-visible {
  outline: 2px solid #416dea;
  outline-offset: 2px;
  box-shadow: 0 1px 1px #416dea;
}

/* Mouse Focus Style */
.button:focus:not(:focus-visible) {
  outline: none;
}
\`\`\`

\`:focus-within\`:

- Selected when any children focused.
- 可用于实现 \`dropdown\`.

\`\`\`css
.dropdown-list {
  display: none;
}

.dropdown:focus-within .dropdown-list {
  display: block;
}
\`\`\`

## Input [#input]

- \`:autofill\`.
- \`:enabled\`:
  匹配启用的界面元素, e.g. \`input\`.
- \`:disabled\`:
  匹配禁用的界面元素 (\`[disabled]\`), e.g. \`input\`.
- \`:read-only\`:
  匹配其内容无法供用户修改的元素 (\`<div>\`/\`[readonly]\`).
- \`:read-write\`:
  匹配其内容可供用户修改的元素 (\`<div contenteditable>\`/\`<input>\`).
- \`:default\`:
  匹配处于默认状态的表单元素, 可用于默认选项/推荐选项样式.
- \`:checked\`:
  匹配处于选中状态的表单元素, 可用于开关选框/多选框样式,
  e.g. [tab](https://codepen.io/llgruff/pen/ZGBxOa),
  [dropdown](https://codepen.io/eduardoboucas/pen/BNyKwO),
  [modal](https://codepen.io/chrisburnell/pen/abqKZG),
  [carousel](https://codepen.io/SitePoint/pen/MyPVdK),
  [tree](https://codepen.io/rgg/pen/WrKyzj),
  checkbox grid.
- \`:indeterminate\`:
  - 匹配处于未选状态的单选框元素 \`<input type="radio">\`.
  - 匹配处于半选状态的复选框元素 \`<input type="checkbox">\`.
  - 匹配处于未设置 \`value\` 的进度条元素 \`<progress>\`.
- \`:valid\`:
  匹配输入验证有效的表单元素 (\`<input type>\`/\`<input pattern>\`).
- \`:invalid\`:
  匹配输入验证无效的表单元素.
- \`:user-invalid\`:
  匹配用户交互后仍然验证无效的表单元素.
- \`:in-range\`:
  匹配具有范围限制的元素, 其中该值位于限制范围内,
  e.g. 具有 \`min\` 和 \`max\` 属性的 \`number\` 和 \`range\` 输入框.
- \`:out-of-range\`:
  与 \`:in-range\` 选择相反, 其中该值位于限制范围外.
- \`:required\`:
  匹配具有必填属性 \`[required]\` 的表单元素.
- \`:optional\`:
  匹配没有必填属性 \`[required]\` 的表单元素.
- \`:placeholder-shown\`:
  select \`input\` with placeholder, 可用于控制输入样式.

\`\`\`css
@media only screen and (prefers-reduced-motion: reduce) {
  .msg {
    transition: none;
  }
}

.msg {
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
}

.input:not(:placeholder-shown) ~ .label,
.input:focus ~ .label {
  opacity: 1;
}
\`\`\`

## Structural [#structural]

- \`:root\`:
  - 根元素, 始终指 html 元素.
  - \`:root\` 选择器优先级高于 \`html\` 选择器.
  - 为了代码可读性, \`:root\` 用于设置全局变量, \`html\` 用于设置全局样式.
- \`:empty\`: 没有任何子元素的元素, 不能有注释节点与文本节点.
- \`E F:nth-child(n)\`:该选择器定位元素 E 的第 n 个子元素的元素 F,可省略 E.
- \`E F:nth-last-child(n)\`: 该选择器定位元素 E 的倒数第 n 个子元素的元素 F,可省略 E.
- \`E F:first-child\`: 第一个孩子.
- \`E F:last-child\`: 最后一个孩子.
- \`E F:only-child\`: 单一后代.
- \`E F:nth-of-type(n)\`: 该选择器定位元素 E 的第 n 个 **相同类型** 子元素,可省略 E.
- \`E F:nth-lash-of-type(n)\`: 该选择器定位元素 E 的导数第 n 个 **相同类型** 子元素,可省略 E.
- \`E F:first-of-type\`: **相同类型** 的第一个元素.
- \`E F:last-of-type\`: **相同类型** 的最后一个元素.
- \`E F:only-of-type\`: 孩子中只有一种该元素.

:::tip[N Calculation]

\`n\` start from \`0\`,
calculation result limit to \`> 0\`:

- \`:nth-child(5n)\`: \`0, 5, 10, 15, ...\` -> \`5, 10, 15, ...\`.
- \`:nth-child(3n + 4)\`: \`4, 7, 10, 13, ...\` -> \`4, 7, 10, 13, ...\`.
- \`:nth-child(-n + 3)\`: \`3, 2, 1, 0, -1, ...\` -> \`3, 2, 1\`.
- \`:nth-child(n + 4):nth-child(-n + 10)\`:
  两个 \`n\` 分开计算, \`4, 5, 6, ...\` + \`10, 9, 8, ...\` -> \`4, 5, 6, 7, 8, 9, 10\`.

\`\`\`css
li:first-child:nth-last-child(4),
li:first-child:nth-last-child(4) ~ li {
  /* 当列表正好包含 4 项时, 命中所有列表项 */
  color: darkblue;
}

/* stylelint-disable-next-line no-descending-specificity */
li:first-child:nth-last-child(n + 4),
li:first-child:nth-last-child(n + 4) ~ li {
  /* 当列表至少包含 4 项时, 命中所有列表项 */
  color: darkblue;
}

li:first-child:nth-last-child(n + 2):nth-last-child(-n + 6),
li:first-child:nth-last-child(n + 2):nth-last-child(-n + 6) ~ li {
  /* 当列表包含 2 ~ 6 项时, 命中所有列表项 */
  color: darkblue;
}
\`\`\`

:::

## Logical [#logical]

- \`:not(<selector>)\`:
  - Selector priority.
  - 选择与括号内的选择器不匹配的元素.
- \`:is(<selector>)\`:
  - Selector priority.
  - Legacy name: \`:any()\`/\`:matches()\`.
- \`:where(<selector>)\`:
  - \`0\` priority.
- [\`<target>:has(<selector>)\`](https://ishadeed.com/article/css-has-parent-selector):
  - Selector priority.
  - A target element has child elements: \`:has(> selector)\`.
  - A target element has sibling elements: \`:has(+ selector)\`.

### Is [#is]

\`\`\`css
:is(ol, ul) :is(ol, ul) li {
  margin-left: 2rem;
}
\`\`\`

### Has [#has]

[\`:has()\`](https://www.joshwcomeau.com/css/has):

- 父元素选择器: 选择父元素本身, 选择特定父元素的子元素/兄弟元素.
- 兄弟元素选择器: \`selector + target\` 与 \`target:has(+ selector)\` 选中不同兄弟元素.
- Combined with dataset: \`:has([data-theme='dark'])\`, \`:has([data-disable-scroll='true'])\`.
- Combined with structural pseudo class:
  - \`:has(:nth-child(4))\`/\`:has(:nth-last-child(n + 4))\`: 包含至少 4 个子元素.
  - \`:has(:nth-child(5):last-child)\`: 当且仅当包含 5 个子元素.
- State based styling: \`:active\`, \`:checked\`, \`:focus\`, \`:focus-visible\`, \`:hover\`.
- 可用于实现 [conditional styling](https://www.smashingmagazine.com/2024/05/combining-css-has-html-select-conditional-styling).

\`\`\`css
:root {
  &:has(.size-selector [value='xs']:checked) {
    --font-size: 0.8em;
  }

  &:has(.size-selector [value='s']:checked) {
    --font-size: 0.9em;
  }

  &:has(.size-selector [value='m']:checked) {
    --font-size: 1em;
  }

  &:has(.size-selector [value='l']:checked) {
    --font-size: 1.2em;
  }

  &:has(.size-selector [value='xl']:checked) {
    --font-size: 1.5em;
  }

  &:has(.theme-selector [value='dark']:checked) {
    --background: #000;
    --color: #fff;
    --line-color: hotpink;
  }

  &:has(.theme-selector [value='light']:checked) {
    --background: #ddd;
    --color: #000;
    --line-color: darkgoldenrod;
    --button-background: #0001;
  }

  &:has(.theme-selector [value='colorful']:checked) {
    --background: linear-gradient(60deg, maroon, darkblue);
    --color: #aff;
    --line-color: #f55;
    --content-background: #0004;
  }
}

body {
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  font-size: var(--font-size, 1em);
  color: var(--color);
  background: var(--background);
}

h1 {
  text-decoration: underline;
  text-decoration-color: var(--line-color, currentcolor);
}

button {
  padding: 1em 2em;
  color: var(--color);
  background-color: var(--button-background, #fff3);
  border: 2px solid var(--line-color, currentcolor);
}

section {
  width: 100%;
  max-width: 50ch;
  padding: 2em;
  background-color: var(--content-background, none);
}
\`\`\`

[\`:has(:not)\` vs \`:not(:has)\`](https://polypane.app/blog/decoding-css-selectors-has-not-vs-not-has):

\`\`\`html
<!-- card 1 -->
<div class="card">
  <img />
  <span />
</div>

<!-- card 2 -->
<div class="card">
  <span />
</div>

<style>
  /* Match card 1 and card 2 */
  .card:has(:not(img)) {
    color: red;
  }

  /* Match card 2 */
  .card:not(:has(img)) {
    color: blue;
  }
</style>
\`\`\`

:::warning

\`:has()\` 内部无法嵌套 \`:has()\`.

:::

## Linguistic [#linguistic]

- \`:dir(ltr)\`/\`:dir(rtl)\`.
- \`:lang(en)\`: 具有使用双字母缩写 (\`en\`) 表示的语言的元素.

\`\`\`css
:lang(en) > q {
  quotes: '\\201C' '\\201D' '\\2018' '\\2019';
}

:lang(fr) > q {
  quotes: '<< ' ' >>';
}

:lang(de) > q {
  quotes: '>>' '<<' '\\2039' '\\203A';
}
\`\`\`

## Miscellaneous [#miscellaneous]

- \`:fullscreen\`.

## First [#first]

\`::first-letter\`/\`::first-line\`:

- \`::first-letter\`: 匹配文本首字母.
- \`::first-line\`: 匹配文本首行.
- IE9 及以上版本浏览器支持双冒号, IE8 浏览器只支持单冒号写法.
- 只作用于块级元素:
  \`display\` \`block\`/\`inline-block\`/\`list-item\`/\`table-cell\`/\`table-caption\`.
- 只支持部分 CSS 属性:
  - \`color\`.
  - \`font\` properties:
    \`font-size\`, \`font-weight\`.
  - \`text\` properties:
    \`text-decoration\`, \`word-spacing\`.
  - \`background\` properties:
    \`background-color\`, \`background-image\`.
  - \`border\` properties:
    \`border-color\`.
  - \`float\`.

## Selection [#selection]

\`::selection\` 匹配突出显示的文本:

- \`color\`.
- \`background-color\`.
- \`cursor\`.
- \`caret-color\`.
- \`outline\`.
- \`text-decoration\`.
- \`text-emphasis-color\`.
- \`text-shadow\`.
- \`stroke-color\`.
- \`fill-color\`.
- \`stroke-width\`.

\`\`\`css
/* 定义选中的文本颜色与背景色 */
::selection {
  color: #fff;
  background: #444;
}
\`\`\`

## Target Text [#target-text]

[\`::target-text\`](https://developer.mozilla.org/docs/Web/CSS/::target-text):

\`\`\`css
::target-text {
  color: white;
  background-color: rebeccapurple;
}
\`\`\`

## Before and After [#before-and-after]

使用 \`content\` 属性生成额外的内容并插入在标记中:

\`\`\`css
a::after {
  content: '↗';
}
\`\`\`

\`attr()\`, 调用当前元素的属性:

\`\`\`css
a::after {
  content: '(' attr(href) ')';
}

b::after {
  content: '(' attr(data-language) ')';
}
\`\`\`

\`url()\`/\`uri()\`, 用于引用媒体文件:

\`\`\`css
h1::before {
  content: url('logo.png');
}
\`\`\`

\`counter()\`, 调用计数器, 可以不使用列表元素实现序号功能,
配合 CSS3 中\`counter-increment\`和\`counter-reset\`属性:

\`\`\`html
<div>
  <h2>HTML</h2>
  <h2>CSS</h2>
  <h2>JS</h2>
</div>

<style>
  div {
    counter-reset: tidbit-counter 58;
  }

  h2::before {
    content: counter(tidbit-counter, list-style-type) ': ';
    counter-increment: tidbit-counter 1;
  }
</style>

<!-- output
  59: HTML
  60: CSS
  61: JS
output -->
\`\`\`

伪元素可用于扩大可点击区域:

\`\`\`css
.btn-text::before {
  position: absolute;
  inset: -6px -8px;
  content: '';
}
\`\`\`

## Backdrop [#backdrop]

[\`::backdrop\`](https://developer.mozilla.org/docs/Web/CSS/::backdrop):

\`\`\`css
/* Backdrop is only displayed when dialog is opened with dialog.showModal() */
dialog::backdrop {
  background: rgb(255 0 0 / 25%);
}

video::backdrop {
  background-color: #448;
}
\`\`\`

## Marker [#marker]

[\`::marker\`](https://web.dev/css-marker-pseudo-element):

- \`animation-*\`.
- \`transition-*\`.
- \`color\`.
- \`direction\`.
- \`font-*\`.
- \`content\`.
- \`unicode-bidi\`.
- \`white-space\`.

\`\`\`css
li::marker {
  font-variant-numeric: tabular-nums;
  text-align: start;
  text-align-last: start;
  text-indent: 0;
  text-transform: none;
  unicode-bidi: isolate;
}
\`\`\`

## Shadow DOM [#shadow-dom]

- \`:host\`: shadow DOM root element.
- \`:host-context\`: shadow DOM root parent element.
- \`::part()\`.
- \`::slotted()\`.

## Focusable [#focusable]

\`\`\`ts
const FocusableSelectors = [
  '[contenteditable]',
  '[tabindex="0"]:not([disabled])',
  'a[href]',
  'audio[controls]',
  'button:not([disabled])',
  'iframe',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'summary',
  'textarea:not([disabled])',
  'video[controls]',
].join(',')
\`\`\`
`]}):null}var o=e=>[{content:`Universal`,id:`universal`},{content:"`*`:"},{content:`不影响选择器优先级.`},{content:"匹配自定义元素, `<script>`, `<style>`, `<title>`."},{content:`不匹配伪元素.`},{content:`Type`,id:`type`},{content:`Attribute`,id:`attribute`},{content:"`E[attr]`:"},{content:"`E[attr=value]` match `value`:"},{content:"`E[attr|=value]` match `value`/`value-`:"},{content:"`E[attr~=value]` match `value`/`* value *`:"},{content:"`E[attr^=value]` match `^value`:"},{content:"`E[attr$=value]` match `value$`:"},{content:"`E[attr*=value]` match `*value*`:"},{content:`Descendant`,id:`descendant`},{content:"`E F` 后代选择器:"},{content:`Using the descendant selector without more specificity can be really expensive.
The browser is going to check every descendant element for a match
because the relationship isn't restricted to parent and child.`},{content:"For `.container ul li a` selector:"},{content:"match every `<a>` on the page"},{content:"find every `<a>` contained in a `<li>`"},{content:"use the previous matches and narrow down to\nthe ones contained in a `<ul>`"},{content:"finally, filter down the above selection to\nthe ones contained in an element with the class `.container`"},{content:`Child`,id:`child`},{content:"`E > F` 子代选择器:"},{content:`General Sibling`,id:`general-sibling`},{content:"`E ~ F` 一般兄弟选择器:"},{content:"Checkbox `input` as hidden `click` event listener:"},{content:`Adjacent Sibling`,id:`adjacent-sibling`},{content:"`E + F` 相邻兄弟选择器:"},{content:`Location`,id:`location`},{content:`Link`,id:`link`},{content:"`:link`:"},{content:"只匹配未访问的 `<a href>`."},{content:"可用 `a`/`[href]` 选择器代替."},{content:`Visited`,id:`visited`},{content:"`:visited`:"},{content:"只匹配访问过的 `<a href>`."},{content:"只支持设置颜色:\n`color`/`background-color`/`outline-color`/`border-color`/`column-rule-color`/`text-decoration-color`."},{content:"不支持颜色透明度 (`alpha`)."},{content:`只支持重置已有颜色, 不能新增设置样式.`},{content:"`window.getComputedStyle` 无法获取到 `:visited` 设置颜色."},{content:`Any Link`,id:`any-link`},{content:"`:any-link`:"},{content:"同时匹配 `:link` 与 `:visited` 元素."},{content:"匹配所有设置了 `[href]` 的链接元素: `<a href>`/`<link href>`/`<area href>`."},{content:`Target`,id:`target`},{content:"`:target`:"},{content:"该选择器定位当前活动页面内定位点的目标元素 (#anchor-name) `#info:target {font-size:24px;}`."},{content:`可用于实现 tab/modal/carousel/gallery/slide:`},{content:"利用 `display:none` 隐藏 `#id` 元素,\n不会触发页面滚动 (防止页面抖动),\n可以触发 `:target` 伪类匹配."},{content:"`:target ~ .content` 控制实际内容切换."},{content:"`:target-within`:"},{content:`Selected when any children targeted.`},{content:`User Action`,id:`user-action`},{content:`Hover`,id:`hover`},{content:"`:hover`:"},{content:`鼠标移动到容器时的状态.`},{content:`不仅限于链接, 可用于页面中的任何元素.`},{content:`Active`,id:`active`},{content:"`:active`:"},{content:`**点击** (mouse click/screen touch) 时的状态.`},{content:"键盘访问无法激活 `:active`."},{content:"不仅限于链接, 可用于任何具有 `tabindex` 属性的元素."},{content:"`:link` —> `:visited` —> `:hover` —> `:active` links:"},{content:`Focus`,id:`focus`},{content:"`:focus`:"},{content:`获得焦点时的状态 (包括键盘访问).`},{content:"不仅限于 `<a href>`/`<button>`/`<input>`/`<select>`/`<area>`/`<summary>`,\n可用于任何具有 `tabindex`/`contenteditable` 属性的元素."},{content:"`:focus-visible`:"},{content:"Selected when `Tab` (keyboard) focused."},{content:`可用于区分鼠标与键盘激活样式.`},{content:`Separate focus styles:`},{content:"`:focus-within`:"},{content:`Selected when any children focused.`},{content:"可用于实现 `dropdown`."},{content:`Input`,id:`input`},{content:"`:autofill`."},{content:"`:enabled`:\n匹配启用的界面元素, e.g. `input`."},{content:"`:disabled`:\n匹配禁用的界面元素 (`[disabled]`), e.g. `input`."},{content:"`:read-only`:\n匹配其内容无法供用户修改的元素 (`<div>`/`[readonly]`)."},{content:"`:read-write`:\n匹配其内容可供用户修改的元素 (`<div contenteditable>`/`<input>`)."},{content:"`:default`:\n匹配处于默认状态的表单元素, 可用于默认选项/推荐选项样式."},{content:`\`:checked\`:
匹配处于选中状态的表单元素, 可用于开关选框/多选框样式,
e.g. tab,
dropdown,
modal,
carousel,
tree,
checkbox grid.`},{content:"`:indeterminate`:"},{content:'匹配处于未选状态的单选框元素 `<input type="radio">`.'},{content:'匹配处于半选状态的复选框元素 `<input type="checkbox">`.'},{content:"匹配处于未设置 `value` 的进度条元素 `<progress>`."},{content:"`:valid`:\n匹配输入验证有效的表单元素 (`<input type>`/`<input pattern>`)."},{content:"`:invalid`:\n匹配输入验证无效的表单元素."},{content:"`:user-invalid`:\n匹配用户交互后仍然验证无效的表单元素."},{content:"`:in-range`:\n匹配具有范围限制的元素, 其中该值位于限制范围内,\ne.g. 具有 `min` 和 `max` 属性的 `number` 和 `range` 输入框."},{content:"`:out-of-range`:\n与 `:in-range` 选择相反, 其中该值位于限制范围外."},{content:"`:required`:\n匹配具有必填属性 `[required]` 的表单元素."},{content:"`:optional`:\n匹配没有必填属性 `[required]` 的表单元素."},{content:"`:placeholder-shown`:\nselect `input` with placeholder, 可用于控制输入样式."},{content:`Structural`,id:`structural`},{content:"`:root`:"},{content:`根元素, 始终指 html 元素.`},{content:"`:root` 选择器优先级高于 `html` 选择器."},{content:"为了代码可读性, `:root` 用于设置全局变量, `html` 用于设置全局样式."},{content:"`:empty`: 没有任何子元素的元素, 不能有注释节点与文本节点."},{content:"`E F:nth-child(n)`:该选择器定位元素 E 的第 n 个子元素的元素 F,可省略 E."},{content:"`E F:nth-last-child(n)`: 该选择器定位元素 E 的倒数第 n 个子元素的元素 F,可省略 E."},{content:"`E F:first-child`: 第一个孩子."},{content:"`E F:last-child`: 最后一个孩子."},{content:"`E F:only-child`: 单一后代."},{content:"`E F:nth-of-type(n)`: 该选择器定位元素 E 的第 n 个 **相同类型** 子元素,可省略 E."},{content:"`E F:nth-lash-of-type(n)`: 该选择器定位元素 E 的导数第 n 个 **相同类型** 子元素,可省略 E."},{content:"`E F:first-of-type`: **相同类型** 的第一个元素."},{content:"`E F:last-of-type`: **相同类型** 的最后一个元素."},{content:"`E F:only-of-type`: 孩子中只有一种该元素."},{content:"`n` start from `0`,\ncalculation result limit to `> 0`:"},{content:"`:nth-child(5n)`: `0, 5, 10, 15, ...` -> `5, 10, 15, ...`."},{content:"`:nth-child(3n + 4)`: `4, 7, 10, 13, ...` -> `4, 7, 10, 13, ...`."},{content:"`:nth-child(-n + 3)`: `3, 2, 1, 0, -1, ...` -> `3, 2, 1`."},{content:"`:nth-child(n + 4):nth-child(-n + 10)`:\n两个 `n` 分开计算, `4, 5, 6, ...` + `10, 9, 8, ...` -> `4, 5, 6, 7, 8, 9, 10`."},{content:`Logical`,id:`logical`},{content:"`:not(<selector>)`:"},{content:`Selector priority.`},{content:`选择与括号内的选择器不匹配的元素.`},{content:"`:is(<selector>)`:"},{content:`Selector priority.`},{content:"Legacy name: `:any()`/`:matches()`."},{content:"`:where(<selector>)`:"},{content:"`0` priority."},{content:"`<target>:has(<selector>)`:"},{content:`Selector priority.`},{content:"A target element has child elements: `:has(> selector)`."},{content:"A target element has sibling elements: `:has(+ selector)`."},{content:`Is`,id:`is`},{content:`Has`,id:`has`},{content:"`:has()`:"},{content:`父元素选择器: 选择父元素本身, 选择特定父元素的子元素/兄弟元素.`},{content:"兄弟元素选择器: `selector + target` 与 `target:has(+ selector)` 选中不同兄弟元素."},{content:"Combined with dataset: `:has([data-theme='dark'])`, `:has([data-disable-scroll='true'])`."},{content:`Combined with structural pseudo class:`},{content:"`:has(:nth-child(4))`/`:has(:nth-last-child(n + 4))`: 包含至少 4 个子元素."},{content:"`:has(:nth-child(5):last-child)`: 当且仅当包含 5 个子元素."},{content:"State based styling: `:active`, `:checked`, `:focus`, `:focus-visible`, `:hover`."},{content:`可用于实现 conditional styling.`},{content:"`:has(:not)` vs `:not(:has)`:"},{content:"`:has()` 内部无法嵌套 `:has()`."},{content:`Linguistic`,id:`linguistic`},{content:"`:dir(ltr)`/`:dir(rtl)`."},{content:"`:lang(en)`: 具有使用双字母缩写 (`en`) 表示的语言的元素."},{content:`Miscellaneous`,id:`miscellaneous`},{content:"`:fullscreen`."},{content:`First`,id:`first`},{content:"`::first-letter`/`::first-line`:"},{content:"`::first-letter`: 匹配文本首字母."},{content:"`::first-line`: 匹配文本首行."},{content:`IE9 及以上版本浏览器支持双冒号, IE8 浏览器只支持单冒号写法.`},{content:"只作用于块级元素:\n`display` `block`/`inline-block`/`list-item`/`table-cell`/`table-caption`."},{content:`只支持部分 CSS 属性:`},{content:"`color`."},{content:"`font` properties:\n`font-size`, `font-weight`."},{content:"`text` properties:\n`text-decoration`, `word-spacing`."},{content:"`background` properties:\n`background-color`, `background-image`."},{content:"`border` properties:\n`border-color`."},{content:"`float`."},{content:`Selection`,id:`selection`},{content:"`::selection` 匹配突出显示的文本:"},{content:"`color`."},{content:"`background-color`."},{content:"`cursor`."},{content:"`caret-color`."},{content:"`outline`."},{content:"`text-decoration`."},{content:"`text-emphasis-color`."},{content:"`text-shadow`."},{content:"`stroke-color`."},{content:"`fill-color`."},{content:"`stroke-width`."},{content:`Target Text`,id:`target-text`},{content:"`::target-text`:"},{content:`Before and After`,id:`before-and-after`},{content:"使用 `content` 属性生成额外的内容并插入在标记中:"},{content:"`attr()`, 调用当前元素的属性:"},{content:"`url()`/`uri()`, 用于引用媒体文件:"},{content:"`counter()`, 调用计数器, 可以不使用列表元素实现序号功能,\n配合 CSS3 中`counter-increment`和`counter-reset`属性:"},{content:`伪元素可用于扩大可点击区域:`},{content:`Backdrop`,id:`backdrop`},{content:"`::backdrop`:"},{content:`Marker`,id:`marker`},{content:"`::marker`:"},{content:"`animation-*`."},{content:"`transition-*`."},{content:"`color`."},{content:"`direction`."},{content:"`font-*`."},{content:"`content`."},{content:"`unicode-bidi`."},{content:"`white-space`."},{content:`Shadow DOM`,id:`shadow-dom`},{content:"`:host`: shadow DOM root element."},{content:"`:host-context`: shadow DOM root parent element."},{content:"`::part()`."},{content:"`::slotted()`."},{content:`Focusable`,id:`focusable`}],s=e=>[{depth:2,url:`#universal`,title:n.jsx(n.Fragment,{children:`Universal`})},{depth:2,url:`#type`,title:n.jsx(n.Fragment,{children:`Type`})},{depth:2,url:`#attribute`,title:n.jsx(n.Fragment,{children:`Attribute`})},{depth:2,url:`#descendant`,title:n.jsx(n.Fragment,{children:`Descendant`})},{depth:2,url:`#child`,title:n.jsx(n.Fragment,{children:`Child`})},{depth:2,url:`#general-sibling`,title:n.jsx(n.Fragment,{children:`General Sibling`})},{depth:2,url:`#adjacent-sibling`,title:n.jsx(n.Fragment,{children:`Adjacent Sibling`})},{depth:2,url:`#location`,title:n.jsx(n.Fragment,{children:`Location`})},{depth:3,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:3,url:`#visited`,title:n.jsx(n.Fragment,{children:`Visited`})},{depth:3,url:`#any-link`,title:n.jsx(n.Fragment,{children:`Any Link`})},{depth:3,url:`#target`,title:n.jsx(n.Fragment,{children:`Target`})},{depth:2,url:`#user-action`,title:n.jsx(n.Fragment,{children:`User Action`})},{depth:3,url:`#hover`,title:n.jsx(n.Fragment,{children:`Hover`})},{depth:3,url:`#active`,title:n.jsx(n.Fragment,{children:`Active`})},{depth:3,url:`#focus`,title:n.jsx(n.Fragment,{children:`Focus`})},{depth:2,url:`#input`,title:n.jsx(n.Fragment,{children:`Input`})},{depth:2,url:`#structural`,title:n.jsx(n.Fragment,{children:`Structural`})},{depth:2,url:`#logical`,title:n.jsx(n.Fragment,{children:`Logical`})},{depth:3,url:`#is`,title:n.jsx(n.Fragment,{children:`Is`})},{depth:3,url:`#has`,title:n.jsx(n.Fragment,{children:`Has`})},{depth:2,url:`#linguistic`,title:n.jsx(n.Fragment,{children:`Linguistic`})},{depth:2,url:`#miscellaneous`,title:n.jsx(n.Fragment,{children:`Miscellaneous`})},{depth:2,url:`#first`,title:n.jsx(n.Fragment,{children:`First`})},{depth:2,url:`#selection`,title:n.jsx(n.Fragment,{children:`Selection`})},{depth:2,url:`#target-text`,title:n.jsx(n.Fragment,{children:`Target Text`})},{depth:2,url:`#before-and-after`,title:n.jsx(n.Fragment,{children:`Before and After`})},{depth:2,url:`#backdrop`,title:n.jsx(n.Fragment,{children:`Backdrop`})},{depth:2,url:`#marker`,title:n.jsx(n.Fragment,{children:`Marker`})},{depth:2,url:`#shadow-dom`,title:n.jsx(n.Fragment,{children:`Shadow DOM`})},{depth:2,url:`#focusable`,title:n.jsx(n.Fragment,{children:`Focusable`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Selectors`,children:n.jsx(t.img,{alt:`CSS Selectors`,src:r})})}),`
`,n.jsx(t.h2,{id:`universal`,children:`Universal`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`*`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不影响选择器优先级.`}),`
`,n.jsxs(t.li,{children:[`匹配自定义元素, `,n.jsx(t.code,{children:`<script>`}),`, `,n.jsx(t.code,{children:`<style>`}),`, `,n.jsx(t.code,{children:`<title>`}),`.`]}),`
`,n.jsx(t.li,{children:`不匹配伪元素.`}),`
`]}),`
`,n.jsx(t.h2,{id:`type`,children:`Type`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  line-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`attribute`,children:`Attribute`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr]`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 定位页面里所有具有必填属性 &quot;required&quot; 的 input */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">required</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f00</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr=value]`}),` match `,n.jsx(t.code,{children:`value`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 定位页面里的密码输入框 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;password&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#aaa</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr|=value]`}),` match `,n.jsx(t.code,{children:`value`}),`/`,n.jsx(t.code,{children:`value-`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 定位页面里所有的 pre 里具有 class 属性且属性值为 language 或是 language- 开头的</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 比如 class=&quot;language&quot;, class=&quot;language-tsx&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">pre</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;language&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#333</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr~=value]`}),` match `,n.jsx(t.code,{children:`value`}),`/`,n.jsx(t.code,{children:`* value *`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 定位页面里所有具有属性 title 且属性值里拥有完整单词 english 的 div 容器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 比如 title=&quot;english&quot;, title=&quot;a english&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">title</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;english&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f88</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr^=value]`}),` match `,n.jsx(t.code,{children:`^value`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 定位页面里具有属性 class 且属性值以 a 开头的 div 容器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 比如 class=&quot;a&quot;, class=&quot;ab&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">^=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#666</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr$=value]`}),` match `,n.jsx(t.code,{children:`value$`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/**</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 定位页面里具有属性 class 且属性值以 a 结尾的 div 容器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> * 比如 class=&quot;nba&quot;, class=&quot;cba&quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"> */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">$=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;a&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f00</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E[attr*=value]`}),` match `,n.jsx(t.code,{children:`*value*`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 定位所有 title 里具有 link 字符串的 a 链接 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">title</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;link&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-decoration</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">underline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`descendant`,children:`Descendant`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E F`}),` 后代选择器:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.5em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Using the descendant selector without more specificity can be really expensive.
The browser is going to check every descendant element for a match
because the relationship isn't restricted to parent and child.`}),`
`,n.jsxs(t.p,{children:[`For `,n.jsx(t.code,{children:`.container ul li a`}),` selector:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`match every `,n.jsx(t.code,{children:`<a>`}),` on the page`]}),`
`,n.jsxs(t.li,{children:[`find every `,n.jsx(t.code,{children:`<a>`}),` contained in a `,n.jsx(t.code,{children:`<li>`})]}),`
`,n.jsxs(t.li,{children:[`use the previous matches and narrow down to
the ones contained in a `,n.jsx(t.code,{children:`<ul>`})]}),`
`,n.jsxs(t.li,{children:[`finally, filter down the above selection to
the ones contained in an element with the class `,n.jsx(t.code,{children:`.container`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`child`,children:`Child`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E > F`}),` 子代选择器:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  list-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 仅限ul的直接子元素li, 忽略嵌套子元素 */</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`general-sibling`,children:`General Sibling`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E ~ F`}),` 一般兄弟选择器:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* p before h1 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 定位具有相同父元素的, h1标签之后的所有p标签 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f00</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Checkbox `,n.jsx(t.code,{children:`input`}),` as hidden `,n.jsx(t.code,{children:`click`}),` event listener:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.checkbox </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  visibility</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">hidden</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  opacity</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scale</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">input</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.checkbox</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">nav </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scale</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`adjacent-sibling`,children:`Adjacent Sibling`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`E + F`}),` 相邻兄弟选择器:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* + * </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#ddd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`location`,children:`Location`}),`
`,n.jsx(t.h3,{id:`link`,children:`Link`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:link`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`只匹配未访问的 `,n.jsx(t.code,{children:`<a href>`}),`.`]}),`
`,n.jsxs(t.li,{children:[`可用 `,n.jsx(t.code,{children:`a`}),`/`,n.jsx(t.code,{children:`[href]`}),` 选择器代替.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`visited`,children:`Visited`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:visited`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`只匹配访问过的 `,n.jsx(t.code,{children:`<a href>`}),`.`]}),`
`,n.jsxs(t.li,{children:[`只支持设置颜色:
`,n.jsx(t.code,{children:`color`}),`/`,n.jsx(t.code,{children:`background-color`}),`/`,n.jsx(t.code,{children:`outline-color`}),`/`,n.jsx(t.code,{children:`border-color`}),`/`,n.jsx(t.code,{children:`column-rule-color`}),`/`,n.jsx(t.code,{children:`text-decoration-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[`不支持颜色透明度 (`,n.jsx(t.code,{children:`alpha`}),`).`]}),`
`,n.jsx(t.li,{children:`只支持重置已有颜色, 不能新增设置样式.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`window.getComputedStyle`}),` 无法获取到 `,n.jsx(t.code,{children:`:visited`}),` 设置颜色.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`any-link`,children:`Any Link`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:any-link`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`同时匹配 `,n.jsx(t.code,{children:`:link`}),` 与 `,n.jsx(t.code,{children:`:visited`}),` 元素.`]}),`
`,n.jsxs(t.li,{children:[`匹配所有设置了 `,n.jsx(t.code,{children:`[href]`}),` 的链接元素: `,n.jsx(t.code,{children:`<a href>`}),`/`,n.jsx(t.code,{children:`<link href>`}),`/`,n.jsx(t.code,{children:`<area href>`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`target`,children:`Target`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:target`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`该选择器定位当前活动页面内定位点的目标元素 (#anchor-name) `,n.jsx(t.code,{children:`#info:target {font-size:24px;}`}),`.`]}),`
`,n.jsxs(t.li,{children:[`可用于实现 `,n.jsx(t.a,{href:`https://codepen.io/Chokcoco/pen/mrxQBv`,children:`tab`}),`/`,n.jsx(t.a,{href:`https://codepen.io/peiche/pen/kQwYVJ`,children:`modal`}),`/`,n.jsx(t.a,{href:`https://codepen.io/FabianK/pen/zJLLrR`,children:`carousel`}),`/gallery/slide:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`利用 `,n.jsx(t.code,{children:`display:none`}),` 隐藏 `,n.jsx(t.code,{children:`#id`}),` 元素,
不会触发页面滚动 (防止页面抖动),
可以触发 `,n.jsx(t.code,{children:`:target`}),` 伪类匹配.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:target ~ .content`}),` 控制实际内容切换.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;#p1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;p1&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  div</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:target </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">purple</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.anchor </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.content </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.anchor</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:target </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.content </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:target-within`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Selected when any children targeted.`}),`
`]}),`
`,n.jsx(t.h2,{id:`user-action`,children:`User Action`}),`
`,n.jsx(t.h3,{id:`hover`,children:`Hover`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://codepen.io/Chokcoco/pen/rRLJrR`,children:n.jsx(t.code,{children:`:hover`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`鼠标移动到容器时的状态.`}),`
`,n.jsx(t.li,{children:`不仅限于链接, 可用于页面中的任何元素.`}),`
`]}),`
`,n.jsx(t.h3,{id:`active`,children:`Active`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:active`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`点击`}),` (mouse click/screen touch) 时的状态.`]}),`
`,n.jsxs(t.li,{children:[`键盘访问无法激活 `,n.jsx(t.code,{children:`:active`}),`.`]}),`
`,n.jsxs(t.li,{children:[`不仅限于链接, 可用于任何具有 `,n.jsx(t.code,{children:`tabindex`}),` 属性的元素.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:link`}),` —> `,n.jsx(t.code,{children:`:visited`}),` —> `,n.jsx(t.code,{children:`:hover`}),` —> `,n.jsx(t.code,{children:`:active`}),` links:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Unvisited links */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:link </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Visited links */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:visited </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">purple</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Hovered links */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yellow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Active links */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;button&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;reset&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;submit&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:active </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">999px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline-offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-999px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inset </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 999px </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clip-path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">polygon</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% 100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 100%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`focus`,children:`Focus`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:focus`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`获得焦点时的状态 (包括键盘访问).`}),`
`,n.jsxs(t.li,{children:[`不仅限于 `,n.jsx(t.code,{children:`<a href>`}),`/`,n.jsx(t.code,{children:`<button>`}),`/`,n.jsx(t.code,{children:`<input>`}),`/`,n.jsx(t.code,{children:`<select>`}),`/`,n.jsx(t.code,{children:`<area>`}),`/`,n.jsx(t.code,{children:`<summary>`}),`,
可用于任何具有 `,n.jsx(t.code,{children:`tabindex`}),`/`,n.jsx(t.code,{children:`contenteditable`}),` 属性的元素.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:focus-visible`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Selected when `,n.jsx(t.code,{children:`Tab`}),` (keyboard) focused.`]}),`
`,n.jsx(t.li,{children:`可用于区分鼠标与键盘激活样式.`}),`
`]}),`
`,n.jsx(t.p,{children:`Separate focus styles:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Tab Focus Style */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus-visible </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#416dea</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline-offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 1px 1px </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#416dea</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Mouse Focus Style */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus:not</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus-visible</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:focus-within`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Selected when any children focused.`}),`
`,n.jsxs(t.li,{children:[`可用于实现 `,n.jsx(t.code,{children:`dropdown`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.dropdown-list </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.dropdown</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus-within </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.dropdown-list </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`input`,children:`Input`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:autofill`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:enabled`}),`:
匹配启用的界面元素, e.g. `,n.jsx(t.code,{children:`input`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:disabled`}),`:
匹配禁用的界面元素 (`,n.jsx(t.code,{children:`[disabled]`}),`), e.g. `,n.jsx(t.code,{children:`input`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:read-only`}),`:
匹配其内容无法供用户修改的元素 (`,n.jsx(t.code,{children:`<div>`}),`/`,n.jsx(t.code,{children:`[readonly]`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:read-write`}),`:
匹配其内容可供用户修改的元素 (`,n.jsx(t.code,{children:`<div contenteditable>`}),`/`,n.jsx(t.code,{children:`<input>`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:default`}),`:
匹配处于默认状态的表单元素, 可用于默认选项/推荐选项样式.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:checked`}),`:
匹配处于选中状态的表单元素, 可用于开关选框/多选框样式,
e.g. `,n.jsx(t.a,{href:`https://codepen.io/llgruff/pen/ZGBxOa`,children:`tab`}),`,
`,n.jsx(t.a,{href:`https://codepen.io/eduardoboucas/pen/BNyKwO`,children:`dropdown`}),`,
`,n.jsx(t.a,{href:`https://codepen.io/chrisburnell/pen/abqKZG`,children:`modal`}),`,
`,n.jsx(t.a,{href:`https://codepen.io/SitePoint/pen/MyPVdK`,children:`carousel`}),`,
`,n.jsx(t.a,{href:`https://codepen.io/rgg/pen/WrKyzj`,children:`tree`}),`,
checkbox grid.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:indeterminate`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`匹配处于未选状态的单选框元素 `,n.jsx(t.code,{children:`<input type="radio">`}),`.`]}),`
`,n.jsxs(t.li,{children:[`匹配处于半选状态的复选框元素 `,n.jsx(t.code,{children:`<input type="checkbox">`}),`.`]}),`
`,n.jsxs(t.li,{children:[`匹配处于未设置 `,n.jsx(t.code,{children:`value`}),` 的进度条元素 `,n.jsx(t.code,{children:`<progress>`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:valid`}),`:
匹配输入验证有效的表单元素 (`,n.jsx(t.code,{children:`<input type>`}),`/`,n.jsx(t.code,{children:`<input pattern>`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:invalid`}),`:
匹配输入验证无效的表单元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:user-invalid`}),`:
匹配用户交互后仍然验证无效的表单元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:in-range`}),`:
匹配具有范围限制的元素, 其中该值位于限制范围内,
e.g. 具有 `,n.jsx(t.code,{children:`min`}),` 和 `,n.jsx(t.code,{children:`max`}),` 属性的 `,n.jsx(t.code,{children:`number`}),` 和 `,n.jsx(t.code,{children:`range`}),` 输入框.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:out-of-range`}),`:
与 `,n.jsx(t.code,{children:`:in-range`}),` 选择相反, 其中该值位于限制范围外.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:required`}),`:
匹配具有必填属性 `,n.jsx(t.code,{children:`[required]`}),` 的表单元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:optional`}),`:
匹配没有必填属性 `,n.jsx(t.code,{children:`[required]`}),` 的表单元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:placeholder-shown`}),`:
select `,n.jsx(t.code,{children:`input`}),` with placeholder, 可用于控制输入样式.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@media </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">only </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">screen </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prefers-reduced-motion</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">reduce</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .msg </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    transition</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.msg </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  opacity</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  transition</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">opacity </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.2s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ease-in-out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.input</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:not</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:placeholder-shown</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.input</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.label </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  opacity</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`structural`,children:`Structural`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:root`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`根元素, 始终指 html 元素.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:root`}),` 选择器优先级高于 `,n.jsx(t.code,{children:`html`}),` 选择器.`]}),`
`,n.jsxs(t.li,{children:[`为了代码可读性, `,n.jsx(t.code,{children:`:root`}),` 用于设置全局变量, `,n.jsx(t.code,{children:`html`}),` 用于设置全局样式.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:empty`}),`: 没有任何子元素的元素, 不能有注释节点与文本节点.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:nth-child(n)`}),`:该选择器定位元素`,` E 的第 n 个子元素的元素 F,可省略 E.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:nth-last-child(n)`}),`: 该选择器定位元素 E 的倒数第 n 个子元素的元素 F,可省略 E.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:first-child`}),`: 第一个孩子.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:last-child`}),`: 最后一个孩子.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:only-child`}),`: 单一后代.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:nth-of-type(n)`}),`: 该选择器定位元素 E 的第 n 个 `,n.jsx(t.strong,{children:`相同类型`}),` 子元素,可省略 E.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:nth-lash-of-type(n)`}),`: 该选择器定位元素 E 的导数第 n 个 `,n.jsx(t.strong,{children:`相同类型`}),` 子元素,可省略 E.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:first-of-type`}),`: `,n.jsx(t.strong,{children:`相同类型`}),` 的第一个元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:last-of-type`}),`: `,n.jsx(t.strong,{children:`相同类型`}),` 的最后一个元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`E F:only-of-type`}),`: 孩子中只有一种该元素.`]}),`
`]}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`N Calculation`}),n.jsxs(a,{children:[n.jsxs(t.p,{children:[n.jsx(t.code,{children:`n`}),` start from `,n.jsx(t.code,{children:`0`}),`,
calculation result limit to `,n.jsx(t.code,{children:`> 0`}),`:`]}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:nth-child(5n)`}),`: `,n.jsx(t.code,{children:`0, 5, 10, 15, ...`}),` -> `,n.jsx(t.code,{children:`5, 10, 15, ...`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:nth-child(3n + 4)`}),`: `,n.jsx(t.code,{children:`4, 7, 10, 13, ...`}),` -> `,n.jsx(t.code,{children:`4, 7, 10, 13, ...`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:nth-child(-n + 3)`}),`: `,n.jsx(t.code,{children:`3, 2, 1, 0, -1, ...`}),` -> `,n.jsx(t.code,{children:`3, 2, 1`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:nth-child(n + 4):nth-child(-n + 10)`}),`:
两个 `,n.jsx(t.code,{children:`n`}),` 分开计算, `,n.jsx(t.code,{children:`4, 5, 6, ...`}),` + `,n.jsx(t.code,{children:`10, 9, 8, ...`}),` -> `,n.jsx(t.code,{children:`4, 5, 6, 7, 8, 9, 10`}),`.`]}),`
`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 当列表正好包含 4 项时, 命中所有列表项 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">darkblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* stylelint-disable-next-line no-descending-specificity */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 当列表至少包含 4 项时, 命中所有列表项 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">darkblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:first-child:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-last-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 当列表包含 2 ~ 6 项时, 命中所有列表项 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">darkblue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`logical`,children:`Logical`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:not(<selector>)`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Selector priority.`}),`
`,n.jsx(t.li,{children:`选择与括号内的选择器不匹配的元素.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:is(<selector>)`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Selector priority.`}),`
`,n.jsxs(t.li,{children:[`Legacy name: `,n.jsx(t.code,{children:`:any()`}),`/`,n.jsx(t.code,{children:`:matches()`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:where(<selector>)`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`0`}),` priority.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://ishadeed.com/article/css-has-parent-selector`,children:n.jsx(t.code,{children:`<target>:has(<selector>)`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Selector priority.`}),`
`,n.jsxs(t.li,{children:[`A target element has child elements: `,n.jsx(t.code,{children:`:has(> selector)`}),`.`]}),`
`,n.jsxs(t.li,{children:[`A target element has sibling elements: `,n.jsx(t.code,{children:`:has(+ selector)`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`is`,children:`Is`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:is</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:is</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`has`,children:`Has`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.joshwcomeau.com/css/has`,children:n.jsx(t.code,{children:`:has()`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`父元素选择器: 选择父元素本身, 选择特定父元素的子元素/兄弟元素.`}),`
`,n.jsxs(t.li,{children:[`兄弟元素选择器: `,n.jsx(t.code,{children:`selector + target`}),` 与 `,n.jsx(t.code,{children:`target:has(+ selector)`}),` 选中不同兄弟元素.`]}),`
`,n.jsxs(t.li,{children:[`Combined with dataset: `,n.jsx(t.code,{children:`:has([data-theme='dark'])`}),`, `,n.jsx(t.code,{children:`:has([data-disable-scroll='true'])`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Combined with structural pseudo class:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:has(:nth-child(4))`}),`/`,n.jsx(t.code,{children:`:has(:nth-last-child(n + 4))`}),`: 包含至少 4 个子元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:has(:nth-child(5):last-child)`}),`: 当且仅当包含 5 个子元素.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`State based styling: `,n.jsx(t.code,{children:`:active`}),`, `,n.jsx(t.code,{children:`:checked`}),`, `,n.jsx(t.code,{children:`:focus`}),`, `,n.jsx(t.code,{children:`:focus-visible`}),`, `,n.jsx(t.code,{children:`:hover`}),`.`]}),`
`,n.jsxs(t.li,{children:[`可用于实现 `,n.jsx(t.a,{href:`https://www.smashingmagazine.com/2024/05/combining-css-has-html-select-conditional-styling`,children:`conditional styling`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:root </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.size-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;xs&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.8em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.size-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.9em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.size-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;m&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.size-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;l&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.2em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.size-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;xl&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.theme-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;dark&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --line-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">hotpink</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.theme-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;light&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#ddd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --line-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">darkgoldenrod</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --button-background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#0001</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.theme-selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;colorful&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:checked</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">linear-gradient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">60deg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">maroon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">darkblue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#aff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --line-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#f55</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    --content-background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#0004</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">grid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  place-items</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">center</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  min-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100vh</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1em</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--background</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-decoration</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">underline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-decoration-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--line-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">currentcolor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1em 2em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--color</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--button-background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--line-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">currentcolor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50ch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">var</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--content-background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://polypane.app/blog/decoding-css-selectors-has-not-vs-not-has`,children:[n.jsx(t.code,{children:`:has(:not)`}),` vs `,n.jsx(t.code,{children:`:not(:has)`})]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- card 1 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;card&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- card 2 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;card&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Match card 1 and card 2 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .card</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:not</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Match card 2 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .card</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:not</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(i,{type:`warning`,children:n.jsx(a,{children:n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:has()`}),` 内部无法嵌套 `,n.jsx(t.code,{children:`:has()`}),`.`]})})}),`
`,n.jsx(t.h2,{id:`linguistic`,children:`Linguistic`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:dir(ltr)`}),`/`,n.jsx(t.code,{children:`:dir(rtl)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:lang(en)`}),`: 具有使用双字母缩写 (`,n.jsx(t.code,{children:`en`}),`) 表示的语言的元素.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:lang</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">en</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">q </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  quotes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\201C</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\201D</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\2018</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\2019</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:lang</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">fr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">q </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  quotes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&lt;&lt; &#x27; &#x27; &gt;&gt;&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:lang</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">de</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">q </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  quotes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&gt;&gt;&#x27; &#x27;&lt;&lt;&#x27; &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\2039</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\203A</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`miscellaneous`,children:`Miscellaneous`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:fullscreen`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`first`,children:`First`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`::first-letter`}),`/`,n.jsx(t.code,{children:`::first-line`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::first-letter`}),`: 匹配文本首字母.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::first-line`}),`: 匹配文本首行.`]}),`
`,n.jsx(t.li,{children:`IE9 及以上版本浏览器支持双冒号, IE8 浏览器只支持单冒号写法.`}),`
`,n.jsxs(t.li,{children:[`只作用于块级元素:
`,n.jsx(t.code,{children:`display`}),` `,n.jsx(t.code,{children:`block`}),`/`,n.jsx(t.code,{children:`inline-block`}),`/`,n.jsx(t.code,{children:`list-item`}),`/`,n.jsx(t.code,{children:`table-cell`}),`/`,n.jsx(t.code,{children:`table-caption`}),`.`]}),`
`,n.jsxs(t.li,{children:[`只支持部分 CSS 属性:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`font`}),` properties:
`,n.jsx(t.code,{children:`font-size`}),`, `,n.jsx(t.code,{children:`font-weight`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text`}),` properties:
`,n.jsx(t.code,{children:`text-decoration`}),`, `,n.jsx(t.code,{children:`word-spacing`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background`}),` properties:
`,n.jsx(t.code,{children:`background-color`}),`, `,n.jsx(t.code,{children:`background-image`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`border`}),` properties:
`,n.jsx(t.code,{children:`border-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`selection`,children:`Selection`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`::selection`}),` 匹配突出显示的文本:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`background-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cursor`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`caret-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`outline`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text-decoration`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text-emphasis-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`text-shadow`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stroke-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fill-color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stroke-width`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 定义选中的文本颜色与背景色 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::selection </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#444</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`target-text`,children:`Target Text`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/::target-text`,children:n.jsx(t.code,{children:`::target-text`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::target-text </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">rebeccapurple</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`before-and-after`,children:`Before and After`}),`
`,n.jsxs(t.p,{children:[`使用 `,n.jsx(t.code,{children:`content`}),` 属性生成额外的内容并插入在标记中:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;↗&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`attr()`}),`, 调用当前元素的属性:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;(&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">attr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">href</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;)&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">b</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;(&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">attr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data-language</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;)&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`url()`}),`/`,n.jsx(t.code,{children:`uri()`}),`, 用于引用媒体文件:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;logo.png&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`counter()`}),`, 调用计数器, 可以不使用列表元素实现序号功能,
配合 CSS3 中`,n.jsx(t.code,{children:`counter-increment`}),`和`,n.jsx(t.code,{children:`counter-reset`}),`属性:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">HTML</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CSS</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">JS</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  div </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    counter-reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tidbit-counter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">58</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  h2</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">counter</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tidbit-counter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">list-style-type</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;: &#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    counter-increment</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tidbit-counter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- output</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  59: HTML</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  60: CSS</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  61: JS</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">output --&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`伪元素可用于扩大可点击区域:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.btn-text</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">absolute</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  inset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-6px -8px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`backdrop`,children:`Backdrop`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/::backdrop`,children:n.jsx(t.code,{children:`::backdrop`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Backdrop is only displayed when dialog is opened with dialog.showModal() */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">dialog</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::backdrop </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rgb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">255 0 0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">25%</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">video</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::backdrop </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#448</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`marker`,children:`Marker`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://web.dev/css-marker-pseudo-element`,children:n.jsx(t.code,{children:`::marker`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`animation-*`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`transition-*`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`color`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`direction`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`font-*`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`content`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unicode-bidi`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`white-space`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::marker </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-variant-numeric</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tabular-nums</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-align</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-align-last</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-indent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  text-transform</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-bidi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">isolate</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`shadow-dom`,children:`Shadow DOM`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:host`}),`: shadow DOM root element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:host-context`}),`: shadow DOM root parent element.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::part()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`::slotted()`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`focusable`,children:`Focusable`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FocusableSelectors </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;[contenteditable]&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;[tabindex=&quot;0&quot;]:not([disabled])&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;a[href]&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;audio[controls]&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;button:not([disabled])&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;iframe&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;input:not([disabled]):not([type=&quot;hidden&quot;])&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;select:not([disabled])&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;summary&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;textarea:not([disabled])&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;video[controls]&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;,&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};