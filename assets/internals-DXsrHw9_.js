import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/git-objects-D8tXbecZ.webp`,i=`/notes/assets/git-packfile-BkvpPAVq.webp`,a={title:`Internals`,tags:[`Programming`,`Git`,`Internals`]};function o(e){return t()?n.jsxs(n.Fragment,{children:["## Objects [#objects]\n\n`.git/objects` is immutable, `.git/refs` is mutable.\n\n`blob`持有文件的内容,`树对象`是一个包含`blob`对象和`子树对象`的目录列表.\n`提交对象`是工作目录的一个快照, 包含了一些像时间或提交信息这样的元数据.\n`分支`是`提交对象`的命名引用.\n`工作目录`是一个目录, 有着相应的仓库, `暂存区`(索引)为下一个`提交对象`持有对应的`树对象`,\n而仓库就是一个`提交对象`的集合.\n\n[![Git Objects](<",r.src??r,`>)](https://github.blog/2022-08-29-gits-database-internals-i-packed-object-store)

\`\`\`bash
git hash-object 创建blob对象
git cat-file -t
git cat-file -p
git update-index --add --cache-info 将文件添加至暂存区
git write-tree 创建tree对象
git commit-tree 创建commit对象

$ git hash-object -w --stdin
Hello, world!
af5626b4a114abcb82d63db7c8082c3c4756e51b

$ git cat-file -t af5626b4a114abcb82d63db7c8082c3c4756e51b
blob

$ git cat-file -p af5626b4a114abcb82d63db7c8082c3c4756e51b
Hello, world!
\`\`\`

\`\`\`bash
# -w for write into codebase,
# --stdin for reading from stdin not file
echo 'test content' | git hash-object -w --stdin
git cat-file -p <object-hash-number>
\`\`\`

\`\`\`bash
#!/bin/bash

function separator() {
    for i in {1..20}
    do
        printf "-"
    done
    printf $1
    for i in {1..20}
    do
        printf "-"
    done
    printf "\\n"
}

function git_object_type() {
    printf "type => "
    git cat-file -t $1
    for i in {1..40}
    do
        printf "-"
    done
    printf "\\n"
}

function git_object_content() {
    git cat-file -p $1
}

function print_git_objects() {
    files=$(git rev-list --parents --objects HEAD | awk '{print $1}')
    index=0

    for file in $files
    do
        len=$(expr length "$file")

        if [ $len -gt 30 ]
        then
            index=$(expr $index + 1)
            separator $index
            echo $file
            git_object_type $file
            git_object_content $file
        fi
    done
}

print_git_objects
\`\`\`

## Packfiles [#packfiles]

Each \`*.pack\` file in \`.git/objects/pack/\`
is called a \`packfile\`.
Packfiles store multiple objects in compressed forms.

The pack-index \`.idx\` operates
like a query index that speeds up read queries
that rely on the primary key (object ID).

![Git Packfile](<`,i.src??i,`> "Git Packfile")

## Add [#add]

- create blob objects: contains content of files
- add files to index list (.git/index)

## Commit [#commit]

- create tree objects: each object represent a directory,
  contains blob object refs in this directory
- create commit object:
  contains root tree object hash number and parent commit object hash number

## Checkout [#checkout]

\`\`\`bash
git checkout <commit-hash-id>
\`\`\`

- get commit object by commit hash id
- get root tree object in commit object
- write file entries by root tree object (tree graph)
- write .git/index
- set HEAD to that commit (detached HEAD state)

\`\`\`ts
// Get file commit history
const Git = require('nodegit')

let repo

Git.Repository.open(path.resolve('./.git'))
  .then((r) => {
    repo = r
    return repo.getMasterCommit()
  })
  .then((firstCommitOnMaster) => {
    const walker = repo.createRevWalk()
    walker.push(firstCommitOnMaster.sha())
    walker.sorting(Git.Revwalk.SORT.Time)

    return walker.fileHistoryWalk(historyFile, 2)
  })
  .then((resultingArrayOfCommits) => {
    if (resultingArrayOfCommits.length > 0) {
      const commit = resultingArrayOfCommits[0].commit
      const date = commit.date()
    }
  })

function getGitLastUpdatedTimeStamp(filePath) {
  let lastUpdated = 0

  try {
    lastUpdated
      = Number.parseInt(
        spawn
          .sync('git', ['log', '-1', '--format=%at', path.basename(filePath)], {
            cwd: path.dirname(filePath),
          })
          .stdout.toString('utf-8')
      ) * 1000
  } catch (e) {
    /* do not handle for now */
  }

  return lastUpdated
}
\`\`\`

## Merge [#merge]

\`\`\`bash
git merge <giver-branch>/<giver-commit>
\`\`\`

- write giver commit hash to \`.git/MERGE_HEAD\`
- find base commit (the most recent common ancestor commit)
- diff and apply according to base commit, giver commit, receiver commit
- do what \`git checkout\` do
- remove \`.git/MERGE_HEAD\`

## Fetch [#fetch]

- get hash of remote commit and its root tree object
- copy all diff objects in tree graph into .git/objects
- update \`.git/refs/remotes/origin/<branch>\`, set \`.git/FETCH_HEAD\` to it

## Clone [#clone]

\`git init\` + \`git remote add origin <repo-url>\` + \`git pull origin\`

## Push [#push]

- apply commit to remote repo
- update remote repo \`.git/refs/heads/<branch>\` to new commit
- update local repo \`.git/refs/remotes/origin/<branch>\` to new commit

## Branch [#branch]

- HEAD -> refs/heads/master -> commit object
- branches are just refs, refs are just files (contain commit hash id)
`]}):null}var s=e=>[{content:`Objects`,id:`objects`},{content:"`.git/objects` is immutable, `.git/refs` is mutable."},{content:"`blob`持有文件的内容,`树对象`是一个包含`blob`对象和`子树对象`的目录列表.\n`提交对象`是工作目录的一个快照, 包含了一些像时间或提交信息这样的元数据.\n`分支`是`提交对象`的命名引用.\n`工作目录`是一个目录, 有着相应的仓库, `暂存区`(索引)为下一个`提交对象`持有对应的`树对象`,\n而仓库就是一个`提交对象`的集合."},{content:`Packfiles`,id:`packfiles`},{content:"Each `*.pack` file in `.git/objects/pack/`\nis called a `packfile`.\nPackfiles store multiple objects in compressed forms."},{content:`The pack-index \`.idx\` operates
like a query index that speeds up read queries
that rely on the primary key (object ID).`},{content:`Add`,id:`add`},{content:`create blob objects: contains content of files`},{content:`add files to index list (.git/index)`},{content:`Commit`,id:`commit`},{content:`create tree objects: each object represent a directory,
contains blob object refs in this directory`},{content:`create commit object:
contains root tree object hash number and parent commit object hash number`},{content:`Checkout`,id:`checkout`},{content:`get commit object by commit hash id`},{content:`get root tree object in commit object`},{content:`write file entries by root tree object (tree graph)`},{content:`write .git/index`},{content:`set HEAD to that commit (detached HEAD state)`},{content:`Merge`,id:`merge`},{content:"write giver commit hash to `.git/MERGE_HEAD`"},{content:`find base commit (the most recent common ancestor commit)`},{content:`diff and apply according to base commit, giver commit, receiver commit`},{content:"do what `git checkout` do"},{content:"remove `.git/MERGE_HEAD`"},{content:`Fetch`,id:`fetch`},{content:`get hash of remote commit and its root tree object`},{content:`copy all diff objects in tree graph into .git/objects`},{content:"update `.git/refs/remotes/origin/<branch>`, set `.git/FETCH_HEAD` to it"},{content:`Clone`,id:`clone`},{content:"`git init` + `git remote add origin <repo-url>` + `git pull origin`"},{content:`Push`,id:`push`},{content:`apply commit to remote repo`},{content:"update remote repo `.git/refs/heads/<branch>` to new commit"},{content:"update local repo `.git/refs/remotes/origin/<branch>` to new commit"},{content:`Branch`,id:`branch`},{content:`HEAD -> refs/heads/master -> commit object`},{content:`branches are just refs, refs are just files (contain commit hash id)`}],c=e=>[{depth:2,url:`#objects`,title:n.jsx(n.Fragment,{children:`Objects`})},{depth:2,url:`#packfiles`,title:n.jsx(n.Fragment,{children:`Packfiles`})},{depth:2,url:`#add`,title:n.jsx(n.Fragment,{children:`Add`})},{depth:2,url:`#commit`,title:n.jsx(n.Fragment,{children:`Commit`})},{depth:2,url:`#checkout`,title:n.jsx(n.Fragment,{children:`Checkout`})},{depth:2,url:`#merge`,title:n.jsx(n.Fragment,{children:`Merge`})},{depth:2,url:`#fetch`,title:n.jsx(n.Fragment,{children:`Fetch`})},{depth:2,url:`#clone`,title:n.jsx(n.Fragment,{children:`Clone`})},{depth:2,url:`#push`,title:n.jsx(n.Fragment,{children:`Push`})},{depth:2,url:`#branch`,title:n.jsx(n.Fragment,{children:`Branch`})}];function l(e){let t={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`objects`,children:`Objects`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`.git/objects`}),` is immutable, `,n.jsx(t.code,{children:`.git/refs`}),` is mutable.`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`blob`}),`持有文件的内容,`,n.jsx(t.code,{children:`树对象`}),`是一个包含`,n.jsx(t.code,{children:`blob`}),`对象和`,n.jsx(t.code,{children:`子树对象`}),`的目录列表.
`,n.jsx(t.code,{children:`提交对象`}),`是工作目录的一个快照, 包含了一些像时间或提交信息这样的元数据.
`,n.jsx(t.code,{children:`分支`}),`是`,n.jsx(t.code,{children:`提交对象`}),`的命名引用.
`,n.jsx(t.code,{children:`工作目录`}),`是一个目录, 有着相应的仓库, `,n.jsx(t.code,{children:`暂存区`}),`(索引)为下一个`,n.jsx(t.code,{children:`提交对象`}),`持有对应的`,n.jsx(t.code,{children:`树对象`}),`,
而仓库就是一个`,n.jsx(t.code,{children:`提交对象`}),`的集合.`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://github.blog/2022-08-29-gits-database-internals-i-packed-object-store`,children:n.jsx(t.img,{alt:`Git Objects`,src:r})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hash-object 创建blob对象</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -t</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -p</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update-index --add --cache-info 将文件添加至暂存区</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">write-tree 创建tree对象</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit-tree 创建commit对象</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hash-object -w --stdin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hello</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">world</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">af5626b4a114abcb82d63db7c8082c3c4756e51b</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -t af5626b4a114abcb82d63db7c8082c3c4756e51b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">blob</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -p af5626b4a114abcb82d63db7c8082c3c4756e51b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hello</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">world</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># -w for write into codebase,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># --stdin for reading from stdin not file</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;test content&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hash-object -w --stdin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">object-hash-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">separator</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">..20</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">..20</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;\\n&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git_object_type</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;type =&gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -t $1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">..40</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;\\n&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git_object_content</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file -p $1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">print_git_objects</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    files</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --parents --objects HEAD </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{print $1}&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$files</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        len</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">expr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">length </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$file</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$len -gt </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        then</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            index</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">expr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$index </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            separator </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$index</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$file</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            git_object_type </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$file</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            git_object_content </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$file</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">print_git_objects</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`packfiles`,children:`Packfiles`}),`
`,n.jsxs(t.p,{children:[`Each `,n.jsx(t.code,{children:`*.pack`}),` file in `,n.jsx(t.code,{children:`.git/objects/pack/`}),`
is called a `,n.jsx(t.code,{children:`packfile`}),`.
Packfiles store multiple objects in compressed forms.`]}),`
`,n.jsxs(t.p,{children:[`The pack-index `,n.jsx(t.code,{children:`.idx`}),` operates
like a query index that speeds up read queries
that rely on the primary key (object ID).`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Git Packfile`,src:i,title:`Git Packfile`})}),`
`,n.jsx(t.h2,{id:`add`,children:`Add`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`create blob objects: contains content of files`}),`
`,n.jsx(t.li,{children:`add files to index list (.git/index)`}),`
`]}),`
`,n.jsx(t.h2,{id:`commit`,children:`Commit`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`create tree objects: each object represent a directory,
contains blob object refs in this directory`}),`
`,n.jsx(t.li,{children:`create commit object:
contains root tree object hash number and parent commit object hash number`}),`
`]}),`
`,n.jsx(t.h2,{id:`checkout`,children:`Checkout`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">checkout </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit-hash-id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`get commit object by commit hash id`}),`
`,n.jsx(t.li,{children:`get root tree object in commit object`}),`
`,n.jsx(t.li,{children:`write file entries by root tree object (tree graph)`}),`
`,n.jsx(t.li,{children:`write .git/index`}),`
`,n.jsx(t.li,{children:`set HEAD to that commit (detached HEAD state)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Get file commit history</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Git </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;nodegit&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Git</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Repository</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">open</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./.git&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    repo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getMasterCommit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">firstCommitOnMaster</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">walker </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createRevWalk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    walker</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">push</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">firstCommitOnMaster</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sha</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    walker</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sorting</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Git</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Revwalk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SORT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Time</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">walker</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fileHistoryWalk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">historyFile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">then</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resultingArrayOfCommits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resultingArrayOfCommits</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">length </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">resultingArrayOfCommits</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">date </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">date</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getGitLastUpdatedTimeStamp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filePath</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lastUpdated </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  try </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    lastUpdated</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      = </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parseInt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        spawn</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sync</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;log&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;-1&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;--format=%at&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">basename</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filePath</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            cwd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dirname</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filePath</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">          .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">stdout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toString</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;utf-8&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      ) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1000</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">catch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    /* do not handle for now */</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lastUpdated</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`merge`,children:`Merge`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">merge </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">giver-branch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">giver-commit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`write giver commit hash to `,n.jsx(t.code,{children:`.git/MERGE_HEAD`})]}),`
`,n.jsx(t.li,{children:`find base commit (the most recent common ancestor commit)`}),`
`,n.jsx(t.li,{children:`diff and apply according to base commit, giver commit, receiver commit`}),`
`,n.jsxs(t.li,{children:[`do what `,n.jsx(t.code,{children:`git checkout`}),` do`]}),`
`,n.jsxs(t.li,{children:[`remove `,n.jsx(t.code,{children:`.git/MERGE_HEAD`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`fetch`,children:`Fetch`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`get hash of remote commit and its root tree object`}),`
`,n.jsx(t.li,{children:`copy all diff objects in tree graph into .git/objects`}),`
`,n.jsxs(t.li,{children:[`update `,n.jsx(t.code,{children:`.git/refs/remotes/origin/<branch>`}),`, set `,n.jsx(t.code,{children:`.git/FETCH_HEAD`}),` to it`]}),`
`]}),`
`,n.jsx(t.h2,{id:`clone`,children:`Clone`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`git init`}),` + `,n.jsx(t.code,{children:`git remote add origin <repo-url>`}),` + `,n.jsx(t.code,{children:`git pull origin`})]}),`
`,n.jsx(t.h2,{id:`push`,children:`Push`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`apply commit to remote repo`}),`
`,n.jsxs(t.li,{children:[`update remote repo `,n.jsx(t.code,{children:`.git/refs/heads/<branch>`}),` to new commit`]}),`
`,n.jsxs(t.li,{children:[`update local repo `,n.jsx(t.code,{children:`.git/refs/remotes/origin/<branch>`}),` to new commit`]}),`
`]}),`
`,n.jsx(t.h2,{id:`branch`,children:`Branch`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`HEAD -> refs/heads/master -> commit object`}),`
`,n.jsx(t.li,{children:`branches are just refs, refs are just files (contain commit hash id)`}),`
`]})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};