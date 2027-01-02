import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Commands`,tags:[`Programming`,`OS`,`Linux`,`Commands`]};function i(e){return t()?"## Priority [#priority]\n\n1. 包含路径命令 `./vmtools.pl`.\n2. 别名命令.\n3. Bash 内部命令.\n4. `$PATH` 包含目录内的命令 (`/bin`/`/sbin`).\n\n## Structure [#structure]\n\n```bash\nman hier\n```\n\n通过源码包安装的软件，可以通过 `./configure --prefix=/opt/`.\n\n- `/usr/src`: Kernel source code\n- `/usr/share/applications`: Desktop shortcuts\n- `/usr/share/fonts/truetype`: True Type Fonts (`TTF`)\n- `/usr/share/fonts/opentype`: Open Type Fonts (`OTF`)\n- `/etc/nginx`: Nginx\n\n## `ls` [#ls]\n\n- `-lh`: long human.\n- `-ld`: long directory.\n- `-i inode --color=auto`\n\n权限 (user/group/other) 引用计数 user group 文件大小 文件修改时间 文件名.\n\n## `cd` [#cd]\n\n- `-`: 上次目录.\n- `..`: 上级目录.\n\n## `pwd` [#pwd]\n\nprint working directory\n\n## `rm` [#rm]\n\n- `-r` delete directory\n- `-f` delete by force\n- `-i` 显示确认信息\n\n## `cp` [#cp]\n\n- `-r` copy directory\n- `-p` copy property\n- `-d` copy link\n- `-a` `--all` (`-pdr`)\n- `-i` 显示确认信息\n\n## `mv` [#mv]\n\n无需参数 (改名 + 移动)\n\n- `-i` 显示确认信息\n\n## `ln` [#ln]\n\nCreate `.bak/.hard` (硬链接) and `.soft` (软链接：创建链接时填写绝对路径):\n\n- A hard link always points a filename to data on a storage device.\n- A soft link always points a filename to another filename,\n  which then points to information on a storage device.\n\n```bash\nln [源文件] [New Hard Link File]\nln -s [源文件] [New Soft Link File]\n```\n\n## History [#history]\n\n- `-c` 清除历史命令\n- `-w` (`~/.bash_history`) 保存历史命令\n- `/etc/profile` 中修改 `HISTSIZE`\n- `!n`/`!!`/`!字符串` 重复执行第 n 条/上一条/指定开头的历史命令\n\n```bash\n# repeat history command\n!number\n```\n\n### Reverse [#reverse]\n\nPress `ctrl-r` 提示符改变, 显示我们正在执行反向增量搜索.\n搜索过程是`反向的`，因为我们按照从`现在`到`过去`某个时间段的顺序来搜寻.\n下一步, 我们开始输入要查找的文本搜索返回我们需要的结果.\n(`enter` to execute, `ctrl-j` to copy)\n\n### Shortcuts [#shortcuts]\n\n| command  | function                             |\n| :------- | :----------------------------------- |\n| `Ctrl-p` | 移动到上一个历史条目                 |\n| `Ctrl-n` | 移动到下一个历史条目                 |\n| `Alt-<`  | 移动到历史列表开头                   |\n| `Alt->`  | 移动到历史列表结尾                   |\n| `Ctrl-r` | 反向增量搜索                         |\n| `Alt-p`  | 反向搜索，非增量搜索                 |\n| `Alt-n`  | 向前搜索，非增量                     |\n| `Ctrl-o` | 执行历史列表中的当前项，并移到下一个 |\n\n## References [#references]\n\n- Arch Linux [wiki](https://wiki.archlinux.org)\n- Linux [cheat sheets](https://github.com/trimstray/the-book-of-secret-knowledge)\n- Modern beautiful Linux [manual pages](https://dashdash.io)\n- [`TLDR`](https://github.com/tldr-pages/tldr)\n":null}var a=e=>[{content:`Priority`,id:`priority`},{content:"包含路径命令 `./vmtools.pl`."},{content:`别名命令.`},{content:`Bash 内部命令.`},{content:"`$PATH` 包含目录内的命令 (`/bin`/`/sbin`)."},{content:`Structure`,id:`structure`},{content:"通过源码包安装的软件，可以通过 `./configure --prefix=/opt/`."},{content:"`/usr/src`: Kernel source code"},{content:"`/usr/share/applications`: Desktop shortcuts"},{content:"`/usr/share/fonts/truetype`: True Type Fonts (`TTF`)"},{content:"`/usr/share/fonts/opentype`: Open Type Fonts (`OTF`)"},{content:"`/etc/nginx`: Nginx"},{content:"`ls`",id:`ls`},{content:"`-lh`: long human."},{content:"`-ld`: long directory."},{content:"`-i inode --color=auto`"},{content:`权限 (user/group/other) 引用计数 user group 文件大小 文件修改时间 文件名.`},{content:"`cd`",id:`cd`},{content:"`-`: 上次目录."},{content:"`..`: 上级目录."},{content:"`pwd`",id:`pwd`},{content:`print working directory`},{content:"`rm`",id:`rm`},{content:"`-r` delete directory"},{content:"`-f` delete by force"},{content:"`-i` 显示确认信息"},{content:"`cp`",id:`cp`},{content:"`-r` copy directory"},{content:"`-p` copy property"},{content:"`-d` copy link"},{content:"`-a` `--all` (`-pdr`)"},{content:"`-i` 显示确认信息"},{content:"`mv`",id:`mv`},{content:`无需参数 (改名 + 移动)`},{content:"`-i` 显示确认信息"},{content:"`ln`",id:`ln`},{content:"Create `.bak/.hard` (硬链接) and `.soft` (软链接：创建链接时填写绝对路径):"},{content:`A hard link always points a filename to data on a storage device.`},{content:`A soft link always points a filename to another filename,
which then points to information on a storage device.`},{content:`History`,id:`history`},{content:"`-c` 清除历史命令"},{content:"`-w` (`~/.bash_history`) 保存历史命令"},{content:"`/etc/profile` 中修改 `HISTSIZE`"},{content:"`!n`/`!!`/`!字符串` 重复执行第 n 条/上一条/指定开头的历史命令"},{content:`Reverse`,id:`reverse`},{content:"Press `ctrl-r` 提示符改变, 显示我们正在执行反向增量搜索.\n搜索过程是`反向的`，因为我们按照从`现在`到`过去`某个时间段的顺序来搜寻.\n下一步, 我们开始输入要查找的文本搜索返回我们需要的结果.\n(`enter` to execute, `ctrl-j` to copy)"},{content:`Shortcuts`,id:`shortcuts`},{content:`| command  | function   |
| -------- | ---------- |
| \`Ctrl-p\` | 移动到上一个历史条目 |`,table:`table-0`},{content:`| command  | function   |
| -------- | ---------- |
| \`Ctrl-n\` | 移动到下一个历史条目 |`,table:`table-0`},{content:`| command | function  |
| ------- | --------- |
| \`Alt-<\` | 移动到历史列表开头 |`,table:`table-0`},{content:`| command | function  |
| ------- | --------- |
| \`Alt->\` | 移动到历史列表结尾 |`,table:`table-0`},{content:`| command  | function |
| -------- | -------- |
| \`Ctrl-r\` | 反向增量搜索   |`,table:`table-0`},{content:`| command | function   |
| ------- | ---------- |
| \`Alt-p\` | 反向搜索，非增量搜索 |`,table:`table-0`},{content:`| command | function |
| ------- | -------- |
| \`Alt-n\` | 向前搜索，非增量 |`,table:`table-0`},{content:`| command  | function           |
| -------- | ------------------ |
| \`Ctrl-o\` | 执行历史列表中的当前项，并移到下一个 |`,table:`table-0`},{content:`References`,id:`references`},{content:`Arch Linux wiki`},{content:`Linux cheat sheets`},{content:`Modern beautiful Linux manual pages`},{content:"`TLDR`"}],o=e=>[{depth:2,url:`#priority`,title:n.jsx(n.Fragment,{children:`Priority`})},{depth:2,url:`#structure`,title:n.jsx(n.Fragment,{children:`Structure`})},{depth:2,url:`#ls`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ls`})})},{depth:2,url:`#cd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`cd`})})},{depth:2,url:`#pwd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`pwd`})})},{depth:2,url:`#rm`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`rm`})})},{depth:2,url:`#cp`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`cp`})})},{depth:2,url:`#mv`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`mv`})})},{depth:2,url:`#ln`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ln`})})},{depth:2,url:`#history`,title:n.jsx(n.Fragment,{children:`History`})},{depth:3,url:`#reverse`,title:n.jsx(n.Fragment,{children:`Reverse`})},{depth:3,url:`#shortcuts`,title:n.jsx(n.Fragment,{children:`Shortcuts`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`priority`,children:`Priority`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`包含路径命令 `,n.jsx(t.code,{children:`./vmtools.pl`}),`.`]}),`
`,n.jsx(t.li,{children:`别名命令.`}),`
`,n.jsx(t.li,{children:`Bash 内部命令.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$PATH`}),` 包含目录内的命令 (`,n.jsx(t.code,{children:`/bin`}),`/`,n.jsx(t.code,{children:`/sbin`}),`).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`structure`,children:`Structure`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">man </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hier</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`通过源码包安装的软件，可以通过 `,n.jsx(t.code,{children:`./configure --prefix=/opt/`}),`.`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/usr/src`}),`: Kernel source code`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/usr/share/applications`}),`: Desktop shortcuts`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/usr/share/fonts/truetype`}),`: True Type Fonts (`,n.jsx(t.code,{children:`TTF`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/usr/share/fonts/opentype`}),`: Open Type Fonts (`,n.jsx(t.code,{children:`OTF`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/nginx`}),`: Nginx`]}),`
`]}),`
`,n.jsx(t.h2,{id:`ls`,children:n.jsx(t.code,{children:`ls`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-lh`}),`: long human.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-ld`}),`: long directory.`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`-i inode --color=auto`})}),`
`]}),`
`,n.jsx(t.p,{children:`权限 (user/group/other) 引用计数 user group 文件大小 文件修改时间 文件名.`}),`
`,n.jsx(t.h2,{id:`cd`,children:n.jsx(t.code,{children:`cd`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-`}),`: 上次目录.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`..`}),`: 上级目录.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`pwd`,children:n.jsx(t.code,{children:`pwd`})}),`
`,n.jsx(t.p,{children:`print working directory`}),`
`,n.jsx(t.h2,{id:`rm`,children:n.jsx(t.code,{children:`rm`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-r`}),` delete directory`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-f`}),` delete by force`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-i`}),` 显示确认信息`]}),`
`]}),`
`,n.jsx(t.h2,{id:`cp`,children:n.jsx(t.code,{children:`cp`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-r`}),` copy directory`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-p`}),` copy property`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-d`}),` copy link`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-a`}),` `,n.jsx(t.code,{children:`--all`}),` (`,n.jsx(t.code,{children:`-pdr`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-i`}),` 显示确认信息`]}),`
`]}),`
`,n.jsx(t.h2,{id:`mv`,children:n.jsx(t.code,{children:`mv`})}),`
`,n.jsx(t.p,{children:`无需参数 (改名 + 移动)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-i`}),` 显示确认信息`]}),`
`]}),`
`,n.jsx(t.h2,{id:`ln`,children:n.jsx(t.code,{children:`ln`})}),`
`,n.jsxs(t.p,{children:[`Create `,n.jsx(t.code,{children:`.bak/.hard`}),` (硬链接) and `,n.jsx(t.code,{children:`.soft`}),` (软链接：创建链接时填写绝对路径):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`A hard link always points a filename to data on a storage device.`}),`
`,n.jsx(t.li,{children:`A soft link always points a filename to another filename,
which then points to information on a storage device.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ln </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">源文件</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">New Hard Link File</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ln </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">源文件</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">New Soft Link File</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`history`,children:`History`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-c`}),` 清除历史命令`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-w`}),` (`,n.jsx(t.code,{children:`~/.bash_history`}),`) 保存历史命令`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/profile`}),` 中修改 `,n.jsx(t.code,{children:`HISTSIZE`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`!n`}),`/`,n.jsx(t.code,{children:`!!`}),`/`,n.jsx(t.code,{children:`!字符串`}),` 重复执行第 n 条/上一条/指定开头的历史命令`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># repeat history command</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`reverse`,children:`Reverse`}),`
`,n.jsxs(t.p,{children:[`Press `,n.jsx(t.code,{children:`ctrl-r`}),` 提示符改变, 显示我们正在执行反向增量搜索.
搜索过程是`,n.jsx(t.code,{children:`反向的`}),`，因为我们按照从`,n.jsx(t.code,{children:`现在`}),`到`,n.jsx(t.code,{children:`过去`}),`某个时间段的顺序来搜寻.
下一步, 我们开始输入要查找的文本搜索返回我们需要的结果.
(`,n.jsx(t.code,{children:`enter`}),` to execute, `,n.jsx(t.code,{children:`ctrl-j`}),` to copy)`]}),`
`,n.jsx(t.h3,{id:`shortcuts`,children:`Shortcuts`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`command`}),n.jsx(t.th,{style:{textAlign:`left`},children:`function`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Ctrl-p`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`移动到上一个历史条目`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Ctrl-n`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`移动到下一个历史条目`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Alt-<`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`移动到历史列表开头`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Alt->`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`移动到历史列表结尾`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Ctrl-r`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`反向增量搜索`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Alt-p`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`反向搜索，非增量搜索`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Alt-n`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`向前搜索，非增量`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`Ctrl-o`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`执行历史列表中的当前项，并移到下一个`})]})]})]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Arch Linux `,n.jsx(t.a,{href:`https://wiki.archlinux.org`,children:`wiki`})]}),`
`,n.jsxs(t.li,{children:[`Linux `,n.jsx(t.a,{href:`https://github.com/trimstray/the-book-of-secret-knowledge`,children:`cheat sheets`})]}),`
`,n.jsxs(t.li,{children:[`Modern beautiful Linux `,n.jsx(t.a,{href:`https://dashdash.io`,children:`manual pages`})]}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/tldr-pages/tldr`,children:n.jsx(t.code,{children:`TLDR`})})}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};