import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Sass`,tags:[`Web`,`CSS`,`Sass`]};function i(e){return t()?`## Variable [#variable]

### Normal [#normal]

- start with \`$\`

\`\`\`scss
$heading-color: green;

h1 {
  color: $heading-color;
}
\`\`\`

### String [#string]

- \`#{$var}\`: combine with string

### Nesting [#nesting]

refer to parent-selector, only use it on:

- pseudo selectors and pseudo elements

\`\`\`scss
.button {
  &:hover,
  &:focus {
    color: $color-button-hover;
  }

  &::after {
    color: $color-after;
  }
}
\`\`\`

- relationship selectors

\`\`\`scss
.button {
  .sidebar & {
    font-size: 0.9rem;
  }
}
\`\`\`

### List [#list]

- \`length($list)\`.
- \`nth($list, $n)\`.
- \`set-nth($list, $n, $value)\`.
- \`index($list, $value)\`.
- \`list-separator($list)\`
- \`append($list, $value, [$separator])\`.

### Map [#map]

- \`map-get($map, $key)\`.
- \`map-merge($map, $map)\`.
- \`map-remove($map, $keys)\`.
- \`map-keys($map)\`.
- \`map-values($map)\`.
- \`map-has-key($map, $key)\`.

\`\`\`scss
$colors: (
  color1: blue,
  color2: red,
  color3: green,
);

@each $key, $color in $colors {
  .#{$color}-text {
    color: $color;
  }
}
\`\`\`

### Arguments list [#arguments-list]

\`\`\`scss
@mixin dummy($a, $b, $c) {
  // …
}

// Yep
@include dummy(true, 42, 'kittens');

// Yep but nope
$params: (true, 42, 'kittens');
$value: dummy(nth($params, 1), nth($params, 2), nth($params, 3));

// Yep
$params: (true, 42, 'kittens');

@include dummy($params...);

// Yep
$params: (
  'c': 'kittens',
  'a': true,
  'b': 42,
);

@include dummy($params...);
\`\`\`

### \`!default\` Flag [#default-flag]

only assign when variables hadn't been assigned

## Directive [#directive]

### Mixin and Include [#mixin-and-include]

\`\`\`scss
@mixin box-shadow($x, $y, $blur, $c) {
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
  // stylelint-disable-next-line declaration-block-no-duplicate-properties
  box-shadow: $x, $y, $blur, $c;
}

div {
  @include box-shadow(0, 0, 4px, #fff);
}
\`\`\`

### If Else [#if-else]

\`\`\`scss
@mixin border-stroke($val) {
  /* stylelint-disable at-rule-empty-line-before */
  @if $val == light {
    border: 1px solid black;
  } @else if $val == medium {
    border: 3px solid black;
  } @else if $val == heavy {
    border: 6px solid black;
  } @else {
    border: none;
  }
  /* stylelint-enable at-rule-empty-line-before */
}
\`\`\`

\`\`\`scss
// Good
@if not index($list, $item) {
  // …
}

// Bad
@if index($list, $item) == null {
  // …
}
\`\`\`

### For [#for]

\`\`\`scss
@for $i from 1 through 12 {
  .col-#{$i} {
    width: 100% / 12 * $i;
  }
}
\`\`\`

### While [#while]

\`\`\`scss
$x: 1;

@while $x < 13 {
  .col-#{$x} {
    width: 100% / 12 * $x;
  }
  $x: $x + 1;
}
\`\`\`

### Each [#each]

\`\`\`scss
@each $color in blue, red, green {
  .#{$color}-text {
    color: $color;
  }
}
\`\`\`

### Import [#import]

\`\`\`scss
// import _variables.scss in main.scss
@import 'variables';
\`\`\`

\`~\` to import scss from \`node_modules\`

\`\`\`scss
@import '~bootstrap/scss/bootstrap';
\`\`\`

### Extend [#extend]

\`@extend\` is basically about moving selectors around:

- can't extend complex selector
- can't extend cross media query
- avoid extending from nested selectors
- avoid chaining \`@extend\` directives

\`\`\`scss
// This CSS won't print because %equal-heights is never extended.
%equal-heights {
  display: flex;
  flex-wrap: wrap;
}

// This CSS will print because %message-shared is extended.
%message-shared {
  padding: 10px;
  color: #333;
  border: 1px solid #ccc;
}

.message {
  @extend %message-shared;
}

.success {
  @extend %message-shared;

  border-color: green;
}

.error {
  @extend %message-shared;

  border-color: red;
}

.warning {
  @extend %message-shared;

  border-color: yellow;
}
\`\`\`

\`\`\`scss
.panel {
  height: 70px;
  background-color: red;
  border: 2px solid green;
}

.big-panel {
  @extend .panel;

  width: 150px;
  font-size: 2em;
}
\`\`\`

:::caution[With Media Query]

\`\`\`scss
%foo {
  content: 'foo';
}
\`\`\`

\`\`\`scss
// Wrong
@media print {
  .bar {
    // This doesn't work. Worse: it crashes.
    @extend %foo;
  }
}

// Right
@media print {
  .bar {
    @at-root (without: media) {
      @extend %foo;
    }
  }
}
\`\`\`

\`\`\`scss
// Right
%foo {
  content: 'foo';

  &-print {
    @media print {
      content: 'foo print';
    }
  }
}

@media print {
  .bar {
    @extend %foo-print;
  }
}
\`\`\`

:::

## Functions [#functions]

### Color [#color]

- \`mix\` is better than \`lighten\`/\`darken\`

\`\`\`scss
@function tint($color, $percentage) {
  @return mix(white, $color, $percentage);
}

@function shade($color, $percentage) {
  @return mix(black, $color, $percentage);
}
\`\`\`

### Math [#math]

- \`round($number)\`.
- \`ceil($number)\`.
- \`floor($number)\`.
- \`abs($number)\`.
- \`max\`.
- \`min\`.

\`\`\`sass
$value: 13.37;
$length: $value * 1em;

.whatever {
  padding-top: round($length); // 13em
}
\`\`\`

### Type and Unit [#type-and-unit]

- \`unit($length)\`.
- \`unitless($length)\`.
- \`type-of($var)\`.
- \`is-type-of($var, $type)\`.

## Error [#error]

- \`type-of\`
- \`is-type-of\`
- \`unit\`
- \`unitless\`
- \`@warn\`/\`@error\`

### Function [#function]

\`\`\`scss
@function add-10($number) {
  @if type-of($number) != 'number' {
    @warn "\`#{$number}\` is not a number of \`add-10\`.";

    @return false;
  }

  @return $number + 10;
}
\`\`\`

### Mixin [#mixin]

\`\`\`scss
@mixin module($name) {
  // Initialize a validity checker boolean
  $everything-okay: true;

  // Check for argument validity
  @if type-of($name) != 'string' {
    @warn '"#{$name}" is not a string for "module".';
    $everything-okay: false;
  }

  // If everything's still okay, dump mixin content
  @if $everything-okay {
    @content;
  }
}
\`\`\`

### Lists Check [#lists-check]

\`\`\`scss
@if length($value) > 1 and type-of($value) != map {
  // It is a list of multiple values
}
\`\`\`

## Project Structure [#project-structure]

- [Complete Guide for Sass Directory Structure](https://vanseodesign.com/css/sass-directory-structures)
- [Difference between Sass Directory Architectures](https://www.sitepoint.com/look-different-sass-architectures)

\`\`\`cpp
sass/
|– abstracts/
|   |– _variables.scss   # Sass Variables
|   |– _functions.scss   # Sass Functions
|   |– _mixins.scss      # Sass Mixins
|   |– _helpers.scss     # Class & placeholders helpers
|   ...                  # Etc…
|
|– vendors/
|   |– _bootstrap.scss   # Bootstrap
|   |– _jquery-ui.scss   # jQuery UI
|   ...                  # Etc…
|
|– base/
|   |– _reset.scss       # Reset/normalize
|   |– _typography.scss  # Typography rules
|   ...                  # Etc…
|
|– components/
|   |– _buttons.scss     # Buttons
|   |– _carousel.scss    # Carousel
|   |– _cover.scss       # Cover
|   |– _dropdown.scss    # Dropdown
|   |– _navigation.scss  # Navigation
|   ...                  # Etc…
|
|– layout/
|   |– _grid.scss        # Grid system
|   |– _header.scss      # Header
|   |– _footer.scss      # Footer
|   |– _sidebar.scss     # Sidebar
|   |– _forms.scss       # Forms
|   ...                  # Etc…
|
|– pages/
|   |– _home.scss        # Home specific styles
|   |– _contact.scss     # Contact specific styles
|   ...                  # Etc…
|
|– themes/
|   |– _theme.scss       # Default theme
|   |– _admin.scss       # Admin theme
|   ...                  # Etc…
|
|– main.scss             # primary Sass file
\`\`\`

in \`main.scss\` file:

1. \`@charset 'utf-8';\`
2. import \`abstracts\`
3. import \`vendors\`
4. import \`base\`
5. import \`layout\`
6. import \`components\`
7. import \`themes\` (or \`pages\` when it's not \`partial\` directory)

When working on a very large project with a lot of abstract utilities,
it might be interesting to group them by topic rather than type,
for instance typography (\`_typography.scss\`), theming (\`_theming.scss\`), etc.
Each file contains all the related helpers: variables, functions, mixins and placeholders.

## Best Practices [#best-practices]

### Performance [#performance]

Mixin better than extend.

### Children Selector [#children-selector]

\`\`\`scss
// Good
%button {
  display: inline-block;
  // … button styles

  // Relationship: a %button that is a child of a %modal
  %modal > & {
    display: block;
  }
}

.button {
  @extend %button;
}

// Bad Style
.modal {
  @extend %modal;

  > .button {
    @extend %button;
  }
}
\`\`\`

## Library [#library]

### Frameworks [#frameworks]

- [Compass](http://compass-style.org)
- [Bourbon](https://www.bourbon.io)

### Sprite Builder [#sprite-builder]

- [GruntIcon](https://github.com/filamentgroup/grunticon)
- [GrumpIcon](http://grumpicon.com)

### Grid System [#grid-system]

- [Susy](http://susy.oddbird.net)
- [Singularity](https://github.com/at-import/Singularity)
- [CSSWizardry Grids](https://github.com/csswizardry/csswizardry-grids)

### Media Query [#media-query]

- [Sass MQ](https://github.com/sass-mq/sass-mq)
- [Breakpoint Sass](http://breakpoint-sass.com)
- [Include Media](https://github.com/eduardoboucas/include-media)

## References [#references]

- Official documentation for [built-in functions](https://sass-lang.com/documentation/Sass/Script/Functions.html).
`:null}var a=e=>[{content:`Variable`,id:`variable`},{content:`Normal`,id:`normal`},{content:"start with `$`"},{content:`String`,id:`string`},{content:"`#{$var}`: combine with string"},{content:`Nesting`,id:`nesting`},{content:`refer to parent-selector, only use it on:`},{content:`pseudo selectors and pseudo elements`},{content:`relationship selectors`},{content:`List`,id:`list`},{content:"`length($list)`."},{content:"`nth($list, $n)`."},{content:"`set-nth($list, $n, $value)`."},{content:"`index($list, $value)`."},{content:"`list-separator($list)`"},{content:"`append($list, $value, [$separator])`."},{content:`Map`,id:`map`},{content:"`map-get($map, $key)`."},{content:"`map-merge($map, $map)`."},{content:"`map-remove($map, $keys)`."},{content:"`map-keys($map)`."},{content:"`map-values($map)`."},{content:"`map-has-key($map, $key)`."},{content:`Arguments list`,id:`arguments-list`},{content:"`!default` Flag",id:`default-flag`},{content:`only assign when variables hadn't been assigned`},{content:`Directive`,id:`directive`},{content:`Mixin and Include`,id:`mixin-and-include`},{content:`If Else`,id:`if-else`},{content:`For`,id:`for`},{content:`While`,id:`while`},{content:`Each`,id:`each`},{content:`Import`,id:`import`},{content:"`~` to import scss from `node_modules`"},{content:`Extend`,id:`extend`},{content:"`@extend` is basically about moving selectors around:"},{content:`can't extend complex selector`},{content:`can't extend cross media query`},{content:`avoid extending from nested selectors`},{content:"avoid chaining `@extend` directives"},{content:`Functions`,id:`functions`},{content:`Color`,id:`color`},{content:"`mix` is better than `lighten`/`darken`"},{content:`Math`,id:`math`},{content:"`round($number)`."},{content:"`ceil($number)`."},{content:"`floor($number)`."},{content:"`abs($number)`."},{content:"`max`."},{content:"`min`."},{content:`Type and Unit`,id:`type-and-unit`},{content:"`unit($length)`."},{content:"`unitless($length)`."},{content:"`type-of($var)`."},{content:"`is-type-of($var, $type)`."},{content:`Error`,id:`error`},{content:"`type-of`"},{content:"`is-type-of`"},{content:"`unit`"},{content:"`unitless`"},{content:"`@warn`/`@error`"},{content:`Function`,id:`function`},{content:`Mixin`,id:`mixin`},{content:`Lists Check`,id:`lists-check`},{content:`Project Structure`,id:`project-structure`},{content:`Complete Guide for Sass Directory Structure`},{content:`Difference between Sass Directory Architectures`},{content:"in `main.scss` file:"},{content:"`@charset 'utf-8';`"},{content:"import `abstracts`"},{content:"import `vendors`"},{content:"import `base`"},{content:"import `layout`"},{content:"import `components`"},{content:"import `themes` (or `pages` when it's not `partial` directory)"},{content:"When working on a very large project with a lot of abstract utilities,\nit might be interesting to group them by topic rather than type,\nfor instance typography (`_typography.scss`), theming (`_theming.scss`), etc.\nEach file contains all the related helpers: variables, functions, mixins and placeholders."},{content:`Best Practices`,id:`best-practices`},{content:`Performance`,id:`performance`},{content:`Mixin better than extend.`},{content:`Children Selector`,id:`children-selector`},{content:`Library`,id:`library`},{content:`Frameworks`,id:`frameworks`},{content:`Compass`},{content:`Bourbon`},{content:`Sprite Builder`,id:`sprite-builder`},{content:`GruntIcon`},{content:`GrumpIcon`},{content:`Grid System`,id:`grid-system`},{content:`Susy`},{content:`Singularity`},{content:`CSSWizardry Grids`},{content:`Media Query`,id:`media-query`},{content:`Sass MQ`},{content:`Breakpoint Sass`},{content:`Include Media`},{content:`References`,id:`references`},{content:`Official documentation for built-in functions.`}],o=e=>[{depth:2,url:`#variable`,title:n.jsx(n.Fragment,{children:`Variable`})},{depth:3,url:`#normal`,title:n.jsx(n.Fragment,{children:`Normal`})},{depth:3,url:`#string`,title:n.jsx(n.Fragment,{children:`String`})},{depth:3,url:`#nesting`,title:n.jsx(n.Fragment,{children:`Nesting`})},{depth:3,url:`#list`,title:n.jsx(n.Fragment,{children:`List`})},{depth:3,url:`#map`,title:n.jsx(n.Fragment,{children:`Map`})},{depth:3,url:`#arguments-list`,title:n.jsx(n.Fragment,{children:`Arguments list`})},{depth:3,url:`#default-flag`,title:n.jsxs(n.Fragment,{children:[n.jsx(`code`,{children:`!default`}),` Flag`]})},{depth:2,url:`#directive`,title:n.jsx(n.Fragment,{children:`Directive`})},{depth:3,url:`#mixin-and-include`,title:n.jsx(n.Fragment,{children:`Mixin and Include`})},{depth:3,url:`#if-else`,title:n.jsx(n.Fragment,{children:`If Else`})},{depth:3,url:`#for`,title:n.jsx(n.Fragment,{children:`For`})},{depth:3,url:`#while`,title:n.jsx(n.Fragment,{children:`While`})},{depth:3,url:`#each`,title:n.jsx(n.Fragment,{children:`Each`})},{depth:3,url:`#import`,title:n.jsx(n.Fragment,{children:`Import`})},{depth:3,url:`#extend`,title:n.jsx(n.Fragment,{children:`Extend`})},{depth:2,url:`#functions`,title:n.jsx(n.Fragment,{children:`Functions`})},{depth:3,url:`#color`,title:n.jsx(n.Fragment,{children:`Color`})},{depth:3,url:`#math`,title:n.jsx(n.Fragment,{children:`Math`})},{depth:3,url:`#type-and-unit`,title:n.jsx(n.Fragment,{children:`Type and Unit`})},{depth:2,url:`#error`,title:n.jsx(n.Fragment,{children:`Error`})},{depth:3,url:`#function`,title:n.jsx(n.Fragment,{children:`Function`})},{depth:3,url:`#mixin`,title:n.jsx(n.Fragment,{children:`Mixin`})},{depth:3,url:`#lists-check`,title:n.jsx(n.Fragment,{children:`Lists Check`})},{depth:2,url:`#project-structure`,title:n.jsx(n.Fragment,{children:`Project Structure`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})},{depth:3,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})},{depth:3,url:`#children-selector`,title:n.jsx(n.Fragment,{children:`Children Selector`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:3,url:`#frameworks`,title:n.jsx(n.Fragment,{children:`Frameworks`})},{depth:3,url:`#sprite-builder`,title:n.jsx(n.Fragment,{children:`Sprite Builder`})},{depth:3,url:`#grid-system`,title:n.jsx(n.Fragment,{children:`Grid System`})},{depth:3,url:`#media-query`,title:n.jsx(n.Fragment,{children:`Media Query`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`variable`,children:`Variable`}),`
`,n.jsx(t.h3,{id:`normal`,children:`Normal`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`start with `,n.jsx(t.code,{children:`$`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$heading-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$heading-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`string`,children:`String`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`#{$var}`}),`: combine with string`]}),`
`]}),`
`,n.jsx(t.h3,{id:`nesting`,children:`Nesting`}),`
`,n.jsx(t.p,{children:`refer to parent-selector, only use it on:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`pseudo selectors and pseudo elements`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:hover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">:focus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color-button-hover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">::after </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color-after</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`relationship selectors`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .sidebar </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.9rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`list`,children:`List`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`length($list)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`nth($list, $n)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`set-nth($list, $n, $value)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`index($list, $value)`}),`.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`list-separator($list)`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`append($list, $value, [$separator])`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`map`,children:`Map`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-get($map, $key)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-merge($map, $map)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-remove($map, $keys)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-keys($map)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-values($map)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`map-has-key($map, $key)`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$colors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@each </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$key</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$colors </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">text </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`arguments-list`,children:`Arguments list`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@mixin </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dummy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // …</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Yep</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@include </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dummy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">42</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;kittens&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Yep but nope</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">42</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;kittens&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dummy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nth</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nth</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nth</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Yep</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">42</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;kittens&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@include </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dummy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Yep</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;c&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;kittens&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;a&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;b&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">42</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@include </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dummy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$params</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.h3,{id:`default-flag`,children:[n.jsx(t.code,{children:`!default`}),` Flag`]}),`
`,n.jsx(t.p,{children:`only assign when variables hadn't been assigned`}),`
`,n.jsx(t.h2,{id:`directive`,children:`Directive`}),`
`,n.jsx(t.h3,{id:`mixin-and-include`,children:`Mixin and Include`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@mixin </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">box-shadow</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$blur</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // stylelint-disable-next-line declaration-block-no-duplicate-properties</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$blur</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // stylelint-disable-next-line declaration-block-no-duplicate-properties</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$blur</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // stylelint-disable-next-line declaration-block-no-duplicate-properties</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$blur</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // stylelint-disable-next-line declaration-block-no-duplicate-properties</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  box-shadow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$blur</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">div </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @include </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">box-shadow</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#fff</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`if-else`,children:`If Else`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@mixin </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">border-stroke</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$val</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* stylelint-disable at-rule-empty-line-before */</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$val </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">light </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@else </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$val </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">medium </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@else </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$val </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">heavy </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* stylelint-enable at-rule-empty-line-before */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Good</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@if </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">not </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$item</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // …</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Bad</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$item</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // …</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`for`,children:`For`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">through </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .col-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$i</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">} </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`while`,children:`While`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@while </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">13 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .col-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">} </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100% </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  $x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`each`,children:`Each`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@each </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">blue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">text </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`import`,children:`Import`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// import _variables.scss in main.scss</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@import </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;variables&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`~`}),` to import scss from `,n.jsx(t.code,{children:`node_modules`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@import </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;~bootstrap/scss/bootstrap&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`extend`,children:`Extend`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`@extend`}),` is basically about moving selectors around:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`can't extend complex selector`}),`
`,n.jsx(t.li,{children:`can't extend cross media query`}),`
`,n.jsx(t.li,{children:`avoid extending from nested selectors`}),`
`,n.jsxs(t.li,{children:[`avoid chaining `,n.jsx(t.code,{children:`@extend`}),` directives`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// This CSS won&#x27;t print because %equal-heights is never extended.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%equal-heights </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">flex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  flex-wrap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wrap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// This CSS will print because %message-shared is extended.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%message-shared </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#333</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">#ccc</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.message </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%message-shared</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.success </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%message-shared</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.error </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%message-shared</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.warning </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%message-shared</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yellow</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.panel </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  height</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">70px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  background-color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">red</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  border</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2px </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">solid green</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.big-panel </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.panel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  width</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">150px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:`With Media Query`}),n.jsxs(i,{children:[n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%foo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foo&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Wrong</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@media </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // This doesn&#x27;t work. Worse: it crashes.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%foo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Right</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@media </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @at-root </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">without</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">media</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%foo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Right</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%foo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foo&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  &amp;-print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @media </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;foo print&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@media </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">print </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .bar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%foo-print</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`functions`,children:`Functions`}),`
`,n.jsx(t.h3,{id:`color`,children:`Color`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`mix`}),` is better than `,n.jsx(t.code,{children:`lighten`}),`/`,n.jsx(t.code,{children:`darken`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$percentage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mix</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">white</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$percentage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shade</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$percentage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mix</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">black</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$color</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$percentage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`math`,children:`Math`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`round($number)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ceil($number)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`floor($number)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`abs($number)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`max`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`min`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">13.37</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$length</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1em</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.whatever </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  padding-top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">round</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 13em</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`type-and-unit`,children:`Type and Unit`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unit($length)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unitless($length)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`type-of($var)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`is-type-of($var, $type)`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`error`,children:`Error`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`type-of`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`is-type-of`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`unit`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`unitless`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`@warn`}),`/`,n.jsx(t.code,{children:`@error`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`function`,children:`Function`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add-10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type-of</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;number&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @warn </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;\`#{$number}\` is not a number of \`add-10\`.&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`mixin`,children:`Mixin`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@mixin </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">module</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Initialize a validity checker boolean</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  $everything-okay</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Check for argument validity</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type-of</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;string&#x27; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @warn </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&quot;#{$name}&quot; is not a string for &quot;module&quot;.&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    $everything-okay</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // If everything&#x27;s still okay, dump mixin content</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$everything-okay </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`lists-check`,children:`Lists Check`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">length</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">and </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">type-of</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // It is a list of multiple values</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`project-structure`,children:`Project Structure`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://vanseodesign.com/css/sass-directory-structures`,children:`Complete Guide for Sass Directory Structure`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.sitepoint.com/look-different-sass-architectures`,children:`Difference between Sass Directory Architectures`})}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– abstracts</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _variables</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss   </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sass Variables</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _functions</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss   </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sass Functions</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _mixins</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sass Mixins</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _helpers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss     </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Class </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">placeholders helpers</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– vendors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _bootstrap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss   </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Bootstrap</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _jquery</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ui</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss   </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">jQuery </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">UI</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– base</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss       </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">normalize</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _typography</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Typography </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rules</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _buttons</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss     </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Buttons</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _carousel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss    </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Carousel</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _cover</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss       </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Cover</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _dropdown</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss    </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Dropdown</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _navigation</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Navigation</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– layout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _grid</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss        </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Grid </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">system</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _header</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Header</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _footer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Footer</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _sidebar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss     </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sidebar</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _forms</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss       </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Forms</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– pages</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _home</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss        </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Home </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">specific styles</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _contact</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss     </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Contact </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">specific styles</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– themes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _theme</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss       </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Default </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">theme</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   |</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– _admin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss       </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Admin </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">theme</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|   ...                  # </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Etc…</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">– main</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scss             </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">primary </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Sass </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`in `,n.jsx(t.code,{children:`main.scss`}),` file:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`@charset 'utf-8';`})}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`abstracts`})]}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`vendors`})]}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`base`})]}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`layout`})]}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`components`})]}),`
`,n.jsxs(t.li,{children:[`import `,n.jsx(t.code,{children:`themes`}),` (or `,n.jsx(t.code,{children:`pages`}),` when it's not `,n.jsx(t.code,{children:`partial`}),` directory)`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`When working on a very large project with a lot of abstract utilities,
it might be interesting to group them by topic rather than type,
for instance typography (`,n.jsx(t.code,{children:`_typography.scss`}),`), theming (`,n.jsx(t.code,{children:`_theming.scss`}),`), etc.
Each file contains all the related helpers: variables, functions, mixins and placeholders.`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsx(t.h3,{id:`performance`,children:`Performance`}),`
`,n.jsx(t.p,{children:`Mixin better than extend.`}),`
`,n.jsx(t.h3,{id:`children-selector`,children:`Children Selector`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Good</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">inline-block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // … button styles</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Relationship: a %button that is a child of a %modal</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  %modal </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%button</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Bad Style</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.modal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%modal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.button </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    @extend </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">%button</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsx(t.h3,{id:`frameworks`,children:`Frameworks`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://compass-style.org`,children:`Compass`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://www.bourbon.io`,children:`Bourbon`})}),`
`]}),`
`,n.jsx(t.h3,{id:`sprite-builder`,children:`Sprite Builder`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/filamentgroup/grunticon`,children:`GruntIcon`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://grumpicon.com`,children:`GrumpIcon`})}),`
`]}),`
`,n.jsx(t.h3,{id:`grid-system`,children:`Grid System`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://susy.oddbird.net`,children:`Susy`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/at-import/Singularity`,children:`Singularity`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/csswizardry/csswizardry-grids`,children:`CSSWizardry Grids`})}),`
`]}),`
`,n.jsx(t.h3,{id:`media-query`,children:`Media Query`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/sass-mq/sass-mq`,children:`Sass MQ`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://breakpoint-sass.com`,children:`Breakpoint Sass`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/eduardoboucas/include-media`,children:`Include Media`})}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Official documentation for `,n.jsx(t.a,{href:`https://sass-lang.com/documentation/Sass/Script/Functions.html`,children:`built-in functions`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};