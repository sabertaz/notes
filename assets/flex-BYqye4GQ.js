import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/flex-direction-D1Fz48xU.png`,i=`/notes/assets/flex-parent-alignment-BOfaj4dQ.png`,a=`/notes/assets/flex-children-alignment-DixigRPc.png`,o={title:`Flex`,tags:[`Web`,`CSS`,`Layout`,`Flex`]};function s(e){return t()?n.jsxs(n.Fragment,{children:["## Width [#width]\n\n最终尺寸计算:\n\n- 优先级: 最大最小尺寸 > 弹性增长或收缩 > 基础尺寸.\n- When there is **free space left**:\n  used size = $\\text{flex-basis} + (\\text{flex-grow}/\\sum\\text{flex-grow})$.\n- When there is **not enough space**:\n  used size = $\\text{flex-basis} - (\\text{flex-shrink*flex-basis}/\\sum\\text{flex-shrink*flex-basis})$.\n\n| `flex-basis` | `width` | 基础尺寸     |\n| ------------ | ------- | ------------ |\n| set          | x       | `flex-basis` |\n| auto         | set     | `width`      |\n| auto         | auto    | 最大内容宽度 |\n\n| `min-width` | `width` | 最小尺寸                   |\n| ----------- | ------- | -------------------------- |\n| set         | x       | `min-width`                |\n| auto        | set     | min(`width`, 最小内容宽度) |\n| auto        | auto    | 最小内容宽度               |\n\n```css\n.container {\n  display: flex;\n}\n\n.initial {\n  /* width: 100px~200px */\n  flex: initial;\n  width: 200px;\n  min-width: 100px;\n}\n\n.none {\n  /* width: 200px */\n  flex: none;\n  width: 200px;\n}\n\n.flex1 {\n  /* width: left width * 1/3 */\n  flex: 1;\n}\n\n.flex2 {\n  /* width: left width * 2/3 */\n  flex: 2;\n}\n```\n\n:::tip[`min-w-0` 与 `min-h-0`]\n\n根据 Flexbox 的规范,\nflex item 的 `min-width` 和 `min-height` 的默认值是 `auto`,\n导致 flex item 宽度大于其内容宽度时，无法收缩至内容宽度以下.\n\n`min-w-0`/`min-h-0` 可以解决这个问题:\n告诉浏览器请忽略这个元素的固有最小宽度, 将它无限收缩, 最小可以到 `0`.\n\n想象在压缩一个弹簧 (`flex-shrink: 1`),\n但弹簧中间有一个硬块 (`min-width: auto` 计算出的内容尺寸),\n导致最多只能把弹簧压缩到硬块那么大.\n而 `min-width: 0` 就相当于把这个硬块给拿掉了,\n现在可以把弹簧压到任意小了.\n\n:::\n\n| 属性      | 值   | 作用                                           | 目的                           |\n| --------- | ---- | ---------------------------------------------- | ------------------------------ |\n| min-width | 0    | 允许对象收缩到比其内容的固有尺寸更小，防止溢出 | 解决 Flexbox 溢出问题          |\n| max-width | none | 允许对象伸展到任意尺寸，填满可用空间           | 移除最大尺寸限制，确保完全伸展 |\n\n## Shorthand [#shorthand]\n\n[`flex`](https://developer.mozilla.org/docs/Web/CSS/flex)\n= `none | [<'flex-grow'> <'flex-shrink'>? || <'flex-basis'>]`:\n\n- `flex-grow`: `<number>`.\n- `flex-shrink`: `<number>`.\n- `flex-basis`: `content | <'width'>`.\n- `flex: initial`:\n  属性默认值, 元素会根据自身宽高设置尺寸.\n  它会缩短自身以适应容器,\n  但不会伸长并吸收 flex 容器中的额外自由空间来适应容器,\n  equal to `flex: 0 1 auto`.\n- `flex: none`:\n  元素会根据自身宽高来设置尺寸.\n  它是完全非弹性的: 既不会缩短, 也不会伸长来适应容器,\n  equal to `flex: 0 0 auto`.\n- `flex: auto | <'width'>`:\n  元素会根据自身的宽度与高度来确定尺寸,\n  但是会自行伸长以吸收 flex 容器中额外的自由空间,\n  也会缩短至自身最小尺寸以适应容器,\n  equal to `flex: 1 1 auto | 1 1 <'width'>`.\n- `flex: <number>`:\n  元素会被赋予一个容器中自由空间的指定占比,\n  equal to `flex: <number> 1 0%`.\n\n:::tip[Flex Shorthand Property Usage]\n\n- `flex: none`: 适合设置在内容不能换行显示的小控件元素上, e.g. `<button>`.\n- `flex: auto`: 适合基于内容动态适配的布局.\n- `flex: 0`: 适用场景较少, 适合设置在替换元素的父元素上.\n- `flex: 1`: 适合等分布局.\n\n:::\n\n## Display [#display]\n\nFlexbox 会改变子元素 `display` 属性值:\n\n| Initial Display                 | Flex Children Display |\n| ------------------------------- | --------------------- |\n| `inline`/`inline-block`/`block` | `block`               |\n| `flow-root`                     | `flow-root`           |\n| `list-item`                     | `list-item`           |\n| `inline-table`/`table`          | `table`               |\n| `table-*`                       | `block`               |\n| `inline-flex`/`flex`            | `flex`                |\n| `inline-grid`/`grid`            | `grid`                |\n\nFlexbox 子元素:\n\n- 均为块级元素:\n  - `vertical-align` 无效化.\n  - 裸文本子元素会变为匿名块级元素\n    (Text nodes and pseudo elements can be flex children).\n- `float` 无效化.\n- `margin` 不合并.\n- 支持 `z-index` (包括 `position: static` 子元素):\n  `z-index` 不为 `auto` 时创建层叠上下文.\n- `absolute` 定位子元素会脱离弹性布局.\n\n## Flow [#flow]\n\n`flex-flow`: `<'flex-direction'> || <'flex-wrap'>`.\n\n### Direction [#direction]\n\n`flex-direction`:\n\n- `row`.\n- `row-reverse`.\n- `column`.\n- `column-reverse`.\n\n`flex-direction` will change flex alignment direction and start line:\n\n![Flex Direction](<",r.src??r,'> "Flex Direction")\n\n### Wrap [#wrap]\n\n`flex-wrap`:\n\n- `nowrap`: 不换行.\n- `wrap`: 换行.\n- `wrap-reverse`.\n\n## Alignment [#alignment]\n\n### Parent [#parent]\n\n- [`justify-content`](https://developer.mozilla.org/docs/Web/CSS/justify-content),\n  defines alignment along main axis:\n  - `normal`: items packed in default position.\n  - `stretch`: behaves as `flex-start` (stretching in main axis controlled by `flex`).\n  - `space-between`/`space-around`/`space-evenly`.\n  - `center`/`start`/`end`/`flex-start`/`flex-end`.\n  - `left`/`right`.\n- [`align-items`](https://developer.mozilla.org/docs/Web/CSS/align-items),\n  defines alignment (`align-self`) for cross axis:\n  - `normal`: behaves as `stretch`/`start`.\n  - `baseline`.\n  - `stretch`.\n  - `center`/`start`/`end`/`self-start`/`self-end`/`flex-start`/`flex-end`.\n- [`align-content`](https://developer.mozilla.org/docs/Web/CSS/align-content),\n  aligns flex container\'s lines within\n  when there is extra space in the cross-axis:\n  - `normal`: items packed in default position.\n  - `baseline`.\n  - `stretch`/`space-between`/`space-around`/`space-evenly`.\n  - `center`/`start`/`end`/`flex-start`/`flex-end`.\n- `*-content` adjust parent padding,\n  `*-items` and `*-self` adjust children margin.\n\n![Flex Parent Alignment](<',i.src??i,'> "Flex Parent Alignment")\n\n### Children [#children]\n\n- [`align-self`](https://developer.mozilla.org/docs/Web/CSS/align-self):\n  - `auto`: computes to parent `align-items` value.\n  - `normal`: behaves as `stretch`/`start`.\n  - `baseline`.\n  - `stretch`.\n  - `center`/`start`/`end`/`self-start`/`self-end`/`flex-start`/`flex-end`.\n- `order`: `<number>`, 显示顺序, 初始为 `0`.\n\n![Flex Children Alignment](<',a.src??a,`> "Flex Children Alignment")

### Auto Margin [#auto-margin]

Aligning with [auto \`margin\`](https://www.w3.org/TR/css-flexbox-1/#auto-margins):

\`\`\`html
<div class="parent">
  <div class="child"></div>
</div>

<style>
  .parent {
    display: flex;
  }

  .child {
    /* This will push child to the right of parent border */
    margin-left: auto;
  }
</style>
\`\`\`

最后一行左对齐:

\`\`\`css
.container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.list {
  margin: 10px;
}

.list:last-child {
  margin-right: auto;
}
\`\`\`

### Centering [#centering]

\`\`\`css
/* 子元素全部居中对齐 */
.vertical-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
}
\`\`\`

\`\`\`css
.layer {
  display: flex;
  flex-grow: 1;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  margin: 5px;
  background-color: #fff;
  border: 1px solid #000;
}
\`\`\`

## Pseudo Element [#pseudo-element]

Set \`flex\` to pseudo elements of flex box
will change width of pseudo elements.

\`\`\`css
.flex {
  display: flex;
}

.flex::before {
  position: relative; /* no need for absolute position */
  display: block;
}
\`\`\`

## Fixed Sidebar [#fixed-sidebar]

\`\`\`html
<body>
  <aside></aside>
  <main></main>
</body>
\`\`\`

\`\`\`css
body {
  display: flex;
  height: 100vh;
  margin: 0;
}

aside {
  flex: 0 0 auto; /* inflexible */
}

main {
  flex: 1 1 auto; /* auto flexible */
  overflow: auto;
}
\`\`\`

## References [#references]

- Flexbox complete [guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox).
- Flexbox alignment [guide](https://developer.mozilla.org/docs/Web/CSS/CSS_Flexible_Box_Layout/Aligning_Items_in_a_Flex_Container).
`]}):null}var c=e=>[{content:`Width`,id:`width`},{content:`最终尺寸计算:`},{content:`优先级: 最大最小尺寸 > 弹性增长或收缩 > 基础尺寸.`},{content:`When there is **free space left**:
used size = $\\text{flex-basis} + (\\text{flex-grow}/\\sum\\text{flex-grow})$.`},{content:`When there is **not enough space**:
used size = $\\text{flex-basis} - (\\text{flex-shrink*flex-basis}/\\sum\\text{flex-shrink*flex-basis})$.`},{content:"| `flex-basis` | `width` | 基础尺寸         |\n| ------------ | ------- | ------------ |\n| set          | x       | `flex-basis` |",table:`table-0`},{content:"| `flex-basis` | `width` | 基础尺寸    |\n| ------------ | ------- | ------- |\n| auto         | set     | `width` |",table:`table-0`},{content:"| `flex-basis` | `width` | 基础尺寸   |\n| ------------ | ------- | ------ |\n| auto         | auto    | 最大内容宽度 |",table:`table-0`},{content:"| `min-width` | `width` | 最小尺寸        |\n| ----------- | ------- | ----------- |\n| set         | x       | `min-width` |",table:`table-1`},{content:"| `min-width` | `width` | 最小尺寸                 |\n| ----------- | ------- | -------------------- |\n| auto        | set     | min(`width`, 最小内容宽度) |",table:`table-1`},{content:"| `min-width` | `width` | 最小尺寸   |\n| ----------- | ------- | ------ |\n| auto        | auto    | 最小内容宽度 |",table:`table-1`},{content:"根据 Flexbox 的规范,\nflex item 的 `min-width` 和 `min-height` 的默认值是 `auto`,\n导致 flex item 宽度大于其内容宽度时，无法收缩至内容宽度以下."},{content:"`min-w-0`/`min-h-0` 可以解决这个问题:\n告诉浏览器请忽略这个元素的固有最小宽度, 将它无限收缩, 最小可以到 `0`."},{content:"想象在压缩一个弹簧 (`flex-shrink: 1`),\n但弹簧中间有一个硬块 (`min-width: auto` 计算出的内容尺寸),\n导致最多只能把弹簧压缩到硬块那么大.\n而 `min-width: 0` 就相当于把这个硬块给拿掉了,\n现在可以把弹簧压到任意小了."},{content:`| 属性        | 值   | 作用                      | 目的              |
| --------- | --- | ----------------------- | --------------- |
| min-width | 0   | 允许对象收缩到比其内容的固有尺寸更小，防止溢出 | 解决 Flexbox 溢出问题 |`,table:`table-2`},{content:`| 属性        | 值    | 作用                 | 目的              |
| --------- | ---- | ------------------ | --------------- |
| max-width | none | 允许对象伸展到任意尺寸，填满可用空间 | 移除最大尺寸限制，确保完全伸展 |`,table:`table-2`},{content:`Shorthand`,id:`shorthand`},{content:"`flex`\n= `none | [<'flex-grow'> <'flex-shrink'>? || <'flex-basis'>]`:"},{content:"`flex-grow`: `<number>`."},{content:"`flex-shrink`: `<number>`."},{content:"`flex-basis`: `content | <'width'>`."},{content:`\`flex: initial\`:
属性默认值, 元素会根据自身宽高设置尺寸.
它会缩短自身以适应容器,
但不会伸长并吸收 flex 容器中的额外自由空间来适应容器,
equal to \`flex: 0 1 auto\`.`},{content:"`flex: none`:\n元素会根据自身宽高来设置尺寸.\n它是完全非弹性的: 既不会缩短, 也不会伸长来适应容器,\nequal to `flex: 0 0 auto`."},{content:`\`flex: auto | <'width'>\`:
元素会根据自身的宽度与高度来确定尺寸,
但是会自行伸长以吸收 flex 容器中额外的自由空间,
也会缩短至自身最小尺寸以适应容器,
equal to \`flex: 1 1 auto | 1 1 <'width'>\`.`},{content:"`flex: <number>`:\n元素会被赋予一个容器中自由空间的指定占比,\nequal to `flex: <number> 1 0%`."},{content:"`flex: none`: 适合设置在内容不能换行显示的小控件元素上, e.g. `<button>`."},{content:"`flex: auto`: 适合基于内容动态适配的布局."},{content:"`flex: 0`: 适用场景较少, 适合设置在替换元素的父元素上."},{content:"`flex: 1`: 适合等分布局."},{content:`Display`,id:`display`},{content:"Flexbox 会改变子元素 `display` 属性值:"},{content:"| Initial Display                 | Flex Children Display |\n| ------------------------------- | --------------------- |\n| `inline`/`inline-block`/`block` | `block`               |",table:`table-3`},{content:"| Initial Display | Flex Children Display |\n| --------------- | --------------------- |\n| `flow-root`     | `flow-root`           |",table:`table-3`},{content:"| Initial Display | Flex Children Display |\n| --------------- | --------------------- |\n| `list-item`     | `list-item`           |",table:`table-3`},{content:"| Initial Display        | Flex Children Display |\n| ---------------------- | --------------------- |\n| `inline-table`/`table` | `table`               |",table:`table-3`},{content:"| Initial Display | Flex Children Display |\n| --------------- | --------------------- |\n| `table-*`       | `block`               |",table:`table-3`},{content:"| Initial Display      | Flex Children Display |\n| -------------------- | --------------------- |\n| `inline-flex`/`flex` | `flex`                |",table:`table-3`},{content:"| Initial Display      | Flex Children Display |\n| -------------------- | --------------------- |\n| `inline-grid`/`grid` | `grid`                |",table:`table-3`},{content:`Flexbox 子元素:`},{content:`均为块级元素:`},{content:"`vertical-align` 无效化."},{content:`裸文本子元素会变为匿名块级元素
(Text nodes and pseudo elements can be flex children).`},{content:"`float` 无效化."},{content:"`margin` 不合并."},{content:"支持 `z-index` (包括 `position: static` 子元素):\n`z-index` 不为 `auto` 时创建层叠上下文."},{content:"`absolute` 定位子元素会脱离弹性布局."},{content:`Flow`,id:`flow`},{content:"`flex-flow`: `<'flex-direction'> || <'flex-wrap'>`."},{content:`Direction`,id:`direction`},{content:"`flex-direction`:"},{content:"`row`."},{content:"`row-reverse`."},{content:"`column`."},{content:"`column-reverse`."},{content:"`flex-direction` will change flex alignment direction and start line:"},{content:`Wrap`,id:`wrap`},{content:"`flex-wrap`:"},{content:"`nowrap`: 不换行."},{content:"`wrap`: 换行."},{content:"`wrap-reverse`."},{content:`Alignment`,id:`alignment`},{content:`Parent`,id:`parent`},{content:"`justify-content`,\ndefines alignment along main axis:"},{content:"`normal`: items packed in default position."},{content:"`stretch`: behaves as `flex-start` (stretching in main axis controlled by `flex`)."},{content:"`space-between`/`space-around`/`space-evenly`."},{content:"`center`/`start`/`end`/`flex-start`/`flex-end`."},{content:"`left`/`right`."},{content:"`align-items`,\ndefines alignment (`align-self`) for cross axis:"},{content:"`normal`: behaves as `stretch`/`start`."},{content:"`baseline`."},{content:"`stretch`."},{content:"`center`/`start`/`end`/`self-start`/`self-end`/`flex-start`/`flex-end`."},{content:`\`align-content\`,
aligns flex container's lines within
when there is extra space in the cross-axis:`},{content:"`normal`: items packed in default position."},{content:"`baseline`."},{content:"`stretch`/`space-between`/`space-around`/`space-evenly`."},{content:"`center`/`start`/`end`/`flex-start`/`flex-end`."},{content:"`*-content` adjust parent padding,\n`*-items` and `*-self` adjust children margin."},{content:`Children`,id:`children`},{content:"`align-self`:"},{content:"`auto`: computes to parent `align-items` value."},{content:"`normal`: behaves as `stretch`/`start`."},{content:"`baseline`."},{content:"`stretch`."},{content:"`center`/`start`/`end`/`self-start`/`self-end`/`flex-start`/`flex-end`."},{content:"`order`: `<number>`, 显示顺序, 初始为 `0`."},{content:`Auto Margin`,id:`auto-margin`},{content:"Aligning with auto `margin`:"},{content:`最后一行左对齐:`},{content:`Centering`,id:`centering`},{content:`Pseudo Element`,id:`pseudo-element`},{content:"Set `flex` to pseudo elements of flex box\nwill change width of pseudo elements."},{content:`Fixed Sidebar`,id:`fixed-sidebar`},{content:`References`,id:`references`},{content:`Flexbox complete guide.`},{content:`Flexbox alignment guide.`}],l=e=>[{depth:2,url:`#width`,title:n.jsx(n.Fragment,{children:`Width`})},{depth:2,url:`#shorthand`,title:n.jsx(n.Fragment,{children:`Shorthand`})},{depth:2,url:`#display`,title:n.jsx(n.Fragment,{children:`Display`})},{depth:2,url:`#flow`,title:n.jsx(n.Fragment,{children:`Flow`})},{depth:3,url:`#direction`,title:n.jsx(n.Fragment,{children:`Direction`})},{depth:3,url:`#wrap`,title:n.jsx(n.Fragment,{children:`Wrap`})},{depth:2,url:`#alignment`,title:n.jsx(n.Fragment,{children:`Alignment`})},{depth:3,url:`#parent`,title:n.jsx(n.Fragment,{children:`Parent`})},{depth:3,url:`#children`,title:n.jsx(n.Fragment,{children:`Children`})},{depth:3,url:`#auto-margin`,title:n.jsx(n.Fragment,{children:`Auto Margin`})},{depth:3,url:`#centering`,title:n.jsx(n.Fragment,{children:`Centering`})},{depth:2,url:`#pseudo-element`,title:n.jsx(n.Fragment,{children:`Pseudo Element`})},{depth:2,url:`#fixed-sidebar`,title:n.jsx(n.Fragment,{children:`Fixed Sidebar`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function u(e){let t={a:`a`,annotation:`annotation`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,math:`math`,mi:`mi`,mo:`mo`,mrow:`mrow`,mtext:`mtext`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:o,CalloutDescription:s,CalloutTitle:c}=t;return o||f(`CalloutContainer`,!0),s||f(`CalloutDescription`,!0),c||f(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`width`,children:`Width`}),`
`,n.jsx(t.p,{children:`最终尺寸计算:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`优先级: 最大最小尺寸 > 弹性增长或收缩 > 基础尺寸.`}),`
`,n.jsxs(t.li,{children:[`When there is `,n.jsx(t.strong,{children:`free space left`}),`:
used size = `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mtext,{children:`flex-basis`}),n.jsx(t.mo,{children:`+`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mtext,{children:`flex-grow`}),n.jsx(t.mi,{mathvariant:`normal`,children:`/`}),n.jsx(t.mo,{children:`∑`}),n.jsx(t.mtext,{children:`flex-grow`}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`\\text{flex-basis} + (\\text{flex-grow}/\\sum\\text{flex-grow})`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.7778em`,verticalAlign:`-0.0833em`}}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-basis`})}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2222em`}}),n.jsx(t.span,{className:`mbin`,children:`+`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2222em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-grow`})}),n.jsx(t.span,{className:`mord`,children:`/`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mop op-symbol small-op`,style:{position:`relative`,top:`0em`},children:`∑`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-grow`})}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]}),`.`]}),`
`,n.jsxs(t.li,{children:[`When there is `,n.jsx(t.strong,{children:`not enough space`}),`:
used size = `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mtext,{children:`flex-basis`}),n.jsx(t.mo,{children:`−`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mtext,{children:`flex-shrink*flex-basis`}),n.jsx(t.mi,{mathvariant:`normal`,children:`/`}),n.jsx(t.mo,{children:`∑`}),n.jsx(t.mtext,{children:`flex-shrink*flex-basis`}),n.jsx(t.mo,{stretchy:`false`,children:`)`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`\\text{flex-basis} - (\\text{flex-shrink*flex-basis}/\\sum\\text{flex-shrink*flex-basis})`})]})})}),n.jsxs(t.span,{className:`katex-html`,"aria-hidden":`true`,children:[n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.7778em`,verticalAlign:`-0.0833em`}}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-basis`})}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2222em`}}),n.jsx(t.span,{className:`mbin`,children:`−`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.2222em`}})]}),n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-shrink*flex-basis`})}),n.jsx(t.span,{className:`mord`,children:`/`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mop op-symbol small-op`,style:{position:`relative`,top:`0em`},children:`∑`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mord text`,children:n.jsx(t.span,{className:`mord`,children:`flex-shrink*flex-basis`})}),n.jsx(t.span,{className:`mclose`,children:`)`})]})]})]}),`.`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:n.jsx(t.code,{children:`flex-basis`})}),n.jsx(t.th,{children:n.jsx(t.code,{children:`width`})}),n.jsx(t.th,{children:`基础尺寸`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`set`}),n.jsx(t.td,{children:`x`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`flex-basis`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`set`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`width`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`最大内容宽度`})]})]})]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:n.jsx(t.code,{children:`min-width`})}),n.jsx(t.th,{children:n.jsx(t.code,{children:`width`})}),n.jsx(t.th,{children:`最小尺寸`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`set`}),n.jsx(t.td,{children:`x`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`min-width`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`set`}),n.jsxs(t.td,{children:[`min(`,n.jsx(t.code,{children:`width`}),`, 最小内容宽度)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`auto`}),n.jsx(t.td,{children:`最小内容宽度`})]})]})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.initial </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* width: 100px~200px */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">initial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  min-width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.none </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* width: 200px */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.flex1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* width: left width * 1/3 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.flex2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* width: left width * 2/3 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(o,{type:`info`,children:[n.jsxs(c,{children:[n.jsx(t.code,{children:`min-w-0`}),` 与 `,n.jsx(t.code,{children:`min-h-0`})]}),n.jsxs(s,{children:[n.jsxs(t.p,{children:[`根据 Flexbox 的规范,
flex item 的 `,n.jsx(t.code,{children:`min-width`}),` 和 `,n.jsx(t.code,{children:`min-height`}),` 的默认值是 `,n.jsx(t.code,{children:`auto`}),`,
导致 flex item 宽度大于其内容宽度时，无法收缩至内容宽度以下.`]}),n.jsxs(t.p,{children:[n.jsx(t.code,{children:`min-w-0`}),`/`,n.jsx(t.code,{children:`min-h-0`}),` 可以解决这个问题:
告诉浏览器请忽略这个元素的固有最小宽度, 将它无限收缩, 最小可以到 `,n.jsx(t.code,{children:`0`}),`.`]}),n.jsxs(t.p,{children:[`想象在压缩一个弹簧 (`,n.jsx(t.code,{children:`flex-shrink: 1`}),`),
但弹簧中间有一个硬块 (`,n.jsx(t.code,{children:`min-width: auto`}),` 计算出的内容尺寸),
导致最多只能把弹簧压缩到硬块那么大.
而 `,n.jsx(t.code,{children:`min-width: 0`}),` 就相当于把这个硬块给拿掉了,
现在可以把弹簧压到任意小了.`]})]})]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`属性`}),n.jsx(t.th,{children:`值`}),n.jsx(t.th,{children:`作用`}),n.jsx(t.th,{children:`目的`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`min-width`}),n.jsx(t.td,{children:`0`}),n.jsx(t.td,{children:`允许对象收缩到比其内容的固有尺寸更小，防止溢出`}),n.jsx(t.td,{children:`解决 Flexbox 溢出问题`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`max-width`}),n.jsx(t.td,{children:`none`}),n.jsx(t.td,{children:`允许对象伸展到任意尺寸，填满可用空间`}),n.jsx(t.td,{children:`移除最大尺寸限制，确保完全伸展`})]})]})]}),`
`,n.jsx(t.h2,{id:`shorthand`,children:`Shorthand`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/flex`,children:n.jsx(t.code,{children:`flex`})}),`
= `,n.jsx(t.code,{children:`none | [<'flex-grow'> <'flex-shrink'>? || <'flex-basis'>]`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex-grow`}),`: `,n.jsx(t.code,{children:`<number>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex-shrink`}),`: `,n.jsx(t.code,{children:`<number>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex-basis`}),`: `,n.jsx(t.code,{children:`content | <'width'>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: initial`}),`:
属性默认值, 元素会根据自身宽高设置尺寸.
它会缩短自身以适应容器,
但不会伸长并吸收 flex 容器中的额外自由空间来适应容器,
equal to `,n.jsx(t.code,{children:`flex: 0 1 auto`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: none`}),`:
元素会根据自身宽高来设置尺寸.
它是完全非弹性的: 既不会缩短, 也不会伸长来适应容器,
equal to `,n.jsx(t.code,{children:`flex: 0 0 auto`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: auto | <'width'>`}),`:
元素会根据自身的宽度与高度来确定尺寸,
但是会自行伸长以吸收 flex 容器中额外的自由空间,
也会缩短至自身最小尺寸以适应容器,
equal to `,n.jsx(t.code,{children:`flex: 1 1 auto | 1 1 <'width'>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: <number>`}),`:
元素会被赋予一个容器中自由空间的指定占比,
equal to `,n.jsx(t.code,{children:`flex: <number> 1 0%`}),`.`]}),`
`]}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Flex Shorthand Property Usage`}),n.jsx(s,{children:n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: none`}),`: 适合设置在内容不能换行显示的小控件元素上, e.g. `,n.jsx(t.code,{children:`<button>`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: auto`}),`: 适合基于内容动态适配的布局.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: 0`}),`: 适用场景较少, 适合设置在替换元素的父元素上.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flex: 1`}),`: 适合等分布局.`]}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`display`,children:`Display`}),`
`,n.jsxs(t.p,{children:[`Flexbox 会改变子元素 `,n.jsx(t.code,{children:`display`}),` 属性值:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Initial Display`}),n.jsx(t.th,{children:`Flex Children Display`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`inline`}),`/`,n.jsx(t.code,{children:`inline-block`}),`/`,n.jsx(t.code,{children:`block`})]}),n.jsx(t.td,{children:n.jsx(t.code,{children:`block`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`flow-root`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`flow-root`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`list-item`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`list-item`})})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`inline-table`}),`/`,n.jsx(t.code,{children:`table`})]}),n.jsx(t.td,{children:n.jsx(t.code,{children:`table`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`table-*`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`block`})})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`inline-flex`}),`/`,n.jsx(t.code,{children:`flex`})]}),n.jsx(t.td,{children:n.jsx(t.code,{children:`flex`})})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{children:[n.jsx(t.code,{children:`inline-grid`}),`/`,n.jsx(t.code,{children:`grid`})]}),n.jsx(t.td,{children:n.jsx(t.code,{children:`grid`})})]})]})]}),`
`,n.jsx(t.p,{children:`Flexbox 子元素:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`均为块级元素:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`vertical-align`}),` 无效化.`]}),`
`,n.jsx(t.li,{children:`裸文本子元素会变为匿名块级元素
(Text nodes and pseudo elements can be flex children).`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`float`}),` 无效化.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`margin`}),` 不合并.`]}),`
`,n.jsxs(t.li,{children:[`支持 `,n.jsx(t.code,{children:`z-index`}),` (包括 `,n.jsx(t.code,{children:`position: static`}),` 子元素):
`,n.jsx(t.code,{children:`z-index`}),` 不为 `,n.jsx(t.code,{children:`auto`}),` 时创建层叠上下文.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`absolute`}),` 定位子元素会脱离弹性布局.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`flow`,children:`Flow`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`flex-flow`}),`: `,n.jsx(t.code,{children:`<'flex-direction'> || <'flex-wrap'>`}),`.`]}),`
`,n.jsx(t.h3,{id:`direction`,children:`Direction`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`flex-direction`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`row`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`row-reverse`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`column`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`column-reverse`}),`.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`flex-direction`}),` will change flex alignment direction and start line:`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Flex Direction`,src:r,title:`Flex Direction`})}),`
`,n.jsx(t.h3,{id:`wrap`,children:`Wrap`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`flex-wrap`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`nowrap`}),`: 不换行.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`wrap`}),`: 换行.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`wrap-reverse`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`alignment`,children:`Alignment`}),`
`,n.jsx(t.h3,{id:`parent`,children:`Parent`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/justify-content`,children:n.jsx(t.code,{children:`justify-content`})}),`,
defines alignment along main axis:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`: items packed in default position.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stretch`}),`: behaves as `,n.jsx(t.code,{children:`flex-start`}),` (stretching in main axis controlled by `,n.jsx(t.code,{children:`flex`}),`).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`space-between`}),`/`,n.jsx(t.code,{children:`space-around`}),`/`,n.jsx(t.code,{children:`space-evenly`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`center`}),`/`,n.jsx(t.code,{children:`start`}),`/`,n.jsx(t.code,{children:`end`}),`/`,n.jsx(t.code,{children:`flex-start`}),`/`,n.jsx(t.code,{children:`flex-end`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`left`}),`/`,n.jsx(t.code,{children:`right`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/align-items`,children:n.jsx(t.code,{children:`align-items`})}),`,
defines alignment (`,n.jsx(t.code,{children:`align-self`}),`) for cross axis:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`: behaves as `,n.jsx(t.code,{children:`stretch`}),`/`,n.jsx(t.code,{children:`start`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`baseline`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stretch`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`center`}),`/`,n.jsx(t.code,{children:`start`}),`/`,n.jsx(t.code,{children:`end`}),`/`,n.jsx(t.code,{children:`self-start`}),`/`,n.jsx(t.code,{children:`self-end`}),`/`,n.jsx(t.code,{children:`flex-start`}),`/`,n.jsx(t.code,{children:`flex-end`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/align-content`,children:n.jsx(t.code,{children:`align-content`})}),`,
aligns flex container's lines within
when there is extra space in the cross-axis:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`: items packed in default position.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`baseline`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stretch`}),`/`,n.jsx(t.code,{children:`space-between`}),`/`,n.jsx(t.code,{children:`space-around`}),`/`,n.jsx(t.code,{children:`space-evenly`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`center`}),`/`,n.jsx(t.code,{children:`start`}),`/`,n.jsx(t.code,{children:`end`}),`/`,n.jsx(t.code,{children:`flex-start`}),`/`,n.jsx(t.code,{children:`flex-end`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`*-content`}),` adjust parent padding,
`,n.jsx(t.code,{children:`*-items`}),` and `,n.jsx(t.code,{children:`*-self`}),` adjust children margin.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Flex Parent Alignment`,src:i,title:`Flex Parent Alignment`})}),`
`,n.jsx(t.h3,{id:`children`,children:`Children`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/align-self`,children:n.jsx(t.code,{children:`align-self`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`: computes to parent `,n.jsx(t.code,{children:`align-items`}),` value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`: behaves as `,n.jsx(t.code,{children:`stretch`}),`/`,n.jsx(t.code,{children:`start`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`baseline`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stretch`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`center`}),`/`,n.jsx(t.code,{children:`start`}),`/`,n.jsx(t.code,{children:`end`}),`/`,n.jsx(t.code,{children:`self-start`}),`/`,n.jsx(t.code,{children:`self-end`}),`/`,n.jsx(t.code,{children:`flex-start`}),`/`,n.jsx(t.code,{children:`flex-end`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`order`}),`: `,n.jsx(t.code,{children:`<number>`}),`, 显示顺序, 初始为 `,n.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Flex Children Alignment`,src:a,title:`Flex Children Alignment`})}),`
`,n.jsx(t.h3,{id:`auto-margin`,children:`Auto Margin`}),`
`,n.jsxs(t.p,{children:[`Aligning with `,n.jsxs(t.a,{href:`https://www.w3.org/TR/css-flexbox-1/#auto-margins`,children:[`auto `,n.jsx(t.code,{children:`margin`})]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;parent&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;child&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .parent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .child </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    /* This will push child to the right of parent border */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    margin-left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`最后一行左对齐:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex-wrap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wrap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  justify-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">space-between</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.list </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.list</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:last-child </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`centering`,children:`Centering`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* 子元素全部居中对齐 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.vertical-container </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  align-items</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">center</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  justify-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">center</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">300px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex-grow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex-direction</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">row</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  align-items</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">center</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  justify-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex-start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`pseudo-element`,children:`Pseudo Element`}),`
`,n.jsxs(t.p,{children:[`Set `,n.jsx(t.code,{children:`flex`}),` to pseudo elements of flex box
will change width of pseudo elements.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.flex </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.flex</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::before </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relative</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* no need for absolute position */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`fixed-sidebar`,children:`Fixed Sidebar`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">aside</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">aside</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100vh</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">aside </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* inflexible */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">main </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* auto flexible */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  overflow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">auto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Flexbox complete `,n.jsx(t.a,{href:`https://css-tricks.com/snippets/css/a-guide-to-flexbox`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Flexbox alignment `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Flexible_Box_Layout/Aligning_Items_in_a_Flex_Container`,children:`guide`}),`.`]}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}function f(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var p=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,p as lastModified,c as structuredData,l as toc};