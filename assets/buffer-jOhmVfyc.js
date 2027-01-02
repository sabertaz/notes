import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Buffer`,tags:[`Programming`,`Vim`]};function i(e){return t()?`| 命令                           | 作用             |
| :----------------------------- | :--------------- |
| \`:b{bufferNumber/bufferName}\`  | 跳转至指定缓冲区 |
| \`:bd{bufferNumber/bufferName}\` | 删除指定缓冲区   |

## Search [#search]

Built-in fuzzy file search \`:find\` or \`:tabnew\`

\`\`\`vim
set nocompatible
set number

syntax on
filetype plugin indent on

" :find filepath
" :tabnew filepath
" :tabp :tabn
" :b partOfFilepath
" :ls
set path+=**
set wildmenu
set wildmode=list:longest,full
\`\`\`

\`:ls\` to list opened file, \`:b\` to jump to specific file

## Files [#files]

| 命令       | 作用                                       |
| :--------- | :----------------------------------------- |
| \`<C-g>\`    | 显示当前文件名、行号、列号、文件状态等信息 |
| \`:f[ile]!\` | 显示或设置当前缓冲区的文件名               |
| \`:w[rite]\` | 把缓冲区内容写入磁盘                       |
| \`:e[dit]!\` | 把磁盘文件内容读入缓冲区(即回滚所做修改)   |
| \`:qa[ll]!\` | 关闭所有窗口,摒弃修改而无需警告            |
| \`:wa[ll]!\` | 把所有改变的缓冲区写入磁盘                 |

## File Explorer [#file-explorer]

| Ex 命令       | 作用                                      |
| :------------ | :---------------------------------------- |
| \`:edit ./:e.\` | 打开文件管理器,并显示当前工作目录         |
| \`:Explore/:E\` | 打开文件管理器,并显示活动缓冲区所在的目录 |

## Window [#window]

:::tip

\`\`\`vim
:h window-moving
\`\`\`

:::

1. Create:

| 命令               | 作用                                        |
| :----------------- | :------------------------------------------ |
| \`<C-w>s\`           | 水平切分当前窗口, 新窗口仍显示当前缓冲区    |
| \`<C-w>v\`           | 垂直切分当前窗口, 新窗口仍显示当前缓冲区    |
| \`:sp[lit] {file}\`  | 水平切分当前窗口, 并在新窗口中载入 \`{file}\` |
| \`:vsp[lit] {file}\` | 垂直切分当前窗口, 并在新窗口中载入 \`{file}\` |

2. Switch:

| 命令                | 作用             |
| :------------------ | :--------------- |
| \`<C-w>w/<C-w><C-w>\` | 在窗口间循环切换 |
| \`<C-w>h\`            | 切换到左边的窗口 |
| \`<C-w>j\`            | 切换到下边的窗口 |
| \`<C-w>k\`            | 切换到上边的窗口 |
| \`<C-w>l\`            | 切换到右边的窗口 |

3. Resize:

| 命令                | 作用                               |
| :------------------ | :--------------------------------- |
| \`<C-w>=\`            | 使所有窗口等宽、等高               |
| \`<C-w>_\`            | 最大化活动窗口的高度               |
| \`<C-w>\\|\`           | 最大化活动窗口的宽度               |
| \`[N]<C-w>_\`         | 把活动窗口的高度设为 \`[N]\` 行      |
| \`[N]<C-w>\\|\`        | 把活动窗口的宽度设为 \`[N]\` 列      |
| \`:windo lcd {path}\` | 设置当前标签页的所有窗口的工作目录 |

4. Close:

| Ex 命令    | Normal 命令 | 作用                            |
| :--------- | :---------- | :------------------------------ |
| \`:clo[se]\` | \`<C-w>c\`    | 关闭活动窗口                    |
| \`:on[ly]\`  | \`<C-w>o\`    | 只保留活动窗口,关闭其他所有窗口 |

## Tabs [#tabs]

1. Create and close:

| 命令                    | 作用                                 |
| :---------------------- | :----------------------------------- |
| \`:tabe[dit] {filename}\` | 在新标签页中打开 \`{filename}\`        |
| \`<C-w>T\`                | 把当前窗口移到一个新标签页           |
| \`:tabc[lose]\`           | 关闭当前标签页及其中的所有窗口       |
| \`:tabo[nly]\`            | 只保留活动标签页, 关闭所有其他标签页 |

2. Switch:

| Ex 命令          | Normal 命令 | 作用                        |
| :--------------- | :---------- | :-------------------------- |
| \`:tabn[ext] {N}\` | \`{N}gt\`     | 切换到编号为 \`{N}\` 的标签页 |
| \`:tabn[ext]\`     | \`gt\`        | 切换到下一标签页            |
| \`:tabp[revious]\` | \`gT\`        | 切换到上一标签页            |

3. Reorder:

\`\`\`vim
" N 为 0 时,当前标签页移至首;N 省略时,至尾
:tabmove [N]
\`\`\`
`:null}var a=e=>[{content:`| 命令                            | 作用       |
| ----------------------------- | -------- |
| \`:b{bufferNumber/bufferName}\` | 跳转至指定缓冲区 |`,table:`table-0`},{content:`| 命令                             | 作用      |
| ------------------------------ | ------- |
| \`:bd{bufferNumber/bufferName}\` | 删除指定缓冲区 |`,table:`table-0`},{content:`Search`,id:`search`},{content:"Built-in fuzzy file search `:find` or `:tabnew`"},{content:"`:ls` to list opened file, `:b` to jump to specific file"},{content:`Files`,id:`files`},{content:`| 命令      | 作用                    |
| ------- | --------------------- |
| \`<C-g>\` | 显示当前文件名、行号、列号、文件状态等信息 |`,table:`table-1`},{content:`| 命令         | 作用             |
| ---------- | -------------- |
| \`:f[ile]!\` | 显示或设置当前缓冲区的文件名 |`,table:`table-1`},{content:`| 命令         | 作用         |
| ---------- | ---------- |
| \`:w[rite]\` | 把缓冲区内容写入磁盘 |`,table:`table-1`},{content:`| 命令         | 作用                    |
| ---------- | --------------------- |
| \`:e[dit]!\` | 把磁盘文件内容读入缓冲区(即回滚所做修改) |`,table:`table-1`},{content:`| 命令         | 作用               |
| ---------- | ---------------- |
| \`:qa[ll]!\` | 关闭所有窗口,摒弃修改而无需警告 |`,table:`table-1`},{content:`| 命令         | 作用            |
| ---------- | ------------- |
| \`:wa[ll]!\` | 把所有改变的缓冲区写入磁盘 |`,table:`table-1`},{content:`File Explorer`,id:`file-explorer`},{content:`| Ex 命令         | 作用                |
| ------------- | ----------------- |
| \`:edit ./:e.\` | 打开文件管理器,并显示当前工作目录 |`,table:`table-2`},{content:`| Ex 命令         | 作用                    |
| ------------- | --------------------- |
| \`:Explore/:E\` | 打开文件管理器,并显示活动缓冲区所在的目录 |`,table:`table-2`},{content:`Window`,id:`window`},{content:`Create:`},{content:`| 命令       | 作用                    |
| -------- | --------------------- |
| \`<C-w>s\` | 水平切分当前窗口, 新窗口仍显示当前缓冲区 |`,table:`table-3`},{content:`| 命令       | 作用                    |
| -------- | --------------------- |
| \`<C-w>v\` | 垂直切分当前窗口, 新窗口仍显示当前缓冲区 |`,table:`table-3`},{content:"| 命令                | 作用                          |\n| ----------------- | --------------------------- |\n| `:sp[lit] {file}` | 水平切分当前窗口, 并在新窗口中载入 `{file}` |",table:`table-3`},{content:"| 命令                 | 作用                          |\n| ------------------ | --------------------------- |\n| `:vsp[lit] {file}` | 垂直切分当前窗口, 并在新窗口中载入 `{file}` |",table:`table-3`},{content:`Switch:`},{content:`| 命令                  | 作用       |
| ------------------- | -------- |
| \`<C-w>w/<C-w><C-w>\` | 在窗口间循环切换 |`,table:`table-4`},{content:`| 命令       | 作用       |
| -------- | -------- |
| \`<C-w>h\` | 切换到左边的窗口 |`,table:`table-4`},{content:`| 命令       | 作用       |
| -------- | -------- |
| \`<C-w>j\` | 切换到下边的窗口 |`,table:`table-4`},{content:`| 命令       | 作用       |
| -------- | -------- |
| \`<C-w>k\` | 切换到上边的窗口 |`,table:`table-4`},{content:`| 命令       | 作用       |
| -------- | -------- |
| \`<C-w>l\` | 切换到右边的窗口 |`,table:`table-4`},{content:`Resize:`},{content:`| 命令       | 作用         |
| -------- | ---------- |
| \`<C-w>=\` | 使所有窗口等宽、等高 |`,table:`table-5`},{content:`| 命令       | 作用         |
| -------- | ---------- |
| \`<C-w>_\` | 最大化活动窗口的高度 |`,table:`table-5`},{content:`| 命令        | 作用         |
| --------- | ---------- |
| \`<C-w>\\|\` | 最大化活动窗口的宽度 |`,table:`table-5`},{content:"| 命令          | 作用                 |\n| ----------- | ------------------ |\n| `[N]<C-w>_` | 把活动窗口的高度设为 `[N]` 行 |",table:`table-5`},{content:"| 命令           | 作用                 |\n| ------------ | ------------------ |\n| `[N]<C-w>\\|` | 把活动窗口的宽度设为 `[N]` 列 |",table:`table-5`},{content:`| 命令                  | 作用                |
| ------------------- | ----------------- |
| \`:windo lcd {path}\` | 设置当前标签页的所有窗口的工作目录 |`,table:`table-5`},{content:`Close:`},{content:"| Ex 命令      | Normal 命令 | 作用     |\n| ---------- | --------- | ------ |\n| `:clo[se]` | `<C-w>c`  | 关闭活动窗口 |",table:`table-6`},{content:"| Ex 命令     | Normal 命令 | 作用               |\n| --------- | --------- | ---------------- |\n| `:on[ly]` | `<C-w>o`  | 只保留活动窗口,关闭其他所有窗口 |",table:`table-6`},{content:`Tabs`,id:`tabs`},{content:`Create and close:`},{content:"| 命令                      | 作用                    |\n| ----------------------- | --------------------- |\n| `:tabe[dit] {filename}` | 在新标签页中打开 `{filename}` |",table:`table-7`},{content:`| 命令       | 作用            |
| -------- | ------------- |
| \`<C-w>T\` | 把当前窗口移到一个新标签页 |`,table:`table-7`},{content:`| 命令            | 作用              |
| ------------- | --------------- |
| \`:tabc[lose]\` | 关闭当前标签页及其中的所有窗口 |`,table:`table-7`},{content:`| 命令           | 作用                  |
| ------------ | ------------------- |
| \`:tabo[nly]\` | 只保留活动标签页, 关闭所有其他标签页 |`,table:`table-7`},{content:`Switch:`},{content:"| Ex 命令            | Normal 命令 | 作用                |\n| ---------------- | --------- | ----------------- |\n| `:tabn[ext] {N}` | `{N}gt`   | 切换到编号为 `{N}` 的标签页 |",table:`table-8`},{content:"| Ex 命令        | Normal 命令 | 作用       |\n| ------------ | --------- | -------- |\n| `:tabn[ext]` | `gt`      | 切换到下一标签页 |",table:`table-8`},{content:"| Ex 命令            | Normal 命令 | 作用       |\n| ---------------- | --------- | -------- |\n| `:tabp[revious]` | `gT`      | 切换到上一标签页 |",table:`table-8`},{content:`Reorder:`}],o=e=>[{depth:2,url:`#search`,title:n.jsx(n.Fragment,{children:`Search`})},{depth:2,url:`#files`,title:n.jsx(n.Fragment,{children:`Files`})},{depth:2,url:`#file-explorer`,title:n.jsx(n.Fragment,{children:`File Explorer`})},{depth:2,url:`#window`,title:n.jsx(n.Fragment,{children:`Window`})},{depth:2,url:`#tabs`,title:n.jsx(n.Fragment,{children:`Tabs`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{CalloutContainer:r,CalloutDescription:i}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:b{bufferNumber/bufferName}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转至指定缓冲区`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:bd{bufferNumber/bufferName}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`删除指定缓冲区`})]})]})]}),`
`,n.jsx(t.h2,{id:`search`,children:`Search`}),`
`,n.jsxs(t.p,{children:[`Built-in fuzzy file search `,n.jsx(t.code,{children:`:find`}),` or `,n.jsx(t.code,{children:`:tabnew`})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">nocompatible</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">syntax </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">filetype </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin indent on</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :find filepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :tabnew filepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :tabp :tabn</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :b partOfFilepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :ls</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">**</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wildmenu</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wildmode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list:longest,full</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:ls`}),` to list opened file, `,n.jsx(t.code,{children:`:b`}),` to jump to specific file`]}),`
`,n.jsx(t.h2,{id:`files`,children:`Files`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-g>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`显示当前文件名、行号、列号、文件状态等信息`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:f[ile]!`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`显示或设置当前缓冲区的文件名`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:w[rite]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`把缓冲区内容写入磁盘`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:e[dit]!`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`把磁盘文件内容读入缓冲区(即回滚所做修改)`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:qa[ll]!`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`关闭所有窗口,摒弃修改而无需警告`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:wa[ll]!`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`把所有改变的缓冲区写入磁盘`})]})]})]}),`
`,n.jsx(t.h2,{id:`file-explorer`,children:`File Explorer`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Ex 命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:edit ./:e.`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`打开文件管理器,并显示当前工作目录`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:Explore/:E`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`打开文件管理器,并显示活动缓冲区所在的目录`})]})]})]}),`
`,n.jsx(t.h2,{id:`window`,children:`Window`}),`
`,n.jsx(r,{type:`info`,children:n.jsx(i,{children:n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">h </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">window</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">moving</span></span>`}})})})})}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Create:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>s`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`水平切分当前窗口, 新窗口仍显示当前缓冲区`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>v`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`垂直切分当前窗口, 新窗口仍显示当前缓冲区`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:sp[lit] {file}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`水平切分当前窗口, 并在新窗口中载入 `,n.jsx(t.code,{children:`{file}`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:vsp[lit] {file}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`垂直切分当前窗口, 并在新窗口中载入 `,n.jsx(t.code,{children:`{file}`})]})]})]})]}),`
`,n.jsxs(t.ol,{start:`2`,children:[`
`,n.jsx(t.li,{children:`Switch:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>w/<C-w><C-w>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`在窗口间循环切换`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>h`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到左边的窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>j`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到下边的窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>k`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到上边的窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>l`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到右边的窗口`})]})]})]}),`
`,n.jsxs(t.ol,{start:`3`,children:[`
`,n.jsx(t.li,{children:`Resize:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>=`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`使所有窗口等宽、等高`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>_`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`最大化活动窗口的高度`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>|`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`最大化活动窗口的宽度`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[N]<C-w>_`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`把活动窗口的高度设为 `,n.jsx(t.code,{children:`[N]`}),` 行`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[N]<C-w>|`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`把活动窗口的宽度设为 `,n.jsx(t.code,{children:`[N]`}),` 列`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:windo lcd {path}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`设置当前标签页的所有窗口的工作目录`})]})]})]}),`
`,n.jsxs(t.ol,{start:`4`,children:[`
`,n.jsx(t.li,{children:`Close:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Ex 命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Normal 命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:clo[se]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>c`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`关闭活动窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:on[ly]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>o`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`只保留活动窗口,关闭其他所有窗口`})]})]})]}),`
`,n.jsx(t.h2,{id:`tabs`,children:`Tabs`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Create and close:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabe[dit] {filename}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`在新标签页中打开 `,n.jsx(t.code,{children:`{filename}`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-w>T`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`把当前窗口移到一个新标签页`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabc[lose]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`关闭当前标签页及其中的所有窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabo[nly]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`只保留活动标签页, 关闭所有其他标签页`})]})]})]}),`
`,n.jsxs(t.ol,{start:`2`,children:[`
`,n.jsx(t.li,{children:`Switch:`}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Ex 命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Normal 命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabn[ext] {N}`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{N}gt`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`切换到编号为 `,n.jsx(t.code,{children:`{N}`}),` 的标签页`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabn[ext]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`gt`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到下一标签页`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tabp[revious]`})}),n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`gT`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`切换到上一标签页`})]})]})]}),`
`,n.jsxs(t.ol,{start:`3`,children:[`
`,n.jsx(t.li,{children:`Reorder:`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; N 为 0 时,当前标签页移至首;N 省略时,至尾</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tabmove </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">N</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};