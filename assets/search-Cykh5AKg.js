import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Search`,tags:[`Programming`,`OS`,`Linux`,`Search`]};function i(e){return t()?'## Locate [#locate]\n\n结合 `updatedb` 命令 (该命令一般自动 1 天/次).\n\n## Type [#type]\n\nIndicate how a command name is interpreted.\n\n## Apropos [#apropos]\n\nDisplay a list of appropriate commands.\n\n## `whereis` [#whereis]\n\n## `whatis` [#whatis]\n\n## `which` [#which]\n\n## Find [#find]\n\n`find [搜索路径] [可选参数] [文件名](可加"")`:\n\n- `-name`.\n- `-iname`: 不区分大小写.\n- `-user`: `user_name` 按照所有者搜索.\n- `-nouser`: 搜索没有所有者的文件.\n- `-atime`(文件访问时间)/`-ctime`(改变文件属性)/`-mtime`(改变文件内容):\n  `-10`(十天内)/`10`(十天当天)/`+10`(十天前).\n- `-size`: 文件大小, `-25k`(小于 25k)/`25M`(25M)/`+25G`(大于 25G).\n- `-inum`: `inode_number`.\n- `-a`/`-o`: 逻辑与/逻辑或 (左右两端搜索条件).\n- `-exec system_command_list {} ;`: 对搜索结果执行操作.\n- `-ok system_command_list {} ;`: 对搜索结果执行操作.\n\n```bash\nfind . -name "*.bak" -type f\nfind . -name "*.bak" -type f -delete\n```\n\n## Grep [#grep]\n\n`grep` `[可选参数] \'字符串\' 文件名`:\n\n- `-i`: 不区分大小写\n- `-v`: 排除指定字符串\n- `-r`: recursive on directory\n- `-l`: only print matched filename\n- `--exclude`\n\nFind `FunctionalComponent` in files and open them all:\n\n```bash\ngrep -lr FunctionalComponent src --exclude=*.md | xargs code\n```\n\n## Man [#man]\n\n- `-f` 显示操作等级\n- `-k` 包含匹配\n- `-1`/`-2`/`...`/`-9` 显示命令不同操作等级的帮助\n\n1. Commands (Programs)\n   Those commands that can be executed by the user from within a shell.\n2. System calls\n   Those functions which must be performed by the kernel.\n3. Library calls\n   Most of the `libc` functions.\n4. Special files (devices)\n   Files found in `/dev`.\n5. File formats and conventions\n   The format for `/etc/passwd` and other human-readable files.\n6. Games\n7. Conventions and miscellaneous\n   Overviews of various topics, conventions, and protocols,\n   character set standards, and miscellaneous other things.\n8. System management commands\n   Commands like mount(8), many of which only root can execute.\n\n## `help` [#help]\n\n显示 shell 内部命令帮助:\n\n```bash\nhelp cd\n```\n\n## `info` [#info]\n\n显示大型帮助文档:\n\n- `enter` 进入\n- `u` 返回\n- `p` 上一节\n- `n` 下一节\n- `q` 退出\n':null}var a=e=>[{content:`Locate`,id:`locate`},{content:"结合 `updatedb` 命令 (该命令一般自动 1 天/次)."},{content:`Type`,id:`type`},{content:`Indicate how a command name is interpreted.`},{content:`Apropos`,id:`apropos`},{content:`Display a list of appropriate commands.`},{content:"`whereis`",id:`whereis`},{content:"`whatis`",id:`whatis`},{content:"`which`",id:`which`},{content:`Find`,id:`find`},{content:'`find [搜索路径] [可选参数] [文件名](可加"")`:'},{content:"`-name`."},{content:"`-iname`: 不区分大小写."},{content:"`-user`: `user_name` 按照所有者搜索."},{content:"`-nouser`: 搜索没有所有者的文件."},{content:"`-atime`(文件访问时间)/`-ctime`(改变文件属性)/`-mtime`(改变文件内容):\n`-10`(十天内)/`10`(十天当天)/`+10`(十天前)."},{content:"`-size`: 文件大小, `-25k`(小于 25k)/`25M`(25M)/`+25G`(大于 25G)."},{content:"`-inum`: `inode_number`."},{content:"`-a`/`-o`: 逻辑与/逻辑或 (左右两端搜索条件)."},{content:"`-exec system_command_list {} ;`: 对搜索结果执行操作."},{content:"`-ok system_command_list {} ;`: 对搜索结果执行操作."},{content:`Grep`,id:`grep`},{content:"`grep` `[可选参数] '字符串' 文件名`:"},{content:"`-i`: 不区分大小写"},{content:"`-v`: 排除指定字符串"},{content:"`-r`: recursive on directory"},{content:"`-l`: only print matched filename"},{content:"`--exclude`"},{content:"Find `FunctionalComponent` in files and open them all:"},{content:`Man`,id:`man`},{content:"`-f` 显示操作等级"},{content:"`-k` 包含匹配"},{content:"`-1`/`-2`/`...`/`-9` 显示命令不同操作等级的帮助"},{content:`Commands (Programs)
Those commands that can be executed by the user from within a shell.`},{content:`System calls
Those functions which must be performed by the kernel.`},{content:"Library calls\nMost of the `libc` functions."},{content:"Special files (devices)\nFiles found in `/dev`."},{content:"File formats and conventions\nThe format for `/etc/passwd` and other human-readable files."},{content:`Games`},{content:`Conventions and miscellaneous
Overviews of various topics, conventions, and protocols,
character set standards, and miscellaneous other things.`},{content:`System management commands
Commands like mount(8), many of which only root can execute.`},{content:"`help`",id:`help`},{content:`显示 shell 内部命令帮助:`},{content:"`info`",id:`info`},{content:`显示大型帮助文档:`},{content:"`enter` 进入"},{content:"`u` 返回"},{content:"`p` 上一节"},{content:"`n` 下一节"},{content:"`q` 退出"}],o=e=>[{depth:2,url:`#locate`,title:n.jsx(n.Fragment,{children:`Locate`})},{depth:2,url:`#type`,title:n.jsx(n.Fragment,{children:`Type`})},{depth:2,url:`#apropos`,title:n.jsx(n.Fragment,{children:`Apropos`})},{depth:2,url:`#whereis`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`whereis`})})},{depth:2,url:`#whatis`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`whatis`})})},{depth:2,url:`#which`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`which`})})},{depth:2,url:`#find`,title:n.jsx(n.Fragment,{children:`Find`})},{depth:2,url:`#grep`,title:n.jsx(n.Fragment,{children:`Grep`})},{depth:2,url:`#man`,title:n.jsx(n.Fragment,{children:`Man`})},{depth:2,url:`#help`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`help`})})},{depth:2,url:`#info`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`info`})})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`locate`,children:`Locate`}),`
`,n.jsxs(t.p,{children:[`结合 `,n.jsx(t.code,{children:`updatedb`}),` 命令 (该命令一般自动 1 天/次).`]}),`
`,n.jsx(t.h2,{id:`type`,children:`Type`}),`
`,n.jsx(t.p,{children:`Indicate how a command name is interpreted.`}),`
`,n.jsx(t.h2,{id:`apropos`,children:`Apropos`}),`
`,n.jsx(t.p,{children:`Display a list of appropriate commands.`}),`
`,n.jsx(t.h2,{id:`whereis`,children:n.jsx(t.code,{children:`whereis`})}),`
`,n.jsx(t.h2,{id:`whatis`,children:n.jsx(t.code,{children:`whatis`})}),`
`,n.jsx(t.h2,{id:`which`,children:n.jsx(t.code,{children:`which`})}),`
`,n.jsx(t.h2,{id:`find`,children:`Find`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`find [搜索路径] [可选参数] [文件名](可加"")`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-name`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-iname`}),`: 不区分大小写.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-user`}),`: `,n.jsx(t.code,{children:`user_name`}),` 按照所有者搜索.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-nouser`}),`: 搜索没有所有者的文件.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-atime`}),`(文件访问时间)/`,n.jsx(t.code,{children:`-ctime`}),`(改变文件属性)/`,n.jsx(t.code,{children:`-mtime`}),`(改变文件内容):
`,n.jsx(t.code,{children:`-10`}),`(十天内)/`,n.jsx(t.code,{children:`10`}),`(十天当天)/`,n.jsx(t.code,{children:`+10`}),`(十天前).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-size`}),`: 文件大小, `,n.jsx(t.code,{children:`-25k`}),`(小于 25k)/`,n.jsx(t.code,{children:`25M`}),`(25M)/`,n.jsx(t.code,{children:`+25G`}),`(大于 25G).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-inum`}),`: `,n.jsx(t.code,{children:`inode_number`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-a`}),`/`,n.jsx(t.code,{children:`-o`}),`: 逻辑与/逻辑或 (左右两端搜索条件).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-exec system_command_list {} ;`}),`: 对搜索结果执行操作.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-ok system_command_list {} ;`}),`: 对搜索结果执行操作.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">find </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-name </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*.bak&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-type f</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">find </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-name </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;*.bak&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-type f -delete</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`grep`,children:`Grep`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`grep`}),` `,n.jsx(t.code,{children:`[可选参数] '字符串' 文件名`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-i`}),`: 不区分大小写`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-v`}),`: 排除指定字符串`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-r`}),`: recursive on directory`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-l`}),`: only print matched filename`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`--exclude`})}),`
`]}),`
`,n.jsxs(t.p,{children:[`Find `,n.jsx(t.code,{children:`FunctionalComponent`}),` in files and open them all:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-lr FunctionalComponent src --exclude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.md </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xargs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">code</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`man`,children:`Man`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-f`}),` 显示操作等级`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-k`}),` 包含匹配`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-1`}),`/`,n.jsx(t.code,{children:`-2`}),`/`,n.jsx(t.code,{children:`...`}),`/`,n.jsx(t.code,{children:`-9`}),` 显示命令不同操作等级的帮助`]}),`
`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Commands (Programs)
Those commands that can be executed by the user from within a shell.`}),`
`,n.jsx(t.li,{children:`System calls
Those functions which must be performed by the kernel.`}),`
`,n.jsxs(t.li,{children:[`Library calls
Most of the `,n.jsx(t.code,{children:`libc`}),` functions.`]}),`
`,n.jsxs(t.li,{children:[`Special files (devices)
Files found in `,n.jsx(t.code,{children:`/dev`}),`.`]}),`
`,n.jsxs(t.li,{children:[`File formats and conventions
The format for `,n.jsx(t.code,{children:`/etc/passwd`}),` and other human-readable files.`]}),`
`,n.jsx(t.li,{children:`Games`}),`
`,n.jsx(t.li,{children:`Conventions and miscellaneous
Overviews of various topics, conventions, and protocols,
character set standards, and miscellaneous other things.`}),`
`,n.jsx(t.li,{children:`System management commands
Commands like mount(8), many of which only root can execute.`}),`
`]}),`
`,n.jsx(t.h2,{id:`help`,children:n.jsx(t.code,{children:`help`})}),`
`,n.jsx(t.p,{children:`显示 shell 内部命令帮助:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">help </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cd</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`info`,children:n.jsx(t.code,{children:`info`})}),`
`,n.jsx(t.p,{children:`显示大型帮助文档:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`enter`}),` 进入`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`u`}),` 返回`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`p`}),` 上一节`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`n`}),` 下一节`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`q`}),` 退出`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};