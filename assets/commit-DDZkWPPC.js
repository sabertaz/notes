import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Commit`,tags:[`Programming`,`Git`,`Commit`]};function i(e){return t()?`- -a: 跳过暂存阶段(git add)
- -v: 显示详细 diff 信息

\`\`\`bash
git commit -a -v
\`\`\`

重新提交

\`\`\`bash
git commit --amend -a -v
\`\`\`

## Style Guide [#style-guide]

Conventional Commits [specification](https://github.com/conventional-commits/conventionalcommits.org):

\`\`\`bash
pnpm add -D commit-and-tag-version
\`\`\`

\`\`\`bash
pnpm dlx commitizen init cz-conventional-changelog --save-dev --save-exact
\`\`\`

\`\`\`md
<type>(<scope>): <subject>
(emptyLine)

<body>
  (emptyLine)
<footer>
\`\`\`

## Subject [#subject]

No more than 50 characters.

## Type [#type]

- feat: 新增了一个功能 (MINOR Version).
- fix: 修复了一个 bug (PATCH Version）.
- docs: 只是更改文档.
- style: 不影响代码含义的变化 (空白、格式化、缺少分号等).
- refactor: 代码重构, 既不修复错误也不添加功能.
- perf: 改进性能的代码更改.
- test: 添加确实测试或更正现有的测试.
- build: 影响构建系统或外部依赖关系的更改 (示例范围: gulp, broccoli, NPM).
- ci: 更改持续集成文件和脚本 (示例范围: Travis, Circle, BrowserStack, SauceLabs).
- chore: 其他不修改 src 或 test 文件 e.g. \`chore(release)\`.
- revert: commit 回退.

## Scope [#scope]

- init
- runner
- watcher
- config
- web-server
- proxy
- empty

## Body [#body]

- uses the imperative, present tense: “change” not “changed” nor “changes”
- includes **motivation** for the change and contrasts with previous behavior

## Footer [#footer]

- referencing issues e.g. close #666, #888
- BREAKING CHANGE (\`<type>!\`) (MAJOR Version)
  e.g.\`port-runner\` command line option has changed to \`runner-port\`,
  so that it is consistent with the configuration file syntax.
  To migrate your project, change all the commands, where you use \`--port-runner\`
  to \`--runner-port\`.

## Emoji [#emoji]

- [GitEmoji](https://github.com/carloscuesta/gitmoji)

| Commit type              | Emoji                                         |
| :----------------------- | :-------------------------------------------- |
| Initial commit           | :tada: \`:tada:\`                               |
| Version tag              | :bookmark: \`:bookmark:\`                       |
| New feature              | :sparkles: \`:sparkles:\`                       |
| Bugfix                   | :bug: \`:bug:\`                                 |
| Metadata                 | :card_index: \`:card_index:\`                   |
| Documentation            | :books: \`:books:\`                             |
| Documenting source code  | :bulb: \`:bulb:\`                               |
| Performance              | :racehorse: \`:racehorse:\`                     |
| Cosmetic                 | :lipstick: \`:lipstick:\`                       |
| Tests                    | :rotating_light: \`:rotating_light:\`           |
| Adding a test            | :white_check_mark: \`:white_check_mark:\`       |
| Make a test pass         | :heavy_check_mark: \`:heavy_check_mark:\`       |
| General update           | :zap: \`:zap:\`                                 |
| Improve format/structure | :art: \`:art:\`                                 |
| Refactor code            | :hammer: \`:hammer:\`                           |
| Removing code/files      | :fire: \`:fire:\`                               |
| Continuous Integration   | :green_heart: \`:green_heart:\`                 |
| Security                 | :lock: \`:lock:\`                               |
| Upgrading dependencies   | :arrow_up: \`:arrow_up:\`                       |
| Downgrading dependencies | :arrow_down: \`:arrow_down:\`                   |
| Lint                     | :shirt: \`:shirt:\`                             |
| Translation              | :alien: \`:alien:\`                             |
| Text                     | :pencil: \`:pencil:\`                           |
| Critical hotfix          | :ambulance: \`:ambulance:\`                     |
| Deploying stuff          | :rocket: \`:rocket:\`                           |
| Fixing on MacOS          | :apple: \`:apple:\`                             |
| Fixing on Linux          | :penguin: \`:penguin:\`                         |
| Fixing on Windows        | :checkered_flag: \`:checkered_flag:\`           |
| Work in progress         | :construction: \`:construction:\`               |
| Adding CI build system   | :construction_worker: \`:construction_worker:\` |
| Removing a dependency    | :heavy_minus_sign: \`:heavy_minus_sign:\`       |
| Adding a dependency      | :heavy_plus_sign: \`:heavy_plus_sign:\`         |
| Docker                   | :whale: \`:whale:\`                             |
| Configuration files      | :wrench: \`:wrench:\`                           |
| Package.json in JS       | :package: \`:package:\`                         |
| Bad code                 | :poop: \`:poop:\`                               |
| Reverting changes        | :rewind: \`:rewind:\`                           |
| Breaking changes         | :boom: \`:boom:\`                               |
| Code review changes      | :ok_hand: \`:ok_hand:\`                         |
| Accessibility            | :wheelchair: \`:wheelchair:\`                   |
| Move/rename repository   | :truck: \`:truck:\`                             |

## Toolchain [#toolchain]

[Commitizen](https://github.com/commitizen/cz-cli):

\`\`\`bash
npm i -g commitizen cz-conventional-changelog
echo '{ "path": "cz-conventional-changelog" }' > ~/.czrc
git cz # replace for \`git commit\`
\`\`\`

[CommitLint](https://github.com/conventional-changelog/commitlint):

\`\`\`bash
yarn add -D @commitlint/config-conventional @commitlint/cli
echo "module.exports = {extends: ['@commitlint/config-conventional']}" > commitlint.config.js

yarn add -D husky
yarn husky install
yarn husky add .husky/commit-msg 'yarn commitlint --edit "$1"'
\`\`\`

[Husky](https://github.com/typicode/husky):

\`\`\`bash
npx husky-init
npx husky add .husky/pre-commit "lint-staged"
npx husky add .husky/commit-msg 'npx --no-install commitlint --edit "$1"'
\`\`\`

\`\`\`json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{md,mdx}": ["prettier --write"]
  }
}
\`\`\`

## Library [#library]

- Commit [linter](https://github.com/conventional-changelog/commitlint).
- Commitizen conventional [changelog](https://github.com/commitizen/cz-conventional-changelog).
- [Version](https://github.com/absolute-version/commit-and-tag-version):
  Automate versioning and CHANGELOG generation.
`:null}var a=e=>[{content:`-a: 跳过暂存阶段(git add)`},{content:`-v: 显示详细 diff 信息`},{content:`重新提交`},{content:`Style Guide`,id:`style-guide`},{content:`Conventional Commits specification:`},{content:`Subject`,id:`subject`},{content:`No more than 50 characters.`},{content:`Type`,id:`type`},{content:`feat: 新增了一个功能 (MINOR Version).`},{content:`fix: 修复了一个 bug (PATCH Version）.`},{content:`docs: 只是更改文档.`},{content:`style: 不影响代码含义的变化 (空白、格式化、缺少分号等).`},{content:`refactor: 代码重构, 既不修复错误也不添加功能.`},{content:`perf: 改进性能的代码更改.`},{content:`test: 添加确实测试或更正现有的测试.`},{content:`build: 影响构建系统或外部依赖关系的更改 (示例范围: gulp, broccoli, NPM).`},{content:`ci: 更改持续集成文件和脚本 (示例范围: Travis, Circle, BrowserStack, SauceLabs).`},{content:"chore: 其他不修改 src 或 test 文件 e.g. `chore(release)`."},{content:`revert: commit 回退.`},{content:`Scope`,id:`scope`},{content:`init`},{content:`runner`},{content:`watcher`},{content:`config`},{content:`web-server`},{content:`proxy`},{content:`empty`},{content:`Body`,id:`body`},{content:`uses the imperative, present tense: “change” not “changed” nor “changes”`},{content:`includes **motivation** for the change and contrasts with previous behavior`},{content:`Footer`,id:`footer`},{content:`referencing issues e.g. close #666, #888`},{content:"BREAKING CHANGE (`<type>!`) (MAJOR Version)\ne.g.`port-runner` command line option has changed to `runner-port`,\nso that it is consistent with the configuration file syntax.\nTo migrate your project, change all the commands, where you use `--port-runner`\nto `--runner-port`."},{content:`Emoji`,id:`emoji`},{content:`GitEmoji`},{content:`| Commit type    | Emoji           |
| -------------- | --------------- |
| Initial commit | :tada: \`:tada:\` |`,table:`table-0`},{content:`| Commit type | Emoji                   |
| ----------- | ----------------------- |
| Version tag | :bookmark: \`:bookmark:\` |`,table:`table-0`},{content:`| Commit type | Emoji                   |
| ----------- | ----------------------- |
| New feature | :sparkles: \`:sparkles:\` |`,table:`table-0`},{content:`| Commit type | Emoji         |
| ----------- | ------------- |
| Bugfix      | :bug: \`:bug:\` |`,table:`table-0`},{content:`| Commit type | Emoji                       |
| ----------- | --------------------------- |
| Metadata    | :card_index: \`:card_index:\` |`,table:`table-0`},{content:`| Commit type   | Emoji             |
| ------------- | ----------------- |
| Documentation | :books: \`:books:\` |`,table:`table-0`},{content:`| Commit type             | Emoji           |
| ----------------------- | --------------- |
| Documenting source code | :bulb: \`:bulb:\` |`,table:`table-0`},{content:`| Commit type | Emoji                     |
| ----------- | ------------------------- |
| Performance | :racehorse: \`:racehorse:\` |`,table:`table-0`},{content:`| Commit type | Emoji                   |
| ----------- | ----------------------- |
| Cosmetic    | :lipstick: \`:lipstick:\` |`,table:`table-0`},{content:`| Commit type | Emoji                               |
| ----------- | ----------------------------------- |
| Tests       | :rotating_light: \`:rotating_light:\` |`,table:`table-0`},{content:`| Commit type   | Emoji                                   |
| ------------- | --------------------------------------- |
| Adding a test | :white_check_mark: \`:white_check_mark:\` |`,table:`table-0`},{content:`| Commit type      | Emoji                                   |
| ---------------- | --------------------------------------- |
| Make a test pass | :heavy_check_mark: \`:heavy_check_mark:\` |`,table:`table-0`},{content:`| Commit type    | Emoji         |
| -------------- | ------------- |
| General update | :zap: \`:zap:\` |`,table:`table-0`},{content:`| Commit type              | Emoji         |
| ------------------------ | ------------- |
| Improve format/structure | :art: \`:art:\` |`,table:`table-0`},{content:`| Commit type   | Emoji               |
| ------------- | ------------------- |
| Refactor code | :hammer: \`:hammer:\` |`,table:`table-0`},{content:`| Commit type         | Emoji           |
| ------------------- | --------------- |
| Removing code/files | :fire: \`:fire:\` |`,table:`table-0`},{content:`| Commit type            | Emoji                         |
| ---------------------- | ----------------------------- |
| Continuous Integration | :green_heart: \`:green_heart:\` |`,table:`table-0`},{content:`| Commit type | Emoji           |
| ----------- | --------------- |
| Security    | :lock: \`:lock:\` |`,table:`table-0`},{content:`| Commit type            | Emoji                   |
| ---------------------- | ----------------------- |
| Upgrading dependencies | :arrow_up: \`:arrow_up:\` |`,table:`table-0`},{content:`| Commit type              | Emoji                       |
| ------------------------ | --------------------------- |
| Downgrading dependencies | :arrow_down: \`:arrow_down:\` |`,table:`table-0`},{content:`| Commit type | Emoji             |
| ----------- | ----------------- |
| Lint        | :shirt: \`:shirt:\` |`,table:`table-0`},{content:`| Commit type | Emoji             |
| ----------- | ----------------- |
| Translation | :alien: \`:alien:\` |`,table:`table-0`},{content:`| Commit type | Emoji               |
| ----------- | ------------------- |
| Text        | :pencil: \`:pencil:\` |`,table:`table-0`},{content:`| Commit type     | Emoji                     |
| --------------- | ------------------------- |
| Critical hotfix | :ambulance: \`:ambulance:\` |`,table:`table-0`},{content:`| Commit type     | Emoji               |
| --------------- | ------------------- |
| Deploying stuff | :rocket: \`:rocket:\` |`,table:`table-0`},{content:`| Commit type     | Emoji             |
| --------------- | ----------------- |
| Fixing on MacOS | :apple: \`:apple:\` |`,table:`table-0`},{content:`| Commit type     | Emoji                 |
| --------------- | --------------------- |
| Fixing on Linux | :penguin: \`:penguin:\` |`,table:`table-0`},{content:`| Commit type       | Emoji                               |
| ----------------- | ----------------------------------- |
| Fixing on Windows | :checkered_flag: \`:checkered_flag:\` |`,table:`table-0`},{content:`| Commit type      | Emoji                           |
| ---------------- | ------------------------------- |
| Work in progress | :construction: \`:construction:\` |`,table:`table-0`},{content:`| Commit type            | Emoji                                         |
| ---------------------- | --------------------------------------------- |
| Adding CI build system | :construction_worker: \`:construction_worker:\` |`,table:`table-0`},{content:`| Commit type           | Emoji                                   |
| --------------------- | --------------------------------------- |
| Removing a dependency | :heavy_minus_sign: \`:heavy_minus_sign:\` |`,table:`table-0`},{content:`| Commit type         | Emoji                                 |
| ------------------- | ------------------------------------- |
| Adding a dependency | :heavy_plus_sign: \`:heavy_plus_sign:\` |`,table:`table-0`},{content:`| Commit type | Emoji             |
| ----------- | ----------------- |
| Docker      | :whale: \`:whale:\` |`,table:`table-0`},{content:`| Commit type         | Emoji               |
| ------------------- | ------------------- |
| Configuration files | :wrench: \`:wrench:\` |`,table:`table-0`},{content:`| Commit type        | Emoji                 |
| ------------------ | --------------------- |
| Package.json in JS | :package: \`:package:\` |`,table:`table-0`},{content:`| Commit type | Emoji           |
| ----------- | --------------- |
| Bad code    | :poop: \`:poop:\` |`,table:`table-0`},{content:`| Commit type       | Emoji               |
| ----------------- | ------------------- |
| Reverting changes | :rewind: \`:rewind:\` |`,table:`table-0`},{content:`| Commit type      | Emoji           |
| ---------------- | --------------- |
| Breaking changes | :boom: \`:boom:\` |`,table:`table-0`},{content:`| Commit type         | Emoji                 |
| ------------------- | --------------------- |
| Code review changes | :ok_hand: \`:ok_hand:\` |`,table:`table-0`},{content:`| Commit type   | Emoji                       |
| ------------- | --------------------------- |
| Accessibility | :wheelchair: \`:wheelchair:\` |`,table:`table-0`},{content:`| Commit type            | Emoji             |
| ---------------------- | ----------------- |
| Move/rename repository | :truck: \`:truck:\` |`,table:`table-0`},{content:`Toolchain`,id:`toolchain`},{content:`Commitizen:`},{content:`CommitLint:`},{content:`Husky:`},{content:`Library`,id:`library`},{content:`Commit linter.`},{content:`Commitizen conventional changelog.`},{content:`Version:
Automate versioning and CHANGELOG generation.`}],o=e=>[{depth:2,url:`#style-guide`,title:n.jsx(n.Fragment,{children:`Style Guide`})},{depth:2,url:`#subject`,title:n.jsx(n.Fragment,{children:`Subject`})},{depth:2,url:`#type`,title:n.jsx(n.Fragment,{children:`Type`})},{depth:2,url:`#scope`,title:n.jsx(n.Fragment,{children:`Scope`})},{depth:2,url:`#body`,title:n.jsx(n.Fragment,{children:`Body`})},{depth:2,url:`#footer`,title:n.jsx(n.Fragment,{children:`Footer`})},{depth:2,url:`#emoji`,title:n.jsx(n.Fragment,{children:`Emoji`})},{depth:2,url:`#toolchain`,title:n.jsx(n.Fragment,{children:`Toolchain`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`-a: 跳过暂存阶段(git add)`}),`
`,n.jsx(t.li,{children:`-v: 显示详细 diff 信息`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit -a -v</span></span>`}})})}),`
`,n.jsx(t.p,{children:`重新提交`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit --amend -a -v</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`style-guide`,children:`Style Guide`}),`
`,n.jsxs(t.p,{children:[`Conventional Commits `,n.jsx(t.a,{href:`https://github.com/conventional-commits/conventionalcommits.org`,children:`specification`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -D commit-and-tag-version</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pnpm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dlx commitizen init cz-conventional-changelog --save-dev --save-exact</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">type</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">scope</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">): </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">subject</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">(emptyLine)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">body</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  (emptyLine)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">footer</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`subject`,children:`Subject`}),`
`,n.jsx(t.p,{children:`No more than 50 characters.`}),`
`,n.jsx(t.h2,{id:`type`,children:`Type`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`feat: 新增了一个功能 (MINOR Version).`}),`
`,n.jsx(t.li,{children:`fix: 修复了一个 bug (PATCH Version）.`}),`
`,n.jsx(t.li,{children:`docs: 只是更改文档.`}),`
`,n.jsx(t.li,{children:`style: 不影响代码含义的变化 (空白、格式化、缺少分号等).`}),`
`,n.jsx(t.li,{children:`refactor: 代码重构, 既不修复错误也不添加功能.`}),`
`,n.jsx(t.li,{children:`perf: 改进性能的代码更改.`}),`
`,n.jsx(t.li,{children:`test: 添加确实测试或更正现有的测试.`}),`
`,n.jsx(t.li,{children:`build: 影响构建系统或外部依赖关系的更改 (示例范围: gulp, broccoli, NPM).`}),`
`,n.jsx(t.li,{children:`ci: 更改持续集成文件和脚本 (示例范围: Travis, Circle, BrowserStack, SauceLabs).`}),`
`,n.jsxs(t.li,{children:[`chore: 其他不修改 src 或 test 文件 e.g. `,n.jsx(t.code,{children:`chore(release)`}),`.`]}),`
`,n.jsx(t.li,{children:`revert: commit 回退.`}),`
`]}),`
`,n.jsx(t.h2,{id:`scope`,children:`Scope`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`init`}),`
`,n.jsx(t.li,{children:`runner`}),`
`,n.jsx(t.li,{children:`watcher`}),`
`,n.jsx(t.li,{children:`config`}),`
`,n.jsx(t.li,{children:`web-server`}),`
`,n.jsx(t.li,{children:`proxy`}),`
`,n.jsx(t.li,{children:`empty`}),`
`]}),`
`,n.jsx(t.h2,{id:`body`,children:`Body`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`uses the imperative, present tense: “change” not “changed” nor “changes”`}),`
`,n.jsxs(t.li,{children:[`includes `,n.jsx(t.strong,{children:`motivation`}),` for the change and contrasts with previous behavior`]}),`
`]}),`
`,n.jsx(t.h2,{id:`footer`,children:`Footer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`referencing issues e.g. close #666, #888`}),`
`,n.jsxs(t.li,{children:[`BREAKING CHANGE (`,n.jsx(t.code,{children:`<type>!`}),`) (MAJOR Version)
e.g.`,n.jsx(t.code,{children:`port-runner`}),` command line option has changed to `,n.jsx(t.code,{children:`runner-port`}),`,
so that it is consistent with the configuration file syntax.
To migrate your project, change all the commands, where you use `,n.jsx(t.code,{children:`--port-runner`}),`
to `,n.jsx(t.code,{children:`--runner-port`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`emoji`,children:`Emoji`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/carloscuesta/gitmoji`,children:`GitEmoji`})}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Commit type`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Emoji`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Initial commit`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:tada: `,n.jsx(t.code,{children:`:tada:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Version tag`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:bookmark: `,n.jsx(t.code,{children:`:bookmark:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`New feature`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:sparkles: `,n.jsx(t.code,{children:`:sparkles:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Bugfix`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:bug: `,n.jsx(t.code,{children:`:bug:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Metadata`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:card_index: `,n.jsx(t.code,{children:`:card_index:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Documentation`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:books: `,n.jsx(t.code,{children:`:books:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Documenting source code`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:bulb: `,n.jsx(t.code,{children:`:bulb:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Performance`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:racehorse: `,n.jsx(t.code,{children:`:racehorse:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Cosmetic`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:lipstick: `,n.jsx(t.code,{children:`:lipstick:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Tests`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:rotating_light: `,n.jsx(t.code,{children:`:rotating_light:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Adding a test`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:white_check_mark: `,n.jsx(t.code,{children:`:white_check_mark:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Make a test pass`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:heavy_check_mark: `,n.jsx(t.code,{children:`:heavy_check_mark:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`General update`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:zap: `,n.jsx(t.code,{children:`:zap:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Improve format/structure`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:art: `,n.jsx(t.code,{children:`:art:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Refactor code`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:hammer: `,n.jsx(t.code,{children:`:hammer:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Removing code/files`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:fire: `,n.jsx(t.code,{children:`:fire:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Continuous Integration`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:green_heart: `,n.jsx(t.code,{children:`:green_heart:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Security`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:lock: `,n.jsx(t.code,{children:`:lock:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Upgrading dependencies`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:arrow_up: `,n.jsx(t.code,{children:`:arrow_up:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Downgrading dependencies`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:arrow_down: `,n.jsx(t.code,{children:`:arrow_down:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Lint`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:shirt: `,n.jsx(t.code,{children:`:shirt:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Translation`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:alien: `,n.jsx(t.code,{children:`:alien:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Text`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:pencil: `,n.jsx(t.code,{children:`:pencil:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Critical hotfix`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:ambulance: `,n.jsx(t.code,{children:`:ambulance:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Deploying stuff`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:rocket: `,n.jsx(t.code,{children:`:rocket:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Fixing on MacOS`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:apple: `,n.jsx(t.code,{children:`:apple:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Fixing on Linux`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:penguin: `,n.jsx(t.code,{children:`:penguin:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Fixing on Windows`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:checkered_flag: `,n.jsx(t.code,{children:`:checkered_flag:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Work in progress`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:construction: `,n.jsx(t.code,{children:`:construction:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Adding CI build system`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:construction_worker: `,n.jsx(t.code,{children:`:construction_worker:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Removing a dependency`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:heavy_minus_sign: `,n.jsx(t.code,{children:`:heavy_minus_sign:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Adding a dependency`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:heavy_plus_sign: `,n.jsx(t.code,{children:`:heavy_plus_sign:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Docker`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:whale: `,n.jsx(t.code,{children:`:whale:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Configuration files`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:wrench: `,n.jsx(t.code,{children:`:wrench:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Package.json in JS`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:package: `,n.jsx(t.code,{children:`:package:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Bad code`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:poop: `,n.jsx(t.code,{children:`:poop:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Reverting changes`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:rewind: `,n.jsx(t.code,{children:`:rewind:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Breaking changes`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:boom: `,n.jsx(t.code,{children:`:boom:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Code review changes`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:ok_hand: `,n.jsx(t.code,{children:`:ok_hand:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Accessibility`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:wheelchair: `,n.jsx(t.code,{children:`:wheelchair:`})]})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Move/rename repository`}),n.jsxs(t.td,{style:{textAlign:`left`},children:[`:truck: `,n.jsx(t.code,{children:`:truck:`})]})]})]})]}),`
`,n.jsx(t.h2,{id:`toolchain`,children:`Toolchain`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/commitizen/cz-cli`,children:`Commitizen`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i -g commitizen cz-conventional-changelog</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{ &quot;path&quot;: &quot;cz-conventional-changelog&quot; }&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.czrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cz </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># replace for \`git commit\`</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/conventional-changelog/commitlint`,children:`CommitLint`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -D </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commitlint/config-conventional </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commitlint/cli</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;module.exports = {extends: [&#x27;@commitlint/config-conventional&#x27;]}&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commitlint.config.js</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -D husky</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">husky install</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yarn </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">husky add .husky/commit-msg </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yarn commitlint --edit &quot;$1&quot;&#x27;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/typicode/husky`,children:`Husky`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">husky-init</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">husky add .husky/pre-commit </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;lint-staged&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">husky add .husky/commit-msg </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;npx --no-install commitlint --edit &quot;$1&quot;&#x27;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;husky&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;hooks&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;pre-commit&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;lint-staged&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;lint-staged&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;*.{js,jsx,ts,tsx}&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;eslint --fix&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;prettier --write&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;*.{md,mdx}&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;prettier --write&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Commit `,n.jsx(t.a,{href:`https://github.com/conventional-changelog/commitlint`,children:`linter`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Commitizen conventional `,n.jsx(t.a,{href:`https://github.com/commitizen/cz-conventional-changelog`,children:`changelog`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/absolute-version/commit-and-tag-version`,children:`Version`}),`:
Automate versioning and CHANGELOG generation.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};