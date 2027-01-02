import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`URL to Markdown`,description:`Transform URL to markdown file`};function i(e){return t()?`## 输入 [#输入]

文章 URL: $ARGUMENTS

## 输出 [#输出]

1. 格式化后的原文 \`article.md\`
2. 中英文双语版 \`article-en-cn.md\`
3. 中文版 \`article-cn.md\`
4. 文章中所有的图片资源

每完成一步，都必须更新 \`progress.md\`

## 步骤 [#步骤]

### 0. 生成笔记 [#0-生成笔记]

- 仿照例子和当前任务生成笔记 \`progress.md\`

### 1. 访问网站 [#1-访问网站]

- 访问上文输入中网址
- 必须使用 "lynx -dump -image_links URL"命令访问网站
- 网站内容保存在 \`raw.txt\` 中

### 2. 下载图片 [#2-下载图片]

- 从 \`raw.txt\` 中提取文章相关图片链接
- 把图片链接写入 \`progress.md\`
- 逐一下载到 \`resources/\` 文件夹
- 每下载完成一个图片，必须更新图片下载进度
- 你必须使用 \`curl\` 命令进行下载

### 3. 改写成 Markdown [#3-改写成-markdown]

- 把 \`raw.txt\` 改写成 Markdown 格式
- 保存在 \`article.md\` 中
- 将 \`article.md\` 中的图片链接指向 \`resources/\` 文件夹

### 4. 翻译成中英文 [#4-翻译成中英文]

- 把 \`article.md\` 翻译成中英文对照
- 保存在 \`article-en-cn.md\` 中

### 5. 翻译成中文 [#5-翻译成中文]

- 提取 \`article-en-cn.md\` 中的中文
- 保存在 \`article-cn.md\` 中

## \`progress.md\` 笔记格式 [#progressmd-笔记格式]

\`\`\`md
## 任务

[x] xxxxx
[ ] yyyyy
[ ] zzzzz
...

## 图片下载进度

[x] https://xxxx/yyy.png
[ ] https://foo/bar.png
...

## 当前任务

正在下载 https://foo/bar.png
\`\`\`
`:null}var a=e=>[{content:`输入`,id:`输入`},{content:`文章 URL: $ARGUMENTS`},{content:`输出`,id:`输出`},{content:"格式化后的原文 `article.md`"},{content:"中英文双语版 `article-en-cn.md`"},{content:"中文版 `article-cn.md`"},{content:`文章中所有的图片资源`},{content:"每完成一步，都必须更新 `progress.md`"},{content:`步骤`,id:`步骤`},{content:`0. 生成笔记`,id:`0-生成笔记`},{content:"仿照例子和当前任务生成笔记 `progress.md`"},{content:`1. 访问网站`,id:`1-访问网站`},{content:`访问上文输入中网址`},{content:`必须使用 "lynx -dump -image_links URL"命令访问网站`},{content:"网站内容保存在 `raw.txt` 中"},{content:`2. 下载图片`,id:`2-下载图片`},{content:"从 `raw.txt` 中提取文章相关图片链接"},{content:"把图片链接写入 `progress.md`"},{content:"逐一下载到 `resources/` 文件夹"},{content:`每下载完成一个图片，必须更新图片下载进度`},{content:"你必须使用 `curl` 命令进行下载"},{content:`3. 改写成 Markdown`,id:`3-改写成-markdown`},{content:"把 `raw.txt` 改写成 Markdown 格式"},{content:"保存在 `article.md` 中"},{content:"将 `article.md` 中的图片链接指向 `resources/` 文件夹"},{content:`4. 翻译成中英文`,id:`4-翻译成中英文`},{content:"把 `article.md` 翻译成中英文对照"},{content:"保存在 `article-en-cn.md` 中"},{content:`5. 翻译成中文`,id:`5-翻译成中文`},{content:"提取 `article-en-cn.md` 中的中文"},{content:"保存在 `article-cn.md` 中"},{content:"`progress.md` 笔记格式",id:`progressmd-笔记格式`}],o=e=>[{depth:2,url:`#输入`,title:n.jsx(n.Fragment,{children:`输入`})},{depth:2,url:`#输出`,title:n.jsx(n.Fragment,{children:`输出`})},{depth:2,url:`#步骤`,title:n.jsx(n.Fragment,{children:`步骤`})},{depth:3,url:`#0-生成笔记`,title:n.jsx(n.Fragment,{children:`0. 生成笔记`})},{depth:3,url:`#1-访问网站`,title:n.jsx(n.Fragment,{children:`1. 访问网站`})},{depth:3,url:`#2-下载图片`,title:n.jsx(n.Fragment,{children:`2. 下载图片`})},{depth:3,url:`#3-改写成-markdown`,title:n.jsx(n.Fragment,{children:`3. 改写成 Markdown`})},{depth:3,url:`#4-翻译成中英文`,title:n.jsx(n.Fragment,{children:`4. 翻译成中英文`})},{depth:3,url:`#5-翻译成中文`,title:n.jsx(n.Fragment,{children:`5. 翻译成中文`})},{depth:2,url:`#progressmd-笔记格式`,title:n.jsxs(n.Fragment,{children:[n.jsx(`code`,{children:`progress.md`}),` 笔记格式`]})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`输入`,children:`输入`}),`
`,n.jsx(t.p,{children:`文章 URL: $ARGUMENTS`}),`
`,n.jsx(t.h2,{id:`输出`,children:`输出`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`格式化后的原文 `,n.jsx(t.code,{children:`article.md`})]}),`
`,n.jsxs(t.li,{children:[`中英文双语版 `,n.jsx(t.code,{children:`article-en-cn.md`})]}),`
`,n.jsxs(t.li,{children:[`中文版 `,n.jsx(t.code,{children:`article-cn.md`})]}),`
`,n.jsx(t.li,{children:`文章中所有的图片资源`}),`
`]}),`
`,n.jsxs(t.p,{children:[`每完成一步，都必须更新 `,n.jsx(t.code,{children:`progress.md`})]}),`
`,n.jsx(t.h2,{id:`步骤`,children:`步骤`}),`
`,n.jsx(t.h3,{id:`0-生成笔记`,children:`0. 生成笔记`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`仿照例子和当前任务生成笔记 `,n.jsx(t.code,{children:`progress.md`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`1-访问网站`,children:`1. 访问网站`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`访问上文输入中网址`}),`
`,n.jsx(t.li,{children:`必须使用 "lynx -dump -image_links URL"命令访问网站`}),`
`,n.jsxs(t.li,{children:[`网站内容保存在 `,n.jsx(t.code,{children:`raw.txt`}),` 中`]}),`
`]}),`
`,n.jsx(t.h3,{id:`2-下载图片`,children:`2. 下载图片`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`从 `,n.jsx(t.code,{children:`raw.txt`}),` 中提取文章相关图片链接`]}),`
`,n.jsxs(t.li,{children:[`把图片链接写入 `,n.jsx(t.code,{children:`progress.md`})]}),`
`,n.jsxs(t.li,{children:[`逐一下载到 `,n.jsx(t.code,{children:`resources/`}),` 文件夹`]}),`
`,n.jsx(t.li,{children:`每下载完成一个图片，必须更新图片下载进度`}),`
`,n.jsxs(t.li,{children:[`你必须使用 `,n.jsx(t.code,{children:`curl`}),` 命令进行下载`]}),`
`]}),`
`,n.jsx(t.h3,{id:`3-改写成-markdown`,children:`3. 改写成 Markdown`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`把 `,n.jsx(t.code,{children:`raw.txt`}),` 改写成 Markdown 格式`]}),`
`,n.jsxs(t.li,{children:[`保存在 `,n.jsx(t.code,{children:`article.md`}),` 中`]}),`
`,n.jsxs(t.li,{children:[`将 `,n.jsx(t.code,{children:`article.md`}),` 中的图片链接指向 `,n.jsx(t.code,{children:`resources/`}),` 文件夹`]}),`
`]}),`
`,n.jsx(t.h3,{id:`4-翻译成中英文`,children:`4. 翻译成中英文`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`把 `,n.jsx(t.code,{children:`article.md`}),` 翻译成中英文对照`]}),`
`,n.jsxs(t.li,{children:[`保存在 `,n.jsx(t.code,{children:`article-en-cn.md`}),` 中`]}),`
`]}),`
`,n.jsx(t.h3,{id:`5-翻译成中文`,children:`5. 翻译成中文`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`提取 `,n.jsx(t.code,{children:`article-en-cn.md`}),` 中的中文`]}),`
`,n.jsxs(t.li,{children:[`保存在 `,n.jsx(t.code,{children:`article-cn.md`}),` 中`]}),`
`]}),`
`,n.jsxs(t.h2,{id:`progressmd-笔记格式`,children:[n.jsx(t.code,{children:`progress.md`}),` 笔记格式`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## 任务</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[x] xxxxx</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[ ] yyyyy</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[ ] zzzzz</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## 图片下载进度</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[x] https://xxxx/yyy.png</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[ ] https://foo/bar.png</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">## 当前任务</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">正在下载 https://foo/bar.png</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};