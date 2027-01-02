import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/typography-properties-l3Iomlaf.png`,i={title:`Typography`,tags:[`Web`,`CSS`,`Typography`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`- The typeface (font-family).
- Type (modular) scale.
- Responsiveness of the text (size unit and breakpoints).
- Spacing and vertical rhythm.
- Colors (theming).

> Refer to: font-family, font-size, spacing, color.

[![Typography Properties](<`,r.src??r,`>)](https://material.io/design/typography/understanding-typography.html#type-properties)

## Size [#size]

- Set a base-size.
- Multiples of base-size.
- Use \`rem\` for most font-size, use \`em\` for some spacing (needing responsive design).
- \`rem\` is better.
- \`em\` for responsive layout: e.g. layer2 font based-on layer1 font in dropdown menu.
- Make text legible: at least \`16px\`.

\`\`\`scss
$xs: $base / $ratio / $ratio;
$sm: $base / $ratio;
$md: $base;
$lg: $base * $ratio;
$xl: $base * $ratio * ratio;
\`\`\`

## Typeface [#typeface]

Prefer [web fonts](https://pimpmytype.com/web-safe-fonts):

- Especially in headings, because of consistency.
- Keep it to 2 to 5 font files or below 100 kb.
- Use system fonts for body text or UI text, if you have to.

## Spacing [#spacing]

Make text breathe:

- \`margin/padding\`: at least \`15px\`.
- \`line-height\`: \`1.4\`.
- \`word-spacing\`.
- \`letter-spacing\`.
- 60-100 characters per line.

## Vertical Rhythms [#vertical-rhythms]

Keep vertical spaces between elements on a page
[consistent](https://zellwk.com/blog/why-vertical-rhythms)
(and relative) to each other:

- Set the vertical white space between elements to a multiple of base-size.
- Set the line-height of all text elements to a multiple of base-size.
- Set \`margin-top\` and \`margin-bottom\` to \`<h1>\` ~ \`<h6>\`/\`<hr>\` elements
  set \`margin-bottom\` to normal elements.

## Line Length [#line-length]

The optimal line length for body text is \`50\`–\`75\` characters:

- Shorter or longer line lengths can hurt readability.

\`\`\`css
.line-length {
  margin-top: 2em;
  line-height: 1.5em;
  word-spacing: 0.16em;
  letter-spacing: 0.12em;
}
\`\`\`

## Table [#table]

- Remove fills, grid lines, border and bolding.
- Left-align text, right-align numbers
  and align headings with data.
- Put white space to work to group and separate.

## References [#references]

- Understanding typography [guide](https://material.io/design/typography/understanding-typography).
- Practical typography [guide](https://practicaltypography.com).
- Golden rules of web typography [reference](https://noti.st/rar/mz1rIY/golden-rules-of-typography-on-the-web).
- Typeface [font matrix](https://pimpmytype.com/font-matrix/).
`]}):null}var o=e=>[{content:`The typeface (font-family).`},{content:`Type (modular) scale.`},{content:`Responsiveness of the text (size unit and breakpoints).`},{content:`Spacing and vertical rhythm.`},{content:`Colors (theming).`},{content:`> Refer to: font-family, font-size, spacing, color.`},{content:`Size`,id:`size`},{content:`Set a base-size.`},{content:`Multiples of base-size.`},{content:"Use `rem` for most font-size, use `em` for some spacing (needing responsive design)."},{content:"`rem` is better."},{content:"`em` for responsive layout: e.g. layer2 font based-on layer1 font in dropdown menu."},{content:"Make text legible: at least `16px`."},{content:`Typeface`,id:`typeface`},{content:`Prefer web fonts:`},{content:`Especially in headings, because of consistency.`},{content:`Keep it to 2 to 5 font files or below 100 kb.`},{content:`Use system fonts for body text or UI text, if you have to.`},{content:`Spacing`,id:`spacing`},{content:`Make text breathe:`},{content:"`margin/padding`: at least `15px`."},{content:"`line-height`: `1.4`."},{content:"`word-spacing`."},{content:"`letter-spacing`."},{content:`60-100 characters per line.`},{content:`Vertical Rhythms`,id:`vertical-rhythms`},{content:`Keep vertical spaces between elements on a page
consistent
(and relative) to each other:`},{content:`Set the vertical white space between elements to a multiple of base-size.`},{content:`Set the line-height of all text elements to a multiple of base-size.`},{content:"Set `margin-top` and `margin-bottom` to `<h1>` ~ `<h6>`/`<hr>` elements\nset `margin-bottom` to normal elements."},{content:`Line Length`,id:`line-length`},{content:"The optimal line length for body text is `50`–`75` characters:"},{content:`Shorter or longer line lengths can hurt readability.`},{content:`Table`,id:`table`},{content:`Remove fills, grid lines, border and bolding.`},{content:`Left-align text, right-align numbers
and align headings with data.`},{content:`Put white space to work to group and separate.`},{content:`References`,id:`references`},{content:`Understanding typography guide.`},{content:`Practical typography guide.`},{content:`Golden rules of web typography reference.`},{content:`Typeface font matrix.`}],s=e=>[{depth:2,url:`#size`,title:n.jsx(n.Fragment,{children:`Size`})},{depth:2,url:`#typeface`,title:n.jsx(n.Fragment,{children:`Typeface`})},{depth:2,url:`#spacing`,title:n.jsx(n.Fragment,{children:`Spacing`})},{depth:2,url:`#vertical-rhythms`,title:n.jsx(n.Fragment,{children:`Vertical Rhythms`})},{depth:2,url:`#line-length`,title:n.jsx(n.Fragment,{children:`Line Length`})},{depth:2,url:`#table`,title:n.jsx(n.Fragment,{children:`Table`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`The typeface (font-family).`}),`
`,n.jsx(t.li,{children:`Type (modular) scale.`}),`
`,n.jsx(t.li,{children:`Responsiveness of the text (size unit and breakpoints).`}),`
`,n.jsx(t.li,{children:`Spacing and vertical rhythm.`}),`
`,n.jsx(t.li,{children:`Colors (theming).`}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`Refer to: font-family, font-size, spacing, color.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://material.io/design/typography/understanding-typography.html#type-properties`,children:n.jsx(t.img,{alt:`Typography Properties`,src:r})})}),`
`,n.jsx(t.h2,{id:`size`,children:`Size`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Set a base-size.`}),`
`,n.jsx(t.li,{children:`Multiples of base-size.`}),`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.code,{children:`rem`}),` for most font-size, use `,n.jsx(t.code,{children:`em`}),` for some spacing (needing responsive design).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`rem`}),` is better.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`em`}),` for responsive layout: e.g. layer2 font based-on layer1 font in dropdown menu.`]}),`
`,n.jsxs(t.li,{children:[`Make text legible: at least `,n.jsx(t.code,{children:`16px`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$xs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$base </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ratio </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ratio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$sm</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$base </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ratio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$md</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$lg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$base </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ratio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$xl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$base </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ratio </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ratio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`typeface`,children:`Typeface`}),`
`,n.jsxs(t.p,{children:[`Prefer `,n.jsx(t.a,{href:`https://pimpmytype.com/web-safe-fonts`,children:`web fonts`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Especially in headings, because of consistency.`}),`
`,n.jsx(t.li,{children:`Keep it to 2 to 5 font files or below 100 kb.`}),`
`,n.jsx(t.li,{children:`Use system fonts for body text or UI text, if you have to.`}),`
`]}),`
`,n.jsx(t.h2,{id:`spacing`,children:`Spacing`}),`
`,n.jsx(t.p,{children:`Make text breathe:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`margin/padding`}),`: at least `,n.jsx(t.code,{children:`15px`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`line-height`}),`: `,n.jsx(t.code,{children:`1.4`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`word-spacing`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`letter-spacing`}),`.`]}),`
`,n.jsx(t.li,{children:`60-100 characters per line.`}),`
`]}),`
`,n.jsx(t.h2,{id:`vertical-rhythms`,children:`Vertical Rhythms`}),`
`,n.jsxs(t.p,{children:[`Keep vertical spaces between elements on a page
`,n.jsx(t.a,{href:`https://zellwk.com/blog/why-vertical-rhythms`,children:`consistent`}),`
(and relative) to each other:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Set the vertical white space between elements to a multiple of base-size.`}),`
`,n.jsx(t.li,{children:`Set the line-height of all text elements to a multiple of base-size.`}),`
`,n.jsxs(t.li,{children:[`Set `,n.jsx(t.code,{children:`margin-top`}),` and `,n.jsx(t.code,{children:`margin-bottom`}),` to `,n.jsx(t.code,{children:`<h1>`}),` ~ `,n.jsx(t.code,{children:`<h6>`}),`/`,n.jsx(t.code,{children:`<hr>`}),` elements
set `,n.jsx(t.code,{children:`margin-bottom`}),` to normal elements.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`line-length`,children:`Line Length`}),`
`,n.jsxs(t.p,{children:[`The optimal line length for body text is `,n.jsx(t.code,{children:`50`}),`–`,n.jsx(t.code,{children:`75`}),` characters:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Shorter or longer line lengths can hurt readability.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.line-length </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  line-height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  word-spacing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.16em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  letter-spacing</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.12em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`table`,children:`Table`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Remove fills, grid lines, border and bolding.`}),`
`,n.jsx(t.li,{children:`Left-align text, right-align numbers
and align headings with data.`}),`
`,n.jsx(t.li,{children:`Put white space to work to group and separate.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Understanding typography `,n.jsx(t.a,{href:`https://material.io/design/typography/understanding-typography`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Practical typography `,n.jsx(t.a,{href:`https://practicaltypography.com`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Golden rules of web typography `,n.jsx(t.a,{href:`https://noti.st/rar/mz1rIY/golden-rules-of-typography-on-the-web`,children:`reference`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Typeface `,n.jsx(t.a,{href:`https://pimpmytype.com/font-matrix/`,children:`font matrix`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};