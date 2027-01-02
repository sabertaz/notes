import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Regular Expression`,tags:[`Web`,`JavaScript`,`ECMAScript`,`RegExp`]};function i(e){return t()?`\`\`\`ts
const re = /pattern/gi
\`\`\`

## Flags [#flags]

[Flags](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions#advanced_searching_with_flags):

- \`g\` (global): 全局匹配.
- \`i\` (ignoreCase): 大小写不敏感匹配.
- \`m\` (multiline): 多行匹配.
- \`y\` (sticky): 粘附模式, 修饰符号隐含了头部匹配的标志.
- \`u\` (unicode): Unicode 模式.
- \`s\` (dotAll): Allows \`.\` to match \`newline\` characters.

\`\`\`ts
function codePointLength(text) {
  const result = text.match(/[\\s\\S]/gu)
  return result ? result.length : 0
}

const s = '𠮷𠮷'
const length = s.length // 4
codePointLength(s) // 2
\`\`\`

## Character Classes [#character-classes]

[Character classes](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Character_Classes):

| Characters            | Meaning               |
| :-------------------- | :-------------------- |
| \`.\`                   | \`[^\\n\\r\\u2020\\u2029]\` |
| \`\\d\`                  | \`[0-9]\`               |
| \`\\D\`                  | \`[^0-9]\`              |
| \`\\w\`                  | \`[0-9a-zA-Z_]\`        |
| \`\\W\`                  | \`[^0-9a-zA-Z_]\`       |
| \`\\s\`                  | \`[\\r\\n\\f\\t\\v]\`        |
| \`\\S\`                  | \`[^\\r\\n\\f\\t\\v]\`       |
| \`\\b\`                  | start/end of word     |
| \`\\B\`                  | not start/end of word |
| \`\\p{UnicodeProperty}\` | match unicode         |
| \`\\P{UnicodeProperty}\` | not match unicode     |
| \`^\`                   | start of string       |
| \`$\`                   | end of string         |

## Quantifiers [#quantifiers]

[Quantifiers](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Quantifiers):

| Quantifiers | Repeat Times |
| :---------- | :----------- |
| \`*\`         | 0+           |
| \`+\`         | 1+           |
| \`?\`         | 0 ~ 1        |
| \`{n}\`       | n            |
| \`{n,}\`      | n+           |
| \`{n,m}\`     | n ~ m        |

| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| :--------------- | :------------------------------------- |
| \`*?\`             | 0+                                     |
| \`+?\`             | 1+                                     |
| \`??\`             | 0 ~ 1                                  |
| \`{n,}?\`          | n+                                     |
| \`{n,m}?\`         | n ~ m                                  |

## Group and Ranges [#group-and-ranges]

- [Groups](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Groups_and_Ranges).
- 零宽断言: lookahead [assertion](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Assertions).

| 分类     | 代码/语法      | 说明                                            |
| :------- | :------------- | :---------------------------------------------- |
| 捕获     | \`(exp)\`        | 匹配 exp,并捕获文本到自动命名的组里             |
|          | \`(?<name>exp)\` | 匹配 exp,并捕获文本到名称为 name 的组里         |
|          | \`(?:exp)\`      | 匹配 exp,不捕获匹配的文本, 也不给此分组分配组号 |
| 零宽断言 | \`(?<=exp)\`     | 匹配左侧是 exp 的位置                           |
|          | \`(?<!exp)\`     | 匹配左侧不是 exp 的位置                         |
|          | \`(?=exp)\`      | 匹配右侧是 exp 的位置                           |
|          | \`(?!exp)\`      | 匹配右侧不是 exp 的位置                         |
| 注释     | \`(?#comment)\`  | 用于提供注释让人阅读                            |

- \`(?<=\\d)th\` -> \`9th\`.
- \`(?<!\\d)th\` -> \`health\`.
- \`six(?=\\d)\` -> \`six6\`.
- \`hi(?!\\d)\` -> \`high\`.

\`\`\`ts
const string = 'Favorite GitHub Repos: tc39/ecma262 v8/v8.dev'
const regex = /\\b(?<owner>[a-z0-9]+)\\/(?<repo>[a-z0-9.]+)\\b/g

for (const match of string.matchAll(regex)) {
  console.log(\`\${match[0]} at \${match.index} with '\${match.input}'\`)
  console.log(\`owner: \${match.groups.owner}\`)
  console.log(\`repo: \${match.groups.repo}\`)
}
\`\`\`

## Back Reference [#back-reference]

- \`$1 $2 $3\`: 第 n 个子表达式匹配的结果字符.
- 位置编号 (左括号的顺序): \`\\1 \\2 \\3\`: 第 n 个子表达式匹配的结果字符.
- Named capture group back reference: \`\\k<Name>\`.
- 反向引用可以解决正则表达式回溯失控的问题 (ReDoS).

\`\`\`ts
const regExp = /((<\\/?\\w+>.*)\\2)/g
\`\`\`

\`\`\`ts
const text = 'ooo111ooo222ooo333ooo123'
const regExp = /(\\d)\\1\\1/g
const result = text.match(regExp)
console.log(result) // [111, 222, 333]
\`\`\`

:::danger[RegExp Static Property]

Most \`RegExp.XXX\`/\`RegExp.$X\` static property aren't standard.
Avoid use them in production:

- \`RegExp.input ($_)\`.
- \`RegExp.lastMatch ($&)\`.
- \`RegExp.lastParen ($+)\`.
- \`RegExp.leftContext\`.
- \`RegExp.rightContext ($')\`.
- \`RegExp.$1-$9\`.

:::

## APIs [#apis]

RegExp [functions](https://exploringjs.com/impatient-js/ch_regexps.html#methods-for-working-with-regular-expressions):

- String:
  - \`split\`.
  - \`match\`.
  - \`search\`.
  - \`replace\`.
- RegExp:
  - \`test\`.
  - \`exec\`.

### Test [#test]

\`\`\`ts
;/[a-z|0-9]/i.test(str)
\`\`\`

\`\`\`ts
const ignoreList = [
  // # All
  '^npm-debug\\\\.log$', // Error log for npm
  '^\\\\..*\\\\.swp$', // Swap file for vim state

  // # macOS
  '^\\\\.DS_Store$', // Stores custom folder attributes
  '^\\\\.AppleDouble$', // Stores additional file resources
  '^\\\\.LSOverride$', // Contains the absolute path to the app to be used
  '^Icon\\\\r$', // Custom Finder icon: http://superuser.com/questions/298785/icon-file-on-os-x-desktop
  '^\\\\._.*', // Thumbnail
  '^\\\\.Spotlight-V100(?:$|\\\\/)', // Directory that might appear on external disk
  '\\\\.Trashes', // File that might appear on external disk
  '^__MACOSX$', // Resource fork

  // # Linux
  '~$', // Backup file

  // # Windows
  '^Thumbs\\\\.db$', // Image file cache
  '^ehthumbs\\\\.db$', // Folder config file
  '^Desktop\\\\.ini$', // Stores custom folder attributes
  '@eaDir$', // "hidden" folder where the server stores thumbnails
]

export const junkRegex = new RegExp(ignoreList.join('|'))

export function isJunk(filename) {
  return junkRegex.test(filename)
}
\`\`\`

### Exec [#exec]

[\`exec()\`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec):

- Search starts at substring specified by \`lastIndex\` property.

\`\`\`ts
const input = 'A string with 3 numbers in it... 42 and 88.'
const number = /\\b\\d+\\b/g

for (
  let match = number.exec(input);
  match !== null;
  match = number.exec(input)
)
  console.log('Found', match[0], 'at', match.index)

// Found 3 at 14
// Found 42 at 33
// Found 88 at 40
\`\`\`

### Replace [#replace]

\`\`\`ts
str.replace(regExp, str / func)
\`\`\`

第二个参数若为函数式参数, \`replace\` 方法会向它传递一系列参数:

- 第一个参数: 匹配结果字符串.
- 第 n 个参数: 子表达式匹配结果字符串.
- 倒数第二个参数: 匹配文本在源字符串中的下标位置.
- 最后一个参数: 源字符串自身.

\`\`\`ts
function upper(all, letter) {
  return letter.toUpperCase()
}

assert(
  'border-bottom-width'.replace(/-(\\w)/g, upper) === 'borderBottomWidth',
  'Camel cased a hyphenated string.'
)
\`\`\`

\`\`\`ts
const RE_DATE = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/
console.log('1999-12-31'.replace(RE_DATE, '$<month>/$<day>/$<year>'))
// 12/31/1999

const RE_DATE = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/
console.log(
  '1999-12-31'.replace(
    RE_DATE,
    (g0, y, m, d, offset, input, { year, month, day }) =>
      \`\${month}/\${day}/\${year}\`
  )
)
// 12/31/1999
\`\`\`

:::tip[Replace Performance]

- 使用 2 个子表达式修剪字符串, 字符串总长度影响性能.
- 使用循环修剪字符串 (分别用 正/负循环 修剪 首/尾空白符), 空白字符长度影响性能.

\`\`\`ts
if (!String.prototype.trim) {
  String.prototype.trim = function () {
    return this.replace(/^\\s+/, '').replace(/\\s+$/, '')
  }
}
\`\`\`

\`\`\`ts
if (!String.prototype.trim) {
  String.prototype.trim = function () {
    const str = this.replace(/^\\s+/, '')
    let end = str.length - 1
    const ws = /\\s/

    while (ws.test(str.charAt(end)))
      end--

    return str.slice(0, end + 1)
  }
}
\`\`\`

:::

## Patterns [#patterns]

- \`/abc/\`: Characters sequence.
- \`/[abc]/\`: Characters set.
- \`/[^abc]/\`: Non characters set.
- \`/[0-9]/\`: Characters range.
- \`/x+/\`: 1+ (Greedy).
- \`/x+?/\`: 1+ (Lazy).
- \`/x*/\`: 0+.
- \`/x?/\`: 0/1.
- \`/x{2,4}/\`: 2 ~ 4.
- \`/(abc)/\`: Captured group.
- \`/a|b|c/\`: Or patterns.
- \`/\\d/\`: Digit character.
- \`/\\w/\`: Alphanumeric character ("word character").
- \`/\\s/\`: Whitespace character.
- \`/./\`: Character except \`newlines\`.
- \`/\\b/\`: Word boundary.
- \`/^/\`: Start of input.
- \`/$/\`: End of input.
- \`非X捕获组\` + \`特征字符\` + \`非Y捕获组\`:

\`\`\`ts
// URLSearchParams [key, value]
const pattern = /([^&=]+)=([^&]*)/g
\`\`\`

### Alphabets [#alphabets]

\`/^[\\u4e00-\\u9fa5a-zA-Z]+$/i\`

### Numbers [#numbers]

\`/^[1-9]*$/i\`

### Whitespace [#whitespace]

\`/[(^\\s+)(\\s+$)]/g\`

### Markdown Table [#markdown-table]

\`/(?<=\\|\\w+) /g\`: second place to insert \`|\`.

## Best Practices [#best-practices]

- 不使用 new RegExp(),使用正则表达式字面量
- 将正则表达式赋值给变量, 防止正则表达式重复创建
- 以简单(唯一性)字元开始, 如 \`^/$ x \\u363A [a-z] \\b\`, 避免以分组表达式开始:
  e.g. \`\\s\\s*\` 优于 \`\\s{1,}\`.
- 减少表达式的重叠匹配.
- 减少分支表达式,并将最常用的分支放在最前面.
- 无需反向引用时, 使用非捕获组:
  e.g. \`(?:...)\` 优于 \`(...)\`.
`:null}var a=e=>[{content:`Flags`,id:`flags`},{content:`Flags:`},{content:"`g` (global): 全局匹配."},{content:"`i` (ignoreCase): 大小写不敏感匹配."},{content:"`m` (multiline): 多行匹配."},{content:"`y` (sticky): 粘附模式, 修饰符号隐含了头部匹配的标志."},{content:"`u` (unicode): Unicode 模式."},{content:"`s` (dotAll): Allows `.` to match `newline` characters."},{content:`Character Classes`,id:`character-classes`},{content:`Character classes:`},{content:"| Characters | Meaning               |\n| ---------- | --------------------- |\n| `.`        | `[^\\n\\r\\u2020\\u2029]` |",table:`table-0`},{content:"| Characters | Meaning |\n| ---------- | ------- |\n| `\\d`       | `[0-9]` |",table:`table-0`},{content:"| Characters | Meaning  |\n| ---------- | -------- |\n| `\\D`       | `[^0-9]` |",table:`table-0`},{content:"| Characters | Meaning        |\n| ---------- | -------------- |\n| `\\w`       | `[0-9a-zA-Z_]` |",table:`table-0`},{content:"| Characters | Meaning         |\n| ---------- | --------------- |\n| `\\W`       | `[^0-9a-zA-Z_]` |",table:`table-0`},{content:"| Characters | Meaning        |\n| ---------- | -------------- |\n| `\\s`       | `[\\r\\n\\f\\t\\v]` |",table:`table-0`},{content:"| Characters | Meaning         |\n| ---------- | --------------- |\n| `\\S`       | `[^\\r\\n\\f\\t\\v]` |",table:`table-0`},{content:`| Characters | Meaning           |
| ---------- | ----------------- |
| \`\\b\`       | start/end of word |`,table:`table-0`},{content:`| Characters | Meaning               |
| ---------- | --------------------- |
| \`\\B\`       | not start/end of word |`,table:`table-0`},{content:`| Characters            | Meaning       |
| --------------------- | ------------- |
| \`\\p{UnicodeProperty}\` | match unicode |`,table:`table-0`},{content:`| Characters            | Meaning           |
| --------------------- | ----------------- |
| \`\\P{UnicodeProperty}\` | not match unicode |`,table:`table-0`},{content:`| Characters | Meaning         |
| ---------- | --------------- |
| \`^\`        | start of string |`,table:`table-0`},{content:`| Characters | Meaning       |
| ---------- | ------------- |
| \`$\`        | end of string |`,table:`table-0`},{content:`Quantifiers`,id:`quantifiers`},{content:`Quantifiers:`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`*\`         | 0+           |`,table:`table-1`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`+\`         | 1+           |`,table:`table-1`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`?\`         | 0 ~ 1        |`,table:`table-1`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`{n}\`       | n            |`,table:`table-1`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`{n,}\`      | n+           |`,table:`table-1`},{content:`| Quantifiers | Repeat Times |
| ----------- | ------------ |
| \`{n,m}\`     | n ~ m        |`,table:`table-1`},{content:`| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| ---------------- | -------------------------------------- |
| \`*?\`             | 0+                                     |`,table:`table-2`},{content:`| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| ---------------- | -------------------------------------- |
| \`+?\`             | 1+                                     |`,table:`table-2`},{content:`| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| ---------------- | -------------------------------------- |
| \`??\`             | 0 ~ 1                                  |`,table:`table-2`},{content:`| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| ---------------- | -------------------------------------- |
| \`{n,}?\`          | n+                                     |`,table:`table-2`},{content:`| Lazy Quantifiers | Repeat Times (As **Less** As Possible) |
| ---------------- | -------------------------------------- |
| \`{n,m}?\`         | n ~ m                                  |`,table:`table-2`},{content:`Group and Ranges`,id:`group-and-ranges`},{content:`Groups.`},{content:`零宽断言: lookahead assertion.`},{content:`| 分类  | 代码/语法   | 说明                   |
| --- | ------- | -------------------- |
| 捕获  | \`(exp)\` | 匹配 exp,并捕获文本到自动命名的组里 |`,table:`table-3`},{content:`| 分类  | 代码/语法          | 说明                        |
| --- | -------------- | ------------------------- |
|     | \`(?<name>exp)\` | 匹配 exp,并捕获文本到名称为 name 的组里 |`,table:`table-3`},{content:`| 分类  | 代码/语法     | 说明                          |
| --- | --------- | --------------------------- |
|     | \`(?:exp)\` | 匹配 exp,不捕获匹配的文本, 也不给此分组分配组号 |`,table:`table-3`},{content:`| 分类   | 代码/语法      | 说明            |
| ---- | ---------- | ------------- |
| 零宽断言 | \`(?<=exp)\` | 匹配左侧是 exp 的位置 |`,table:`table-3`},{content:`| 分类  | 代码/语法      | 说明             |
| --- | ---------- | -------------- |
|     | \`(?<!exp)\` | 匹配左侧不是 exp 的位置 |`,table:`table-3`},{content:`| 分类  | 代码/语法     | 说明            |
| --- | --------- | ------------- |
|     | \`(?=exp)\` | 匹配右侧是 exp 的位置 |`,table:`table-3`},{content:`| 分类  | 代码/语法     | 说明             |
| --- | --------- | -------------- |
|     | \`(?!exp)\` | 匹配右侧不是 exp 的位置 |`,table:`table-3`},{content:`| 分类  | 代码/语法         | 说明         |
| --- | ------------- | ---------- |
| 注释  | \`(?#comment)\` | 用于提供注释让人阅读 |`,table:`table-3`},{content:"`(?<=\\d)th` -> `9th`."},{content:"`(?<!\\d)th` -> `health`."},{content:"`six(?=\\d)` -> `six6`."},{content:"`hi(?!\\d)` -> `high`."},{content:`Back Reference`,id:`back-reference`},{content:"`$1 $2 $3`: 第 n 个子表达式匹配的结果字符."},{content:"位置编号 (左括号的顺序): `\\1 \\2 \\3`: 第 n 个子表达式匹配的结果字符."},{content:"Named capture group back reference: `\\k<Name>`."},{content:`反向引用可以解决正则表达式回溯失控的问题 (ReDoS).`},{content:"Most `RegExp.XXX`/`RegExp.$X` static property aren't standard.\nAvoid use them in production:"},{content:"`RegExp.input ($_)`."},{content:"`RegExp.lastMatch ($&)`."},{content:"`RegExp.lastParen ($+)`."},{content:"`RegExp.leftContext`."},{content:"`RegExp.rightContext ($')`."},{content:"`RegExp.$1-$9`."},{content:`APIs`,id:`apis`},{content:`RegExp functions:`},{content:`String:`},{content:"`split`."},{content:"`match`."},{content:"`search`."},{content:"`replace`."},{content:`RegExp:`},{content:"`test`."},{content:"`exec`."},{content:`Test`,id:`test`},{content:`Exec`,id:`exec`},{content:"`exec()`:"},{content:"Search starts at substring specified by `lastIndex` property."},{content:`Replace`,id:`replace`},{content:"第二个参数若为函数式参数, `replace` 方法会向它传递一系列参数:"},{content:`第一个参数: 匹配结果字符串.`},{content:`第 n 个参数: 子表达式匹配结果字符串.`},{content:`倒数第二个参数: 匹配文本在源字符串中的下标位置.`},{content:`最后一个参数: 源字符串自身.`},{content:`使用 2 个子表达式修剪字符串, 字符串总长度影响性能.`},{content:`使用循环修剪字符串 (分别用 正/负循环 修剪 首/尾空白符), 空白字符长度影响性能.`},{content:`Patterns`,id:`patterns`},{content:"`/abc/`: Characters sequence."},{content:"`/[abc]/`: Characters set."},{content:"`/[^abc]/`: Non characters set."},{content:"`/[0-9]/`: Characters range."},{content:"`/x+/`: 1+ (Greedy)."},{content:"`/x+?/`: 1+ (Lazy)."},{content:"`/x*/`: 0+."},{content:"`/x?/`: 0/1."},{content:"`/x{2,4}/`: 2 ~ 4."},{content:"`/(abc)/`: Captured group."},{content:"`/a|b|c/`: Or patterns."},{content:"`/\\d/`: Digit character."},{content:'`/\\w/`: Alphanumeric character ("word character").'},{content:"`/\\s/`: Whitespace character."},{content:"`/./`: Character except `newlines`."},{content:"`/\\b/`: Word boundary."},{content:"`/^/`: Start of input."},{content:"`/$/`: End of input."},{content:"`非X捕获组` + `特征字符` + `非Y捕获组`:"},{content:`Alphabets`,id:`alphabets`},{content:"`/^[\\u4e00-\\u9fa5a-zA-Z]+$/i`"},{content:`Numbers`,id:`numbers`},{content:"`/^[1-9]*$/i`"},{content:`Whitespace`,id:`whitespace`},{content:"`/[(^\\s+)(\\s+$)]/g`"},{content:`Markdown Table`,id:`markdown-table`},{content:"`/(?<=\\|\\w+) /g`: second place to insert `|`."},{content:`Best Practices`,id:`best-practices`},{content:`不使用 new RegExp(),使用正则表达式字面量`},{content:`将正则表达式赋值给变量, 防止正则表达式重复创建`},{content:"以简单(唯一性)字元开始, 如 `^/$ x \\u363A [a-z] \\b`, 避免以分组表达式开始:\ne.g. `\\s\\s*` 优于 `\\s{1,}`."},{content:`减少表达式的重叠匹配.`},{content:`减少分支表达式,并将最常用的分支放在最前面.`},{content:"无需反向引用时, 使用非捕获组:\ne.g. `(?:...)` 优于 `(...)`."}],o=e=>[{depth:2,url:`#flags`,title:n.jsx(n.Fragment,{children:`Flags`})},{depth:2,url:`#character-classes`,title:n.jsx(n.Fragment,{children:`Character Classes`})},{depth:2,url:`#quantifiers`,title:n.jsx(n.Fragment,{children:`Quantifiers`})},{depth:2,url:`#group-and-ranges`,title:n.jsx(n.Fragment,{children:`Group and Ranges`})},{depth:2,url:`#back-reference`,title:n.jsx(n.Fragment,{children:`Back Reference`})},{depth:2,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:3,url:`#test`,title:n.jsx(n.Fragment,{children:`Test`})},{depth:3,url:`#exec`,title:n.jsx(n.Fragment,{children:`Exec`})},{depth:3,url:`#replace`,title:n.jsx(n.Fragment,{children:`Replace`})},{depth:2,url:`#patterns`,title:n.jsx(n.Fragment,{children:`Patterns`})},{depth:3,url:`#alphabets`,title:n.jsx(n.Fragment,{children:`Alphabets`})},{depth:3,url:`#numbers`,title:n.jsx(n.Fragment,{children:`Numbers`})},{depth:3,url:`#whitespace`,title:n.jsx(n.Fragment,{children:`Whitespace`})},{depth:3,url:`#markdown-table`,title:n.jsx(n.Fragment,{children:`Markdown Table`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">re </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/pattern/gi</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`flags`,children:`Flags`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions#advanced_searching_with_flags`,children:`Flags`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`g`}),` (global): 全局匹配.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`i`}),` (ignoreCase): 大小写不敏感匹配.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`m`}),` (multiline): 多行匹配.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`y`}),` (sticky): 粘附模式, 修饰符号隐含了头部匹配的标志.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`u`}),` (unicode): Unicode 模式.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`s`}),` (dotAll): Allows `,n.jsx(t.code,{children:`.`}),` to match `,n.jsx(t.code,{children:`newline`}),` characters.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">codePointLength</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/[\\s\\S]/gu</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;𠮷𠮷&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">codePointLength</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 2</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`character-classes`,children:`Character Classes`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Character_Classes`,children:`Character classes`}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Characters`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Meaning`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`.`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[^\\n\\r\\u2020\\u2029]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\d`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[0-9]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\D`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[^0-9]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\w`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[0-9a-zA-Z_]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\W`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[^0-9a-zA-Z_]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\s`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[\\r\\n\\f\\t\\v]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\S`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[^\\r\\n\\f\\t\\v]`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\b`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`start/end of word`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\B`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`not start/end of word`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\p{UnicodeProperty}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`match unicode`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`\\P{UnicodeProperty}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`not match unicode`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`^`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`start of string`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`$`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`end of string`})]})]})]}),`
`,n.jsx(t.h2,{id:`quantifiers`,children:`Quantifiers`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Quantifiers`,children:`Quantifiers`}),`:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Quantifiers`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Repeat Times`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`*`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`0+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`+`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`1+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`?`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`0 ~ 1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{n}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`n`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{n,}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`n+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{n,m}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`n ~ m`})]})]})]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Lazy Quantifiers`}),n.jsxs(t.th,{style:{textAlign:`left`},children:[`Repeat Times (As `,n.jsx(t.strong,{children:`Less`}),` As Possible)`]})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`*?`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`0+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`+?`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`1+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`??`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`0 ~ 1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{n,}?`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`n+`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{n,m}?`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`n ~ m`})]})]})]}),`
`,n.jsx(t.h2,{id:`group-and-ranges`,children:`Group and Ranges`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Groups_and_Ranges`,children:`Groups`}),`.`]}),`
`,n.jsxs(t.li,{children:[`零宽断言: lookahead `,n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_Expressions/Assertions`,children:`assertion`}),`.`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`分类`}),n.jsx(t.th,{style:{textAlign:`left`},children:`代码/语法`}),n.jsx(t.th,{style:{textAlign:`left`},children:`说明`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`捕获`}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配 exp,并捕获文本到自动命名的组里`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?<name>exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配 exp,并捕获文本到名称为 name 的组里`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?:exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配 exp,不捕获匹配的文本, 也不给此分组分配组号`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`零宽断言`}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?<=exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配左侧是 exp 的位置`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?<!exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配左侧不是 exp 的位置`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?=exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配右侧是 exp 的位置`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`}}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?!exp)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`匹配右侧不是 exp 的位置`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`注释`}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`(?#comment)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`用于提供注释让人阅读`})]})]})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`(?<=\\d)th`}),` -> `,n.jsx(t.code,{children:`9th`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`(?<!\\d)th`}),` -> `,n.jsx(t.code,{children:`health`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`six(?=\\d)`}),` -> `,n.jsx(t.code,{children:`six6`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`hi(?!\\d)`}),` -> `,n.jsx(t.code,{children:`high`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">string </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Favorite GitHub Repos: tc39/ecma262 v8/v8.dev&#x27;</span></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regex </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/\\b(?&lt;owner&gt;[a-z0-9]+)\\/(?&lt;repo&gt;[a-z0-9.]+)\\b/g</span></span>\n<span class="line"></span>\n<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">of </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">matchAll</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regex</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>\n<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> at </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> with &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">input</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`owner: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">groups</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">owner</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`repo: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">groups</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">repo</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>\n<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`back-reference`,children:`Back Reference`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$1 $2 $3`}),`: 第 n 个子表达式匹配的结果字符.`]}),`
`,n.jsxs(t.li,{children:[`位置编号 (左括号的顺序): `,n.jsx(t.code,{children:`\\1 \\2 \\3`}),`: 第 n 个子表达式匹配的结果字符.`]}),`
`,n.jsxs(t.li,{children:[`Named capture group back reference: `,n.jsx(t.code,{children:`\\k<Name>`}),`.`]}),`
`,n.jsx(t.li,{children:`反向引用可以解决正则表达式回溯失控的问题 (ReDoS).`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regExp </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/((&lt;\\/?\\w+&gt;.*)\\2)/g</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ooo111ooo222ooo333ooo123&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regExp </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/(\\d)\\1\\1/g</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regExp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// [111, 222, 333]</span></span>`}})})}),`
`,n.jsxs(r,{type:`error`,children:[n.jsx(a,{children:`RegExp Static Property`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`Most `,n.jsx(t.code,{children:`RegExp.XXX`}),`/`,n.jsx(t.code,{children:`RegExp.$X`}),` static property aren't standard.
Avoid use them in production:`]}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.input ($_)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.lastMatch ($&)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.lastParen ($+)`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.leftContext`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.rightContext ($')`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`RegExp.$1-$9`}),`.`]}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`apis`,children:`APIs`}),`
`,n.jsxs(t.p,{children:[`RegExp `,n.jsx(t.a,{href:`https://exploringjs.com/impatient-js/ch_regexps.html#methods-for-working-with-regular-expressions`,children:`functions`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`String:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`split`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`match`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`search`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`replace`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`RegExp:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`test`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`exec`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`test`,children:`Test`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/[a-z|0-9]/i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ignoreList </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // # All</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^npm-debug</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.log$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Error log for npm</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">..*</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.swp$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Swap file for vim state</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // # macOS</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.DS_Store$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Stores custom folder attributes</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.AppleDouble$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Stores additional file resources</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.LSOverride$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Contains the absolute path to the app to be used</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^Icon</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">r$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Custom Finder icon: http://superuser.com/questions/298785/icon-file-on-os-x-desktop</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">._.*&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Thumbnail</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.Spotlight-V100(?:$|</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/)&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Directory that might appear on external disk</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.Trashes&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// File that might appear on external disk</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^__MACOSX$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Resource fork</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // # Linux</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;~$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Backup file</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // # Windows</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^Thumbs</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.db$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Image file cache</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^ehthumbs</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.db$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Folder config file</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;^Desktop</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\\\</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">.ini$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Stores custom folder attributes</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;@eaDir$&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// &quot;hidden&quot; folder where the server stores thumbnails</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">junkRegex </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RegExp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ignoreList</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">join</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;|&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isJunk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">junkRegex</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`exec`,children:`Exec`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RegExp/exec`,children:n.jsx(t.code,{children:`exec()`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Search starts at substring specified by `,n.jsx(t.code,{children:`lastIndex`}),` property.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;A string with 3 numbers in it... 42 and 88.&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/\\b\\d+\\b/g</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exec</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  match </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  match </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exec</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Found&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;at&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Found 3 at 14</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Found 42 at 33</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Found 88 at 40</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`replace`,children:`Replace`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">regExp</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">func</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`第二个参数若为函数式参数, `,n.jsx(t.code,{children:`replace`}),` 方法会向它传递一系列参数:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`第一个参数: 匹配结果字符串.`}),`
`,n.jsx(t.li,{children:`第 n 个参数: 子表达式匹配结果字符串.`}),`
`,n.jsx(t.li,{children:`倒数第二个参数: 匹配文本在源字符串中的下标位置.`}),`
`,n.jsx(t.li,{children:`最后一个参数: 源字符串自身.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">upper</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">all</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">letter</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">letter</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toUpperCase</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">assert</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;border-bottom-width&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/-(\\w)/g</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">upper</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;borderBottomWidth&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;Camel cased a hyphenated string.&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">RE_DATE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/(?&lt;year&gt;\\d{4})-(?&lt;month&gt;\\d{2})-(?&lt;day&gt;\\d{2})/</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;1999-12-31&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">RE_DATE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;$&lt;month&gt;/$&lt;day&gt;/$&lt;year&gt;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 12/31/1999</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">RE_DATE </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/(?&lt;year&gt;\\d{4})-(?&lt;month&gt;\\d{2})-(?&lt;day&gt;\\d{2})/</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &#x27;1999-12-31&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    RE_DATE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">offset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">year</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">month</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      \`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">month</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">year</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 12/31/1999</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Replace Performance`}),n.jsxs(i,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使用 2 个子表达式修剪字符串, 字符串总长度影响性能.`}),`
`,n.jsx(t.li,{children:`使用循环修剪字符串 (分别用 正/负循环 修剪 首/尾空白符), 空白字符长度影响性能.`}),`
`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prototype</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prototype</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trim </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/^\\s+/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/\\s+$/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prototype</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">prototype</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">trim </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">replace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/^\\s+/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">end </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ws </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/\\s/</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ws</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">charAt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">end</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)))</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      end</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">--</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">str</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">slice</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">end </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`patterns`,children:`Patterns`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/abc/`}),`: Characters sequence.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/[abc]/`}),`: Characters set.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/[^abc]/`}),`: Non characters set.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/[0-9]/`}),`: Characters range.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/x+/`}),`: 1+ (Greedy).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/x+?/`}),`: 1+ (Lazy).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/x*/`}),`: 0+.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/x?/`}),`: 0/1.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/x{2,4}/`}),`: 2 ~ 4.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/(abc)/`}),`: Captured group.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/a|b|c/`}),`: Or patterns.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/\\d/`}),`: Digit character.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/\\w/`}),`: Alphanumeric character ("word character").`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/\\s/`}),`: Whitespace character.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/./`}),`: Character except `,n.jsx(t.code,{children:`newlines`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/\\b/`}),`: Word boundary.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/^/`}),`: Start of input.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/$/`}),`: End of input.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`非X捕获组`}),` + `,n.jsx(t.code,{children:`特征字符`}),` + `,n.jsx(t.code,{children:`非Y捕获组`}),`:`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// URLSearchParams [key, value]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pattern </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/([^&amp;=]+)=([^&amp;]*)/g</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`alphabets`,children:`Alphabets`}),`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`/^[\\u4e00-\\u9fa5a-zA-Z]+$/i`})}),`
`,n.jsx(t.h3,{id:`numbers`,children:`Numbers`}),`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`/^[1-9]*$/i`})}),`
`,n.jsx(t.h3,{id:`whitespace`,children:`Whitespace`}),`
`,n.jsx(t.p,{children:n.jsx(t.code,{children:`/[(^\\s+)(\\s+$)]/g`})}),`
`,n.jsx(t.h3,{id:`markdown-table`,children:`Markdown Table`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`/(?<=\\|\\w+) /g`}),`: second place to insert `,n.jsx(t.code,{children:`|`}),`.`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不使用 new RegExp(),使用正则表达式字面量`}),`
`,n.jsx(t.li,{children:`将正则表达式赋值给变量, 防止正则表达式重复创建`}),`
`,n.jsxs(t.li,{children:[`以简单(唯一性)字元开始, 如 `,n.jsx(t.code,{children:`^/$ x \\u363A [a-z] \\b`}),`, 避免以分组表达式开始:
e.g. `,n.jsx(t.code,{children:`\\s\\s*`}),` 优于 `,n.jsx(t.code,{children:`\\s{1,}`}),`.`]}),`
`,n.jsx(t.li,{children:`减少表达式的重叠匹配.`}),`
`,n.jsx(t.li,{children:`减少分支表达式,并将最常用的分支放在最前面.`}),`
`,n.jsxs(t.li,{children:[`无需反向引用时, 使用非捕获组:
e.g. `,n.jsx(t.code,{children:`(?:...)`}),` 优于 `,n.jsx(t.code,{children:`(...)`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};