import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/logical-properties-JrM6GM4b.webp`,i={title:`Values`,tags:[`Web`,`CSS`,`Value`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## Data Types [#data-types]

CSS [data types](https://developer.mozilla.org/docs/Web/CSS/CSS_Types)
define typical [values](https://github.com/frenic/csstype)
(including keywords and units)
accepted by CSS properties and functions:

- Textual data [types](https://developer.mozilla.org/docs/Web/CSS/CSS_Types#textual_data_types).
- Numeric data [types](https://developer.mozilla.org/docs/Web/CSS/CSS_Types#numeric_data_types).
- [Quantities](https://developer.mozilla.org/docs/Web/CSS/CSS_Types#quantities).
- Combinations of [types](https://developer.mozilla.org/docs/Web/CSS/CSS_Types#combinations_of_types).
- Color data [types](https://developer.mozilla.org/docs/Web/CSS/color_value).
- Image data [types](https://developer.mozilla.org/docs/Web/CSS/image).
- 2D [\`<position>\`](https://developer.mozilla.org/docs/Web/CSS/position_value).

CSS data types list:

- CSS [formal syntax](https://github.com/mdn/data/blob/main/css/syntaxes.json).
- CSS [values](https://www.zhangxinxu.com/wordpress/2019/11/css-value-type).
- CSS [units](https://developer.mozilla.org/docs/Web/CSS/CSS_Values_and_Units).
- CSS [functions](https://developer.mozilla.org/docs/Web/CSS/CSS_Functions).

## Inherit [#inherit]

Inherit from parent.

## Initial [#initial]

The initial value of a CSS property is its default value,
as listed in its **standard** definition table.

## Revert [#revert]

Revert to **user agent** built in styles.

\`\`\`css
@supports (-webkit-overflow-scrolling: touch) {
  progress {
    all: revert;
  }
}
\`\`\`

## Unset [#unset]

Reset to \`inherit\` or \`initial\` value.

\`\`\`css
dialog {
  all: unset; /* Exclude \`unicode-bidi\`, \`direction\`, custom variables */
}
\`\`\`

## Specified [#specified]

The specified value of a CSS property is the value
it receives from the document's style sheet

## Computed [#computed]

The computed value of a CSS property is the value that
is transferred from parent to child during inheritance.
It is calculated from the specified value by:

1. Handling the special values \`inherit\`, \`initial\`, \`unset\`, and \`revert\`
2. Doing the computation needed to reach the value described in the
   "Computed value" line in the property's definition table

\`\`\`css
span {
  /* display computed to \`block\` */
  position: absolute;
}
\`\`\`

## Used [#used]

The used value of a CSS property is its value after all calculations
have been performed on the computed value:

- The used values of dimensions (e.g., width, line-height) are in pixels
- The used values of shorthand properties (e.g., background)
  are consistent with those of their component properties
  (e.g., background-color or background-size) and with position and float

## Actual [#actual]

The actual value of a CSS property is the used value of that property
after any necessary approximations have been applied

The user agent performs four steps to calculate a property's actual (final) value:

1. the specified value is determined based on the result of
   cascading, inheritance, or using the initial value.
2. the computed value is calculated according to the specification
   (for example, a span with position:
   absolute will have its computed display changed to block)
3. layout is calculated, resulting in the used value
4. the used value is transformed according to
   the limitations of the local environment,
   resulting in the actual value

:::tip[CSS Value Transform]

1. initial.
2. specified.
3. computed.
4. used.
5. actual value.

:::

## Logical [#logical]

In \`position\`/\`size\`/\`margin\`/\`padding\`/\`border\`/\`text alignment\`:

- \`block-start\` for \`top\`.
- \`block-end\` for \`bottom\`.
- \`block\` for vertical.
- \`inline-start\` for \`left\`.
- \`inline-end\` for \`right\`.
- \`inline\` for horizontal.

\`\`\`css
.logical {
  /* stylelint-disable shorthand-property-no-redundant-values */
  inset-block: 0 0;
  inset-inline: 0 0;
  inline-size: fit-content;
  min-inline-size: min-content;
  max-inline-size: max-content;
  block-size: fit-content;
  min-block-size: min-content;
  max-block-size: max-content;
  padding-block: 1rem 1rem;
  padding-inline: 1rem 1rem;
  margin-block: 1rem 1rem;
  margin-inline: 1rem 1rem;
  border-block-start: 1px solid blue;
  border-block-end: 1px solid blue;
  border-inline-start: 1px solid blue;
  border-inline-end: 1px solid blue;
  /* stylelint-enable shorthand-property-no-redundant-values */
}
\`\`\`

[![Logical Properties](<`,r.src??r,`>)](https://web.dev/learn/css/logical-properties)

## References [#references]

- MDN CSS value [formal syntax](https://developer.mozilla.org/docs/Web/CSS/Value_definition_syntax).
- W3C CSS logical [draft](https://drafts.csswg.org/css-logical).
- CSS logical properties [guide](https://css-tricks.com/css-logical-properties-and-values).
`]}):null}var o=e=>[{content:`Data Types`,id:`data-types`},{content:`CSS data types
define typical values
(including keywords and units)
accepted by CSS properties and functions:`},{content:`Textual data types.`},{content:`Numeric data types.`},{content:`Quantities.`},{content:`Combinations of types.`},{content:`Color data types.`},{content:`Image data types.`},{content:"2D `<position>`."},{content:`CSS data types list:`},{content:`CSS formal syntax.`},{content:`CSS values.`},{content:`CSS units.`},{content:`CSS functions.`},{content:`Inherit`,id:`inherit`},{content:`Inherit from parent.`},{content:`Initial`,id:`initial`},{content:`The initial value of a CSS property is its default value,
as listed in its **standard** definition table.`},{content:`Revert`,id:`revert`},{content:`Revert to **user agent** built in styles.`},{content:`Unset`,id:`unset`},{content:"Reset to `inherit` or `initial` value."},{content:`Specified`,id:`specified`},{content:`The specified value of a CSS property is the value
it receives from the document's style sheet`},{content:`Computed`,id:`computed`},{content:`The computed value of a CSS property is the value that
is transferred from parent to child during inheritance.
It is calculated from the specified value by:`},{content:"Handling the special values `inherit`, `initial`, `unset`, and `revert`"},{content:`Doing the computation needed to reach the value described in the
"Computed value" line in the property's definition table`},{content:`Used`,id:`used`},{content:`The used value of a CSS property is its value after all calculations
have been performed on the computed value:`},{content:`The used values of dimensions (e.g., width, line-height) are in pixels`},{content:`The used values of shorthand properties (e.g., background)
are consistent with those of their component properties
(e.g., background-color or background-size) and with position and float`},{content:`Actual`,id:`actual`},{content:`The actual value of a CSS property is the used value of that property
after any necessary approximations have been applied`},{content:`The user agent performs four steps to calculate a property's actual (final) value:`},{content:`the specified value is determined based on the result of
cascading, inheritance, or using the initial value.`},{content:`the computed value is calculated according to the specification
(for example, a span with position:
absolute will have its computed display changed to block)`},{content:`layout is calculated, resulting in the used value`},{content:`the used value is transformed according to
the limitations of the local environment,
resulting in the actual value`},{content:`initial.`},{content:`specified.`},{content:`computed.`},{content:`used.`},{content:`actual value.`},{content:`Logical`,id:`logical`},{content:"In `position`/`size`/`margin`/`padding`/`border`/`text alignment`:"},{content:"`block-start` for `top`."},{content:"`block-end` for `bottom`."},{content:"`block` for vertical."},{content:"`inline-start` for `left`."},{content:"`inline-end` for `right`."},{content:"`inline` for horizontal."},{content:`References`,id:`references`},{content:`MDN CSS value formal syntax.`},{content:`W3C CSS logical draft.`},{content:`CSS logical properties guide.`}],s=e=>[{depth:2,url:`#data-types`,title:n.jsx(n.Fragment,{children:`Data Types`})},{depth:2,url:`#inherit`,title:n.jsx(n.Fragment,{children:`Inherit`})},{depth:2,url:`#initial`,title:n.jsx(n.Fragment,{children:`Initial`})},{depth:2,url:`#revert`,title:n.jsx(n.Fragment,{children:`Revert`})},{depth:2,url:`#unset`,title:n.jsx(n.Fragment,{children:`Unset`})},{depth:2,url:`#specified`,title:n.jsx(n.Fragment,{children:`Specified`})},{depth:2,url:`#computed`,title:n.jsx(n.Fragment,{children:`Computed`})},{depth:2,url:`#used`,title:n.jsx(n.Fragment,{children:`Used`})},{depth:2,url:`#actual`,title:n.jsx(n.Fragment,{children:`Actual`})},{depth:2,url:`#logical`,title:n.jsx(n.Fragment,{children:`Logical`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,n.jsxs(t.p,{children:[`CSS `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Types`,children:`data types`}),`
define typical `,n.jsx(t.a,{href:`https://github.com/frenic/csstype`,children:`values`}),`
(including keywords and units)
accepted by CSS properties and functions:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Textual data `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Types#textual_data_types`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Numeric data `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Types#numeric_data_types`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Types#quantities`,children:`Quantities`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Combinations of `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Types#combinations_of_types`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Color data `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/color_value`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Image data `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/image`,children:`types`}),`.`]}),`
`,n.jsxs(t.li,{children:[`2D `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/position_value`,children:n.jsx(t.code,{children:`<position>`})}),`.`]}),`
`]}),`
`,n.jsx(t.p,{children:`CSS data types list:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`CSS `,n.jsx(t.a,{href:`https://github.com/mdn/data/blob/main/css/syntaxes.json`,children:`formal syntax`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CSS `,n.jsx(t.a,{href:`https://www.zhangxinxu.com/wordpress/2019/11/css-value-type`,children:`values`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CSS `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Values_and_Units`,children:`units`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CSS `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/CSS_Functions`,children:`functions`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`inherit`,children:`Inherit`}),`
`,n.jsx(t.p,{children:`Inherit from parent.`}),`
`,n.jsx(t.h2,{id:`initial`,children:`Initial`}),`
`,n.jsxs(t.p,{children:[`The initial value of a CSS property is its default value,
as listed in its `,n.jsx(t.strong,{children:`standard`}),` definition table.`]}),`
`,n.jsx(t.h2,{id:`revert`,children:`Revert`}),`
`,n.jsxs(t.p,{children:[`Revert to `,n.jsx(t.strong,{children:`user agent`}),` built in styles.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@supports </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">-webkit-overflow-scrolling</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">touch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  progress </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    all</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">revert</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`unset`,children:`Unset`}),`
`,n.jsxs(t.p,{children:[`Reset to `,n.jsx(t.code,{children:`inherit`}),` or `,n.jsx(t.code,{children:`initial`}),` value.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">dialog </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>\n<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  all</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">unset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/* Exclude `unicode-bidi`, `direction`, custom variables */</span></span>\n<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`specified`,children:`Specified`}),`
`,n.jsx(t.p,{children:`The specified value of a CSS property is the value
it receives from the document's style sheet`}),`
`,n.jsx(t.h2,{id:`computed`,children:`Computed`}),`
`,n.jsx(t.p,{children:`The computed value of a CSS property is the value that
is transferred from parent to child during inheritance.
It is calculated from the specified value by:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`Handling the special values `,n.jsx(t.code,{children:`inherit`}),`, `,n.jsx(t.code,{children:`initial`}),`, `,n.jsx(t.code,{children:`unset`}),`, and `,n.jsx(t.code,{children:`revert`})]}),`
`,n.jsx(t.li,{children:`Doing the computation needed to reach the value described in the
"Computed value" line in the property's definition table`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">span </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* display computed to \`block\` */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  position</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">absolute</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`used`,children:`Used`}),`
`,n.jsx(t.p,{children:`The used value of a CSS property is its value after all calculations
have been performed on the computed value:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`The used values of dimensions (e.g., width, line-height) are in pixels`}),`
`,n.jsx(t.li,{children:`The used values of shorthand properties (e.g., background)
are consistent with those of their component properties
(e.g., background-color or background-size) and with position and float`}),`
`]}),`
`,n.jsx(t.h2,{id:`actual`,children:`Actual`}),`
`,n.jsx(t.p,{children:`The actual value of a CSS property is the used value of that property
after any necessary approximations have been applied`}),`
`,n.jsx(t.p,{children:`The user agent performs four steps to calculate a property's actual (final) value:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`the specified value is determined based on the result of
cascading, inheritance, or using the initial value.`}),`
`,n.jsx(t.li,{children:`the computed value is calculated according to the specification
(for example, a span with position:
absolute will have its computed display changed to block)`}),`
`,n.jsx(t.li,{children:`layout is calculated, resulting in the used value`}),`
`,n.jsx(t.li,{children:`the used value is transformed according to
the limitations of the local environment,
resulting in the actual value`}),`
`]}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`CSS Value Transform`}),n.jsx(a,{children:n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`initial.`}),`
`,n.jsx(t.li,{children:`specified.`}),`
`,n.jsx(t.li,{children:`computed.`}),`
`,n.jsx(t.li,{children:`used.`}),`
`,n.jsx(t.li,{children:`actual value.`}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`logical`,children:`Logical`}),`
`,n.jsxs(t.p,{children:[`In `,n.jsx(t.code,{children:`position`}),`/`,n.jsx(t.code,{children:`size`}),`/`,n.jsx(t.code,{children:`margin`}),`/`,n.jsx(t.code,{children:`padding`}),`/`,n.jsx(t.code,{children:`border`}),`/`,n.jsx(t.code,{children:`text alignment`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`block-start`}),` for `,n.jsx(t.code,{children:`top`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`block-end`}),` for `,n.jsx(t.code,{children:`bottom`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`block`}),` for vertical.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-start`}),` for `,n.jsx(t.code,{children:`left`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline-end`}),` for `,n.jsx(t.code,{children:`right`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`inline`}),` for horizontal.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.logical </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* stylelint-disable shorthand-property-no-redundant-values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  inset-block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  inset-inline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  inline-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fit-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  min-inline-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">min-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-inline-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">max-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  block-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fit-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  min-block-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">min-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  max-block-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">max-content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding-block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem 1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding-inline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem 1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem 1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  margin-inline</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1rem 1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-block-start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-block-end</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-inline-start</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-inline-end</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* stylelint-enable shorthand-property-no-redundant-values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://web.dev/learn/css/logical-properties`,children:n.jsx(t.img,{alt:`Logical Properties`,src:r})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`MDN CSS value `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/Value_definition_syntax`,children:`formal syntax`}),`.`]}),`
`,n.jsxs(t.li,{children:[`W3C CSS logical `,n.jsx(t.a,{href:`https://drafts.csswg.org/css-logical`,children:`draft`}),`.`]}),`
`,n.jsxs(t.li,{children:[`CSS logical properties `,n.jsx(t.a,{href:`https://css-tricks.com/css-logical-properties-and-values`,children:`guide`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};