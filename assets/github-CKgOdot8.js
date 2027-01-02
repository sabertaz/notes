import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/6-free-software-licenses-DzhTqjvh.png`,i={title:`GitHub`,tags:[`Programming`,`Git`,`GitHub`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## LICENSE [#license]

### Popular [#popular]

\`\`\`mermaid
graph TD
License --> A{Open Source}
A -->|Yes| B{Same License}
A -->|No| D{List Copyright on Changed}
B -->|Yes| GPL
B -->|No| C{Change Docs}
C -->|Yes| Mozilla
C -->|No| LGPL
D -->|Yes| Apache
D -->|No| E{Enterprise}
E -->|Yes| MIT
E -->|No| BSD
\`\`\`

![Free Software License](<`,r.src??r,`> "Free Software License")

### Unique [#unique]

- CC BY-NC-SA 3.0 License

\`\`\`html
<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/3.0/"
  ><img
    alt="Creative
Commons License"
    style="border-width: 0"
    src="https://i.creativecommons.org/l/by-nc-sa/3.0/88x31.png" /></a
><br />This work is licensed under a
<a rel="license" href="http://creativecommons.org/licenses/by-nc-sa/3.0/"
  >Creative Commons Attribution-NonCommercial-ShareAlike 3.0 Unported License</a
>.
\`\`\`

\`\`\`md
Homework Public License(HPL)

Copyright (c) 2016 Sabertaz

This is for your reference only,not for your cheating.

Don't:

1a. Outright copyright infringement - Don't just copy this and change the name.
1b. Reserve a copy of this project and tell your teacher
that it is your own homework - Plagiarism is shame.

If you become rich through modifications, related work services,
or supporting the original work, share the love. Only a poor guy would make loads
off this work and not buy the original works creator(s) a pint.Code is
provided with no warranty. Using somebody else's code and bitching when it
goes wrong makes you stupid. Fix the problem yourself.
\`\`\`

\`\`\`md
The Star And Thank Author License (SATA)

Copyright (c) 2016 sabertaz(sabertazimi@gmail.com)

Project Url: https://github.com/sabertaz/notes

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

And wait, the most important, you shall star/+1/like the project(s) in project url
section above first, and then thank the author(s) in Copyright section.

Here are some suggested ways:

- Email the authors a thank-you letter, and make friends with him/her/them.
- Report bugs or issues.
- Tell friends what a wonderful project this is.
- And, sure, you can just express thanks in your mind without telling the world.

Contributors of this project by forking have the option to add his/her name and
forked project url at copyright and project url sections, but shall not delete
or modify anything else in these two sections.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
\`\`\`

## Collaboration [#collaboration]

如果在组织的托管空间创建版本库, 一定要要为版本库指派一个拥有 Push 权限的团队,
以免以 \`Fork + Pull\` 模式工作时, Pull Request 没有人响应.

### Pull Request Workflow [#pull-request-workflow]

1. Fork it.
2. Create your feature branch (\`git checkout -b my-new-feature\`).
3. Ensure tests are passing.
4. Commit changes (\`git commit -am 'Add some feature'\`).
5. Push to the branch (\`git push origin my-new-feature\`).
6. Create new Pull Request.
7. Check \`Allow edits from maintainers\`.

## CLI [#cli]

### Installation [#installation]

Setup [\`gh\`](https://cli.github.com/manual):

\`\`\`bash
gh auth login
\`\`\`

### GPG [#gpg]

\`\`\`bash
gpg --full-generate-key
gpg --list-secret-keys --keyid-format=long
gh auth refresh -s write:gpg_key
gpg --armor --export <pub-keyID> | gh gpg-key add --title "Arch Linux" -
\`\`\`

### Issue [#issue]

\`\`\`bash
gh issue create
gh issue close
gh issue status
gh issue list
\`\`\`

### Pull Request [#pull-request]

Create PR:

\`\`\`bash
gh pr create --base main --title "Title" --body "Description"

gh pr create --base main --title "Title" --body "$(cat <<'EOF'
## Summary
- Feature 1
- Feature 2

## Test Plan
- [x] Unit tests
- [x] Integration tests
EOF
)"

gh pr create --draft
\`\`\`

Check PR:

\`\`\`bash
gh pr checks <pr-number> --watch  # 实时监控
\`\`\`

Merge PR:

\`\`\`bash
gh pr merge <pr-number> --squash --delete-branch
\`\`\`

Edit PR:

\`\`\`bash
gh pr edit <pr-number> --add-label "bug,high-priority"
gh pr edit <pr-number> --add-reviewer "username1,username2"
\`\`\`

List PR:

\`\`\`bash
gh pr list --state open
gh pr list --state closed
gh pr list --state merged
gh pr list --author username
gh pr list --label bug
\`\`\`

View PR:

\`\`\`bash
# 获取 PR 标题
gh pr view <pr-number> --json title --jq '.title'

# 获取 PR 作者
gh pr view <pr-number> --json author --jq '.author.login'

# 获取 PR 评论
gh pr view <pr-number> --json comments --jq '.comments[] | "\\(.author.login): \\(.body)"'

# 获取所有检查的状态
gh pr view <pr-number> --json statusCheckRollup --jq '.statusCheckRollup[] | "\\(.name): \\(.conclusion)"'

# 筛选失败的检查
gh pr view <pr-number> --json statusCheckRollup --jq '.statusCheckRollup[] | select(.conclusion != "SUCCESS")
\`\`\`

Workflow for PR:

\`\`\`bash
# 等待 PR 检查通过后合并
while ! gh pr checks <pr-number> | grep -q "pass"; do sleep 30; done && gh pr merge <pr-number> --squash --delete-branch

# 查看所有开放 PR 的状态
for pr in $(gh pr list --json number --jq '.[].number'); do echo "PR #$pr:"; gh pr checks $pr; echo ""; done

# 批量关闭 PR
gh pr list --state open --json number --jq '.[].number' | xargs -I {} gh pr close {} --comment "Closing as inactive"
\`\`\`

### Workflow [#workflow]

View and watch Workflow:

\`\`\`bash
gh run view
gh run view --log
gh run watch
\`\`\`

### Repository [#repository]

Clone repo:

\`\`\`bash
gh repo clone cli/cli

# fastest way to clone authorized user repos
gh alias set rc 'repo clone'
gh rc dragon
\`\`\`

Create repo:

\`\`\`bash
# create a repository under your account using the current directory name
git init my-project
cd my-project
gh repo create

# create a repository with a specific name
gh repo create my-project

# create a repository in an organization
gh repo create cli/my-project

# disable issues and wiki
gh repo create --enable-issues=false --enable-wiki=false
\`\`\`

List repo:

\`\`\`bash
gh repo list sabertaz
\`\`\`

## Wiki [#wiki]

\`\`\`bash
git clone git@github.com:user/repo.wiki.git
\`\`\`

## Shorten URL [#shorten-url]

\`\`\`bash
curl -i http://git.io -F "url=https://github.com/technoweenie" -F "code=t"
\`\`\`

## Flavored Markdown [#flavored-markdown]

### Link [#link]

#### Tooltip of Link [#tooltip-of-link]

\`\`\`md
This is a [link to a web page](https://url.com 'This title will appear as a tooltip').
\`\`\`

\`\`\`md
![Alt text](https://imageurl.com 'This is a title')
\`\`\`

#### Label of Link [#label-of-link]

\`\`\`md
This is a [link to a web page][mylabel].

Then at the end of the document …

[mylabel]: https://url.com 'Optional title'
\`\`\`

\`\`\`md
![Alt text][mylabel]

[mylabel]: https://imageurl.com 'This is a title'
\`\`\`

## Pages [#pages]

In \`https://github.com/<user>/<repo>/settings/pages\`,
setup \`source\` of pages and \`Enforce HTTPS\`.

## Git Attributes [#git-attributes]

\`.gitattributes\`:

\`\`\`bash
*.md linguist-detectable=true
*.md linguist-documentation=false
\`\`\`

## Actions [#actions]

### Permissions [#permissions]

\`\`\`yaml
permissions:
  id-token: write # OIDC
  contents: write # Release
\`\`\`

### Schedule [#schedule]

\`\`\`yaml
name: Dependencies

on:
  schedule:
    - cron: '0 0 * * 1'
  workflow_dispatch:

jobs:
  update:
    name: Update
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
        with:
          submodules: true
          fetch-depth: 1
      - name: Setup Node environment
        uses: actions/setup-node@v2
        with:
          node-version: 16
          architecture: x64
          registry-url: https://registry.npmjs.org/
          cache: yarn
      - name: Install dependencies
        run: |
          yarn
      - name: Update dependencies
        run: |
          yarn up '*'
      - name: Create pull request
        uses: peter-evans/create-pull-request@v3.1.0
        with:
          commit-message: 'build(deps): update all dependencies'
          branch: build/deps-update
          delete-branch: true
          title: 'build(deps): update all dependencies'
          body: An updated update of all NPM dependencies.
          labels: dependencies
          assignees: sabertaz
          reviewers: sabertaz
\`\`\`

## Dependabot [#dependabot]

\`\`\`yaml
version: 2
updates:
  - package-ecosystem: npm # See documentation for possible values
    directory: / # Location of package manifests
    schedule:
      interval: weekly
      day: sunday
      time: '14:00'
      timezone: Asia/Shanghai
    open-pull-requests-limit: 10
    versioning-strategy: increase
    assignees:
      - sabertaz
\`\`\`

## Copilot [#copilot]

- GitHub Copilot [tips and best practices](https://github.blog/2024-03-25-how-to-use-github-copilot-in-your-ide-tips-tricks-and-best-practices).
`]}):null}var o=e=>[{content:`LICENSE`,id:`license`},{content:`Popular`,id:`popular`},{content:`Unique`,id:`unique`},{content:`CC BY-NC-SA 3.0 License`},{content:`Collaboration`,id:`collaboration`},{content:"如果在组织的托管空间创建版本库, 一定要要为版本库指派一个拥有 Push 权限的团队,\n以免以 `Fork + Pull` 模式工作时, Pull Request 没有人响应."},{content:`Pull Request Workflow`,id:`pull-request-workflow`},{content:`Fork it.`},{content:"Create your feature branch (`git checkout -b my-new-feature`)."},{content:`Ensure tests are passing.`},{content:"Commit changes (`git commit -am 'Add some feature'`)."},{content:"Push to the branch (`git push origin my-new-feature`)."},{content:`Create new Pull Request.`},{content:"Check `Allow edits from maintainers`."},{content:`CLI`,id:`cli`},{content:`Installation`,id:`installation`},{content:"Setup `gh`:"},{content:`GPG`,id:`gpg`},{content:`Issue`,id:`issue`},{content:`Pull Request`,id:`pull-request`},{content:`Create PR:`},{content:`Check PR:`},{content:`Merge PR:`},{content:`Edit PR:`},{content:`List PR:`},{content:`View PR:`},{content:`Workflow for PR:`},{content:`Workflow`,id:`workflow`},{content:`View and watch Workflow:`},{content:`Repository`,id:`repository`},{content:`Clone repo:`},{content:`Create repo:`},{content:`List repo:`},{content:`Wiki`,id:`wiki`},{content:`Shorten URL`,id:`shorten-url`},{content:`Flavored Markdown`,id:`flavored-markdown`},{content:`Link`,id:`link`},{content:`Tooltip of Link`,id:`tooltip-of-link`},{content:`Label of Link`,id:`label-of-link`},{content:`Pages`,id:`pages`},{content:"In `https://github.com/<user>/<repo>/settings/pages`,\nsetup `source` of pages and `Enforce HTTPS`."},{content:`Git Attributes`,id:`git-attributes`},{content:"`.gitattributes`:"},{content:`Actions`,id:`actions`},{content:`Permissions`,id:`permissions`},{content:`Schedule`,id:`schedule`},{content:`Dependabot`,id:`dependabot`},{content:`Copilot`,id:`copilot`},{content:`GitHub Copilot tips and best practices.`}],s=e=>[{depth:2,url:`#license`,title:n.jsx(n.Fragment,{children:`LICENSE`})},{depth:3,url:`#popular`,title:n.jsx(n.Fragment,{children:`Popular`})},{depth:3,url:`#unique`,title:n.jsx(n.Fragment,{children:`Unique`})},{depth:2,url:`#collaboration`,title:n.jsx(n.Fragment,{children:`Collaboration`})},{depth:3,url:`#pull-request-workflow`,title:n.jsx(n.Fragment,{children:`Pull Request Workflow`})},{depth:2,url:`#cli`,title:n.jsx(n.Fragment,{children:`CLI`})},{depth:3,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:3,url:`#gpg`,title:n.jsx(n.Fragment,{children:`GPG`})},{depth:3,url:`#issue`,title:n.jsx(n.Fragment,{children:`Issue`})},{depth:3,url:`#pull-request`,title:n.jsx(n.Fragment,{children:`Pull Request`})},{depth:3,url:`#workflow`,title:n.jsx(n.Fragment,{children:`Workflow`})},{depth:3,url:`#repository`,title:n.jsx(n.Fragment,{children:`Repository`})},{depth:2,url:`#wiki`,title:n.jsx(n.Fragment,{children:`Wiki`})},{depth:2,url:`#shorten-url`,title:n.jsx(n.Fragment,{children:`Shorten URL`})},{depth:2,url:`#flavored-markdown`,title:n.jsx(n.Fragment,{children:`Flavored Markdown`})},{depth:3,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:4,url:`#tooltip-of-link`,title:n.jsx(n.Fragment,{children:`Tooltip of Link`})},{depth:4,url:`#label-of-link`,title:n.jsx(n.Fragment,{children:`Label of Link`})},{depth:2,url:`#pages`,title:n.jsx(n.Fragment,{children:`Pages`})},{depth:2,url:`#git-attributes`,title:n.jsx(n.Fragment,{children:`Git Attributes`})},{depth:2,url:`#actions`,title:n.jsx(n.Fragment,{children:`Actions`})},{depth:3,url:`#permissions`,title:n.jsx(n.Fragment,{children:`Permissions`})},{depth:3,url:`#schedule`,title:n.jsx(n.Fragment,{children:`Schedule`})},{depth:2,url:`#dependabot`,title:n.jsx(n.Fragment,{children:`Dependabot`})},{depth:2,url:`#copilot`,title:n.jsx(n.Fragment,{children:`Copilot`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{Mermaid:i}=t;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Mermaid`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`license`,children:`LICENSE`}),`
`,n.jsx(t.h3,{id:`popular`,children:`Popular`}),`
`,n.jsx(i,{chart:`graph TD
License --> A{Open Source}
A -->|Yes| B{Same License}
A -->|No| D{List Copyright on Changed}
B -->|Yes| GPL
B -->|No| C{Change Docs}
C -->|Yes| Mozilla
C -->|No| LGPL
D -->|Yes| Apache
D -->|No| E{Enterprise}
E -->|Yes| MIT
E -->|No| BSD`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Free Software License`,src:r,title:`Free Software License`})}),`
`,n.jsx(t.h3,{id:`unique`,children:`Unique`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CC BY-NC-SA 3.0 License`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;license&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://creativecommons.org/licenses/by-nc-sa/3.0/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">img</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    alt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Creative</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Commons License&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    style</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;border-width: 0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    src</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://i.creativecommons.org/l/by-nc-sa/3.0/88x31.png&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">br </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This work is licensed under a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rel</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;license&quot; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">href</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;http://creativecommons.org/licenses/by-nc-sa/3.0/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Creative Commons Attribution-NonCommercial-ShareAlike 3.0 Unported License</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">a</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Homework Public License(HPL)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Copyright (c) 2016 Sabertaz</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This is for your reference only,not for your cheating.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Don&#x27;t:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">1a. Outright copyright infringement - Don&#x27;t just copy this and change the name.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">1b. Reserve a copy of this project and tell your teacher</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">that it is your own homework - Plagiarism is shame.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">If you become rich through modifications, related work services,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">or supporting the original work, share the love. Only a poor guy would make loads</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">off this work and not buy the original works creator(s) a pint.Code is</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">provided with no warranty. Using somebody else&#x27;s code and bitching when it</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">goes wrong makes you stupid. Fix the problem yourself.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The Star And Thank Author License (SATA)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Copyright (c) 2016 sabertaz(sabertazimi@gmail.com)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Project Url: https://github.com/sabertaz/notes</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Permission is hereby granted, free of charge, to any person obtaining a copy</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">of this software and associated documentation files (the &quot;Software&quot;), to deal</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">in the Software without restriction, including without limitation the rights</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">to use, copy, modify, merge, publish, distribute, sublicense, and/or sell</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">copies of the Software, and to permit persons to whom the Software is</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">furnished to do so, subject to the following conditions:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The above copyright notice and this permission notice shall be included in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">all copies or substantial portions of the Software.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">And wait, the most important, you shall star/+1/like the project(s) in project url</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">section above first, and then thank the author(s) in Copyright section.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Here are some suggested ways:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Email the authors a thank-you letter, and make friends with him/her/them.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Report bugs or issues.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Tell friends what a wonderful project this is.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">And, sure, you can just express thanks in your mind without telling the world.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Contributors of this project by forking have the option to add his/her name and</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">forked project url at copyright and project url sections, but shall not delete</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">or modify anything else in these two sections.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">THE SOFTWARE.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`collaboration`,children:`Collaboration`}),`
`,n.jsxs(t.p,{children:[`如果在组织的托管空间创建版本库, 一定要要为版本库指派一个拥有 Push 权限的团队,
以免以 `,n.jsx(t.code,{children:`Fork + Pull`}),` 模式工作时, Pull Request 没有人响应.`]}),`
`,n.jsx(t.h3,{id:`pull-request-workflow`,children:`Pull Request Workflow`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Fork it.`}),`
`,n.jsxs(t.li,{children:[`Create your feature branch (`,n.jsx(t.code,{children:`git checkout -b my-new-feature`}),`).`]}),`
`,n.jsx(t.li,{children:`Ensure tests are passing.`}),`
`,n.jsxs(t.li,{children:[`Commit changes (`,n.jsx(t.code,{children:`git commit -am 'Add some feature'`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Push to the branch (`,n.jsx(t.code,{children:`git push origin my-new-feature`}),`).`]}),`
`,n.jsx(t.li,{children:`Create new Pull Request.`}),`
`,n.jsxs(t.li,{children:[`Check `,n.jsx(t.code,{children:`Allow edits from maintainers`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`cli`,children:`CLI`}),`
`,n.jsx(t.h3,{id:`installation`,children:`Installation`}),`
`,n.jsxs(t.p,{children:[`Setup `,n.jsx(t.a,{href:`https://cli.github.com/manual`,children:n.jsx(t.code,{children:`gh`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">auth login</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`gpg`,children:`GPG`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gpg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--full-generate-key</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gpg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--list-secret-keys --keyid-format</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">long</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">auth refresh -s write</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gpg_key</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gpg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--armor --export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pub-keyID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gpg-key add --title </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Arch Linux&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`issue`,children:`Issue`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">issue create</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">issue close</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">issue status</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">issue list</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`pull-request`,children:`Pull Request`}),`
`,n.jsx(t.p,{children:`Create PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr create --base main --title </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Title&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--body </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Description&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr create --base main --title </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Title&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--body </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">cat &lt;&lt;&#x27;EOF&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">## Summary</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">- Feature 1</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">- Feature 2</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">## Test Plan</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">- [x] Unit tests</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">- [x] Integration tests</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr create --draft</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Check PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr checks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--watch  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 实时监控</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Merge PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr merge </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--squash --delete-branch</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Edit PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr edit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--add-label </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bug,high-priority&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr edit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--add-reviewer </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;username1,username2&quot;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`List PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --state open</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --state closed</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --state merged</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --author username</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --label bug</span></span>`}})})}),`
`,n.jsx(t.p,{children:`View PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 获取 PR 标题</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--json title --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.title&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 获取 PR 作者</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--json author --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.author.login&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 获取 PR 评论</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--json comments --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.comments[] | &quot;\\(.author.login): \\(.body)&quot;&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 获取所有检查的状态</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--json statusCheckRollup --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.statusCheckRollup[] | &quot;\\(.name): \\(.conclusion)&quot;&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 筛选失败的检查</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr view </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--json statusCheckRollup --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.statusCheckRollup[] | select(.conclusion != &quot;SUCCESS&quot;)</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Workflow for PR:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 等待 PR 检查通过后合并</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">! </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr checks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pass&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sleep </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr merge </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr-number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--squash --delete-branch</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看所有开放 PR 的状态</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --json number --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.[].number&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;PR #</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$pr</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">:&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr checks $pr</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 批量关闭 PR</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pr list --state open --json number --jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.[].number&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xargs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-I </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gh pr close </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--comment </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Closing as inactive&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`workflow`,children:`Workflow`}),`
`,n.jsx(t.p,{children:`View and watch Workflow:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run view</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run view --log</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run watch</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`repository`,children:`Repository`}),`
`,n.jsx(t.p,{children:`Clone repo:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo clone cli/cli</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># fastest way to clone authorized user repos</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">alias set rc </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;repo clone&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rc dragon</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Create repo:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># create a repository under your account using the current directory name</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init my-project</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">my-project</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo create</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># create a repository with a specific name</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo create my-project</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># create a repository in an organization</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo create cli/my-project</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># disable issues and wiki</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo create --enable-issues</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">false --enable-wiki</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">false</span></span>`}})})}),`
`,n.jsx(t.p,{children:`List repo:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">repo list sabertaz</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`wiki`,children:`Wiki`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone git</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">github.com</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user/repo.wiki.git</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`shorten-url`,children:`Shorten URL`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i http</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//git.io -F </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;url=https://github.com/technoweenie&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;code=t&quot;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`flavored-markdown`,children:`Flavored Markdown`}),`
`,n.jsx(t.h3,{id:`link`,children:`Link`}),`
`,n.jsx(t.h4,{id:`tooltip-of-link`,children:`Tooltip of Link`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This is a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#dbedff;--shiki-light:#032f62">link to a web page</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">](</span><span style="--shiki-dark:#dbedff;--shiki-light:#032f62">https://url.com &#x27;This title will appear as a tooltip&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">!</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#dbedff;--shiki-light:#032f62">Alt text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">](</span><span style="--shiki-dark:#dbedff;--shiki-light:#032f62">https://imageurl.com &#x27;This is a title&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h4,{id:`label-of-link`,children:`Label of Link`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">This is a [link to a web page][mylabel].</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Then at the end of the document …</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[mylabel]: https://url.com &#x27;Optional title&#x27;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">![Alt text][mylabel]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">[mylabel]: https://imageurl.com &#x27;This is a title&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`pages`,children:`Pages`}),`
`,n.jsxs(t.p,{children:[`In `,n.jsx(t.code,{children:`https://github.com/<user>/<repo>/settings/pages`}),`,
setup `,n.jsx(t.code,{children:`source`}),` of pages and `,n.jsx(t.code,{children:`Enforce HTTPS`}),`.`]}),`
`,n.jsx(t.h2,{id:`git-attributes`,children:`Git Attributes`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`.gitattributes`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.md linguist-detectable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.md linguist-documentation</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">false</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`actions`,children:`Actions`}),`
`,n.jsx(t.h3,{id:`permissions`,children:`Permissions`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">permissions</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  id-token</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">write </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># OIDC</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  contents</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">write </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Release</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`schedule`,children:`Schedule`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Dependencies</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  schedule</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">cron</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;0 0 * * 1&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  workflow_dispatch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">jobs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  update</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Update</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          submodules</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          fetch-depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Setup Node environment</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/setup-node@v2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          node-version</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          architecture</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">x64</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          registry-url</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">https://registry.npmjs.org/</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          cache</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yarn</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install dependencies</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        run</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: |</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">          yarn</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Update dependencies</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        run</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: |</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">          yarn up &#x27;*&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Create pull request</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">peter-evans/create-pull-request@v3.1.0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          commit-message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;build(deps): update all dependencies&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          branch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">build/deps-update</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          delete-branch</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          title</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;build(deps): update all dependencies&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          body</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">An updated update of all NPM dependencies.</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          labels</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">dependencies</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          assignees</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">sabertaz</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          reviewers</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">sabertaz</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dependabot`,children:`Dependabot`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">updates</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">package-ecosystem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">npm </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># See documentation for possible values</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    directory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/ </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Location of package manifests</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    schedule</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      interval</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">weekly</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      day</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">sunday</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      time</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;14:00&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      timezone</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Asia/Shanghai</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    open-pull-requests-limit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    versioning-strategy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">increase</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    assignees</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">sabertaz</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`copilot`,children:`Copilot`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`GitHub Copilot `,n.jsx(t.a,{href:`https://github.blog/2024-03-25-how-to-use-github-copilot-in-your-ide-tips-tricks-and-best-practices`,children:`tips and best practices`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}var u=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,u as lastModified,o as structuredData,s as toc};