import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/font-synthesis-BWfbqXaD.png`,i={title:`Font`,tags:[`Web`,`CSS`,`Typography`,`Font`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## Family [#family]

### Generics [#generics]

- \`serif\`: 衬线字体族.
- \`sans-serif\`: 无衬线字体族.
- \`monospace\`: 等宽字体族.
- \`cursive\`: 手写字体族.
- \`fantasy\`: 奇幻字体族.
- \`emoji\`: 表情字体族.
- \`math\`: 数学表达式字体族.
- \`fangsong\`: 仿宋字体族.
- \`system-ui\`: 系统 UI 字体族.
- \`ui-serif\`: 系统衬线字体.
- \`ui-sans-serif\`: 系统无衬线字体.
- \`ui-monospace\`: 系统等宽字体.
- \`ui-rounded\`: 系统圆形字体.

### English [#english]

- \`Segoe UI\`: Windows 从 Vista 版本开始默认的西文字体族.
- \`Roboto\`: Android 中的一款无衬线字体.
- \`Helvetica\`: macOS 和 iOS 中很常用的一款无衬线字体.
- \`Arial\`: 全平台都支持的一款无衬线字体.

\`\`\`css
body {
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    Helvetica,
    Arial,
    sans-serif;
}
\`\`\`

### Chinese [#chinese]

\`\`\`bash
宋体 SimSun
黑体 SimHei
微软雅黑 Microsoft YaHei
微软正黑体 Microsoft JhengHei
新宋体 NSimSun
新细明体 PMingLiU
细明体 MingLiU
标楷体 DFKai-SB
仿宋 FangSong
楷体 KaiTi
仿宋_GB2312 FangSong_GB2312
楷体_GB2312 KaiTi_GB2312

宋体: SimSun
华文细黑: STHeiti Light [STXihei]
华文黑体: STHeiti
华文楷体: STKaiti
华文宋体: STSong
华文仿宋: STFangsong
儷黑 Pro: LiHei Pro Medium
儷宋 Pro: LiSong Pro Light
標楷體: BiauKai
蘋果儷中黑: Apple LiGothic Medium
蘋果儷細宋: Apple LiSung Light

新細明體: PMingLiU
細明體: MingLiU
標楷體: DFKai-SB
黑体: SimHei
新宋体: NSimSun
仿宋: FangSong
楷体: KaiTi
仿宋_GB2312: FangSong_GB2312
楷体_GB2312: KaiTi_GB2312
微軟正黑體: Microsoft JhengHei
微软雅黑体: Microsoft YaHei

隶书: LiSu
幼圆: YouYuan
华文细黑: STXihei
华文楷体: STKaiti
华文宋体: STSong
华文中宋: STZhongsong
华文仿宋: STFangsong
方正舒体: FZShuTi
方正姚体: FZYaoti
华文彩云: STCaiyun
华文琥珀: STHupo
华文隶书: STLiti
华文行楷: STXingkai
华文新魏: STXinwei
\`\`\`

### Emoji [#emoji]

- \`Apple Color Emoji\`:
  macOS and iOS.
- \`Segoe UI Emoji\`:
  Windows.
- \`Segoe UI Symbol\`:
  Windows 7 新增字体, 是一种 Unicode 编码字体,
  显示的是单色图案, 非彩色图形.
- \`Noto Color Emoji\`:
  谷歌出品的 emoji 字体,
  用于 Android 和 Linux.

\`\`\`css
@font-face {
  font-family: emoji;
  src: local('Apple Color Emoji'), local('Segoe UI Emoji'), local('Segoe UI Symbol'), local('Noto Color Emoji');
  font-display: swap;
  unicode-range: U+1F000-1F644, U+203C-3299;
}

body {
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    emoji,
    Helvetica,
    Arial,
    sans-serif;
}
\`\`\`

### Icon [#icon]

- Complete [guide](https://blog.streamlinehq.com/choosing-the-perfect-icons-for-your-typeface)
  on how to pair icons and typefaces to create consistent visual language
  (including awesome fonts list).

### Math [#math]

- \`Cambria Math\`: Windows 中的数学字体.
- \`Latin Modern Math\`: macOS 中的数学字体.

\`\`\`css
math {
  font-family: 'Cambria Math', 'Latin Modern Math', serif;
}
\`\`\`

### Presets [#presets]

[Font stack](https://github.com/tmcw/systemfontstack):

\`\`\`css
.mi {
  font-family: Arial, 'Microsoft YaHei', '黑体', '宋体', sans-serif;
}

.tao-ux {
  font-family: Helvetica, 'Hiragino Sans GB', 'Microsoft Yahei', '微软雅黑', Arial, sans-serif;
}

.tao {
  font:
    12px/1.5 Tahoma,
    Helvetica,
    Arial,
    '宋体',
    sans-serif;
}

.tao-ued {
  font:
    12px/1 Tahoma,
    Helvetica,
    Arial,
    '\\5b8b\\4f53',
    sans-serif;
}

.one-plus {
  font:
    14px/1.5 'Microsoft YaHei',
    Arial,
    Tahoma,
    '\\5b8b\\4f53',
    sans-serif;
}

.github {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji';
}

.font-sans-serif {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Avenir Next', Avenir, 'Segoe UI', 'Helvetica Neue', Helvetica, Cantarell,
    Ubuntu, Roboto, Noto, Arial, sans-serif;
}

.font-serif {
  font-family:
    Georgia, Cambria, 'Iowan Old Style', 'Apple Garamond', Baskerville, 'Times New Roman', 'Droid Serif', Times,
    'Source Serif Pro', serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
}

.font-mono {
  font-family: Menlo, Consolas, Monaco, 'Liberation Mono', 'Lucida Console', 'Courier New', monospace;
}
\`\`\`

## Size [#size]

- \`ch\`: calculate by \`0\` width.
- \`ex\`: calculate by \`x\` width.
- \`em\`:
  - Calculate by original \`font-size\` (\`inherit\` size or current size).
  - 当用 \`em\` 指定多重嵌套的元素的字号时, 会产生不断放大/缩小的结果,
    故一般避免在 \`font-size\` 上使用 \`em\`.
  - 在 \`margin\`/\`padding\`/\`border\` 上使用 \`em\` 时,
    可使得布局随 \`font-size\` 大小改变而改变.
- \`rem\`: calculate by root \`font-size\`.
- \`<percentage>\`: calculate by parent \`font-size\`.

\`\`\`css
html {
  /* 浏览器默认size为16px, 此时将html-size自动计算为10px */
  font-size: 62.5%;
}

small {
  /* 11px */
  font-size: 1.1rem;
}

strong {
  /* 18px */
  font-size: 1.8rem;
}
\`\`\`

## Size Adjust [#size-adjust]

[\`font-size-adjust\`](https://developer.mozilla.org/docs/Web/CSS/font-size-adjust):

- 使字体保持大小, 不随字体类型改变而改变.
- 不同字体有不同的值 (\`x-height\`/字体尺寸).

## Stretch [#stretch]

[\`font-stretch\`](https://developer.mozilla.org/docs/Web/CSS/font-stretch#examples),
selects a normal, condensed, or expanded face from a font:

- \`normal\`.
- \`ultra-condensed | extra-condensed | condensed | semi-condensed\`.
- \`semi-expanded | expanded | extra-expanded | ultra-expanded\`.
- \`<percentage>\`.

| Keyword         | Percentage |
| --------------- | ---------- |
| ultra-condensed | 50%        |
| extra-condensed | 62.5%      |
| condensed       | 75%        |
| semi-condensed  | 87.5%      |
| normal          | 100%       |
| semi-expanded   | 112.5%     |
| expanded        | 125%       |
| extra-expanded  | 150%       |
| ultra-expanded  | 200%       |

## Kerning [#kerning]

[\`font-kerning\`](https://developer.mozilla.org/docs/Web/CSS/font-kerning),
字距调整:

- \`auto\`.
- \`normal\`: enable kerning.
- \`none\`: disable kerning.

## Style [#style]

[\`font-style\`](https://developer.mozilla.org/docs/Web/CSS/font-style):

- \`normal\`.
- \`italic\`.
- \`oblique\`.
- \`oblique <angle>\`.

## Synthesis [#synthesis]

[\`font-synthesis\`](https://developer.mozilla.org/docs/Web/CSS/font-synthesis):

- Controls which **missing** typefaces, bold, italic, or small-caps
  may be synthesized by the browser.
- Initial value: \`weight style\`.
- Formal syntax: \`none | [ weight || style || small-caps ]\`.

\`\`\`html
<em class="syn">Synthesize me! 站直。</em>
<br />
<em class="no-syn">Don't synthesize me! 站直。</em>

<style>
  em {
    font-weight: bold;
  }

  .syn {
    font-synthesis: style weight small-caps;
  }

  .no-syn {
    font-synthesis: none;
  }
</style>
\`\`\`

![Font Synthesis](<`,r.src??r,`> "Font Synthesis")

## Variant [#variant]

[\`font-variant\`](https://developer.mozilla.org/docs/Web/CSS/font-variant):

- \`normal\`.
- \`none\`.
- [\`font-variant-caps\`](https://developer.mozilla.org/docs/Web/CSS/font-variant-caps):
  - \`small-caps\`: 小体型大写字母.
  - \`all-small-caps\`.
  - \`petite-caps\`: 特小型大写字母.
  - \`all-petite-caps\`.
  - \`unicase\`: 混合模式, 可以有小体型大写字母, 大写字母, 大体型小写字母.
  - \`titling-caps\`: 标题大写字母.
- [\`font-variant-east-asian\`](https://developer.mozilla.org/docs/Web/CSS/font-variant-east-asian):
  - \`ruby\`: 日文上标假名.
  - \`jis78\`/\`jis83\`/\`jis90\`/\`jis04\`: 使用对应年份的日语字符集.
  - \`simplified\`: 简体字形.
  - \`traditional\`: 繁体字形.
  - \`proportional-width\`: 不等宽字形.
  - \`full-width\`: 等宽字形.
- [\`font-variant-ligatures\`](https://developer.mozilla.org/docs/Web/CSS/font-variant-ligatures):
  - \`common-ligatures\`: 使用连字效果.
  - \`discretionary-ligatures\`: 使用特殊连字效果, 设计师设计具体效果表现.
  - \`historical-ligatures\`: 使用古代连字效果.
  - \`contextual-ligatures\`: 使用上下文连字效果, 前后字母影响具体效果表现.
- [\`font-variant-numeric\`](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric):
  - \`ordinal\`: 强制使用序数标记特殊的标志符号, e.g. \`1st\`, \`2nd\`, \`3rd\`, \`4th\`.
  - \`slashed-zero\`: 强制使用带斜线的 \`0\`.
  - \`lining-nums\`: 沿基线对齐.
  - \`oldstyle-nums\`: 传统对齐方式.
  - \`proportional-nums\`: 不等宽数字.
  - \`tabular-nums\`: 等宽数字.
  - \`diagonal-fractions\`: 斜线分隔分子母
  - \`stacked-fractions\`: 水平线分隔分子母.

## Display [#display]

The font display timeline:

- block period: font face is not loaded,
  render an **invisible** fallback font face
  (use normally when loaded in this period)
- swap period: font face is not loaded,
  render a fallback font face
  (use normally when loaded in this period)
- failure period: the user agent treats it as a failed load
  causing normal font fallback

[\`font-display\`](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display)
decides how a font face is displayed based on
whether and when it is [downloaded and ready to use](https://github.com/bramstein/fontfaceobserver):

- \`auto\`: font display strategy defined by the user agent.
- \`block\`: a short block period and an infinite swap period.
- \`swap\`: an extremely small block period and an infinite swap period.
- \`fallback\`: an extremely small block period and a short swap period.
- \`optional\`: an extremely small block period and no swap period.

\`\`\`css
@font-face {
  font-family: ExampleFont;
  font-style: normal;
  font-weight: 400;
  src:
    url('/path/to/fonts/exampleFont.woff') format('woff'),
    url('/path/to/fonts/exampleFont.eot') format('eot');
  font-display: fallback;
}
\`\`\`

## Typeface [#typeface]

\`@font-face\` 使用户使用自定义字体:

\`\`\`css
@font-face {
  font-family: mySpecialFont;
  font-style: normal;
  font-weight: 400;
  src: url('./Colleen.ttf');
  font-display: swap;
}

.selector {
  font-family: mySpecialFont, sans-serif;
}
\`\`\`

### Format [#format]

\`\`\`css
@font-face {
  font-family: 'Open Sans Regular';
  font-style: normal;
  font-weight: 400;
  src:
    local('Open Sans Regular'),
    local('OpenSans-Regular'),
    url('open-sans/OpenSans-Regular-Cyrillic.woff2') format('woff2'),
    url('open-sans/OpenSans-Regular-Cyrillic.woff') format('woff'),
    url('open-sans/OpenSans-Regular-Cyrillic.eot') format('embedded-opentype'),
    url('open-sans/OpenSans-Regular-Cyrillic.ttf') format('truetype');
  font-display: swap;
  unicode-range: U+0400-045F, U+0490-0491, U+04B0-04B1;
}
\`\`\`

### Styles [#styles]

\`\`\`css
@font-face {
  font-family: myFont;
  font-weight: 400;
  src: local('Font 40S');
}

@font-face {
  font-family: myFont;
  font-weight: 500;
  src: local('Font 50S');
}

@font-face {
  font-family: myFont;
  font-weight: 600;
  src: local('Font 60S');
}

@font-face {
  font-family: myFont;
  font-style: italic;
  src: local('Font Italic');
}

.text-normal,
.text-medium,
.text-semibold,
.text-italic {
  font-family: myFont, sans-serif;
}

.text-normal {
  font-weight: 400;
}

.text-medium {
  font-weight: 500;
}

.text-semibold {
  font-weight: 600;
}

.text-italic {
  font-style: italic;
}
\`\`\`

## Performance [#performance]

[Reduce web font size](https://web.dev/reduce-webfont-size):

- Compress fonts: better formats (e.g. \`woff2\`/\`woff\`).
- Subset fonts: \`unicode-range\`.
- Local fonts: \`local()\`.

\`\`\`css
@font-face {
  /* Single value */
  unicode-range: U+0026;
}

@font-face {
  /* Range */
  unicode-range: U+0000-007F;
}

@font-face {
  /* Wildcard Range */
  unicode-range: U+002?;
}

@font-face {
  /* Multiple Values */
  unicode-range: U+0000-007F, U+0100, U+02??;
}
\`\`\`
`]}):null}var o=e=>[{content:`Family`,id:`family`},{content:`Generics`,id:`generics`},{content:"`serif`: 衬线字体族."},{content:"`sans-serif`: 无衬线字体族."},{content:"`monospace`: 等宽字体族."},{content:"`cursive`: 手写字体族."},{content:"`fantasy`: 奇幻字体族."},{content:"`emoji`: 表情字体族."},{content:"`math`: 数学表达式字体族."},{content:"`fangsong`: 仿宋字体族."},{content:"`system-ui`: 系统 UI 字体族."},{content:"`ui-serif`: 系统衬线字体."},{content:"`ui-sans-serif`: 系统无衬线字体."},{content:"`ui-monospace`: 系统等宽字体."},{content:"`ui-rounded`: 系统圆形字体."},{content:`English`,id:`english`},{content:"`Segoe UI`: Windows 从 Vista 版本开始默认的西文字体族."},{content:"`Roboto`: Android 中的一款无衬线字体."},{content:"`Helvetica`: macOS 和 iOS 中很常用的一款无衬线字体."},{content:"`Arial`: 全平台都支持的一款无衬线字体."},{content:`Chinese`,id:`chinese`},{content:`Emoji`,id:`emoji`},{content:"`Apple Color Emoji`:\nmacOS and iOS."},{content:"`Segoe UI Emoji`:\nWindows."},{content:`\`Segoe UI Symbol\`:
Windows 7 新增字体, 是一种 Unicode 编码字体,
显示的是单色图案, 非彩色图形.`},{content:`\`Noto Color Emoji\`:
谷歌出品的 emoji 字体,
用于 Android 和 Linux.`},{content:`Icon`,id:`icon`},{content:`Complete guide
on how to pair icons and typefaces to create consistent visual language
(including awesome fonts list).`},{content:`Math`,id:`math`},{content:"`Cambria Math`: Windows 中的数学字体."},{content:"`Latin Modern Math`: macOS 中的数学字体."},{content:`Presets`,id:`presets`},{content:`Font stack:`},{content:`Size`,id:`size`},{content:"`ch`: calculate by `0` width."},{content:"`ex`: calculate by `x` width."},{content:"`em`:"},{content:"Calculate by original `font-size` (`inherit` size or current size)."},{content:"当用 `em` 指定多重嵌套的元素的字号时, 会产生不断放大/缩小的结果,\n故一般避免在 `font-size` 上使用 `em`."},{content:"在 `margin`/`padding`/`border` 上使用 `em` 时,\n可使得布局随 `font-size` 大小改变而改变."},{content:"`rem`: calculate by root `font-size`."},{content:"`<percentage>`: calculate by parent `font-size`."},{content:`Size Adjust`,id:`size-adjust`},{content:"`font-size-adjust`:"},{content:`使字体保持大小, 不随字体类型改变而改变.`},{content:"不同字体有不同的值 (`x-height`/字体尺寸)."},{content:`Stretch`,id:`stretch`},{content:"`font-stretch`,\nselects a normal, condensed, or expanded face from a font:"},{content:"`normal`."},{content:"`ultra-condensed | extra-condensed | condensed | semi-condensed`."},{content:"`semi-expanded | expanded | extra-expanded | ultra-expanded`."},{content:"`<percentage>`."},{content:`| Keyword         | Percentage |
| --------------- | ---------- |
| ultra-condensed | 50%        |`,table:`table-0`},{content:`| Keyword         | Percentage |
| --------------- | ---------- |
| extra-condensed | 62.5%      |`,table:`table-0`},{content:`| Keyword   | Percentage |
| --------- | ---------- |
| condensed | 75%        |`,table:`table-0`},{content:`| Keyword        | Percentage |
| -------------- | ---------- |
| semi-condensed | 87.5%      |`,table:`table-0`},{content:`| Keyword | Percentage |
| ------- | ---------- |
| normal  | 100%       |`,table:`table-0`},{content:`| Keyword       | Percentage |
| ------------- | ---------- |
| semi-expanded | 112.5%     |`,table:`table-0`},{content:`| Keyword  | Percentage |
| -------- | ---------- |
| expanded | 125%       |`,table:`table-0`},{content:`| Keyword        | Percentage |
| -------------- | ---------- |
| extra-expanded | 150%       |`,table:`table-0`},{content:`| Keyword        | Percentage |
| -------------- | ---------- |
| ultra-expanded | 200%       |`,table:`table-0`},{content:`Kerning`,id:`kerning`},{content:"`font-kerning`,\n字距调整:"},{content:"`auto`."},{content:"`normal`: enable kerning."},{content:"`none`: disable kerning."},{content:`Style`,id:`style`},{content:"`font-style`:"},{content:"`normal`."},{content:"`italic`."},{content:"`oblique`."},{content:"`oblique <angle>`."},{content:`Synthesis`,id:`synthesis`},{content:"`font-synthesis`:"},{content:`Controls which **missing** typefaces, bold, italic, or small-caps
may be synthesized by the browser.`},{content:"Initial value: `weight style`."},{content:"Formal syntax: `none | [ weight || style || small-caps ]`."},{content:`Variant`,id:`variant`},{content:"`font-variant`:"},{content:"`normal`."},{content:"`none`."},{content:"`font-variant-caps`:"},{content:"`small-caps`: 小体型大写字母."},{content:"`all-small-caps`."},{content:"`petite-caps`: 特小型大写字母."},{content:"`all-petite-caps`."},{content:"`unicase`: 混合模式, 可以有小体型大写字母, 大写字母, 大体型小写字母."},{content:"`titling-caps`: 标题大写字母."},{content:"`font-variant-east-asian`:"},{content:"`ruby`: 日文上标假名."},{content:"`jis78`/`jis83`/`jis90`/`jis04`: 使用对应年份的日语字符集."},{content:"`simplified`: 简体字形."},{content:"`traditional`: 繁体字形."},{content:"`proportional-width`: 不等宽字形."},{content:"`full-width`: 等宽字形."},{content:"`font-variant-ligatures`:"},{content:"`common-ligatures`: 使用连字效果."},{content:"`discretionary-ligatures`: 使用特殊连字效果, 设计师设计具体效果表现."},{content:"`historical-ligatures`: 使用古代连字效果."},{content:"`contextual-ligatures`: 使用上下文连字效果, 前后字母影响具体效果表现."},{content:"`font-variant-numeric`:"},{content:"`ordinal`: 强制使用序数标记特殊的标志符号, e.g. `1st`, `2nd`, `3rd`, `4th`."},{content:"`slashed-zero`: 强制使用带斜线的 `0`."},{content:"`lining-nums`: 沿基线对齐."},{content:"`oldstyle-nums`: 传统对齐方式."},{content:"`proportional-nums`: 不等宽数字."},{content:"`tabular-nums`: 等宽数字."},{content:"`diagonal-fractions`: 斜线分隔分子母"},{content:"`stacked-fractions`: 水平线分隔分子母."},{content:`Display`,id:`display`},{content:`The font display timeline:`},{content:`block period: font face is not loaded,
render an **invisible** fallback font face
(use normally when loaded in this period)`},{content:`swap period: font face is not loaded,
render a fallback font face
(use normally when loaded in this period)`},{content:`failure period: the user agent treats it as a failed load
causing normal font fallback`},{content:`\`font-display\`
decides how a font face is displayed based on
whether and when it is downloaded and ready to use:`},{content:"`auto`: font display strategy defined by the user agent."},{content:"`block`: a short block period and an infinite swap period."},{content:"`swap`: an extremely small block period and an infinite swap period."},{content:"`fallback`: an extremely small block period and a short swap period."},{content:"`optional`: an extremely small block period and no swap period."},{content:`Typeface`,id:`typeface`},{content:"`@font-face` 使用户使用自定义字体:"},{content:`Format`,id:`format`},{content:`Styles`,id:`styles`},{content:`Performance`,id:`performance`},{content:`Reduce web font size:`},{content:"Compress fonts: better formats (e.g. `woff2`/`woff`)."},{content:"Subset fonts: `unicode-range`."},{content:"Local fonts: `local()`."}],s=e=>[{depth:2,url:`#family`,title:n.jsx(n.Fragment,{children:`Family`})},{depth:3,url:`#generics`,title:n.jsx(n.Fragment,{children:`Generics`})},{depth:3,url:`#english`,title:n.jsx(n.Fragment,{children:`English`})},{depth:3,url:`#chinese`,title:n.jsx(n.Fragment,{children:`Chinese`})},{depth:3,url:`#emoji`,title:n.jsx(n.Fragment,{children:`Emoji`})},{depth:3,url:`#icon`,title:n.jsx(n.Fragment,{children:`Icon`})},{depth:3,url:`#math`,title:n.jsx(n.Fragment,{children:`Math`})},{depth:3,url:`#presets`,title:n.jsx(n.Fragment,{children:`Presets`})},{depth:2,url:`#size`,title:n.jsx(n.Fragment,{children:`Size`})},{depth:2,url:`#size-adjust`,title:n.jsx(n.Fragment,{children:`Size Adjust`})},{depth:2,url:`#stretch`,title:n.jsx(n.Fragment,{children:`Stretch`})},{depth:2,url:`#kerning`,title:n.jsx(n.Fragment,{children:`Kerning`})},{depth:2,url:`#style`,title:n.jsx(n.Fragment,{children:`Style`})},{depth:2,url:`#synthesis`,title:n.jsx(n.Fragment,{children:`Synthesis`})},{depth:2,url:`#variant`,title:n.jsx(n.Fragment,{children:`Variant`})},{depth:2,url:`#display`,title:n.jsx(n.Fragment,{children:`Display`})},{depth:2,url:`#typeface`,title:n.jsx(n.Fragment,{children:`Typeface`})},{depth:3,url:`#format`,title:n.jsx(n.Fragment,{children:`Format`})},{depth:3,url:`#styles`,title:n.jsx(n.Fragment,{children:`Styles`})},{depth:2,url:`#performance`,title:n.jsx(n.Fragment,{children:`Performance`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`family`,children:`Family`}),`
`,n.jsx(t.h3,{id:`generics`,children:`Generics`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`serif`}),`: 衬线字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`sans-serif`}),`: 无衬线字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`monospace`}),`: 等宽字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cursive`}),`: 手写字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fantasy`}),`: 奇幻字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`emoji`}),`: 表情字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`math`}),`: 数学表达式字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fangsong`}),`: 仿宋字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`system-ui`}),`: 系统 UI 字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ui-serif`}),`: 系统衬线字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ui-sans-serif`}),`: 系统无衬线字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ui-monospace`}),`: 系统等宽字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ui-rounded`}),`: 系统圆形字体.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`english`,children:`English`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Segoe UI`}),`: Windows 从 Vista 版本开始默认的西文字体族.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Roboto`}),`: Android 中的一款无衬线字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Helvetica`}),`: macOS 和 iOS 中很常用的一款无衬线字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Arial`}),`: 全平台都支持的一款无衬线字体.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    system-ui</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    -apple-system</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;Segoe UI&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Roboto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`chinese`,children:`Chinese`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">宋体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SimSun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">黑体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SimHei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">微软雅黑 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Microsoft YaHei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">微软正黑体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Microsoft JhengHei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">新宋体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NSimSun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">新细明体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PMingLiU</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">细明体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MingLiU</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">标楷体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DFKai-SB</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">仿宋 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FangSong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">楷体 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">KaiTi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">仿宋_GB2312 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FangSong_GB2312</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">楷体_GB2312 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">KaiTi_GB2312</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">宋体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SimSun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文细黑</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STHeiti Light </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STXihei</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文黑体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STHeiti</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文楷体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STKaiti</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文宋体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STSong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文仿宋</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STFangsong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">儷黑 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Pro</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LiHei Pro Medium</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">儷宋 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Pro</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LiSong Pro Light</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">標楷體</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">BiauKai</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">蘋果儷中黑</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Apple LiGothic Medium</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">蘋果儷細宋</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Apple LiSung Light</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">新細明體</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PMingLiU</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">細明體</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MingLiU</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">標楷體</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DFKai-SB</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">黑体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">SimHei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">新宋体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NSimSun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">仿宋</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FangSong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">楷体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">KaiTi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">仿宋_GB2312</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FangSong_GB2312</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">楷体_GB2312</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">KaiTi_GB2312</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">微軟正黑體</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Microsoft JhengHei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">微软雅黑体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Microsoft YaHei</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">隶书</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LiSu</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">幼圆</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">YouYuan</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文细黑</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STXihei</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文楷体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STKaiti</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文宋体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STSong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文中宋</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STZhongsong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文仿宋</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STFangsong</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">方正舒体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FZShuTi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">方正姚体</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FZYaoti</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文彩云</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STCaiyun</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文琥珀</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STHupo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文隶书</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STLiti</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文行楷</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STXingkai</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">华文新魏</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">STXinwei</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`emoji`,children:`Emoji`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Apple Color Emoji`}),`:
macOS and iOS.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Segoe UI Emoji`}),`:
Windows.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Segoe UI Symbol`}),`:
Windows 7 新增字体, 是一种 Unicode 编码字体,
显示的是单色图案, 非彩色图形.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Noto Color Emoji`}),`:
谷歌出品的 emoji 字体,
用于 Android 和 Linux.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">emoji</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Apple Color Emoji&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI Emoji&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI Symbol&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Noto Color Emoji&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">swap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+1F000-1F644</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+203C-3299</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    system-ui</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    -apple-system</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;Segoe UI&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Roboto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    emoji</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`icon`,children:`Icon`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Complete `,n.jsx(t.a,{href:`https://blog.streamlinehq.com/choosing-the-perfect-icons-for-your-typeface`,children:`guide`}),`
on how to pair icons and typefaces to create consistent visual language
(including awesome fonts list).`]}),`
`]}),`
`,n.jsx(t.h3,{id:`math`,children:`Math`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Cambria Math`}),`: Windows 中的数学字体.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Latin Modern Math`}),`: macOS 中的数学字体.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">math </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Cambria Math&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Latin Modern Math&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`presets`,children:`Presets`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/tmcw/systemfontstack`,children:`Font stack`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.mi </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Microsoft YaHei&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;黑体&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;宋体&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.tao-ux </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Hiragino Sans GB&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Microsoft Yahei&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;微软雅黑&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.tao </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    12px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Tahoma</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;宋体&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.tao-ued </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    12px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Tahoma</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\5b8b\\4f53</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.one-plus </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    14px</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.5 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Microsoft YaHei&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Tahoma</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\5b8b\\4f53</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.github </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    -apple-system</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">BlinkMacSystemFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Apple Color Emoji&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI Emoji&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.font-sans-serif </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    -apple-system</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">BlinkMacSystemFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Avenir Next&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Avenir</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Helvetica Neue&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Helvetica</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Cantarell</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Ubuntu</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Roboto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Noto</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Arial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.font-serif </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    Georgia</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Cambria</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Iowan Old Style&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Apple Garamond&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Baskerville</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Times New Roman&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Droid Serif&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Times</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;Source Serif Pro&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Apple Color Emoji&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI Emoji&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Segoe UI Symbol&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.font-mono </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Menlo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Consolas</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Monaco</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Liberation Mono&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Lucida Console&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Courier New&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">monospace</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`size`,children:`Size`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ch`}),`: calculate by `,n.jsx(t.code,{children:`0`}),` width.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ex`}),`: calculate by `,n.jsx(t.code,{children:`x`}),` width.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`em`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Calculate by original `,n.jsx(t.code,{children:`font-size`}),` (`,n.jsx(t.code,{children:`inherit`}),` size or current size).`]}),`
`,n.jsxs(t.li,{children:[`当用 `,n.jsx(t.code,{children:`em`}),` 指定多重嵌套的元素的字号时, 会产生不断放大/缩小的结果,
故一般避免在 `,n.jsx(t.code,{children:`font-size`}),` 上使用 `,n.jsx(t.code,{children:`em`}),`.`]}),`
`,n.jsxs(t.li,{children:[`在 `,n.jsx(t.code,{children:`margin`}),`/`,n.jsx(t.code,{children:`padding`}),`/`,n.jsx(t.code,{children:`border`}),` 上使用 `,n.jsx(t.code,{children:`em`}),` 时,
可使得布局随 `,n.jsx(t.code,{children:`font-size`}),` 大小改变而改变.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`rem`}),`: calculate by root `,n.jsx(t.code,{children:`font-size`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<percentage>`}),`: calculate by parent `,n.jsx(t.code,{children:`font-size`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">html </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 浏览器默认size为16px, 此时将html-size自动计算为10px */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">62.5%</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">small </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 11px */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.1rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">strong </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* 18px */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.8rem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`size-adjust`,children:`Size Adjust`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-size-adjust`,children:n.jsx(t.code,{children:`font-size-adjust`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使字体保持大小, 不随字体类型改变而改变.`}),`
`,n.jsxs(t.li,{children:[`不同字体有不同的值 (`,n.jsx(t.code,{children:`x-height`}),`/字体尺寸).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`stretch`,children:`Stretch`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-stretch#examples`,children:n.jsx(t.code,{children:`font-stretch`})}),`,
selects a normal, condensed, or expanded face from a font:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ultra-condensed | extra-condensed | condensed | semi-condensed`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`semi-expanded | expanded | extra-expanded | ultra-expanded`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<percentage>`}),`.`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Keyword`}),n.jsx(t.th,{children:`Percentage`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`ultra-condensed`}),n.jsx(t.td,{children:`50%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`extra-condensed`}),n.jsx(t.td,{children:`62.5%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`condensed`}),n.jsx(t.td,{children:`75%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`semi-condensed`}),n.jsx(t.td,{children:`87.5%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`normal`}),n.jsx(t.td,{children:`100%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`semi-expanded`}),n.jsx(t.td,{children:`112.5%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`expanded`}),n.jsx(t.td,{children:`125%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`extra-expanded`}),n.jsx(t.td,{children:`150%`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`ultra-expanded`}),n.jsx(t.td,{children:`200%`})]})]})]}),`
`,n.jsx(t.h2,{id:`kerning`,children:`Kerning`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-kerning`,children:n.jsx(t.code,{children:`font-kerning`})}),`,
字距调整:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`: enable kerning.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`none`}),`: disable kerning.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`style`,children:`Style`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-style`,children:n.jsx(t.code,{children:`font-style`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`italic`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`oblique`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`oblique <angle>`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`synthesis`,children:`Synthesis`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-synthesis`,children:n.jsx(t.code,{children:`font-synthesis`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Controls which `,n.jsx(t.strong,{children:`missing`}),` typefaces, bold, italic, or small-caps
may be synthesized by the browser.`]}),`
`,n.jsxs(t.li,{children:[`Initial value: `,n.jsx(t.code,{children:`weight style`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Formal syntax: `,n.jsx(t.code,{children:`none | [ weight || style || small-caps ]`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">em </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;syn&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Synthesize me! 站直。</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">em</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">br </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">em </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">class</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;no-syn&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Don&#x27;t synthesize me! 站直。</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">em</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">  em </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bold</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .syn </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-synthesis</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">style weight small-caps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  .no-syn </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    font-synthesis</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">none</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">style</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Font Synthesis`,src:r,title:`Font Synthesis`})}),`
`,n.jsx(t.h2,{id:`variant`,children:`Variant`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant`,children:n.jsx(t.code,{children:`font-variant`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`normal`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`none`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant-caps`,children:n.jsx(t.code,{children:`font-variant-caps`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`small-caps`}),`: 小体型大写字母.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`all-small-caps`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`petite-caps`}),`: 特小型大写字母.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`all-petite-caps`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unicase`}),`: 混合模式, 可以有小体型大写字母, 大写字母, 大体型小写字母.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`titling-caps`}),`: 标题大写字母.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant-east-asian`,children:n.jsx(t.code,{children:`font-variant-east-asian`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ruby`}),`: 日文上标假名.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`jis78`}),`/`,n.jsx(t.code,{children:`jis83`}),`/`,n.jsx(t.code,{children:`jis90`}),`/`,n.jsx(t.code,{children:`jis04`}),`: 使用对应年份的日语字符集.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`simplified`}),`: 简体字形.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`traditional`}),`: 繁体字形.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`proportional-width`}),`: 不等宽字形.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`full-width`}),`: 等宽字形.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant-ligatures`,children:n.jsx(t.code,{children:`font-variant-ligatures`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`common-ligatures`}),`: 使用连字效果.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`discretionary-ligatures`}),`: 使用特殊连字效果, 设计师设计具体效果表现.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`historical-ligatures`}),`: 使用古代连字效果.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`contextual-ligatures`}),`: 使用上下文连字效果, 前后字母影响具体效果表现.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric`,children:n.jsx(t.code,{children:`font-variant-numeric`})}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ordinal`}),`: 强制使用序数标记特殊的标志符号, e.g. `,n.jsx(t.code,{children:`1st`}),`, `,n.jsx(t.code,{children:`2nd`}),`, `,n.jsx(t.code,{children:`3rd`}),`, `,n.jsx(t.code,{children:`4th`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`slashed-zero`}),`: 强制使用带斜线的 `,n.jsx(t.code,{children:`0`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`lining-nums`}),`: 沿基线对齐.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`oldstyle-nums`}),`: 传统对齐方式.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`proportional-nums`}),`: 不等宽数字.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`tabular-nums`}),`: 等宽数字.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`diagonal-fractions`}),`: 斜线分隔分子母`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`stacked-fractions`}),`: 水平线分隔分子母.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`display`,children:`Display`}),`
`,n.jsx(t.p,{children:`The font display timeline:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`block period: font face is not loaded,
render an `,n.jsx(t.strong,{children:`invisible`}),` fallback font face
(use normally when loaded in this period)`]}),`
`,n.jsx(t.li,{children:`swap period: font face is not loaded,
render a fallback font face
(use normally when loaded in this period)`}),`
`,n.jsx(t.li,{children:`failure period: the user agent treats it as a failed load
causing normal font fallback`}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display`,children:n.jsx(t.code,{children:`font-display`})}),`
decides how a font face is displayed based on
whether and when it is `,n.jsx(t.a,{href:`https://github.com/bramstein/fontfaceobserver`,children:`downloaded and ready to use`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`auto`}),`: font display strategy defined by the user agent.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`block`}),`: a short block period and an infinite swap period.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`swap`}),`: an extremely small block period and an infinite swap period.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fallback`}),`: an extremely small block period and a short swap period.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`optional`}),`: an extremely small block period and no swap period.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ExampleFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">normal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/path/to/fonts/exampleFont.woff&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;woff&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/path/to/fonts/exampleFont.eot&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;eot&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">fallback</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`typeface`,children:`Typeface`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`@font-face`}),` 使用户使用自定义字体:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mySpecialFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">normal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./Colleen.ttf&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">swap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.selector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mySpecialFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`format`,children:`Format`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Open Sans Regular&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">normal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Open Sans Regular&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;OpenSans-Regular&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;open-sans/OpenSans-Regular-Cyrillic.woff2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;woff2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;open-sans/OpenSans-Regular-Cyrillic.woff&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;woff&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;open-sans/OpenSans-Regular-Cyrillic.eot&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;embedded-opentype&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    url</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;open-sans/OpenSans-Regular-Cyrillic.ttf&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;truetype&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-display</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">swap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0400-045F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0490-0491</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+04B0-04B1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`styles`,children:`Styles`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">myFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Font 40S&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">myFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">500</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Font 50S&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">myFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">600</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Font 60S&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">myFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">italic</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">local</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Font Italic&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-normal</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-medium</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-semibold</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-italic </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-family</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">myFont</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sans-serif</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-normal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">400</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-medium </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">500</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-semibold </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-weight</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">600</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">.text-italic </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  font-style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">italic</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`performance`,children:`Performance`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://web.dev/reduce-webfont-size`,children:`Reduce web font size`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Compress fonts: better formats (e.g. `,n.jsx(t.code,{children:`woff2`}),`/`,n.jsx(t.code,{children:`woff`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Subset fonts: `,n.jsx(t.code,{children:`unicode-range`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Local fonts: `,n.jsx(t.code,{children:`local()`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Single value */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0026</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Range */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0000-007F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Wildcard Range */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+002</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@font-face </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  /* Multiple Values */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  unicode-range</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0000-007F</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+0100</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">U</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">+02</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">??</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};