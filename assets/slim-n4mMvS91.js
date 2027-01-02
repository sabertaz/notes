import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`Repo Slimming`,tags:[`Programming`,`Git`]};function i(t){return e()?`## Status [#status]

\`\`\`bash
# 查看仓库总大小
du -sh .git
git count-objects -vH

# 按文件路径聚合历史体积
git rev-list --objects --all \\
  | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' \\
  | sed -n 's/^blob //p' \\
  | awk '{sum[$3] += $2; count[$3]++} END {for (f in sum) printf "%d\\t%d\\t%s\\n", sum[f], count[f], f}' \\
  | sort -rn | head -20

# 按目录聚合历史体积
git rev-list --objects --all \\
  | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' \\
  | sed -n 's/^blob //p' \\
  | awk '{
      split($3, parts, "/")
      dir = parts[1]
      sum[dir] += $2
    } END {
      for (d in sum) printf "%.1f MB\\t%s\\n", sum[d]/1024/1024, d
    }' | sort -rn
\`\`\`

## Clean [#clean]

\`\`\`bash
# 1. 备份
cp -r my-repo my-repo.bak

# 2. 清除大文件/垃圾文件历史
git filter-repo \\
  --path yarn.lock \\
  --path Java/JavaBasic.docx \\
  --path-glob 'OS/.fuse_hidden*' \\
  --invert-paths

# 3. 清理 reflog + 垃圾回收
git reflog expire --expire=now --all
git gc --prune=now --aggressive

# 4. 验证
git fsck --full
du -sh .git

# 5. 恢复 origin
git remote add origin <url>

# 6. 强制推送
git push --force --all
git push --force --tags
\`\`\`

## Caveats [#caveats]

- \`filter-repo\` 会自动移除 \`origin\` remote
- \`filter-repo\` 会重写所有 commit hash, 导致 GPG 签名被移除
- 只清理已不在工作目录中的垃圾文件, **不要删除旧目录路径**:
  内容已迁移到新路径, 删除旧路径会导致 commit 丢失
`:null}var a=t=>[{content:`Status`,id:`status`},{content:`Clean`,id:`clean`},{content:`Caveats`,id:`caveats`},{content:"`filter-repo` 会自动移除 `origin` remote"},{content:"`filter-repo` 会重写所有 commit hash, 导致 GPG 签名被移除"},{content:`只清理已不在工作目录中的垃圾文件, **不要删除旧目录路径**:
内容已迁移到新路径, 删除旧路径会导致 commit 丢失`}],o=t=>[{depth:2,url:`#status`,title:n.jsx(n.Fragment,{children:`Status`})},{depth:2,url:`#clean`,title:n.jsx(n.Fragment,{children:`Clean`})},{depth:2,url:`#caveats`,title:n.jsx(n.Fragment,{children:`Caveats`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,pre:`pre`,strong:`strong`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(e.h2,{id:`status`,children:`Status`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看仓库总大小</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh .git</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">count-objects -vH</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 按文件路径聚合历史体积</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --objects --all </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file --batch-check</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;%(objecttype) %(objectname) %(objectsize) %(rest)&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sed </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^blob //p&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{sum[$3] += $2; count[$3]++} END {for (f in sum) printf &quot;%d\\t%d\\t%s\\n&quot;, sum[f], count[f], f}&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-rn </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">head </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">20</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 按目录聚合历史体积</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rev-list --objects --all </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat-file --batch-check</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;%(objecttype) %(objectname) %(objectsize) %(rest)&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sed </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^blob //p&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      split($3, parts, &quot;/&quot;)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      dir = parts[1]</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      sum[dir] += $2</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    } END {</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">      for (d in sum) printf &quot;%.1f MB\\t%s\\n&quot;, sum[d]/1024/1024, d</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    }&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-rn</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`clean`,children:`Clean`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 1. 备份</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cp </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r my-repo my-repo.bak</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 2. 清除大文件/垃圾文件历史</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filter-repo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path yarn.lock </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path Java/JavaBasic.docx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --path-glob </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;OS/.fuse_hidden*&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  --invert-paths</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 3. 清理 reflog + 垃圾回收</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reflog expire --expire</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">now --all</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gc --prune</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">now --aggressive</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 4. 验证</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fsck --full</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh .git</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 5. 恢复 origin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote add origin </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 6. 强制推送</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push --force --all</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push --force --tags</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`caveats`,children:`Caveats`}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:`filter-repo`}),` 会自动移除 `,n.jsx(e.code,{children:`origin`}),` remote`]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:`filter-repo`}),` 会重写所有 commit hash, 导致 GPG 签名被移除`]}),`
`,n.jsxs(e.li,{children:[`只清理已不在工作目录中的垃圾文件, `,n.jsx(e.strong,{children:`不要删除旧目录路径`}),`:
内容已迁移到新路径, 删除旧路径会导致 commit 丢失`]}),`
`]})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};