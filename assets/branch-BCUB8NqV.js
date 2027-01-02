import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Branch`,tags:[`Programming`,`Git`,`Branch`]};function i(e){return t()?`[Git Flow Extension](https://github.com/nvie/gitflow):

1. master 类型分支, 名为 \`?|master\` 或 \`master\`, 其中 \`?\` 为开发代号.
2. develop 类型分支, 名为 \`?|develop\` 或 \`develop\`, 其中 \`?\` 为开发代号.
3. feature 类型分支, 名为 \`feature/*\` 或 \`?|feature/*\` , 其中 \`*\` 为特征描述.
4. release 类型分支, 名为 \`release-*\` 或 \`?|release-*\` , 其中 \`*\` 为要发布的版本号.
5. hotfix 类型分支, 名为 \`hotfix-*\` 或 \`?|hotfix-*\` , 其中 \`*\` 为要发布的版本号.
6. issues 类型分支, 名为 \`issues/*\` 或 \`?|issues/*\` , 其中 \`*\` 为问题描述.
7. trials 类型分支, 名为 \`?%trials.*\`, \`?\` 为此分支的父分支, \`*\` 为描述的名称 (或直接为 \`?%trials\`).
8. basedOn 类型分支, 名为 \`basedOn\` 或 \`?|basedOn\`, \`?\` 为其来源的 master 分支的开发代号.
9. work 类型分支, 名为 \`work.***/basedOn-?-*\` , \`***\` 代表此描述此 work 的名称,
   \`?\` 为其所基于的分支的开发代号, 最后一个 \`*\` 代表其在 \`?|basedOn\` 上所基于的分支的版本号或状态名.

## Local [#local]

创建新分支

\`\`\`bash
git branch <new-branch-name>
\`\`\`

删除分支

\`\`\`bash
git branch -d <branch-name>
git push origin --delete <remote-branch-name>
\`\`\`

切换分支

\`\`\`bash
git checkout <branch-name>
\`\`\`

切换到新分支

\`\`\`bash
git checkout -b <new-branch-name>
\`\`\`

打印分支信息

\`\`\`bash
git branch -v(详细信息) -vv(详细远程信息) --merged(显示合并至当前分支的分支) --no-merged(显示未合并至当前分支的分支)
\`\`\`

## Remote [#remote]

- Show all remote branch:

\`\`\`bash
git branch -r
\`\`\`

本地分支跟踪远程分支(在此本地分支上运行 git pull 自动抓取), 2 种方式:

- 设置当前所在本地分支跟踪某一远程分支

\`\`\`bash
git branch -u [remoteName]/[branch]
\`\`\`

- 创建并切换至新的本地分支(跟踪某一远程分支)
  - --track: 本地分支由 git 自动命名
  - -b: 本地分支由创建者命名

\`\`\`bash
git checkout --track [new-local-branch]

git checkout -b [new-local-branch] [remoteName]/[branch]
\`\`\`

- Delete remote branch

\`\`\`bash
git push --delete origin [remote-branch-name]
\`\`\`

## Upstream [#upstream]

\`\`\`bash
git status -sb
git branch -avv
git remote show origin
\`\`\`

## Develop [#develop]

_多长期分支模式_:
master 分支与 develop 分支都是长期分支,
区别在于分支的**稳定性等级**, master > develop.

e.g. master/develop/next

- 每一次的提交都必须有意义

git 在每次提交的时候要求输入对此提交的概括, 这个概括不能为空.

正确的提交概括：更新了程序 doc
错误的提交概括：updates

- 开发型任务中的 master 类型与 develop 类型分支必须成对出现,
  master 分支的推进只能来源与 release 分支和 hotfix 分支的合并, 禁止在 master 分支上直接提交

master 分支上只有我们推送上去的稳定版本的程序, develop 分支上的程序一直处于开发状态, 不稳定.
在开发型任务中使用 gg-init 进行版本控制的初始化, 建立配套的 master ～ develop 分支对.
在使用型任务中使用 gg-work-init 进行版本控制的初始化,
拉取需要使用的稳定版本程序的 master 分支, 并初始化对应的 basedOn 分支（见 9）.

## Feature [#feature]

1. 只能从 develop 类型分支上创建.
2. 最终必须合并到 develop 类型分支.
3. 最终分支被删除.

每当有新特性需要加入的时候,
我们应该从 develop 类型分支上新建一个 feature 类型分支,
完成新特性的开发和测试后将特性合并到 develop 类型分支上.

在 develop 类型分支上使用 gg-feature-open featureName 建立并转向一个名为 feature/featureName 的新分支
在一个 feature 类型分支上使用 gg-feature-close 把这个分支的工作合并到 develop 类型分支上,
删除此分支, 完成一个特性的开发.

## Release [#release]

1. 只能从 develop 类型分支上创建.
2. 最终必须同时合并到 master 类型分支 (发布新的版本) 和 develop 类型分支 (基于新版本的进一步开发).
3. 最终分支被删除.

每当工作进入到一个较为稳定阶段的时候, 可以使用 gg-release-open versionNum 建立一个名为 release-versionNum 的临时分支,
在这个分支上允许进行小的改动 (比如修改一下 readme 文件中的版本号),
然后使用 gg-release-close 将此版本合并（发布）到 master 类型分支上, 同时合并到 develop 类型分支上, 然后删除此分支.

## Hotfix [#hotfix]

1. 只能从 master 类型分支上创建.
2. 最终必须同时合并到 master 类型分支(发布新的热补丁版本)和 develop 类型分支(基于新版本的进一步开发).
3. 最终分支被删除.

当新版本发布后发现必须马上解决的严重 bug 时,
使用 gg-hotfix-open versionNum 建立名为 hotfix-versionNum 的临时分支,
在这个分支上完成 bug 的修复,
然后使用 gg-hotfix-close 将此版本合并（发布）到 master 类型分支上,
同时合并到 develop 类型分支上, 然后删除此分支.

## Issues [#issues]

1. 只能从 develop 类型分支上创建.
2. 最终必须合并到 develop 类型分支.
3. 最终分支被删除.

每当有（比较复杂的）问题需要解决的时候,
应该从 develop 类型分支上新建一个 issues 类型分支,
完成问题的调试后合并到 develop 类型分支上.

在 develop 类型分支上使用 gg-issues-open featureName 建立并转向一个名为 issues/issuesName 的新分支,
在一个 issues 类型分支上使用 gg-issues-close 把这个分支的工作合并到 develop 类型分支上,
然后删除此分支, 解决了一个复杂的问题.
issues 类型和 feature 类型的实现方式一模一样, 仅仅有名字上面的差别.

## Trials [#trials]

- 可以从除了 release 类型分支以外的任何类型分支上创建.
- 在这个分支上请发挥想象力大胆实验:
  - 接受实验结果, 把实验过程并入父分支, 称为 good-close.
  - 实验结果不理想, 放弃实验结果, 从实验开始前重新来过, 称为 bad-close.
- 最终分支被删除.

在满足条件的分支 A 上工作, 时不时会冒出一些大胆的想法.
这个时候使用 gg-trials-open trialsName 创建并转向一个名为 A/trials.trialsName 的实验分支,
在这个分支上进行疯狂的实验.

## BasedOn [#basedon]

1. 从 name|master 建立并初始化为 name|basedOn.
2. 只能从对应的 master 分支 fork 到此分支.
3. 禁止在这个分支上提交.

这个分支是一个为了使工作流程更为清晰的缓存分支,
分支上只有从 master 稳定分支上挑选出来的自己在工作中将要（尝试）使用的稳定版本.
在 basedOn 类型分支上使用 gg-select 版本号,
从对应的 master 分支上选出一个稳定版本或使用 gg-select-the-latest 从对应的 master 分支上选择最新的版本 fork 到这个分支,
并加上 inUse-versionNum 的标签.
从 master 到此分支的行为是 fork,
即有可能此分支的 log 为
\`(init)v1.0===>v0.9=====>v0.8======>v1.3\`,
这个分支上的 commit 来源于 master, 但是其分支提交历史与 master 分支无关.

## Work [#work]

1. 只能从 basedOn 类型分支上创建.
2. 可以借助 basedOn 分支升级.

## Tag [#tag]

列出标记及其信息

\`\`\`bash
git tag
git tag -l "v1.8-"
git show <tagName(v1.4)>
\`\`\`

创建标签:

- 不加-m 会调用 core.editor)
- 省略 commit 序列,标签添加至最新提交

创建附注(annotated)标签

\`\`\`bash
git tag -a <tagName(v1.4)> [commit序列]
\`\`\`

创建轻量(lightweight)标签

\`\`\`bash
git tag <tagName(v1.4)> [commit序列]
\`\`\`

共享标签至远程库

\`\`\`bash
git push [remote-name] <tagName>
git push [remote-name] --tags
git push --follow-tags
\`\`\`

## Worktree [#worktree]

Run [parallel agents](https://code.claude.com/docs/en/common-workflows#run-parallel-claude-code-sessions-with-git-worktrees):

\`\`\`gitignore
.env
.env.local
.env.*
**/.claude/settings.local.json
\`\`\`

\`\`\`bash
git worktree add <worktree-path> <branch-name>
git worktree list
git worktree remove <worktree-path>
git worktree prune
\`\`\`
`:null}var a=e=>[{content:`Git Flow Extension:`},{content:"master 类型分支, 名为 `?|master` 或 `master`, 其中 `?` 为开发代号."},{content:"develop 类型分支, 名为 `?|develop` 或 `develop`, 其中 `?` 为开发代号."},{content:"feature 类型分支, 名为 `feature/*` 或 `?|feature/*` , 其中 `*` 为特征描述."},{content:"release 类型分支, 名为 `release-*` 或 `?|release-*` , 其中 `*` 为要发布的版本号."},{content:"hotfix 类型分支, 名为 `hotfix-*` 或 `?|hotfix-*` , 其中 `*` 为要发布的版本号."},{content:"issues 类型分支, 名为 `issues/*` 或 `?|issues/*` , 其中 `*` 为问题描述."},{content:"trials 类型分支, 名为 `?%trials.*`, `?` 为此分支的父分支, `*` 为描述的名称 (或直接为 `?%trials`)."},{content:"basedOn 类型分支, 名为 `basedOn` 或 `?|basedOn`, `?` 为其来源的 master 分支的开发代号."},{content:"work 类型分支, 名为 `work.***/basedOn-?-*` , `***` 代表此描述此 work 的名称,\n`?` 为其所基于的分支的开发代号, 最后一个 `*` 代表其在 `?|basedOn` 上所基于的分支的版本号或状态名."},{content:`Local`,id:`local`},{content:`创建新分支`},{content:`删除分支`},{content:`切换分支`},{content:`切换到新分支`},{content:`打印分支信息`},{content:`Remote`,id:`remote`},{content:`Show all remote branch:`},{content:`本地分支跟踪远程分支(在此本地分支上运行 git pull 自动抓取), 2 种方式:`},{content:`设置当前所在本地分支跟踪某一远程分支`},{content:`创建并切换至新的本地分支(跟踪某一远程分支)`},{content:`--track: 本地分支由 git 自动命名`},{content:`-b: 本地分支由创建者命名`},{content:`Delete remote branch`},{content:`Upstream`,id:`upstream`},{content:`Develop`,id:`develop`},{content:`_多长期分支模式_:
master 分支与 develop 分支都是长期分支,
区别在于分支的**稳定性等级**, master > develop.`},{content:`e.g. master/develop/next`},{content:`每一次的提交都必须有意义`},{content:`git 在每次提交的时候要求输入对此提交的概括, 这个概括不能为空.`},{content:`正确的提交概括：更新了程序 doc
错误的提交概括：updates`},{content:`开发型任务中的 master 类型与 develop 类型分支必须成对出现,
master 分支的推进只能来源与 release 分支和 hotfix 分支的合并, 禁止在 master 分支上直接提交`},{content:`master 分支上只有我们推送上去的稳定版本的程序, develop 分支上的程序一直处于开发状态, 不稳定.
在开发型任务中使用 gg-init 进行版本控制的初始化, 建立配套的 master ～ develop 分支对.
在使用型任务中使用 gg-work-init 进行版本控制的初始化,
拉取需要使用的稳定版本程序的 master 分支, 并初始化对应的 basedOn 分支（见 9）.`},{content:`Feature`,id:`feature`},{content:`只能从 develop 类型分支上创建.`},{content:`最终必须合并到 develop 类型分支.`},{content:`最终分支被删除.`},{content:`每当有新特性需要加入的时候,
我们应该从 develop 类型分支上新建一个 feature 类型分支,
完成新特性的开发和测试后将特性合并到 develop 类型分支上.`},{content:`在 develop 类型分支上使用 gg-feature-open featureName 建立并转向一个名为 feature/featureName 的新分支
在一个 feature 类型分支上使用 gg-feature-close 把这个分支的工作合并到 develop 类型分支上,
删除此分支, 完成一个特性的开发.`},{content:`Release`,id:`release`},{content:`只能从 develop 类型分支上创建.`},{content:`最终必须同时合并到 master 类型分支 (发布新的版本) 和 develop 类型分支 (基于新版本的进一步开发).`},{content:`最终分支被删除.`},{content:`每当工作进入到一个较为稳定阶段的时候, 可以使用 gg-release-open versionNum 建立一个名为 release-versionNum 的临时分支,
在这个分支上允许进行小的改动 (比如修改一下 readme 文件中的版本号),
然后使用 gg-release-close 将此版本合并（发布）到 master 类型分支上, 同时合并到 develop 类型分支上, 然后删除此分支.`},{content:`Hotfix`,id:`hotfix`},{content:`只能从 master 类型分支上创建.`},{content:`最终必须同时合并到 master 类型分支(发布新的热补丁版本)和 develop 类型分支(基于新版本的进一步开发).`},{content:`最终分支被删除.`},{content:`当新版本发布后发现必须马上解决的严重 bug 时,
使用 gg-hotfix-open versionNum 建立名为 hotfix-versionNum 的临时分支,
在这个分支上完成 bug 的修复,
然后使用 gg-hotfix-close 将此版本合并（发布）到 master 类型分支上,
同时合并到 develop 类型分支上, 然后删除此分支.`},{content:`Issues`,id:`issues`},{content:`只能从 develop 类型分支上创建.`},{content:`最终必须合并到 develop 类型分支.`},{content:`最终分支被删除.`},{content:`每当有（比较复杂的）问题需要解决的时候,
应该从 develop 类型分支上新建一个 issues 类型分支,
完成问题的调试后合并到 develop 类型分支上.`},{content:`在 develop 类型分支上使用 gg-issues-open featureName 建立并转向一个名为 issues/issuesName 的新分支,
在一个 issues 类型分支上使用 gg-issues-close 把这个分支的工作合并到 develop 类型分支上,
然后删除此分支, 解决了一个复杂的问题.
issues 类型和 feature 类型的实现方式一模一样, 仅仅有名字上面的差别.`},{content:`Trials`,id:`trials`},{content:`可以从除了 release 类型分支以外的任何类型分支上创建.`},{content:`在这个分支上请发挥想象力大胆实验:`},{content:`接受实验结果, 把实验过程并入父分支, 称为 good-close.`},{content:`实验结果不理想, 放弃实验结果, 从实验开始前重新来过, 称为 bad-close.`},{content:`最终分支被删除.`},{content:`在满足条件的分支 A 上工作, 时不时会冒出一些大胆的想法.
这个时候使用 gg-trials-open trialsName 创建并转向一个名为 A/trials.trialsName 的实验分支,
在这个分支上进行疯狂的实验.`},{content:`BasedOn`,id:`basedon`},{content:`从 name|master 建立并初始化为 name|basedOn.`},{content:`只能从对应的 master 分支 fork 到此分支.`},{content:`禁止在这个分支上提交.`},{content:`这个分支是一个为了使工作流程更为清晰的缓存分支,
分支上只有从 master 稳定分支上挑选出来的自己在工作中将要（尝试）使用的稳定版本.
在 basedOn 类型分支上使用 gg-select 版本号,
从对应的 master 分支上选出一个稳定版本或使用 gg-select-the-latest 从对应的 master 分支上选择最新的版本 fork 到这个分支,
并加上 inUse-versionNum 的标签.
从 master 到此分支的行为是 fork,
即有可能此分支的 log 为
\`(init)v1.0===>v0.9=====>v0.8======>v1.3\`,
这个分支上的 commit 来源于 master, 但是其分支提交历史与 master 分支无关.`},{content:`Work`,id:`work`},{content:`只能从 basedOn 类型分支上创建.`},{content:`可以借助 basedOn 分支升级.`},{content:`Tag`,id:`tag`},{content:`列出标记及其信息`},{content:`创建标签:`},{content:`不加-m 会调用 core.editor)`},{content:`省略 commit 序列,标签添加至最新提交`},{content:`创建附注(annotated)标签`},{content:`创建轻量(lightweight)标签`},{content:`共享标签至远程库`},{content:`Worktree`,id:`worktree`},{content:`Run parallel agents:`}],o=e=>[{depth:2,url:`#local`,title:n.jsx(n.Fragment,{children:`Local`})},{depth:2,url:`#remote`,title:n.jsx(n.Fragment,{children:`Remote`})},{depth:2,url:`#upstream`,title:n.jsx(n.Fragment,{children:`Upstream`})},{depth:2,url:`#develop`,title:n.jsx(n.Fragment,{children:`Develop`})},{depth:2,url:`#feature`,title:n.jsx(n.Fragment,{children:`Feature`})},{depth:2,url:`#release`,title:n.jsx(n.Fragment,{children:`Release`})},{depth:2,url:`#hotfix`,title:n.jsx(n.Fragment,{children:`Hotfix`})},{depth:2,url:`#issues`,title:n.jsx(n.Fragment,{children:`Issues`})},{depth:2,url:`#trials`,title:n.jsx(n.Fragment,{children:`Trials`})},{depth:2,url:`#basedon`,title:n.jsx(n.Fragment,{children:`BasedOn`})},{depth:2,url:`#work`,title:n.jsx(n.Fragment,{children:`Work`})},{depth:2,url:`#tag`,title:n.jsx(n.Fragment,{children:`Tag`})},{depth:2,url:`#worktree`,title:n.jsx(n.Fragment,{children:`Worktree`})}];function s(e){let t={a:`a`,code:`code`,em:`em`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/nvie/gitflow`,children:`Git Flow Extension`}),`:`]}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`master 类型分支, 名为 `,n.jsx(t.code,{children:`?|master`}),` 或 `,n.jsx(t.code,{children:`master`}),`, 其中 `,n.jsx(t.code,{children:`?`}),` 为开发代号.`]}),`
`,n.jsxs(t.li,{children:[`develop 类型分支, 名为 `,n.jsx(t.code,{children:`?|develop`}),` 或 `,n.jsx(t.code,{children:`develop`}),`, 其中 `,n.jsx(t.code,{children:`?`}),` 为开发代号.`]}),`
`,n.jsxs(t.li,{children:[`feature 类型分支, 名为 `,n.jsx(t.code,{children:`feature/*`}),` 或 `,n.jsx(t.code,{children:`?|feature/*`}),` , 其中 `,n.jsx(t.code,{children:`*`}),` 为特征描述.`]}),`
`,n.jsxs(t.li,{children:[`release 类型分支, 名为 `,n.jsx(t.code,{children:`release-*`}),` 或 `,n.jsx(t.code,{children:`?|release-*`}),` , 其中 `,n.jsx(t.code,{children:`*`}),` 为要发布的版本号.`]}),`
`,n.jsxs(t.li,{children:[`hotfix 类型分支, 名为 `,n.jsx(t.code,{children:`hotfix-*`}),` 或 `,n.jsx(t.code,{children:`?|hotfix-*`}),` , 其中 `,n.jsx(t.code,{children:`*`}),` 为要发布的版本号.`]}),`
`,n.jsxs(t.li,{children:[`issues 类型分支, 名为 `,n.jsx(t.code,{children:`issues/*`}),` 或 `,n.jsx(t.code,{children:`?|issues/*`}),` , 其中 `,n.jsx(t.code,{children:`*`}),` 为问题描述.`]}),`
`,n.jsxs(t.li,{children:[`trials 类型分支, 名为 `,n.jsx(t.code,{children:`?%trials.*`}),`, `,n.jsx(t.code,{children:`?`}),` 为此分支的父分支, `,n.jsx(t.code,{children:`*`}),` 为描述的名称 (或直接为 `,n.jsx(t.code,{children:`?%trials`}),`).`]}),`
`,n.jsxs(t.li,{children:[`basedOn 类型分支, 名为 `,n.jsx(t.code,{children:`basedOn`}),` 或 `,n.jsx(t.code,{children:`?|basedOn`}),`, `,n.jsx(t.code,{children:`?`}),` 为其来源的 master 分支的开发代号.`]}),`
`,n.jsxs(t.li,{children:[`work 类型分支, 名为 `,n.jsx(t.code,{children:`work.***/basedOn-?-*`}),` , `,n.jsx(t.code,{children:`***`}),` 代表此描述此 work 的名称,
`,n.jsx(t.code,{children:`?`}),` 为其所基于的分支的开发代号, 最后一个 `,n.jsx(t.code,{children:`*`}),` 代表其在 `,n.jsx(t.code,{children:`?|basedOn`}),` 上所基于的分支的版本号或状态名.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`local`,children:`Local`}),`
`,n.jsx(t.p,{children:`创建新分支`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">new-branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`删除分支`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch -d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push origin --delete </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`切换分支`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`切换到新分支`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout -b </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">new-branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`打印分支信息`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch -v</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">详细信息</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-vv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">详细远程信息</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--merged</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">显示合并至当前分支的分支</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--no-merged</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">显示未合并至当前分支的分支</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`remote`,children:`Remote`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Show all remote branch:`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch -r</span></span>`}})})}),`
`,n.jsx(t.p,{children:`本地分支跟踪远程分支(在此本地分支上运行 git pull 自动抓取), 2 种方式:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`设置当前所在本地分支跟踪某一远程分支`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch -u </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remoteName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`创建并切换至新的本地分支(跟踪某一远程分支)`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`--track: 本地分支由 git 自动命名`}),`
`,n.jsx(t.li,{children:`-b: 本地分支由创建者命名`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout --track </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">new-local-branch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout -b </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">new-local-branch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remoteName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Delete remote branch`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push --delete origin </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-branch-name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`upstream`,children:`Upstream`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status -sb</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch -avv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote show origin</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`develop`,children:`Develop`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.em,{children:`多长期分支模式`}),`:
master 分支与 develop 分支都是长期分支,
区别在于分支的`,n.jsx(t.strong,{children:`稳定性等级`}),`, master > develop.`]}),`
`,n.jsx(t.p,{children:`e.g. master/develop/next`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`每一次的提交都必须有意义`}),`
`]}),`
`,n.jsx(t.p,{children:`git 在每次提交的时候要求输入对此提交的概括, 这个概括不能为空.`}),`
`,n.jsx(t.p,{children:`正确的提交概括：更新了程序 doc
错误的提交概括：updates`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`开发型任务中的 master 类型与 develop 类型分支必须成对出现,
master 分支的推进只能来源与 release 分支和 hotfix 分支的合并, 禁止在 master 分支上直接提交`}),`
`]}),`
`,n.jsx(t.p,{children:`master 分支上只有我们推送上去的稳定版本的程序, develop 分支上的程序一直处于开发状态, 不稳定.
在开发型任务中使用 gg-init 进行版本控制的初始化, 建立配套的 master ～ develop 分支对.
在使用型任务中使用 gg-work-init 进行版本控制的初始化,
拉取需要使用的稳定版本程序的 master 分支, 并初始化对应的 basedOn 分支（见 9）.`}),`
`,n.jsx(t.h2,{id:`feature`,children:`Feature`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`只能从 develop 类型分支上创建.`}),`
`,n.jsx(t.li,{children:`最终必须合并到 develop 类型分支.`}),`
`,n.jsx(t.li,{children:`最终分支被删除.`}),`
`]}),`
`,n.jsx(t.p,{children:`每当有新特性需要加入的时候,
我们应该从 develop 类型分支上新建一个 feature 类型分支,
完成新特性的开发和测试后将特性合并到 develop 类型分支上.`}),`
`,n.jsx(t.p,{children:`在 develop 类型分支上使用 gg-feature-open featureName 建立并转向一个名为 feature/featureName 的新分支
在一个 feature 类型分支上使用 gg-feature-close 把这个分支的工作合并到 develop 类型分支上,
删除此分支, 完成一个特性的开发.`}),`
`,n.jsx(t.h2,{id:`release`,children:`Release`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`只能从 develop 类型分支上创建.`}),`
`,n.jsx(t.li,{children:`最终必须同时合并到 master 类型分支 (发布新的版本) 和 develop 类型分支 (基于新版本的进一步开发).`}),`
`,n.jsx(t.li,{children:`最终分支被删除.`}),`
`]}),`
`,n.jsx(t.p,{children:`每当工作进入到一个较为稳定阶段的时候, 可以使用 gg-release-open versionNum 建立一个名为 release-versionNum 的临时分支,
在这个分支上允许进行小的改动 (比如修改一下 readme 文件中的版本号),
然后使用 gg-release-close 将此版本合并（发布）到 master 类型分支上, 同时合并到 develop 类型分支上, 然后删除此分支.`}),`
`,n.jsx(t.h2,{id:`hotfix`,children:`Hotfix`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`只能从 master 类型分支上创建.`}),`
`,n.jsx(t.li,{children:`最终必须同时合并到 master 类型分支(发布新的热补丁版本)和 develop 类型分支(基于新版本的进一步开发).`}),`
`,n.jsx(t.li,{children:`最终分支被删除.`}),`
`]}),`
`,n.jsx(t.p,{children:`当新版本发布后发现必须马上解决的严重 bug 时,
使用 gg-hotfix-open versionNum 建立名为 hotfix-versionNum 的临时分支,
在这个分支上完成 bug 的修复,
然后使用 gg-hotfix-close 将此版本合并（发布）到 master 类型分支上,
同时合并到 develop 类型分支上, 然后删除此分支.`}),`
`,n.jsx(t.h2,{id:`issues`,children:`Issues`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`只能从 develop 类型分支上创建.`}),`
`,n.jsx(t.li,{children:`最终必须合并到 develop 类型分支.`}),`
`,n.jsx(t.li,{children:`最终分支被删除.`}),`
`]}),`
`,n.jsx(t.p,{children:`每当有（比较复杂的）问题需要解决的时候,
应该从 develop 类型分支上新建一个 issues 类型分支,
完成问题的调试后合并到 develop 类型分支上.`}),`
`,n.jsx(t.p,{children:`在 develop 类型分支上使用 gg-issues-open featureName 建立并转向一个名为 issues/issuesName 的新分支,
在一个 issues 类型分支上使用 gg-issues-close 把这个分支的工作合并到 develop 类型分支上,
然后删除此分支, 解决了一个复杂的问题.
issues 类型和 feature 类型的实现方式一模一样, 仅仅有名字上面的差别.`}),`
`,n.jsx(t.h2,{id:`trials`,children:`Trials`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可以从除了 release 类型分支以外的任何类型分支上创建.`}),`
`,n.jsxs(t.li,{children:[`在这个分支上请发挥想象力大胆实验:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`接受实验结果, 把实验过程并入父分支, 称为 good-close.`}),`
`,n.jsx(t.li,{children:`实验结果不理想, 放弃实验结果, 从实验开始前重新来过, 称为 bad-close.`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`最终分支被删除.`}),`
`]}),`
`,n.jsx(t.p,{children:`在满足条件的分支 A 上工作, 时不时会冒出一些大胆的想法.
这个时候使用 gg-trials-open trialsName 创建并转向一个名为 A/trials.trialsName 的实验分支,
在这个分支上进行疯狂的实验.`}),`
`,n.jsx(t.h2,{id:`basedon`,children:`BasedOn`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`从 name|master 建立并初始化为 name|basedOn.`}),`
`,n.jsx(t.li,{children:`只能从对应的 master 分支 fork 到此分支.`}),`
`,n.jsx(t.li,{children:`禁止在这个分支上提交.`}),`
`]}),`
`,n.jsxs(t.p,{children:[`这个分支是一个为了使工作流程更为清晰的缓存分支,
分支上只有从 master 稳定分支上挑选出来的自己在工作中将要（尝试）使用的稳定版本.
在 basedOn 类型分支上使用 gg-select 版本号,
从对应的 master 分支上选出一个稳定版本或使用 gg-select-the-latest 从对应的 master 分支上选择最新的版本 fork 到这个分支,
并加上 inUse-versionNum 的标签.
从 master 到此分支的行为是 fork,
即有可能此分支的 log 为
`,n.jsx(t.code,{children:`(init)v1.0===>v0.9=====>v0.8======>v1.3`}),`,
这个分支上的 commit 来源于 master, 但是其分支提交历史与 master 分支无关.`]}),`
`,n.jsx(t.h2,{id:`work`,children:`Work`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`只能从 basedOn 类型分支上创建.`}),`
`,n.jsx(t.li,{children:`可以借助 basedOn 分支升级.`}),`
`]}),`
`,n.jsx(t.h2,{id:`tag`,children:`Tag`}),`
`,n.jsx(t.p,{children:`列出标记及其信息`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag -l </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;v1.8-&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">show </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v1.4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`创建标签:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不加-m 会调用 core.editor)`}),`
`,n.jsx(t.li,{children:`省略 commit 序列,标签添加至最新提交`}),`
`]}),`
`,n.jsx(t.p,{children:`创建附注(annotated)标签`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag -a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v1.4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit序列</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.p,{children:`创建轻量(lightweight)标签`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v1.4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit序列</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.p,{children:`共享标签至远程库`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--tags</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push --follow-tags</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`worktree`,children:`Worktree`}),`
`,n.jsxs(t.p,{children:[`Run `,n.jsx(t.a,{href:`https://code.claude.com/docs/en/common-workflows#run-parallel-claude-code-sessions-with-git-worktrees`,children:`parallel agents`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.env</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.env.local</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.env.*</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">**/.claude/settings.local.json</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree add </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree-path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree list</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree remove </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree-path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">worktree prune</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};