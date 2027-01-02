import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/w3c-standard-process-DMjJsC_3.svg`,i=`/notes/assets/cascading-Dfb2lpQt.png`,a=`/notes/assets/layer-priority-EKpy4wI8.png`,o={title:`Cascading`,tags:[`Web`,`CSS`,`Cascading`,`Layer`,`Scope`,`Specificity`,`Inheritance`]};function s(e){return t()?n.jsxs(n.Fragment,{children:["## CSS Working Group [#css-working-group]\n\n- CSS working group: [CSS WG](https://www.w3.org/Style/CSS).\n- W3C standard [types](https://www.w3.org/standards/types):\n  - ED: `Editor's Draft`.\n  - FPWD: `First Public Working Draft`.\n  - WD: `Working Draft`.\n  - CR: `Candidate Recommendation`.\n  - PR: `Proposed Recommendation`.\n  - REC: a W3C `Recommendation` is a [W3C Technical Report](https://www.w3.org/TR).\n\n[![W3C Standard Process](<",r.src??r,`>)](https://www.w3.org/Consortium/Process)

## Order [#order]

1. Inherit styles.
2. User agent normal styles.
3. User normal styles.
4. Author \`@layer\` normal styles.
5. Author normal styles.
6. Animation styles.
7. Author \`!important\` styles.
8. Author \`@layer\` \`!important\` styles.
9. User \`!important\` styles.
10. User agent \`!important\` styles.
11. Transition styles.

> Transition > Animation > Normal > \`@layer\` > User > User Agent > Inherit

:::tip[Important Styles Reversion]

- 级联水平高的 styles 应用 !important 后, 其优先级变低.
- 级联水平低的 styles 应用 !important 后, 其优先级变高.

:::

[![CSS Cascading](<`,i.src??i,`>)](https://developer.mozilla.org/docs/Web/CSS/Cascade)

## Layer [#layer]

### Formal Syntax [#formal-syntax]

[\`@layer\`](https://developer.mozilla.org/docs/Web/CSS/@layer) formal syntax:

\`\`\`css
@layer base;
@layer theme, layout, components, utilities;

@layer base {
  html {
    font-size: 1rem;
  }
}

@layer {
  html {
    font-size: 1rem;
  }
}
\`\`\`

\`\`\`css
@layer reset, externals, base, components, utilities;

@import 'reset.css' layer(reset);
@import 'carousel.css' layer(externals);
@import 'map.css' layer(externals);
\`\`\`

\`\`\`html
<link rel="stylesheet" href="reset.css" layer="reset" media="supports(at-rule(@layer))" />
\`\`\`

### Priority [#priority]

\`\`\`css
/* utilities > components > layout > theme */
@layer theme, layout, components, utilities;

/* c > c.d > a > a.b */
@layer a {
  p {
    color: red;
  }

  @layer b {
    p {
      color: green;
    }
  }
}

@layer c {
  p {
    color: orange;
  }

  @layer d {
    p {
      color: blue;
    }
  }
}
\`\`\`

![Layer Priority](<`,a.src??a,`> "Layer Priority")

## Scope [#scope]

[\`@scope\`](https://developer.mozilla.org/en-US/docs/Web/CSS/@scope):

- 局部上下文: 生效元素必须为 \`@scope\` 的子元素
- 规则完整性: 规则中的每一行代码, 必须属于一个完整的规则, 不能是一条单独的 CSS 声明.

\`\`\`html
<section class="scope-root">
  <h3>Scope Root</h3>
  <p>Paragraph 1</p>
  <!-- Selected -->
  <img src="image.jpg" alt="Image" />
  <p>Paragraph 2</p>
  <figure class="scope-limit">
    <!-- Not selected -->
    <img src="image.jpg" alt="Image" />
    <figcaption>Figure Caption</figcaption>
  </figure>
</section>

<style>
  @scope (.scope-root) to (.scope-limit) {
    img {
      background-color: red;
    }

    /* stylelint-disable-next-line no-duplicate-selectors */
    & img {
      background-color: red;
    }

    :scope img {
      background-color: red;
    }
  }
</style>
\`\`\`

When two elements have equal specificity,
the one whose scope root is closer to the matched element
[wins](https://www.smashingmagazine.com/2026/02/css-scope-alternative-naming-conventions):

\`\`\`html
<div class="sidebar">
  <div class="container">
    <h2 class="title">Hello</h2>
  </div>
</div>

<style>
  @scope (.container) {
    .title {
      color: green;
    }
  }

  /* The <h2 > is closer to .container than to .sidebar so 'color: green' wins. */
  @scope (.sidebar) {
    .title {
      color: red;
    }
  }
</style>
\`\`\`

## Nesting [#nesting]

[\`&\` nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting):

\`\`\`css
ul {
  & + & {
    font-weight: bold;
    color: red;
  }
}
\`\`\`

## Specificity [#specificity]

[Specificity](https://developer.mozilla.org/docs/Web/CSS/Specificity)
(\`Selector Priority\`) has 4 bits,
thousands, hundreds, tens, ones \`0000\`:

- Thousands: inline-style.
- Hundreds: ID selector (实际开发中一般用 \`[id="Id"]\` 代替优先级过高的 ID selector).
- Tens: class selector, attribute selector, pseudo class(\`:\`).
- Ones: type selector, pseudo element(\`::\`).

:::tip[Zero Specificity]

- Universal selector (\`*\`),
  combinators (\`+\`, \`>\`, \`~\`, \`a b\`)
  and \`:where()\`
  have no effect on specificity.
- [\`:not()\`/\`:is()\`/\`:has()\`](https://meyerweb.com/eric/thoughts/2018/06/05/specificity-in-not-has-and-matches)
  have no effect on specificity,
  but selectors in it have effect on specificity.

:::

\`\`\`html
<!-- specificity: 1000 -->
<h1 style="color: black">Hello</h1>
\`\`\`

\`\`\`css
/* specificity: 0001 */
h1 {
  color: red;
}

/* specificity: 0100 */
#id {
  color: green;
}

/* specificity: 0003 */
h1 + p::first-letter {
  color: blue;
}

/* specificity: 0022 */
li > a[href*='link-url'] > .inline-warning {
  color: yellow;
}

/* specificity: 0023 */
div li:nth-child(2) a:hover,
div li:nth-child(2) a:focus {
  border: 10px dashed black;
}

/* specificity: 0024 */
div div li:nth-child(2) a:hover,
div div li:nth-child(2) a:focus {
  border: 10px solid black;
}

/* specificity: 0033 */
div div .nav:nth-child(2) a:hover,
div div .nav:nth-child(2) a:focus {
  border: 10px double black;
}

/* specificity: 0101 */
#outer a {
  background-color: red;
}

/* specificity: 0104 */
#outer div ul li a {
  color: yellow;
}

/* specificity: 0113 */
#outer div ul .nav a {
  color: white;
}

/* specificity: 0201 */
#outer #inner a {
  background-color: blue;
}
\`\`\`

Styles for a directly targeted element will
always take precedence over inherited styles,
regardless of the specificity of the inherited rule:

\`\`\`css
#parent {
  color: green;
}

/* <h1> element will be purple */
h1 {
  color: purple;
}
\`\`\`

Increasing specificity by **duplicating selector**:

\`\`\`css
.my-class.my-class.my-class span {
  /* 0-3-1 */
  color: white;
}

:is(.my-class.my-class.my-class, span) {
  /* 0-3-0 */
  color: white;
}
\`\`\`

## Inheritance [#inheritance]

- Most CSS properties that affect the text node are inherited properties:
  color, font-size, font-family, etc.
- Most CSS properties that affect the element node are non-inherited properties.
- When the \`unset\` value is set on an inherited property,
  it resets the property value to its inherited value.
- \`unset\` value resets a non-inherited property to its \`initial\` value.
- \`revert\` reverses the CSS default values to the browser user-agent styles.

Inheritable Properties:

- [visibility](https://developer.mozilla.org/docs/Web/CSS/visibility)
- [cursor](https://developer.mozilla.org/docs/Web/CSS/cursor)
- [color](https://developer.mozilla.org/docs/Web/CSS/color)
- [direction](https://developer.mozilla.org/docs/Web/CSS/direction)
- [font-family](https://developer.mozilla.org/docs/Web/CSS/font-family)
- [font-size](https://developer.mozilla.org/docs/Web/CSS/font-size)
- [font-style](https://developer.mozilla.org/docs/Web/CSS/font-style)
- [font-variant](https://developer.mozilla.org/docs/Web/CSS/font-variant)
- [font-weight](https://developer.mozilla.org/docs/Web/CSS/font-weight)
- [font](https://developer.mozilla.org/docs/Web/CSS/font)
- [line-height](https://developer.mozilla.org/docs/Web/CSS/line-height)
- [letter-spacing](https://developer.mozilla.org/docs/Web/CSS/letter-spacing)
- [word-spacing](https://developer.mozilla.org/docs/Web/CSS/word-spacing)
- [white-space](https://developer.mozilla.org/docs/Web/CSS/white-space)
- [text-align](https://developer.mozilla.org/docs/Web/CSS/text-align)
- [text-indent](https://developer.mozilla.org/docs/Web/CSS/text-indent)
- [text-transform](https://developer.mozilla.org/docs/Web/CSS/text-transform)
- [border-collapse](https://developer.mozilla.org/docs/Web/CSS/border-collapse)
- [border-spacing](https://developer.mozilla.org/docs/Web/CSS/border-spacing)
- [caption-side](https://developer.mozilla.org/docs/Web/CSS/caption-side)
- [empty-cells](https://developer.mozilla.org/docs/Web/CSS/empty-cells)
- [list-style-image](https://developer.mozilla.org/docs/Web/CSS/list-style-image)
- [list-style-position](https://developer.mozilla.org/docs/Web/CSS/list-style-position)
- [list-style-type](https://developer.mozilla.org/docs/Web/CSS/list-style-type)
- [list-style](https://developer.mozilla.org/docs/Web/CSS/list-style)
- [orphans](https://developer.mozilla.org/docs/Web/CSS/orphans)
- [quotes](https://developer.mozilla.org/docs/Web/CSS/quotes)
- [widows](https://developer.mozilla.org/docs/Web/CSS/widows)
`]}):null}var c=e=>[{content:`CSS Working Group`,id:`css-working-group`},{content:`CSS working group: CSS WG.`},{content:`W3C standard types:`},{content:"ED: `Editor's Draft`."},{content:"FPWD: `First Public Working Draft`."},{content:"WD: `Working Draft`."},{content:"CR: `Candidate Recommendation`."},{content:"PR: `Proposed Recommendation`."},{content:"REC: a W3C `Recommendation` is a W3C Technical Report."},{content:`Order`,id:`order`},{content:`Inherit styles.`},{content:`User agent normal styles.`},{content:`User normal styles.`},{content:"Author `@layer` normal styles."},{content:`Author normal styles.`},{content:`Animation styles.`},{content:"Author `!important` styles."},{content:"Author `@layer` `!important` styles."},{content:"User `!important` styles."},{content:"User agent `!important` styles."},{content:`Transition styles.`},{content:"> Transition > Animation > Normal > `@layer` > User > User Agent > Inherit"},{content:`级联水平高的 styles 应用 !important 后, 其优先级变低.`},{content:`级联水平低的 styles 应用 !important 后, 其优先级变高.`},{content:`Layer`,id:`layer`},{content:`Formal Syntax`,id:`formal-syntax`},{content:"`@layer` formal syntax:"},{content:`Priority`,id:`priority`},{content:`Scope`,id:`scope`},{content:"`@scope`:"},{content:"局部上下文: 生效元素必须为 `@scope` 的子元素"},{content:`规则完整性: 规则中的每一行代码, 必须属于一个完整的规则, 不能是一条单独的 CSS 声明.`},{content:`When two elements have equal specificity,
the one whose scope root is closer to the matched element
wins:`},{content:`Nesting`,id:`nesting`},{content:"`&` nesting:"},{content:`Specificity`,id:`specificity`},{content:"Specificity\n(`Selector Priority`) has 4 bits,\nthousands, hundreds, tens, ones `0000`:"},{content:`Thousands: inline-style.`},{content:'Hundreds: ID selector (实际开发中一般用 `[id="Id"]` 代替优先级过高的 ID selector).'},{content:"Tens: class selector, attribute selector, pseudo class(`:`)."},{content:"Ones: type selector, pseudo element(`::`)."},{content:"Universal selector (`*`),\ncombinators (`+`, `>`, `~`, `a b`)\nand `:where()`\nhave no effect on specificity."},{content:"`:not()`/`:is()`/`:has()`\nhave no effect on specificity,\nbut selectors in it have effect on specificity."},{content:`Styles for a directly targeted element will
always take precedence over inherited styles,
regardless of the specificity of the inherited rule:`},{content:`Increasing specificity by **duplicating selector**:`},{content:`Inheritance`,id:`inheritance`},{content:`Most CSS properties that affect the text node are inherited properties:
color, font-size, font-family, etc.`},{content:`Most CSS properties that affect the element node are non-inherited properties.`},{content:"When the `unset` value is set on an inherited property,\nit resets the property value to its inherited value."},{content:"`unset` value resets a non-inherited property to its `initial` value."},{content:"`revert` reverses the CSS default values to the browser user-agent styles."},{content:`Inheritable Properties:`},{content:`visibility`},{content:`cursor`},{content:`color`},{content:`direction`},{content:`font-family`},{content:`font-size`},{content:`font-style`},{content:`font-variant`},{content:`font-weight`},{content:`font`},{content:`line-height`},{content:`letter-spacing`},{content:`word-spacing`},{content:`white-space`},{content:`text-align`},{content:`text-indent`},{content:`text-transform`},{content:`border-collapse`},{content:`border-spacing`},{content:`caption-side`},{content:`empty-cells`},{content:`list-style-image`},{content:`list-style-position`},{content:`list-style-type`},{content:`list-style`},{content:`orphans`},{content:`quotes`},{content:`widows`}],l=e=>[{depth:2,url:`#css-working-group`,title:n.jsx(n.Fragment,{children:`CSS Working Group`})},{depth:2,url:`#order`,title:n.jsx(n.Fragment,{children:`Order`})},{depth:2,url:`#layer`,title:n.jsx(n.Fragment,{children:`Layer`})},{depth:3,url:`#formal-syntax`,title:n.jsx(n.Fragment,{children:`Formal Syntax`})},{depth:3,url:`#priority`,title:n.jsx(n.Fragment,{children:`Priority`})},{depth:2,url:`#scope`,title:n.jsx(n.Fragment,{children:`Scope`})},{depth:2,url:`#nesting`,title:n.jsx(n.Fragment,{children:`Nesting`})},{depth:2,url:`#specificity`,title:n.jsx(n.Fragment,{children:`Specificity`})},{depth:2,url:`#inheritance`,title:n.jsx(n.Fragment,{children:`Inheritance`})}];function u(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:o,CalloutDescription:s,CalloutTitle:c}=t;return o||f(`CalloutContainer`,!0),s||f(`CalloutDescription`,!0),c||f(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`css-working-group`,children:`CSS Working Group`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`CSS working group: `,n.jsx(t.a,{href:`https://www.w3.org/Style/CSS`,children:`CSS WG`}),`.`]}),`
`,n.jsxs(t.li,{children:[`W3C standard `,n.jsx(t.a,{href:`https://www.w3.org/standards/types`,children:`types`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`ED: `,n.jsx(t.code,{children:`Editor's Draft`}),`.`]}),`
`,n.jsxs(t.li,{children:[`FPWD: `,n.jsx(t.code,{children:`First Public Working Draft`}),`.`]}),`
`,n.jsxs(t.li,{children:[`WD: `,n.jsx(t.code,{children:`Working Draft`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CR: `,n.jsx(t.code,{children:`Candidate Recommendation`}),`.`]}),`
`,n.jsxs(t.li,{children:[`PR: `,n.jsx(t.code,{children:`Proposed Recommendation`}),`.`]}),`
`,n.jsxs(t.li,{children:[`REC: a W3C `,n.jsx(t.code,{children:`Recommendation`}),` is a `,n.jsx(t.a,{href:`https://www.w3.org/TR`,children:`W3C Technical Report`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://www.w3.org/Consortium/Process`,children:n.jsx(t.img,{alt:`W3C Standard Process`,src:r})})}),`
`,n.jsx(t.h2,{id:`order`,children:`Order`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Inherit styles.`}),`
`,n.jsx(t.li,{children:`User agent normal styles.`}),`
`,n.jsx(t.li,{children:`User normal styles.`}),`
`,n.jsxs(t.li,{children:[`Author `,n.jsx(t.code,{children:`@layer`}),` normal styles.`]}),`
`,n.jsx(t.li,{children:`Author normal styles.`}),`
`,n.jsx(t.li,{children:`Animation styles.`}),`
`,n.jsxs(t.li,{children:[`Author `,n.jsx(t.code,{children:`!important`}),` styles.`]}),`
`,n.jsxs(t.li,{children:[`Author `,n.jsx(t.code,{children:`@layer`}),` `,n.jsx(t.code,{children:`!important`}),` styles.`]}),`
`,n.jsxs(t.li,{children:[`User `,n.jsx(t.code,{children:`!important`}),` styles.`]}),`
`,n.jsxs(t.li,{children:[`User agent `,n.jsx(t.code,{children:`!important`}),` styles.`]}),`
`,n.jsx(t.li,{children:`Transition styles.`}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsxs(t.p,{children:[`Transition > Animation > Normal > `,n.jsx(t.code,{children:`@layer`}),` > User > User Agent > Inherit`]}),`
`]}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Important Styles Reversion`}),n.jsx(s,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`级联水平高的 styles 应用 !important 后, 其优先级变低.`}),`
`,n.jsx(t.li,{children:`级联水平低的 styles 应用 !important 后, 其优先级变高.`}),`
`]})})]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/Cascade`,children:n.jsx(t.img,{alt:`CSS Cascading`,src:i})})}),`
`,n.jsx(t.h2,{id:`layer`,children:`Layer`}),`
`,n.jsx(t.h3,{id:`formal-syntax`,children:`Formal Syntax`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/@layer`,children:n.jsx(t.code,{children:`@layer`})}),` formal syntax:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">theme</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">layout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">utilities</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">base </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  html </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  html </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">externals</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">utilities</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@import </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;reset.css&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">layer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">reset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@import </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;carousel.css&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">layer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">externals</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@import </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;map.css&#x27; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">layer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">externals</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">link </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;stylesheet&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;reset.css&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">layer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;reset&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">media</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;supports(at-rule(@layer))&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`priority`,children:`Priority`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* utilities &gt; components &gt; layout &gt; theme */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">theme</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">layout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">utilities</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* c &gt; c.d &gt; a &gt; a.b */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">b </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">c </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">orange</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @layer </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">d </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    p </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Layer Priority`,src:a,title:`Layer Priority`})}),`
`,n.jsx(t.h2,{id:`scope`,children:`Scope`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@scope`,children:n.jsx(t.code,{children:`@scope`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`局部上下文: 生效元素必须为 `,n.jsx(t.code,{children:`@scope`}),` 的子元素`]}),`
`,n.jsx(t.li,{children:`规则完整性: 规则中的每一行代码, 必须属于一个完整的规则, 不能是一条单独的 CSS 声明.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;scope-root&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Scope Root</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Paragraph 1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  &lt;!-- Selected --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image.jpg&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Image&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Paragraph 2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figure </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;scope-limit&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    &lt;!-- Not selected --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;image.jpg&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Image&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figcaption</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Figure Caption</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figcaption</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">figure</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @scope </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scope-root</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scope-limit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    img </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    /* stylelint-disable-next-line no-duplicate-selectors */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    &amp; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    :scope </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`When two elements have equal specificity,
the one whose scope root is closer to the matched element
`,n.jsx(t.a,{href:`https://www.smashingmagazine.com/2026/02/css-scope-alternative-naming-conventions`,children:`wins`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sidebar&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;container&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;title&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Hello</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @scope </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">container</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    .title </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* The &lt;h2 &gt; is closer to .container than to .sidebar so &#x27;color: green&#x27; wins. */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @scope </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sidebar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    .title </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`nesting`,children:`Nesting`}),`
`,n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting`,children:[n.jsx(t.code,{children:`&`}),` nesting`]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">ul </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp; + &amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bold</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`specificity`,children:`Specificity`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/Specificity`,children:`Specificity`}),`
(`,n.jsx(t.code,{children:`Selector Priority`}),`) has 4 bits,
thousands, hundreds, tens, ones `,n.jsx(t.code,{children:`0000`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Thousands: inline-style.`}),`
`,n.jsxs(t.li,{children:[`Hundreds: ID selector (实际开发中一般用 `,n.jsx(t.code,{children:`[id="Id"]`}),` 代替优先级过高的 ID selector).`]}),`
`,n.jsxs(t.li,{children:[`Tens: class selector, attribute selector, pseudo class(`,n.jsx(t.code,{children:`:`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Ones: type selector, pseudo element(`,n.jsx(t.code,{children:`::`}),`).`]}),`
`]}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Zero Specificity`}),n.jsx(s,{children:n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Universal selector (`,n.jsx(t.code,{children:`*`}),`),
combinators (`,n.jsx(t.code,{children:`+`}),`, `,n.jsx(t.code,{children:`>`}),`, `,n.jsx(t.code,{children:`~`}),`, `,n.jsx(t.code,{children:`a b`}),`)
and `,n.jsx(t.code,{children:`:where()`}),`
have no effect on specificity.`]}),`
`,n.jsxs(t.li,{children:[n.jsxs(t.a,{href:`https://meyerweb.com/eric/thoughts/2018/06/05/specificity-in-not-has-and-matches`,children:[n.jsx(t.code,{children:`:not()`}),`/`,n.jsx(t.code,{children:`:is()`}),`/`,n.jsx(t.code,{children:`:has()`})]}),`
have no effect on specificity,
but selectors in it have effect on specificity.`]}),`
`]})})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- specificity: 1000 --&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;color: black&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Hello</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0001 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0100 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#id </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0003 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">p</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::first-letter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0022 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">li </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;link-url&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.inline-warning </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yellow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0023 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dashed black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0024 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div div li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div div li</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0033 */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.nav</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div div </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.nav</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:nth-child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">double black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0101 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#outer </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0104 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#outer </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div ul li a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yellow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0113 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#outer </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div ul </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.nav </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* specificity: 0201 */</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#outer #inner </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Styles for a directly targeted element will
always take precedence over inherited styles,
regardless of the specificity of the inherited rule:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#parent </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* &lt;h1&gt; element will be purple */</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">purple</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Increasing specificity by `,n.jsx(t.strong,{children:`duplicating selector`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.my-class.my-class.my-class </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 0-3-1 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:is</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.my-class.my-class.my-class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 0-3-0 */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`inheritance`,children:`Inheritance`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Most CSS properties that affect the text node are inherited properties:
color, font-size, font-family, etc.`}),`
`,n.jsx(t.li,{children:`Most CSS properties that affect the element node are non-inherited properties.`}),`
`,n.jsxs(t.li,{children:[`When the `,n.jsx(t.code,{children:`unset`}),` value is set on an inherited property,
it resets the property value to its inherited value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unset`}),` value resets a non-inherited property to its `,n.jsx(t.code,{children:`initial`}),` value.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`revert`}),` reverses the CSS default values to the browser user-agent styles.`]}),`
`]}),`
`,n.jsx(t.p,{children:`Inheritable Properties:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/visibility`,children:`visibility`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/cursor`,children:`cursor`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/color`,children:`color`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/direction`,children:`direction`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-family`,children:`font-family`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-size`,children:`font-size`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-style`,children:`font-style`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant`,children:`font-variant`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-weight`,children:`font-weight`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font`,children:`font`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/line-height`,children:`line-height`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/letter-spacing`,children:`letter-spacing`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/word-spacing`,children:`word-spacing`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/white-space`,children:`white-space`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/text-align`,children:`text-align`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/text-indent`,children:`text-indent`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/text-transform`,children:`text-transform`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/border-collapse`,children:`border-collapse`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/border-spacing`,children:`border-spacing`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/caption-side`,children:`caption-side`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/empty-cells`,children:`empty-cells`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/list-style-image`,children:`list-style-image`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/list-style-position`,children:`list-style-position`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/list-style-type`,children:`list-style-type`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/list-style`,children:`list-style`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/orphans`,children:`orphans`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/quotes`,children:`quotes`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/widows`,children:`widows`})}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}function f(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var p=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,p as lastModified,c as structuredData,l as toc};