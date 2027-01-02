import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Toolchain`,tags:[`Programming`,`Vim`,`Toolchain`]};function i(e){return t()?`## Configuration [#configuration]

Install [awesome \`vimrc\`](https://github.com/amix/vimrc):

\`\`\`bash
git clone --depth=1 https://github.com/amix/vimrc ~/.vim_runtime
sh ~/.vim_runtime/install_awesome_vimrc.sh
\`\`\`

Custom configuration (\`~/.vim_runtime/my_configs.vim\`):

\`\`\`vim
:set number
:setlocal spell!

let g:copilot_filetypes = {
    \\ 'gitcommit': v:true,
    \\ 'markdown': v:true,
    \\ 'toml': v:true,
    \\ 'yaml': v:true
    \\ }
\`\`\`

## Color Scheme [#color-scheme]

Vim color scheme configuration:

- \`:colorscheme {theme}\` - 切换颜色主题
- \`:AirlineTheme {theme}\` - 切换 Airline 主题
- \`:find\` - 内置模糊文件搜索

\`\`\`vim
set nocompatible
set number

syntax on
filetype plugin indent on

set shiftwidth=4
set softtabstop=4

set spell spelllang=en_us
scriptencoding utf-8

set mouse=a
set mousehide

set ignorecase
set smartcase

" :find filepath
" :tabnew filepath
" :tabp :tabn
" :b partOfFilepath
" :ls
set path+=**
set wildmenu
set wildmode=list:longest,full

" NERDtree like setup for netrw
let g:netrw_banner = 0
let g:netrw_liststyle = 3
let g:netrw_browse_split = 4
let g:netrw_altv = 1
let g:netrw_winsize = 25
" let g:netrw_list_hide=netrw_gitignore#Hide()
" let g:netrw_list_hide=',\\(^\\|\\s\\s\\)\\zs\\.\\S\\+'
augroup ProjectDrawer
autocmd!
autocmd VimEnter * :Vexplore
augroup END

" ctags setup
command! MakeTags !ctags -R .

" colorschemes config
colorscheme Monokai

" airline config
" set laststatus=2
let g:airline#extensions#tabline#enabled = 1
let g:airline#extensions#tabline#left_sep = ' '
let g:airline#extensions#tabline#left_alt_sep = '|'

" CtrlP config
let g:ctrlp_map = '<c-p>'
let g:ctrlp_cmd = 'CtrlP'
let g:ctrlp_working_path_mode = 'ra'
let g:ctrlp_user_command = 'find %s -type f'
\`\`\`

## Easy Motion [#easy-motion]

| Motion Command                      | Description                           |
| ----------------------------------- | ------------------------------------- |
| \`<leader><leader> w\`                | Start of word forwards                |
| \`<leader><leader> b\`                | Start of word backwards               |
| \`<leader><leader> j\`                | Start of line forwards                |
| \`<leader><leader> k\`                | Start of line backwards               |
| \`<leader><leader> s <char>\`         | Search character                      |
| \`<leader><leader> f <char>\`         | Find character forwards               |
| \`<leader><leader> F <char>\`         | Find character backwards              |
| \`<leader><leader> t <char>\`         | Til character forwards                |
| \`<leader><leader> T <char>\`         | Til character backwards               |
| \`<leader><leader> l\`                | Matches begin & end of word forwards  |
| \`<leader><leader> h\`                | Matches begin & end of word backwards |
| \`<leader><leader> e\`                | End of word forwards                  |
| \`<leader><leader> ge\`               | End of word backwards                 |
| \`<leader><leader> / <char>... <CR>\` | Search n-character                    |
| \`<leader><leader><leader> bdt\`      | Til character                         |
| \`<leader><leader><leader> bdw\`      | Start of word                         |
| \`<leader><leader><leader> bde\`      | End of word                           |
| \`<leader><leader><leader> bdjk\`     | Start of line                         |
| \`<leader><leader><leader> j\`        | Jump to anywhere motion               |

## Quick Fix [#quick-fix]

| 命令      | 作用                         |
| :-------- | :--------------------------- |
| \`:cnext\`  | 跳转到下一项                 |
| \`:cprev\`  | 跳转到上一项                 |
| \`:cfirst\` | 跳转到第一项                 |
| \`:clast\`  | 跳转到最后一项               |
| \`:cnfile\` | 跳转到下一个文件中的第一项   |
| \`:cpfile\` | 跳转到上一个文件中的最后一项 |
| \`:cc N\`   | 跳转到第 n 项                |
| \`:copen\`  | 打开 Quick Fix 窗口          |
| \`:cclose\` | 关闭 Quick Fix 窗口          |

## \`ctags\` [#ctags]

Generate tags:

\`\`\`vim
command! MakeTags !ctags -R .
\`\`\`

Navigation commands:

| 命令               | 作用                                                    |
| :----------------- | :------------------------------------------------------ |
| \`<C-]>\`            | 跳转到匹配当前光标所在关键字的第一处标签                |
| \`g<C-]>\`           | 跳转至匹配当前光标所在的关键字                          |
| \`:tag {keyword}\`   | 跳转到匹配 \`{keyword}\` 的第一处标签                     |
| \`:tjump {keyword}\` | 提示用户从匹配 \`{keyword}\` 的多处标签中指定一处进行跳转 |
| \`:pop\` 或 \`<C-t>\`  | 反向遍历标签历史                                        |
| \`:tag\`             | 正向遍历标签历史                                        |
| \`:tnext\`           | 跳转到下一处匹配的标签                                  |
| \`:tprev\`           | 跳转到上一处匹配的标签                                  |
| \`:tfirst\`          | 跳转到第一处匹配的标签                                  |
| \`:tlast\`           | 跳转到最后一处匹配的标签                                |
| \`:tselect\`         | 提示用户从标签匹配列表中选择一项进行跳转                |

## Completion [#completion]

在 \`insert\` 模式下:

| 命令         | 补全类型         |
| :----------- | :--------------- |
| \`<C-n>\`      | 普通关键字       |
| \`<C-x><C-n>\` | 当前缓冲区关键字 |
| \`<C-x><C-i>\` | 包含文件关键字   |
| \`<C-x><C-]>\` | tag 关键字       |
| \`<C-x><C-k>\` | 字典查找         |
| \`<C-x><C-l>\` | 整行补全         |
| \`<C-x><C-f>\` | 文件名补全       |
| \`<C-x><C-o>\` | 全能（Omni）补全 |

弹出式菜单操作:

| 按键操作            | 作用                                  |
| :------------------ | :------------------------------------ |
| \`<C-n>\`             | 使用来自补全列表的下一个匹配项        |
| \`<C-p>\`             | 使用来自补全列表的上一个匹配项        |
| \`<Down>\`            | 选择来自补全列表的下一个匹配项        |
| \`<Up>\`              | 选择来自补全列表的上一个匹配项        |
| \`<C-y>\`             | 确认使用当前选中的匹配项              |
| \`<C-e>\`             | 还原最早输入的文本(从自动补全中 exit) |
| \`<C-h>\` (与 \`<BS>\`) | 从当前匹配项中删除一个字符            |
| \`<C-l>\`             | 从当前匹配项中增加一个字符            |
| \`{char}\`            | 中止自动补全并插入字符 \`{char}\`       |

## Git [#git]

Vim fugitive commands:

| Command   | Description                          |
| :-------- | :----------------------------------- |
| \`Gblame\`  | View git blame (press \`o\` on commit) |
| \`Glog\`    | View git log (\`[q\`/\`]q\`/\`[Q\`/\`]Q\`)   |
| \`Gdiff\`   | View git diff                        |
| \`Gcommit\` | Git commit                           |
| \`Gstatus\` | Git status                           |
| \`Gpull\`   | Git pull                             |
| \`Gpush\`   | Git push                             |
`:null}var a=e=>[{content:`Configuration`,id:`configuration`},{content:"Install awesome `vimrc`:"},{content:"Custom configuration (`~/.vim_runtime/my_configs.vim`):"},{content:`Color Scheme`,id:`color-scheme`},{content:`Vim color scheme configuration:`},{content:"`:colorscheme {theme}` - 切换颜色主题"},{content:"`:AirlineTheme {theme}` - 切换 Airline 主题"},{content:"`:find` - 内置模糊文件搜索"},{content:`Easy Motion`,id:`easy-motion`},{content:`| Motion Command       | Description            |
| -------------------- | ---------------------- |
| \`<leader><leader> w\` | Start of word forwards |`,table:`table-0`},{content:`| Motion Command       | Description             |
| -------------------- | ----------------------- |
| \`<leader><leader> b\` | Start of word backwards |`,table:`table-0`},{content:`| Motion Command       | Description            |
| -------------------- | ---------------------- |
| \`<leader><leader> j\` | Start of line forwards |`,table:`table-0`},{content:`| Motion Command       | Description             |
| -------------------- | ----------------------- |
| \`<leader><leader> k\` | Start of line backwards |`,table:`table-0`},{content:`| Motion Command              | Description      |
| --------------------------- | ---------------- |
| \`<leader><leader> s <char>\` | Search character |`,table:`table-0`},{content:`| Motion Command              | Description             |
| --------------------------- | ----------------------- |
| \`<leader><leader> f <char>\` | Find character forwards |`,table:`table-0`},{content:`| Motion Command              | Description              |
| --------------------------- | ------------------------ |
| \`<leader><leader> F <char>\` | Find character backwards |`,table:`table-0`},{content:`| Motion Command              | Description            |
| --------------------------- | ---------------------- |
| \`<leader><leader> t <char>\` | Til character forwards |`,table:`table-0`},{content:`| Motion Command              | Description             |
| --------------------------- | ----------------------- |
| \`<leader><leader> T <char>\` | Til character backwards |`,table:`table-0`},{content:`| Motion Command       | Description                          |
| -------------------- | ------------------------------------ |
| \`<leader><leader> l\` | Matches begin & end of word forwards |`,table:`table-0`},{content:`| Motion Command       | Description                           |
| -------------------- | ------------------------------------- |
| \`<leader><leader> h\` | Matches begin & end of word backwards |`,table:`table-0`},{content:`| Motion Command       | Description          |
| -------------------- | -------------------- |
| \`<leader><leader> e\` | End of word forwards |`,table:`table-0`},{content:`| Motion Command        | Description           |
| --------------------- | --------------------- |
| \`<leader><leader> ge\` | End of word backwards |`,table:`table-0`},{content:`| Motion Command                      | Description        |
| ----------------------------------- | ------------------ |
| \`<leader><leader> / <char>... <CR>\` | Search n-character |`,table:`table-0`},{content:`| Motion Command                 | Description   |
| ------------------------------ | ------------- |
| \`<leader><leader><leader> bdt\` | Til character |`,table:`table-0`},{content:`| Motion Command                 | Description   |
| ------------------------------ | ------------- |
| \`<leader><leader><leader> bdw\` | Start of word |`,table:`table-0`},{content:`| Motion Command                 | Description |
| ------------------------------ | ----------- |
| \`<leader><leader><leader> bde\` | End of word |`,table:`table-0`},{content:`| Motion Command                  | Description   |
| ------------------------------- | ------------- |
| \`<leader><leader><leader> bdjk\` | Start of line |`,table:`table-0`},{content:`| Motion Command               | Description             |
| ---------------------------- | ----------------------- |
| \`<leader><leader><leader> j\` | Jump to anywhere motion |`,table:`table-0`},{content:`Quick Fix`,id:`quick-fix`},{content:`| 命令       | 作用     |
| -------- | ------ |
| \`:cnext\` | 跳转到下一项 |`,table:`table-1`},{content:`| 命令       | 作用     |
| -------- | ------ |
| \`:cprev\` | 跳转到上一项 |`,table:`table-1`},{content:`| 命令        | 作用     |
| --------- | ------ |
| \`:cfirst\` | 跳转到第一项 |`,table:`table-1`},{content:`| 命令       | 作用      |
| -------- | ------- |
| \`:clast\` | 跳转到最后一项 |`,table:`table-1`},{content:`| 命令        | 作用            |
| --------- | ------------- |
| \`:cnfile\` | 跳转到下一个文件中的第一项 |`,table:`table-1`},{content:`| 命令        | 作用             |
| --------- | -------------- |
| \`:cpfile\` | 跳转到上一个文件中的最后一项 |`,table:`table-1`},{content:`| 命令      | 作用       |
| ------- | -------- |
| \`:cc N\` | 跳转到第 n 项 |`,table:`table-1`},{content:`| 命令       | 作用              |
| -------- | --------------- |
| \`:copen\` | 打开 Quick Fix 窗口 |`,table:`table-1`},{content:`| 命令        | 作用              |
| --------- | --------------- |
| \`:cclose\` | 关闭 Quick Fix 窗口 |`,table:`table-1`},{content:"`ctags`",id:`ctags`},{content:`Generate tags:`},{content:`Navigation commands:`},{content:`| 命令      | 作用                   |
| ------- | -------------------- |
| \`<C-]>\` | 跳转到匹配当前光标所在关键字的第一处标签 |`,table:`table-2`},{content:`| 命令       | 作用              |
| -------- | --------------- |
| \`g<C-]>\` | 跳转至匹配当前光标所在的关键字 |`,table:`table-2`},{content:"| 命令               | 作用                       |\n| ---------------- | ------------------------ |\n| `:tag {keyword}` | 跳转到匹配 `{keyword}` 的第一处标签 |",table:`table-2`},{content:"| 命令                 | 作用                                 |\n| ------------------ | ---------------------------------- |\n| `:tjump {keyword}` | 提示用户从匹配 `{keyword}` 的多处标签中指定一处进行跳转 |",table:`table-2`},{content:"| 命令               | 作用       |\n| ---------------- | -------- |\n| `:pop` 或 `<C-t>` | 反向遍历标签历史 |",table:`table-2`},{content:`| 命令     | 作用       |
| ------ | -------- |
| \`:tag\` | 正向遍历标签历史 |`,table:`table-2`},{content:`| 命令       | 作用          |
| -------- | ----------- |
| \`:tnext\` | 跳转到下一处匹配的标签 |`,table:`table-2`},{content:`| 命令       | 作用          |
| -------- | ----------- |
| \`:tprev\` | 跳转到上一处匹配的标签 |`,table:`table-2`},{content:`| 命令        | 作用          |
| --------- | ----------- |
| \`:tfirst\` | 跳转到第一处匹配的标签 |`,table:`table-2`},{content:`| 命令       | 作用           |
| -------- | ------------ |
| \`:tlast\` | 跳转到最后一处匹配的标签 |`,table:`table-2`},{content:`| 命令         | 作用                   |
| ---------- | -------------------- |
| \`:tselect\` | 提示用户从标签匹配列表中选择一项进行跳转 |`,table:`table-2`},{content:`Completion`,id:`completion`},{content:"在 `insert` 模式下:"},{content:`| 命令      | 补全类型  |
| ------- | ----- |
| \`<C-n>\` | 普通关键字 |`,table:`table-3`},{content:`| 命令           | 补全类型     |
| ------------ | -------- |
| \`<C-x><C-n>\` | 当前缓冲区关键字 |`,table:`table-3`},{content:`| 命令           | 补全类型    |
| ------------ | ------- |
| \`<C-x><C-i>\` | 包含文件关键字 |`,table:`table-3`},{content:`| 命令           | 补全类型    |
| ------------ | ------- |
| \`<C-x><C-]>\` | tag 关键字 |`,table:`table-3`},{content:`| 命令           | 补全类型 |
| ------------ | ---- |
| \`<C-x><C-k>\` | 字典查找 |`,table:`table-3`},{content:`| 命令           | 补全类型 |
| ------------ | ---- |
| \`<C-x><C-l>\` | 整行补全 |`,table:`table-3`},{content:`| 命令           | 补全类型  |
| ------------ | ----- |
| \`<C-x><C-f>\` | 文件名补全 |`,table:`table-3`},{content:`| 命令           | 补全类型       |
| ------------ | ---------- |
| \`<C-x><C-o>\` | 全能（Omni）补全 |`,table:`table-3`},{content:`弹出式菜单操作:`},{content:`| 按键操作    | 作用              |
| ------- | --------------- |
| \`<C-n>\` | 使用来自补全列表的下一个匹配项 |`,table:`table-4`},{content:`| 按键操作    | 作用              |
| ------- | --------------- |
| \`<C-p>\` | 使用来自补全列表的上一个匹配项 |`,table:`table-4`},{content:`| 按键操作     | 作用              |
| -------- | --------------- |
| \`<Down>\` | 选择来自补全列表的下一个匹配项 |`,table:`table-4`},{content:`| 按键操作   | 作用              |
| ------ | --------------- |
| \`<Up>\` | 选择来自补全列表的上一个匹配项 |`,table:`table-4`},{content:`| 按键操作    | 作用           |
| ------- | ------------ |
| \`<C-y>\` | 确认使用当前选中的匹配项 |`,table:`table-4`},{content:`| 按键操作    | 作用                     |
| ------- | ---------------------- |
| \`<C-e>\` | 还原最早输入的文本(从自动补全中 exit) |`,table:`table-4`},{content:"| 按键操作               | 作用            |\n| ------------------ | ------------- |\n| `<C-h>` (与 `<BS>`) | 从当前匹配项中删除一个字符 |",table:`table-4`},{content:`| 按键操作    | 作用            |
| ------- | ------------- |
| \`<C-l>\` | 从当前匹配项中增加一个字符 |`,table:`table-4`},{content:"| 按键操作     | 作用                   |\n| -------- | -------------------- |\n| `{char}` | 中止自动补全并插入字符 `{char}` |",table:`table-4`},{content:`Git`,id:`git`},{content:`Vim fugitive commands:`},{content:"| Command  | Description                          |\n| -------- | ------------------------------------ |\n| `Gblame` | View git blame (press `o` on commit) |",table:`table-5`},{content:"| Command | Description                        |\n| ------- | ---------------------------------- |\n| `Glog`  | View git log (`[q`/`]q`/`[Q`/`]Q`) |",table:`table-5`},{content:`| Command | Description   |
| ------- | ------------- |
| \`Gdiff\` | View git diff |`,table:`table-5`},{content:`| Command   | Description |
| --------- | ----------- |
| \`Gcommit\` | Git commit  |`,table:`table-5`},{content:`| Command   | Description |
| --------- | ----------- |
| \`Gstatus\` | Git status  |`,table:`table-5`},{content:`| Command | Description |
| ------- | ----------- |
| \`Gpull\` | Git pull    |`,table:`table-5`},{content:`| Command | Description |
| ------- | ----------- |
| \`Gpush\` | Git push    |`,table:`table-5`}],o=e=>[{depth:2,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:2,url:`#color-scheme`,title:n.jsx(n.Fragment,{children:`Color Scheme`})},{depth:2,url:`#easy-motion`,title:n.jsx(n.Fragment,{children:`Easy Motion`})},{depth:2,url:`#quick-fix`,title:n.jsx(n.Fragment,{children:`Quick Fix`})},{depth:2,url:`#ctags`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ctags`})})},{depth:2,url:`#completion`,title:n.jsx(n.Fragment,{children:`Completion`})},{depth:2,url:`#git`,title:n.jsx(n.Fragment,{children:`Git`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`configuration`,children:`Configuration`}),`
`,n.jsxs(t.p,{children:[`Install `,n.jsxs(t.a,{href:`https://github.com/amix/vimrc`,children:[`awesome `,n.jsx(t.code,{children:`vimrc`})]}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/amix/vimrc ~/.vim_runtime</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.vim_runtime/install_awesome_vimrc.sh</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Custom configuration (`,n.jsx(t.code,{children:`~/.vim_runtime/my_configs.vim`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">number</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">setlocal </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">spell</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:copilot_filetypes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    \\ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;gitcommit&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v:true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    \\ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;markdown&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v:true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    \\ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;toml&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v:true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    \\ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yaml&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v:true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    \\ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`color-scheme`,children:`Color Scheme`}),`
`,n.jsx(t.p,{children:`Vim color scheme configuration:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:colorscheme {theme}`}),` - 切换颜色主题`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:AirlineTheme {theme}`}),` - 切换 Airline 主题`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:find`}),` - 内置模糊文件搜索`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">nocompatible</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">syntax </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">filetype </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugin indent on</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">shiftwidth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">softtabstop</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">spell spelllang</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">en_us</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scriptencoding </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">utf</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mouse</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mousehide</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ignorecase</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">smartcase</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :find filepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :tabnew filepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :tabp :tabn</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :b partOfFilepath</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; :ls</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">**</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wildmenu</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">set </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">wildmode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list:longest,full</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; NERDtree like setup for netrw</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:netrw_banner </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:netrw_liststyle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:netrw_browse_split </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:netrw_altv </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:netrw_winsize </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">25</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; let g:netrw_list_hide=netrw_gitignore#Hide()</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; let g:netrw_list_hide=&#x27;,\\(^\\|\\s\\s\\)\\zs\\.\\S\\+&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">augroup </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ProjectDrawer</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">autocmd!</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">autocmd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">VimEnter </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Vexplore</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">augroup </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">END</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; ctags setup</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">command! </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MakeTags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; colorschemes config</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">colorscheme </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Monokai</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; airline config</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; set laststatus=2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:airline#extensions#tabline#enabled </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:airline#extensions#tabline#left_sep </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; &#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:airline#extensions#tabline#left_alt_sep </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;|&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&quot; CtrlP config</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:ctrlp_map </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&lt;c-p&gt;&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:ctrlp_cmd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;CtrlP&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:ctrlp_working_path_mode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ra&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g:ctrlp_user_command </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;find %s -type f&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`easy-motion`,children:`Easy Motion`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`Motion Command`}),n.jsx(t.th,{children:`Description`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> w`})}),n.jsx(t.td,{children:`Start of word forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> b`})}),n.jsx(t.td,{children:`Start of word backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> j`})}),n.jsx(t.td,{children:`Start of line forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> k`})}),n.jsx(t.td,{children:`Start of line backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> s <char>`})}),n.jsx(t.td,{children:`Search character`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> f <char>`})}),n.jsx(t.td,{children:`Find character forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> F <char>`})}),n.jsx(t.td,{children:`Find character backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> t <char>`})}),n.jsx(t.td,{children:`Til character forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> T <char>`})}),n.jsx(t.td,{children:`Til character backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> l`})}),n.jsx(t.td,{children:`Matches begin & end of word forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> h`})}),n.jsx(t.td,{children:`Matches begin & end of word backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> e`})}),n.jsx(t.td,{children:`End of word forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> ge`})}),n.jsx(t.td,{children:`End of word backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader> / <char>... <CR>`})}),n.jsx(t.td,{children:`Search n-character`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader><leader> bdt`})}),n.jsx(t.td,{children:`Til character`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader><leader> bdw`})}),n.jsx(t.td,{children:`Start of word`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader><leader> bde`})}),n.jsx(t.td,{children:`End of word`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader><leader> bdjk`})}),n.jsx(t.td,{children:`Start of line`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`<leader><leader><leader> j`})}),n.jsx(t.td,{children:`Jump to anywhere motion`})]})]})]}),`
`,n.jsx(t.h2,{id:`quick-fix`,children:`Quick Fix`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cnext`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到下一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cprev`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到上一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cfirst`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到第一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:clast`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到最后一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cnfile`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到下一个文件中的第一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cpfile`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到上一个文件中的最后一项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cc N`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到第 n 项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:copen`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`打开 Quick Fix 窗口`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:cclose`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`关闭 Quick Fix 窗口`})]})]})]}),`
`,n.jsx(t.h2,{id:`ctags`,children:n.jsx(t.code,{children:`ctags`})}),`
`,n.jsx(t.p,{children:`Generate tags:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">command! </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MakeTags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctags </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Navigation commands:`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-]>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到匹配当前光标所在关键字的第一处标签`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`g<C-]>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转至匹配当前光标所在的关键字`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tag {keyword}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`跳转到匹配 `,n.jsx(t.code,{children:`{keyword}`}),` 的第一处标签`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tjump {keyword}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`提示用户从匹配 `,n.jsx(t.code,{children:`{keyword}`}),` 的多处标签中指定一处进行跳转`]})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`:pop`}),` 或 `,n.jsx(t.code,{children:`<C-t>`})]}),n.jsx(t.td,{style:{textAlign:`left`},children:`反向遍历标签历史`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tag`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`正向遍历标签历史`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tnext`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到下一处匹配的标签`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tprev`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到上一处匹配的标签`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tfirst`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到第一处匹配的标签`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tlast`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`跳转到最后一处匹配的标签`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`:tselect`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`提示用户从标签匹配列表中选择一项进行跳转`})]})]})]}),`
`,n.jsx(t.h2,{id:`completion`,children:`Completion`}),`
`,n.jsxs(t.p,{children:[`在 `,n.jsx(t.code,{children:`insert`}),` 模式下:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`命令`}),n.jsx(t.th,{style:{textAlign:`left`},children:`补全类型`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-n>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`普通关键字`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-n>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`当前缓冲区关键字`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-i>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`包含文件关键字`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-]>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`tag 关键字`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-k>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`字典查找`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-l>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`整行补全`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-f>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`文件名补全`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-x><C-o>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`全能（Omni）补全`})]})]})]}),`
`,n.jsx(t.p,{children:`弹出式菜单操作:`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`按键操作`}),n.jsx(t.th,{style:{textAlign:`left`},children:`作用`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-n>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`使用来自补全列表的下一个匹配项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-p>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`使用来自补全列表的上一个匹配项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<Down>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`选择来自补全列表的下一个匹配项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<Up>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`选择来自补全列表的上一个匹配项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-y>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`确认使用当前选中的匹配项`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-e>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`还原最早输入的文本(从自动补全中 exit)`})]}),n.jsxs(t.tr,{children:[n.jsxs(t.td,{style:{textAlign:`left`},children:[n.jsx(t.code,{children:`<C-h>`}),` (与 `,n.jsx(t.code,{children:`<BS>`}),`)`]}),n.jsx(t.td,{style:{textAlign:`left`},children:`从当前匹配项中删除一个字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`<C-l>`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`从当前匹配项中增加一个字符`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`{char}`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`中止自动补全并插入字符 `,n.jsx(t.code,{children:`{char}`})]})]})]})]}),`
`,n.jsx(t.h2,{id:`git`,children:`Git`}),`
`,n.jsx(t.p,{children:`Vim fugitive commands:`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Command`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Description`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gblame`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`View git blame (press `,n.jsx(t.code,{children:`o`}),` on commit)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Glog`})}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`View git log (`,n.jsx(t.code,{children:`[q`}),`/`,n.jsx(t.code,{children:`]q`}),`/`,n.jsx(t.code,{children:`[Q`}),`/`,n.jsx(t.code,{children:`]Q`}),`)`]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gdiff`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`View git diff`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gcommit`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Git commit`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gstatus`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Git status`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gpull`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Git pull`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Gpush`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Git push`})]})]})]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};