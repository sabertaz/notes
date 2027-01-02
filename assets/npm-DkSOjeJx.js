import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`NPM`,tags:[`Web`,`Node.js`,`Package Manager`,`NPM`]};function i(e){return t()?`## Mirrors [#mirrors]

[NPM mirror list](https://github.com/cnpm/binary-mirror-config):

\`\`\`bash
npm config set disturl https://npmmirror.com/mirrors/node/
npm config set chromedriver_cdnurl https://npmmirror.com/mirrors/chromedriver/
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm config set electron_builder_binaries_mirror https://npmmirror.com/mirrors/electron-builder-binaries/
npm config set operadriver_cdnurl https://npmmirror.com/mirrors/operadriver/
npm config set phantomjs_cdnurl https://npmmirror.com/mirrors/phantomjs/
npm config set profiler_binary_host_mirror https://npmmirror.com/mirrors/node-inspector/
npm config set puppeteer_download_host https://npmmirror.com/mirrors/
npm config set python_mirror https://npmmirror.com/mirrors/python/
npm config set robotjs_binary_host https://npmmirror.com/mirrors/robotjs/
npm config set sass_binary_site https://npmmirror.com/mirrors/node-sass/
npm config set saucectl_install_binary_mirror https://npmmirror.com/mirrors/saucectl/
npm config set sentrycli_cdnurl https://npmmirror.com/mirrors/sentry-cli/
npm config set sharp_binary_host https://npmmirror.com/mirrors/sharp/
npm config set sharp_libvips_binary_host https://npmmirror.com/mirrors/sharp-libvips/
npm config set sqlite3_binary_site https://npmmirror.com/mirrors/sqlite3/
npm config set swc_binary_site https://npmmirror.com/mirrors/node-swc/
\`\`\`

## Node Version Manager [#node-version-manager]

### NVM [#nvm]

[NVM](https://github.com/coreybutler/nvm-windows):

\`\`\`bash
sudo pacman -S nvm
scoop install nvm
\`\`\`

\`\`\`bash
echo "source /usr/share/nvm/init-nvm.sh" >> ~/.zshrc
source ~/.zshrc
\`\`\`

\`\`\`bash
nvm install --lts
npm config -g set registry https://registry.npmmirror.com/
\`\`\`

### FNM [#fnm]

[FNM](https://github.com/Schniz/fnm):

\`\`\`bash
sudo pacman -S fnm
brew install fnm
scoop install fnm
winget install Schniz.fnm
\`\`\`

\`\`\`bash
echo 'eval "$(fnm env --use-on-cd --shell zsh)"' >> ~/.zshrc
fnm i --lts
node -v
\`\`\`

## Tab Completion [#tab-completion]

\`\`\`bash
npm completion >> ~/.zshrc
source ~/.zshrc
\`\`\`

## Commands [#commands]

\`\`\`bash
npm adduser
mkdir proj
# 修改 package.json 可再次运行此命令
# scope for everyone
npm init --scope=<username>

# 修改 package.json 可再次运行此命令(不接模块名为自动更新)
npm install -S <package>
npm install -D <package>
npm prune      # 清除无用包
npm rm --save  # --save 删除文件的同时更新 package.json 文件

npm ls
npm outdated   # 去除过期包
\`\`\`

\`npm ci\` for cache install (speed up installation):

\`\`\`bash
# With package-lock.json exists:
npm ci
\`\`\`

Remove useless package:

\`\`\`bash
# Uninstall node_modules not in package.json
npm prune
npm outdated
\`\`\`

## Testing [#testing]

\`\`\`json
{
  "scripts": {
    "test": "node test.js"
  }
}
\`\`\`

\`\`\`bash
npm test
\`\`\`

## Publish [#publish]

\`latest\` or \`alpha\`:

\`\`\`bash
npm publish
npm publish --tag [<tag>]
npm dist-tag add <pkg>@<version> [<tag>]
npm dist-tag rm <pkg> <tag>
npm dist-tag ls [<pkg>]
\`\`\`

NPM registry token configuration:

\`\`\`bash
npm config set @orgName:registry https://registry.example.com
npm config set //registry.example.com/:_authToken XXXXXTokenXXXXX
\`\`\`

Release script from VitePress:

\`\`\`ts
const fs = require('node:fs')
const path = require('node:path')
const chalk = require('chalk')
const { prompt } = require('enquirer')
const execa = require('execa')
const semver = require('semver')
const currentVersion = require('../package.json').version

const versionIncrements = ['patch', 'minor', 'major']

const inc = i => semver.inc(currentVersion, i)
const bin = name => path.resolve(__dirname, \`../node_modules/.bin/\${name}\`)
function run(bin, args, opts = {}) {
  return execa(bin, args, { stdio: 'inherit', ...opts })
}
const step = msg => console.log(chalk.cyan(msg))

async function main() {
  let targetVersion

  const { release } = await prompt({
    type: 'select',
    name: 'release',
    message: 'Select release type',
    choices: versionIncrements.map(i => \`\${i} (\${inc(i)})\`).concat(['custom']),
  })

  if (release === 'custom') {
    targetVersion = (
      await prompt({
        type: 'input',
        name: 'version',
        message: 'Input custom version',
        initial: currentVersion,
      })
    ).version
  } else {
    targetVersion = release.match(/\\((.*)\\)/)[1]
  }

  if (!semver.valid(targetVersion))
    throw new Error(\`Invalid target version: \${targetVersion}\`)

  const { yes: tagOk } = await prompt({
    type: 'confirm',
    name: 'yes',
    message: \`Releasing v\${targetVersion}. Confirm?\`,
  })

  if (!tagOk)
    return

  // Update the package version.
  step('\\nUpdating the package version...')
  updatePackage(targetVersion)

  // Build the package.
  step('\\nBuilding the package...')
  await run('yarn', ['build'])

  // Generate the changelog.
  step('\\nGenerating the changelog...')
  await run('yarn', ['changelog'])
  await run('yarn', ['prettier', '--write', 'CHANGELOG.md'])

  const { yes: changelogOk } = await prompt({
    type: 'confirm',
    name: 'yes',
    message: \`Changelog generated. Does it look good?\`,
  })

  if (!changelogOk)
    return

  // Commit changes to the Git and create a tag.
  step('\\nCommitting changes...')
  await run('git', ['add', 'CHANGELOG.md', 'package.json'])
  await run('git', ['commit', '-m', \`release: v\${targetVersion}\`])
  await run('git', ['tag', \`v\${targetVersion}\`])

  // Publish the package.
  step('\\nPublishing the package...')
  await run('yarn', [
    'publish',
    '--new-version',
    targetVersion,
    '--no-commit-hooks',
    '--no-git-tag-version',
  ])
  await run('npm', [
    'publish',
    '--registry',
    'https://registry.npmjs.org',
    '--access',
    'public',
  ])

  // Push to GitHub.
  step('\\nPushing to GitHub...')
  await run('git', ['push', 'origin', \`refs/tags/v\${targetVersion}\`])
  await run('git', ['push'])
}

function updatePackage(version) {
  const pkgPath = path.resolve(path.resolve(__dirname, '..'), 'package.json')
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'))

  pkg.version = version

  fs.writeFileSync(pkgPath, \`\${JSON.stringify(pkg, null, 2)}\\n\`)
}

main().catch(err => console.error(err))
\`\`\`

:::tip[Semantic Version]

Semver:

- Patch release: bugfix and other minor changes.
- Minor release: new features not breaking API (backward compatible).
- Major release: new features breaking API (not backward compatible).
- Alpha (α): 预览版 (内部测试版), 会有很多 Bug, 一般只有测试人员使用.
- Beta (β): 测试版 (或者叫公开测试版), 会一直加入新的功能.
- RC (Release Candidate): 最终测试版本, 可能成为最终产品的候选版本.
- 多数开源软件会推出两个 RC 版本, 最后的 RC2 则成为正式版本.

\`\`\`bash
npm version patch
npm publish

npm version minor
npm publish

npm version major
npm publish
\`\`\`

:::

## Link [#link]

\`\`\`bash
cd path/to/my-project
npm link path/to/my-utils
\`\`\`

\`\`\`bash
# in local B package, build local B binary (npm install -g B)
npm link
# in local A package, set \`B\` link in package.json to local B binary
npm link B
\`\`\`

## Security [#security]

\`\`\`bash
npm audit fix
npm audit fix --force
\`\`\`

## NPX [#npx]

Run local node_modules:

\`\`\`bash
npm install eslint -D
npx eslint .
\`\`\`

Run global package (not installed):

\`\`\`bash
npx create-react-app react-app
\`\`\`

Run specific version:

\`\`\`bash
npx -p package1@next -p package2@next -c "command"
\`\`\`

Run scripts with different node version:

\`\`\`bash
npx -p node@version -- node index.js
\`\`\`

Run remote repo/gist code:

\`\`\`bash
npx user/repo#branch
npx gistUrl
\`\`\`

:::tip[NPX Cache]

NPX cache packages in \`~/.npm/_npx\`.

:::

To get latest version package:

\`\`\`bash
# https://github.com/return-0x0/node-clear-npx-cache.
# https://github.com/npm/cli/issues/2329.
# https://github.com/npm/cli/issues/2395.
# https://github.com/npm/cli/pull/2592.
# https://github.com/facebook/create-react-app/issues/10601.
# https://github.com/facebook/create-react-app/issues/12022.
npx clear-npx-cache
npx create-react-app app
\`\`\`

## Dependencies [#dependencies]

- Dependency Nesting/Hell (NPM v1).
- Dependency Flatten/Hoist (NPM v3).
- Dependency Consistent Lockfile (NPM v5 and Yarn).
- Dependency Hard/Symbol Links (PNPM):
  - Hard links for global \`.pnpm\` store to save disk storage.
  - Symbol links for local require short path with non-flat \`node_modules\`
    to rectify **doppelgangers** and **ghost/phantom dependencies** problem.
- \`peerDependencies\`:
  提示宿主环境去安装满足插件 \`peerDependencies\` 所指定依赖的包,
  然后在插件 \`import\` 或者 \`require\` 所依赖的包的时候,
  永远都是引用宿主环境统一安装的 NPM 包,
  最终解决插件与所依赖包不一致的问题.
- 构建依赖树的过程中, 版本确认需要结合 \`package.json\` 和 \`package-lock.json\`:
  - 先确认 \`package-lock.json\` 安装版本,
    符合规则就以此为准,
    否则由 \`package.json\` 声明的版本范围重新确认.
  - 若是在开发中手动更改包信息,
    会导致 **lockfile** 版本信息异常,
    也由 \`package.json\` 重新确认.
  - 确认好的依赖树会存到 \`package-lock.json\` 文件中.
- 同一个依赖, 更高版本的包会安装到顶层 \`node_modules\` 目录,
  低版本的包会分散在某些依赖的 \`node_modules\` 目录.
- **Lockfile** 保证项目依赖结构的确定性, 保障项目在多环境运行的稳定性.

### Doppelgangers [#doppelgangers]

- Singleton conflict: multiple version of same package in \`node_modules\`.
- Types conflict: global \`types\` naming conflict.

### Ghost [#ghost]

NPM ghost (phantom) dependency:

- Imported packages from \`dependencies of dependencies\`:
  When update \`dependencies\` to minor version,
  \`dependencies of dependencies\` may get major BREAKING version
  (It's legal for \`semver\`, when \`dependencies\` API don't change).
- Imported packages from \`devDependencies\`:
  When others install your library,
  such imported packages will missing,
  cause they aren't located in library \`package.json\`.
- Imported packages from root \`node_modules\` in monorepo.
  When others install your library,
  such imported packages will missing,
  cause they aren't located in library \`package.json\`.

### Invalid [#invalid]

\`\`\`bash
$ npm ls
package@version invalid
\`\`\`

Modify \`package-lock.json\`
to remove locked invalid package version.

## \`package.json\` [#packagejson]

### Bin [#bin]

当设置了 \`bin\` 字段后,
在 \`package.json\` \`script\` 字段中,
可以使用简写编写命令
(但是局部安装无法在 shell 下使用, 需 \`npx <bin-name>\`).

### Version [#version]

\`\`\`bash
npm version major
npm version minor
npm version patch
\`\`\`

### Workspaces [#workspaces]

In root \`package.json\`:

\`\`\`json
{
  "workspaces": [
    "./packages/*",
    "./css/*",
    "./angular/*",
    "./react/*",
    "./vue/*"
  ]
}
\`\`\`

In root \`cwd\`:

\`\`\`bash
npm i
npm run lint -ws
npm run test -w package-a
npm i lodash -w package-b
npm i -D eslint -w package-c
\`\`\`

### Exports [#exports]

\`exports\` can define [public API](https://zellwk.com/blog/npm-exports):

\`\`\`json
{
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "module": "./dist/index.mjs",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "default": "./dist/index.mjs"
    },
    "./package.json": "./package.json"
  },
  "types": "./dist/index.d.ts",
  "browser": "./dist/index.mjs",
  "module": "./dist/index.mjs",
  "main": "./dist/index.cjs"
}
\`\`\`

\`exports\` configures JavaScript level,
file \`packages/rest/build/gen/util/regexp-tools.js\`
can be imported via \`@github/rest/gen/util/regexp-tools\`:

- Don't need to mention directory \`build\`/\`dist\` in module specifiers.
- Don't need to mention \`.js\`/\`.ts\` in module specifiers.

\`\`\`json
{
  "name": "@github/rest",
  "private": true,
  "exports": {
    "./": "./dist/index.js",
    "./gen/*": "./dist/gen/*.js",
    "./client/*": "./dist/client/*.js",
    "./contract": "./dist/contract.js",
    "./state": "./dist/state.js",
    "./package.json": "./package.json"
  }
}
\`\`\`

\`\`\`js
import octokit from '@github/rest'
import { Contract } from '@github/rest/contract'
import utils from '@github/rest/gen/utils'
import state from '@github/rest/state'
\`\`\`

### Resolutions [#resolutions]

Besides \`git bisect\` for debugging broken version,
revert to last working version with \`resolutions\` field
will help to [fix broken version too](https://github.com/ant-design/ant-design/pull/48829):

\`\`\`json
{
  "resolutions": {
    "rc-field-form": "1.44.0"
  }
}
\`\`\`

## Lockfile [#lockfile]

Dependency [pinning](https://docs.renovatebot.com/dependency-pinning):

When kept in sync with its associated \`package.json\`,
a lockfile will further lock down the exact dependencies and sub-dependencies,
so that everyone running \`npm i\` or \`yarn\` will install the exact same dependencies.

If the \`package.json\` contains a range,
and a new in-range version is released that would break the build,
then essentially \`package.json\` is in a state of **broken**,
even if the lockfile is still holding things together.

- Apps (web or Node.js) that aren't \`require()\` by other packages
  should pin all types of dependencies for greatest reliability/predictability.
- Libraries that are \`consumed\`/\`required()\` by others
  should keep using SemVer ranges for **dependencies** (purge multiple version \`node_modules\`)
  but can use pinned devDependencies.

## Environment [#environment]

配置文件以 \`.env\`/\`JS(Object)\`/\`JSON\`/\`JSONP\`/\`XML\`/\`YML\` 格式单独存放,
方便读取.

\`\`\`bash
# .env file (added to .gitignore)
NODE_ENV=development
PORT=8626
# Set your database/API connection information here
API_KEY=**************************
API_URL=**************************
\`\`\`

\`\`\`ts
// config.js
const dotenv = require('dotenv')

dotenv.config()

module.exports = {
  endpoint: process.env.API_URL,
  masterKey: process.env.API_KEY,
  port: process.env.PORT,
}
\`\`\`

\`\`\`ts
// server.js
const { port } = require('./config')

console.log(\`Your port is \${port}\`) // 8626
\`\`\`
`:null}var a=e=>[{content:`Mirrors`,id:`mirrors`},{content:`NPM mirror list:`},{content:`Node Version Manager`,id:`node-version-manager`},{content:`NVM`,id:`nvm`},{content:`NVM:`},{content:`FNM`,id:`fnm`},{content:`FNM:`},{content:`Tab Completion`,id:`tab-completion`},{content:`Commands`,id:`commands`},{content:"`npm ci` for cache install (speed up installation):"},{content:`Remove useless package:`},{content:`Testing`,id:`testing`},{content:`Publish`,id:`publish`},{content:"`latest` or `alpha`:"},{content:`NPM registry token configuration:`},{content:`Release script from VitePress:`},{content:`Semver:`},{content:`Patch release: bugfix and other minor changes.`},{content:`Minor release: new features not breaking API (backward compatible).`},{content:`Major release: new features breaking API (not backward compatible).`},{content:`Alpha (α): 预览版 (内部测试版), 会有很多 Bug, 一般只有测试人员使用.`},{content:`Beta (β): 测试版 (或者叫公开测试版), 会一直加入新的功能.`},{content:`RC (Release Candidate): 最终测试版本, 可能成为最终产品的候选版本.`},{content:`多数开源软件会推出两个 RC 版本, 最后的 RC2 则成为正式版本.`},{content:`Link`,id:`link`},{content:`Security`,id:`security`},{content:`NPX`,id:`npx`},{content:`Run local node_modules:`},{content:`Run global package (not installed):`},{content:`Run specific version:`},{content:`Run scripts with different node version:`},{content:`Run remote repo/gist code:`},{content:"NPX cache packages in `~/.npm/_npx`."},{content:`To get latest version package:`},{content:`Dependencies`,id:`dependencies`},{content:`Dependency Nesting/Hell (NPM v1).`},{content:`Dependency Flatten/Hoist (NPM v3).`},{content:`Dependency Consistent Lockfile (NPM v5 and Yarn).`},{content:`Dependency Hard/Symbol Links (PNPM):`},{content:"Hard links for global `.pnpm` store to save disk storage."},{content:"Symbol links for local require short path with non-flat `node_modules`\nto rectify **doppelgangers** and **ghost/phantom dependencies** problem."},{content:"`peerDependencies`:\n提示宿主环境去安装满足插件 `peerDependencies` 所指定依赖的包,\n然后在插件 `import` 或者 `require` 所依赖的包的时候,\n永远都是引用宿主环境统一安装的 NPM 包,\n最终解决插件与所依赖包不一致的问题."},{content:"构建依赖树的过程中, 版本确认需要结合 `package.json` 和 `package-lock.json`:"},{content:"先确认 `package-lock.json` 安装版本,\n符合规则就以此为准,\n否则由 `package.json` 声明的版本范围重新确认."},{content:`若是在开发中手动更改包信息,
会导致 **lockfile** 版本信息异常,
也由 \`package.json\` 重新确认.`},{content:"确认好的依赖树会存到 `package-lock.json` 文件中."},{content:"同一个依赖, 更高版本的包会安装到顶层 `node_modules` 目录,\n低版本的包会分散在某些依赖的 `node_modules` 目录."},{content:`**Lockfile** 保证项目依赖结构的确定性, 保障项目在多环境运行的稳定性.`},{content:`Doppelgangers`,id:`doppelgangers`},{content:"Singleton conflict: multiple version of same package in `node_modules`."},{content:"Types conflict: global `types` naming conflict."},{content:`Ghost`,id:`ghost`},{content:`NPM ghost (phantom) dependency:`},{content:"Imported packages from `dependencies of dependencies`:\nWhen update `dependencies` to minor version,\n`dependencies of dependencies` may get major BREAKING version\n(It's legal for `semver`, when `dependencies` API don't change)."},{content:"Imported packages from `devDependencies`:\nWhen others install your library,\nsuch imported packages will missing,\ncause they aren't located in library `package.json`."},{content:"Imported packages from root `node_modules` in monorepo.\nWhen others install your library,\nsuch imported packages will missing,\ncause they aren't located in library `package.json`."},{content:`Invalid`,id:`invalid`},{content:"Modify `package-lock.json`\nto remove locked invalid package version."},{content:"`package.json`",id:`packagejson`},{content:`Bin`,id:`bin`},{content:"当设置了 `bin` 字段后,\n在 `package.json` `script` 字段中,\n可以使用简写编写命令\n(但是局部安装无法在 shell 下使用, 需 `npx <bin-name>`)."},{content:`Version`,id:`version`},{content:`Workspaces`,id:`workspaces`},{content:"In root `package.json`:"},{content:"In root `cwd`:"},{content:`Exports`,id:`exports`},{content:"`exports` can define public API:"},{content:"`exports` configures JavaScript level,\nfile `packages/rest/build/gen/util/regexp-tools.js`\ncan be imported via `@github/rest/gen/util/regexp-tools`:"},{content:"Don't need to mention directory `build`/`dist` in module specifiers."},{content:"Don't need to mention `.js`/`.ts` in module specifiers."},{content:`Resolutions`,id:`resolutions`},{content:"Besides `git bisect` for debugging broken version,\nrevert to last working version with `resolutions` field\nwill help to fix broken version too:"},{content:`Lockfile`,id:`lockfile`},{content:`Dependency pinning:`},{content:"When kept in sync with its associated `package.json`,\na lockfile will further lock down the exact dependencies and sub-dependencies,\nso that everyone running `npm i` or `yarn` will install the exact same dependencies."},{content:"If the `package.json` contains a range,\nand a new in-range version is released that would break the build,\nthen essentially `package.json` is in a state of **broken**,\neven if the lockfile is still holding things together."},{content:"Apps (web or Node.js) that aren't `require()` by other packages\nshould pin all types of dependencies for greatest reliability/predictability."},{content:"Libraries that are `consumed`/`required()` by others\nshould keep using SemVer ranges for **dependencies** (purge multiple version `node_modules`)\nbut can use pinned devDependencies."},{content:`Environment`,id:`environment`},{content:"配置文件以 `.env`/`JS(Object)`/`JSON`/`JSONP`/`XML`/`YML` 格式单独存放,\n方便读取."}],o=e=>[{depth:2,url:`#mirrors`,title:n.jsx(n.Fragment,{children:`Mirrors`})},{depth:2,url:`#node-version-manager`,title:n.jsx(n.Fragment,{children:`Node Version Manager`})},{depth:3,url:`#nvm`,title:n.jsx(n.Fragment,{children:`NVM`})},{depth:3,url:`#fnm`,title:n.jsx(n.Fragment,{children:`FNM`})},{depth:2,url:`#tab-completion`,title:n.jsx(n.Fragment,{children:`Tab Completion`})},{depth:2,url:`#commands`,title:n.jsx(n.Fragment,{children:`Commands`})},{depth:2,url:`#testing`,title:n.jsx(n.Fragment,{children:`Testing`})},{depth:2,url:`#publish`,title:n.jsx(n.Fragment,{children:`Publish`})},{depth:2,url:`#link`,title:n.jsx(n.Fragment,{children:`Link`})},{depth:2,url:`#security`,title:n.jsx(n.Fragment,{children:`Security`})},{depth:2,url:`#npx`,title:n.jsx(n.Fragment,{children:`NPX`})},{depth:2,url:`#dependencies`,title:n.jsx(n.Fragment,{children:`Dependencies`})},{depth:3,url:`#doppelgangers`,title:n.jsx(n.Fragment,{children:`Doppelgangers`})},{depth:3,url:`#ghost`,title:n.jsx(n.Fragment,{children:`Ghost`})},{depth:3,url:`#invalid`,title:n.jsx(n.Fragment,{children:`Invalid`})},{depth:2,url:`#packagejson`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`package.json`})})},{depth:3,url:`#bin`,title:n.jsx(n.Fragment,{children:`Bin`})},{depth:3,url:`#version`,title:n.jsx(n.Fragment,{children:`Version`})},{depth:3,url:`#workspaces`,title:n.jsx(n.Fragment,{children:`Workspaces`})},{depth:3,url:`#exports`,title:n.jsx(n.Fragment,{children:`Exports`})},{depth:3,url:`#resolutions`,title:n.jsx(n.Fragment,{children:`Resolutions`})},{depth:2,url:`#lockfile`,title:n.jsx(n.Fragment,{children:`Lockfile`})},{depth:2,url:`#environment`,title:n.jsx(n.Fragment,{children:`Environment`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`mirrors`,children:`Mirrors`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/cnpm/binary-mirror-config`,children:`NPM mirror list`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set disturl https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/node/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set chromedriver_cdnurl https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/chromedriver/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set electron_mirror https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/electron/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set electron_builder_binaries_mirror https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/electron-builder-binaries/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set operadriver_cdnurl https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/operadriver/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set phantomjs_cdnurl https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/phantomjs/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set profiler_binary_host_mirror https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/node-inspector/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set puppeteer_download_host https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set python_mirror https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/python/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set robotjs_binary_host https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/robotjs/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set sass_binary_site https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/node-sass/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set saucectl_install_binary_mirror https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/saucectl/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set sentrycli_cdnurl https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/sentry-cli/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set sharp_binary_host https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/sharp/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set sharp_libvips_binary_host https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/sharp-libvips/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set sqlite3_binary_site https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/sqlite3/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set swc_binary_site https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//npmmirror.com/mirrors/node-swc/</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`node-version-manager`,children:`Node Version Manager`}),`
`,n.jsx(t.h3,{id:`nvm`,children:`NVM`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/coreybutler/nvm-windows`,children:`NVM`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S nvm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install nvm</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;source /usr/share/nvm/init-nvm.sh&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">source </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nvm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install --lts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config -g set registry https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//registry.npmmirror.com/</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`fnm`,children:`FNM`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/Schniz/fnm`,children:`FNM`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S fnm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fnm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fnm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install Schniz.fnm</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;eval &quot;$(fnm env --use-on-cd --shell zsh)&quot;&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fnm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i --lts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">node </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-v</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`tab-completion`,children:`Tab Completion`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">completion </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">source </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`commands`,children:`Commands`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">adduser</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">proj</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 修改 package.json 可再次运行此命令</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># scope for everyone</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --scope</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">username</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 修改 package.json 可再次运行此命令(不接模块名为自动更新)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install -S </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install -D </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prune      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 清除无用包</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">rm --save  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># --save 删除文件的同时更新 package.json 文件</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">outdated   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 去除过期包</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`npm ci`}),` for cache install (speed up installation):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># With package-lock.json exists:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ci</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Remove useless package:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Uninstall node_modules not in package.json</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prune</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">outdated</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;scripts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;test&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;node test.js&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">test</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`publish`,children:`Publish`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`latest`}),` or `,n.jsx(t.code,{children:`alpha`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publish</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publish --tag </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dist-tag add </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dist-tag rm </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; &lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tag</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dist-tag ls </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.p,{children:`NPM registry token configuration:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">orgName</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">registry https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//registry.example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config set //registry.example.com/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_authToken XXXXXTokenXXXXX</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Release script from VitePress:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fs </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;node:fs&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;node:path&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chalk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;chalk&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">prompt </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;enquirer&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">execa </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;execa&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semver </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;semver&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentVersion </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;../package.json&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">versionIncrements </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;patch&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;minor&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;major&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">inc </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semver</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">inc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentVersion</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bin </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__dirname</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`../node_modules/.bin/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">opts </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">execa</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">stdio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;inherit&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">opts </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">step </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chalk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cyan</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">release </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">prompt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;select&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;release&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Select release type&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    choices</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">versionIncrements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">inc</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">)\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">concat</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">([</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;custom&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">release </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;custom&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    targetVersion </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">prompt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;input&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;version&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Input custom version&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        initial</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">currentVersion</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      })</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    )</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    targetVersion </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">release</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">match</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/\\((.*)\\)/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">semver</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">valid</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    throw </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Invalid target version: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagOk </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">prompt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;confirm&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yes&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Releasing v</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">. Confirm?\`</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tagOk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Update the package version.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Updating the package version...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  updatePackage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Build the package.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Building the package...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yarn&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;build&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Generate the changelog.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Generating the changelog...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yarn&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;changelog&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yarn&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;prettier&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;--write&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;CHANGELOG.md&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">yes</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">changelogOk </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">prompt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">({</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;confirm&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yes&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    message</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Changelog generated. Does it look good?\`</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  })</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">changelogOk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Commit changes to the Git and create a tag.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Committing changes...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;add&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;CHANGELOG.md&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;package.json&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;commit&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;-m&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`release: v</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;tag&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`v</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Publish the package.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Publishing the package...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;yarn&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;publish&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;--new-version&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    targetVersion</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;--no-commit-hooks&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;--no-git-tag-version&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;npm&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;publish&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;--registry&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;https://registry.npmjs.org&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;--access&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &#x27;public&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ])</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Push to GitHub.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  step</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Pushing to GitHub...&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;push&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;origin&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`refs/tags/v</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">targetVersion</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;git&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;push&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">])</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">updatePackage</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkgPath </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">__dirname</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;..&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;package.json&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkg </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">readFileSync</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkgPath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;utf-8&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  pkg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  fs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">writeFileSync</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkgPath</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">JSON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stringify</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pkg</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">catch</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Semantic Version`}),n.jsxs(i,{children:[n.jsx(t.p,{children:`Semver:`}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Patch release: bugfix and other minor changes.`}),`
`,n.jsx(t.li,{children:`Minor release: new features not breaking API (backward compatible).`}),`
`,n.jsx(t.li,{children:`Major release: new features breaking API (not backward compatible).`}),`
`,n.jsx(t.li,{children:`Alpha (α): 预览版 (内部测试版), 会有很多 Bug, 一般只有测试人员使用.`}),`
`,n.jsx(t.li,{children:`Beta (β): 测试版 (或者叫公开测试版), 会一直加入新的功能.`}),`
`,n.jsx(t.li,{children:`RC (Release Candidate): 最终测试版本, 可能成为最终产品的候选版本.`}),`
`,n.jsx(t.li,{children:`多数开源软件会推出两个 RC 版本, 最后的 RC2 则成为正式版本.`}),`
`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version patch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publish</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version minor</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publish</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version major</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publish</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`link`,children:`Link`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path/to/my-project</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link path/to/my-utils</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># in local B package, build local B binary (npm install -g B)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># in local A package, set \`B\` link in package.json to local B binary</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link B</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`security`,children:`Security`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">audit fix</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">audit fix --force</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`npx`,children:`NPX`}),`
`,n.jsx(t.p,{children:`Run local node_modules:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install eslint -D</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">eslint </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Run global package (not installed):`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create-react-app react-app</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Run specific version:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p package1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">next -p package2</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">next -c </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;command&quot;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Run scripts with different node version:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p node</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version -- node index.js</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Run remote repo/gist code:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user/repo</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">branch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">gistUrl</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`NPX Cache`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`NPX cache packages in `,n.jsx(t.code,{children:`~/.npm/_npx`}),`.`]})})]}),`
`,n.jsx(t.p,{children:`To get latest version package:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/return-0x0/node-clear-npx-cache.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/npm/cli/issues/2329.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/npm/cli/issues/2395.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/npm/cli/pull/2592.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/facebook/create-react-app/issues/10601.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/facebook/create-react-app/issues/12022.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clear-npx-cache</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">create-react-app app</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dependencies`,children:`Dependencies`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Dependency Nesting/Hell (NPM v1).`}),`
`,n.jsx(t.li,{children:`Dependency Flatten/Hoist (NPM v3).`}),`
`,n.jsx(t.li,{children:`Dependency Consistent Lockfile (NPM v5 and Yarn).`}),`
`,n.jsxs(t.li,{children:[`Dependency Hard/Symbol Links (PNPM):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Hard links for global `,n.jsx(t.code,{children:`.pnpm`}),` store to save disk storage.`]}),`
`,n.jsxs(t.li,{children:[`Symbol links for local require short path with non-flat `,n.jsx(t.code,{children:`node_modules`}),`
to rectify `,n.jsx(t.strong,{children:`doppelgangers`}),` and `,n.jsx(t.strong,{children:`ghost/phantom dependencies`}),` problem.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`peerDependencies`}),`:
提示宿主环境去安装满足插件 `,n.jsx(t.code,{children:`peerDependencies`}),` 所指定依赖的包,
然后在插件 `,n.jsx(t.code,{children:`import`}),` 或者 `,n.jsx(t.code,{children:`require`}),` 所依赖的包的时候,
永远都是引用宿主环境统一安装的 NPM 包,
最终解决插件与所依赖包不一致的问题.`]}),`
`,n.jsxs(t.li,{children:[`构建依赖树的过程中, 版本确认需要结合 `,n.jsx(t.code,{children:`package.json`}),` 和 `,n.jsx(t.code,{children:`package-lock.json`}),`:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`先确认 `,n.jsx(t.code,{children:`package-lock.json`}),` 安装版本,
符合规则就以此为准,
否则由 `,n.jsx(t.code,{children:`package.json`}),` 声明的版本范围重新确认.`]}),`
`,n.jsxs(t.li,{children:[`若是在开发中手动更改包信息,
会导致 `,n.jsx(t.strong,{children:`lockfile`}),` 版本信息异常,
也由 `,n.jsx(t.code,{children:`package.json`}),` 重新确认.`]}),`
`,n.jsxs(t.li,{children:[`确认好的依赖树会存到 `,n.jsx(t.code,{children:`package-lock.json`}),` 文件中.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`同一个依赖, 更高版本的包会安装到顶层 `,n.jsx(t.code,{children:`node_modules`}),` 目录,
低版本的包会分散在某些依赖的 `,n.jsx(t.code,{children:`node_modules`}),` 目录.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.strong,{children:`Lockfile`}),` 保证项目依赖结构的确定性, 保障项目在多环境运行的稳定性.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`doppelgangers`,children:`Doppelgangers`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Singleton conflict: multiple version of same package in `,n.jsx(t.code,{children:`node_modules`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Types conflict: global `,n.jsx(t.code,{children:`types`}),` naming conflict.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`ghost`,children:`Ghost`}),`
`,n.jsx(t.p,{children:`NPM ghost (phantom) dependency:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Imported packages from `,n.jsx(t.code,{children:`dependencies of dependencies`}),`:
When update `,n.jsx(t.code,{children:`dependencies`}),` to minor version,
`,n.jsx(t.code,{children:`dependencies of dependencies`}),` may get major BREAKING version
(It's legal for `,n.jsx(t.code,{children:`semver`}),`, when `,n.jsx(t.code,{children:`dependencies`}),` API don't change).`]}),`
`,n.jsxs(t.li,{children:[`Imported packages from `,n.jsx(t.code,{children:`devDependencies`}),`:
When others install your library,
such imported packages will missing,
cause they aren't located in library `,n.jsx(t.code,{children:`package.json`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Imported packages from root `,n.jsx(t.code,{children:`node_modules`}),` in monorepo.
When others install your library,
such imported packages will missing,
cause they aren't located in library `,n.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`invalid`,children:`Invalid`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">package</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version invalid</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Modify `,n.jsx(t.code,{children:`package-lock.json`}),`
to remove locked invalid package version.`]}),`
`,n.jsx(t.h2,{id:`packagejson`,children:n.jsx(t.code,{children:`package.json`})}),`
`,n.jsx(t.h3,{id:`bin`,children:`Bin`}),`
`,n.jsxs(t.p,{children:[`当设置了 `,n.jsx(t.code,{children:`bin`}),` 字段后,
在 `,n.jsx(t.code,{children:`package.json`}),` `,n.jsx(t.code,{children:`script`}),` 字段中,
可以使用简写编写命令
(但是局部安装无法在 shell 下使用, 需 `,n.jsx(t.code,{children:`npx <bin-name>`}),`).`]}),`
`,n.jsx(t.h3,{id:`version`,children:`Version`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version major</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version minor</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">version patch</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`workspaces`,children:`Workspaces`}),`
`,n.jsxs(t.p,{children:[`In root `,n.jsx(t.code,{children:`package.json`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;workspaces&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;./packages/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;./css/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;./angular/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;./react/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    &quot;./vue/*&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  ]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`In root `,n.jsx(t.code,{children:`cwd`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run lint -ws</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run test -w package-a</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i lodash -w package-b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">npm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i -D eslint -w package-c</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`exports`,children:`Exports`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`exports`}),` can define `,n.jsx(t.a,{href:`https://zellwk.com/blog/npm-exports`,children:`public API`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;exports&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;.&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;types&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.d.ts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;module&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.mjs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;import&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.mjs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;require&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.cjs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &quot;default&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.mjs&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./package.json&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./package.json&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;types&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.d.ts&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;browser&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.mjs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;module&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.mjs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;main&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.cjs&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`exports`}),` configures JavaScript level,
file `,n.jsx(t.code,{children:`packages/rest/build/gen/util/regexp-tools.js`}),`
can be imported via `,n.jsx(t.code,{children:`@github/rest/gen/util/regexp-tools`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Don't need to mention directory `,n.jsx(t.code,{children:`build`}),`/`,n.jsx(t.code,{children:`dist`}),` in module specifiers.`]}),`
`,n.jsxs(t.li,{children:[`Don't need to mention `,n.jsx(t.code,{children:`.js`}),`/`,n.jsx(t.code,{children:`.ts`}),` in module specifiers.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;name&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;@github/rest&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;private&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;exports&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/index.js&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./gen/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/gen/*.js&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./client/*&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/client/*.js&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./contract&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/contract.js&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./state&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./dist/state.js&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;./package.json&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;./package.json&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">octokit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;@github/rest&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Contract </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;@github/rest/contract&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">utils </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;@github/rest/gen/utils&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">state </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;@github/rest/state&#x27;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`resolutions`,children:`Resolutions`}),`
`,n.jsxs(t.p,{children:[`Besides `,n.jsx(t.code,{children:`git bisect`}),` for debugging broken version,
revert to last working version with `,n.jsx(t.code,{children:`resolutions`}),` field
will help to `,n.jsx(t.a,{href:`https://github.com/ant-design/ant-design/pull/48829`,children:`fix broken version too`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  &quot;resolutions&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    &quot;rc-field-form&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;1.44.0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lockfile`,children:`Lockfile`}),`
`,n.jsxs(t.p,{children:[`Dependency `,n.jsx(t.a,{href:`https://docs.renovatebot.com/dependency-pinning`,children:`pinning`}),`:`]}),`
`,n.jsxs(t.p,{children:[`When kept in sync with its associated `,n.jsx(t.code,{children:`package.json`}),`,
a lockfile will further lock down the exact dependencies and sub-dependencies,
so that everyone running `,n.jsx(t.code,{children:`npm i`}),` or `,n.jsx(t.code,{children:`yarn`}),` will install the exact same dependencies.`]}),`
`,n.jsxs(t.p,{children:[`If the `,n.jsx(t.code,{children:`package.json`}),` contains a range,
and a new in-range version is released that would break the build,
then essentially `,n.jsx(t.code,{children:`package.json`}),` is in a state of `,n.jsx(t.strong,{children:`broken`}),`,
even if the lockfile is still holding things together.`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Apps (web or Node.js) that aren't `,n.jsx(t.code,{children:`require()`}),` by other packages
should pin all types of dependencies for greatest reliability/predictability.`]}),`
`,n.jsxs(t.li,{children:[`Libraries that are `,n.jsx(t.code,{children:`consumed`}),`/`,n.jsx(t.code,{children:`required()`}),` by others
should keep using SemVer ranges for `,n.jsx(t.strong,{children:`dependencies`}),` (purge multiple version `,n.jsx(t.code,{children:`node_modules`}),`)
but can use pinned devDependencies.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`environment`,children:`Environment`}),`
`,n.jsxs(t.p,{children:[`配置文件以 `,n.jsx(t.code,{children:`.env`}),`/`,n.jsx(t.code,{children:`JS(Object)`}),`/`,n.jsx(t.code,{children:`JSON`}),`/`,n.jsx(t.code,{children:`JSONP`}),`/`,n.jsx(t.code,{children:`XML`}),`/`,n.jsx(t.code,{children:`YML`}),` 格式单独存放,
方便读取.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># .env file (added to .gitignore)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">NODE_ENV</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">development</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PORT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8626</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Set your database/API connection information here</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">API_KEY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">**************************</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">API_URL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">**************************</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// config.js</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dotenv </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;dotenv&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dotenv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">config</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">module</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">exports </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  endpoint</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">API_URL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  masterKey</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">API_KEY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  port</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">PORT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// server.js</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">port </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./config&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`Your port is </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">port</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 8626</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};