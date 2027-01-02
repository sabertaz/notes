import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Commands`,tags:[`Programming`,`Git`]};function i(e){return t()?`## Add [#add]

交互式的选择 add 特定部分:

\`\`\`bash
git add -p
\`\`\`

对于新文件, 使用 \`git add -N\` 来跟踪文件:

\`\`\`bash
git add -N <filename>
git add -p <filename>
\`\`\`

## Remove [#remove]

完全删除文件

\`\`\`bash
git rm filename
\`\`\`

\`--cached\`: 保留磁盘文件(仅从 git 库移除文件)

\`\`\`bash
git rm --cached filename
\`\`\`

## Move [#move]

\`\`\`bash
git mv old_path new_path
\`\`\`

## Clean [#clean]

Remove untracked files from the working tree:

\`\`\`bash
# Remove untracked files:
git clean -f

# Remove untracked files and folders:
git clean -fd

# Dry run:
git clean -n
\`\`\`

## Stash [#stash]

临时地保存一些还没有提交的工作,
以便在分支上不需要提交未完成工作就可以清理工作目录:

- git stash: 备份当前的工作区的内容, 将当前的工作区内容保存到 Git 栈
- git stash apply/pop: 从 Git 栈中读取最近一次保存的内容, 恢复工作区的相关内容
- git stash branch \`<branch>\`: 新建分支, 并在该分支上恢复储藏内容
- git stash list: 显示 Git 栈内的所有备份
- git stash clear: 清空 Git 栈

\`\`\`bash
# git stash popup
git stash show -p stash@{0} | git apply -R
\`\`\`

Pop a single file:

\`\`\`bash
git restore -s stash@{0} -- <filename>
git checkout stash@{0} -- <filename>
\`\`\`

## Revert [#revert]

- 重新提交前 n 次的 commit

\`\`\`bash
git revert -n
\`\`\`

## Reset [#reset]

\`\`\`bash
git reset $(git merge-base master $(git rev-parse --abbrev-ref HEAD))
\`\`\`

- \`git rev-parse --abbrev-rev HEAD\`
  will return the name of the branch currently on.
- \`git merge-base master $(name of your branch)\`
  will find the best common ancestor between master and current branch.
- \`git reset $(hash of the branch creation)\`
  will undo all the commits, merges, rebase
  (preserving changes to the code).

## Show [#show]

- 查看其他分支 或 提交点的文件状态

\`\`\`bash
git show branchName/commitHash:fileName
\`\`\`

## Alias [#alias]

- !: 执行外部命令

\`\`\`bash
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status

git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'

git config --global alias.visual '!gitk'
\`\`\`

## Bisect [#bisect]

通过二分查找快速定位问题提交:

\`\`\`bash
git bisect start
git bisect good 42bf0c8df2
git bisect bad 57613f8c56
git bisect good # Current commit is good.
git bisect bad # Current commit is bad.
\`\`\`

## Reverse List [#reverse-list]

Lists commit objects in reverse chronological order:

\`\`\`bash
git rev-list --count HEAD
git rev-parse --short HEAD
\`\`\`

## Filter Branch [#filter-branch]

根据某些规则来重写大量的提交记录,
例如从任何地方删除文件,
或者通过过滤一个仓库中的一个单独的子目录以提取出一个项目:

\`\`\`bash
git rev-list --objects --all
\\ | grep "$(git verify-pack -v .git/objects/pack/*.idx
\\ | sort -k 3 -n | tail -5 | awk '{print$1}')"
git filter-branch -f --prune-empty --index-filter
\\ 'git rm -rf --cached --ignore-unmatch your-file-name'
\\ --tag-name-filter cat -- --all
\`\`\`

## Filter Repo [#filter-repo]

[git-filter-repo](https://github.com/newren/git-filter-repo) 是 \`git filter-branch\` 的现代替代品,
速度更快且更安全:

\`\`\`bash
sudo pacman -S git-filter-repo
\`\`\`

删除指定文件/目录的全部历史:

\`\`\`bash
# 删除单个文件
git filter-repo --path path/to/large-file --invert-paths

# 删除多个文件/目录
git filter-repo \\
  --path Java/JavaBasic.docx \\
  --path .yarn/releases/ \\
  --path yarn.lock \\
  --invert-paths

# 按大小阈值删除 (>10MB)
git filter-repo --strip-blobs-bigger-than 10M

# 使用 glob 模式
git filter-repo --path-glob 'OS/.fuse_hidden*' --invert-paths
\`\`\`

## Cherry Pick [#cherry-pick]

获得在单个提交中引入的变更, 然后尝试将作为一个新的提交引入到你当前分支上.

## List Files [#list-files]

列出索引中的文件, 或查看工作目录状态:

\`\`\`bash
# 列出所有已跟踪文件
git ls-files

# 只列出未跟踪文件
git ls-files --others

# 排除 .gitignore 中的文件
git ls-files --exclude-standard

# 列出未跟踪文件并统计数量
git ls-files --others --exclude-standard | wc -l

# 只列出特定目录的文件
git ls-files path/to/directory/

# 显示文件详细模式 (ls -l)
git ls-files -l

# 显示被删除的文件 (已从索引移除但未提交)
git ls-files --deleted
\`\`\`
`:null}var a=e=>[{content:`Add`,id:`add`},{content:`交互式的选择 add 特定部分:`},{content:"对于新文件, 使用 `git add -N` 来跟踪文件:"},{content:`Remove`,id:`remove`},{content:`完全删除文件`},{content:"`--cached`: 保留磁盘文件(仅从 git 库移除文件)"},{content:`Move`,id:`move`},{content:`Clean`,id:`clean`},{content:`Remove untracked files from the working tree:`},{content:`Stash`,id:`stash`},{content:`临时地保存一些还没有提交的工作,
以便在分支上不需要提交未完成工作就可以清理工作目录:`},{content:`git stash: 备份当前的工作区的内容, 将当前的工作区内容保存到 Git 栈`},{content:`git stash apply/pop: 从 Git 栈中读取最近一次保存的内容, 恢复工作区的相关内容`},{content:"git stash branch `<branch>`: 新建分支, 并在该分支上恢复储藏内容"},{content:`git stash list: 显示 Git 栈内的所有备份`},{content:`git stash clear: 清空 Git 栈`},{content:`Pop a single file:`},{content:`Revert`,id:`revert`},{content:`重新提交前 n 次的 commit`},{content:`Reset`,id:`reset`},{content:"`git rev-parse --abbrev-rev HEAD`\nwill return the name of the branch currently on."},{content:"`git merge-base master $(name of your branch)`\nwill find the best common ancestor between master and current branch."},{content:`\`git reset $(hash of the branch creation)\`
will undo all the commits, merges, rebase
(preserving changes to the code).`},{content:`Show`,id:`show`},{content:`查看其他分支 或 提交点的文件状态`},{content:`Alias`,id:`alias`},{content:`!: 执行外部命令`},{content:`Bisect`,id:`bisect`},{content:`通过二分查找快速定位问题提交:`},{content:`Reverse List`,id:`reverse-list`},{content:`Lists commit objects in reverse chronological order:`},{content:`Filter Branch`,id:`filter-branch`},{content:`根据某些规则来重写大量的提交记录,
例如从任何地方删除文件,
或者通过过滤一个仓库中的一个单独的子目录以提取出一个项目:`},{content:`Filter Repo`,id:`filter-repo`},{content:"git-filter-repo 是 `git filter-branch` 的现代替代品,\n速度更快且更安全:"},{content:`删除指定文件/目录的全部历史:`},{content:`Cherry Pick`,id:`cherry-pick`},{content:`获得在单个提交中引入的变更, 然后尝试将作为一个新的提交引入到你当前分支上.`},{content:`List Files`,id:`list-files`},{content:`列出索引中的文件, 或查看工作目录状态:`}],o=e=>[{depth:2,url:`#add`,title:n.jsx(n.Fragment,{children:`Add`})},{depth:2,url:`#remove`,title:n.jsx(n.Fragment,{children:`Remove`})},{depth:2,url:`#move`,title:n.jsx(n.Fragment,{children:`Move`})},{depth:2,url:`#clean`,title:n.jsx(n.Fragment,{children:`Clean`})},{depth:2,url:`#stash`,title:n.jsx(n.Fragment,{children:`Stash`})},{depth:2,url:`#revert`,title:n.jsx(n.Fragment,{children:`Revert`})},{depth:2,url:`#reset`,title:n.jsx(n.Fragment,{children:`Reset`})},{depth:2,url:`#show`,title:n.jsx(n.Fragment,{children:`Show`})},{depth:2,url:`#alias`,title:n.jsx(n.Fragment,{children:`Alias`})},{depth:2,url:`#bisect`,title:n.jsx(n.Fragment,{children:`Bisect`})},{depth:2,url:`#reverse-list`,title:n.jsx(n.Fragment,{children:`Reverse List`})},{depth:2,url:`#filter-branch`,title:n.jsx(n.Fragment,{children:`Filter Branch`})},{depth:2,url:`#filter-repo`,title:n.jsx(n.Fragment,{children:`Filter Repo`})},{depth:2,url:`#cherry-pick`,title:n.jsx(n.Fragment,{children:`Cherry Pick`})},{depth:2,url:`#list-files`,title:n.jsx(n.Fragment,{children:`List Files`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`add`,children:`Add`}),`
`,n.jsx(t.p,{children:`交互式的选择 add 特定部分:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -p</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`对于新文件, 使用 `,n.jsx(t.code,{children:`git add -N`}),` 来跟踪文件:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -N </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`remove`,children:`Remove`}),`
`,n.jsx(t.p,{children:`完全删除文件`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rm filename</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`--cached`}),`: 保留磁盘文件(仅从 git 库移除文件)`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rm --cached filename</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`move`,children:`Move`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mv old_path new_path</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`clean`,children:`Clean`}),`
`,n.jsx(t.p,{children:`Remove untracked files from the working tree:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Remove untracked files:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clean -f</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Remove untracked files and folders:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clean -fd</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Dry run:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clean -n</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`stash`,children:`Stash`}),`
`,n.jsx(t.p,{children:`临时地保存一些还没有提交的工作,
以便在分支上不需要提交未完成工作就可以清理工作目录:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`git stash: 备份当前的工作区的内容, 将当前的工作区内容保存到 Git 栈`}),`
`,n.jsx(t.li,{children:`git stash apply/pop: 从 Git 栈中读取最近一次保存的内容, 恢复工作区的相关内容`}),`
`,n.jsxs(t.li,{children:[`git stash branch `,n.jsx(t.code,{children:`<branch>`}),`: 新建分支, 并在该分支上恢复储藏内容`]}),`
`,n.jsx(t.li,{children:`git stash list: 显示 Git 栈内的所有备份`}),`
`,n.jsx(t.li,{children:`git stash clear: 清空 Git 栈`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># git stash popup</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">stash show -p stash</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -R</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Pop a single file:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">restore -s stash</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout stash</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`revert`,children:`Revert`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`重新提交前 n 次的 commit`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">revert -n</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`reset`,children:`Reset`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">merge-base master </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-parse --abbrev-ref HEAD</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git rev-parse --abbrev-rev HEAD`}),`
will return the name of the branch currently on.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git merge-base master $(name of your branch)`}),`
will find the best common ancestor between master and current branch.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git reset $(hash of the branch creation)`}),`
will undo all the commits, merges, rebase
(preserving changes to the code).`]}),`
`]}),`
`,n.jsx(t.h2,{id:`show`,children:`Show`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`查看其他分支 或 提交点的文件状态`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">show branchName/commitHash</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fileName</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`alias`,children:`Alias`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`!: 执行外部命令`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.co checkout</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.br branch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.ci commit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.st status</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.unstage </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;reset HEAD --&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.last </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;log -1 HEAD&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config --global alias.visual </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;!gitk&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`bisect`,children:`Bisect`}),`
`,n.jsx(t.p,{children:`通过二分查找快速定位问题提交:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bisect start</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bisect good </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">42bf0c8df2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bisect bad </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">57613f8c56</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bisect good </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Current commit is good.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bisect bad </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Current commit is bad.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`reverse-list`,children:`Reverse List`}),`
`,n.jsx(t.p,{children:`Lists commit objects in reverse chronological order:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --count HEAD</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-parse --short HEAD</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`filter-branch`,children:`Filter Branch`}),`
`,n.jsx(t.p,{children:`根据某些规则来重写大量的提交记录,
例如从任何地方删除文件,
或者通过过滤一个仓库中的一个单独的子目录以提取出一个项目:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --objects --all</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">git verify-pack -v .git/objects/pack/*.idx</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ | sort -k 3 -n | tail -5 | awk &#x27;{print$1}&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-branch -f --prune-empty --index-filter</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git rm -rf --cached --ignore-unmatch your-file-name&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--tag-name-filter cat -- --all</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`filter-repo`,children:`Filter Repo`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/newren/git-filter-repo`,children:`git-filter-repo`}),` 是 `,n.jsx(t.code,{children:`git filter-branch`}),` 的现代替代品,
速度更快且更安全:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S git-filter-repo</span></span>`}})})}),`
`,n.jsx(t.p,{children:`删除指定文件/目录的全部历史:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 删除单个文件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-repo --path path/to/large-file --invert-paths</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 删除多个文件/目录</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-repo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path Java/JavaBasic.docx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path .yarn/releases/ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path yarn.lock </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --invert-paths</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 按大小阈值删除 (&gt;10MB)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-repo --strip-blobs-bigger-than </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10M</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 使用 glob 模式</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-repo --path-glob </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;OS/.fuse_hidden*&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--invert-paths</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`cherry-pick`,children:`Cherry Pick`}),`
`,n.jsx(t.p,{children:`获得在单个提交中引入的变更, 然后尝试将作为一个新的提交引入到你当前分支上.`}),`
`,n.jsx(t.h2,{id:`list-files`,children:`List Files`}),`
`,n.jsx(t.p,{children:`列出索引中的文件, 或查看工作目录状态:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出所有已跟踪文件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 只列出未跟踪文件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files --others</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 排除 .gitignore 中的文件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files --exclude-standard</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出未跟踪文件并统计数量</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files --others --exclude-standard </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 只列出特定目录的文件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files path/to/directory/</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 显示文件详细模式 (ls -l)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files -l</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 显示被删除的文件 (已从索引移除但未提交)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls-files --deleted</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};