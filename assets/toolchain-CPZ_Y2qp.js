import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Toolchain`,tags:[`Programming`,`OS`,`Linux`,`Toolchain`,`Package`]};function i(e){return t()?`## Mirrors [#mirrors]

\`\`\`bash
yay -S chsrc-bin
brew install chsrc
scoop install chsrc
winget install RubyMetric.chsrc
\`\`\`

Auto:

\`\`\`bash
chsrc set node
chsrc set python
chsrc set rust
chsrc set docker
chsrc set brew
chsrc set flatpak
chsrc set winget
sudo chsrc set arch
sudo chsrc set archlinuxcn
\`\`\`

Manual:

\`\`\`bash
chsrc ls ruby
chsrc set ruby rubychina
\`\`\`

## \`scoop\` [#scoop]

[\`scoop\`](https://github.com/ScoopInstaller/Scoop):

\`\`\`powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
Invoke-RestMethod -Uri https://get.scoop.sh | Invoke-Expression
\`\`\`

\`\`\`bash
scoop bucket add extras
scoop bucket add nerd-fonts
scoop install Maple-Mono-NF-CN tlrc less chsrc \\
  zoxide bat eza fd ripgrep fzf television jq jid fx \\
  procs duf dust gdu bottom fastfetch gping curlie doggo \\
  delta lazygit starship chezmoi \\
  gcc luarocks vcredist2022 tree-sitter \\
  yazi 7zip poppler imagemagick resvg ffmpeg
\`\`\`

## \`winget\` [#winget]

[\`winget\`](https://learn.microsoft.com/en-us/windows/package-manager/winget):

\`\`\`bash
winget search steam
winget install Microsoft.VisualStudioCode
winget show vscode
winget list
\`\`\`

:::tip[scoop vs \`winget\`]

[scoop vs \`winget\`](https://daftdev.blog/2024/04/01/chocolatey-vs-scoop-vs-winget---which-windows-package-manager-to-use):

Scoop is command line installer,
while WinGet is app installer.

:::

Recommended software for Windows:

\`\`\`bash
echo "set bell-style none" >> ~/.inputrc
git clone --depth=1 https://github.com/Bash-it/bash-it.git ~/.bash_it && ~/.bash_it/install.sh
\`\`\`

\`\`\`bash
winget install OpenJS.NodeJS pnpm.pnpm astral-sh.uv Rustlang.Rustup GoLang.Go
winget install BellSoft.LibericaJDK.11 BrechtSanders.WinLibs.POSIX.UCRT
\`\`\`

\`\`\`bash
winget install Anthropic.ClaudeCode farion1231.CC-Switch Git.Git GitHub.cli Neovim.Neovim
\`\`\`

\`\`\`bash
winget install karlstav.cava glzr-io.glazewm AmN.yasb
\`\`\`

\`\`\`bash
winget install NetEase.CloudMusic Tencent.QQ.NT Tencent.WeChat Tencent.WeType Valve.Steam
\`\`\`

## \`mise\` [#mise]

[\`mise\`](https://github.com/jdx/mise):

\`\`\`bash
sudo pacman -S mise usage
brew install mise
scoop install mise
winget install jdx.mise
\`\`\`

\`\`\`bash
mise u -g node@lts
node -v
\`\`\`

## \`zoxide\` [#zoxide]

[\`zoxide\`](https://github.com/ajeetdsouza/zoxide):

\`\`\`bash
sudo pacman -S zoxide
brew install zoxide
scoop install zoxide
winget install ajeetdsouza.zoxide
\`\`\`

Interactive \`fzf\` menu:

\`\`\`bash
cdi
cd ambiguous-path <Tab>
\`\`\`

## \`eza\` [#eza]

[\`eza\`](https://github.com/eza-community/eza):

\`\`\`bash
sudo pacman -S eza
brew install eza
scoop install eza
winget install eza-community.eza
\`\`\`

\`\`\`bash
eza --icons --grid --group-directories-first
\`\`\`

## \`fd\` [#fd]

[\`fd\`](https://github.com/sharkdp/fd):

\`\`\`bash
sudo pacman -S fd
brew install fd
scoop install fd
winget install sharkdp.fd
\`\`\`

\`\`\`bash
fd --hidden --follow --exclude .git
\`\`\`

## \`ripgrep\` [#ripgrep]

[\`rg\`](https://github.com/BurntSushi/ripgrep):

\`\`\`bash
sudo pacman -S ripgrep
brew install ripgrep
winget install BurntSushi.ripgrep.MSVC
scoop install ripgrep
\`\`\`

Config with [\`export RIPGREP_CONFIG_PATH="$HOME/.ripgreprc"\`](https://github.com/sabertaz/dotfiles/blob/main/dot_ripgreprc):

\`\`\`bash
vim $(rg text -l)
\`\`\`

## \`fzf\` [#fzf]

[\`fzf\`](https://github.com/junegunn/fzf):

\`\`\`bash
sudo pacman -S fzf
brew install fzf
winget install fzf
scoop install fzf
\`\`\`

Config with [\`FZF_DEFAULT_COMMAND\`](https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc):

- \`ctrl-r\`: find commands.
- \`ctrl-t\`: find files and directories.
- \`alt-c\`: \`cd\` into directory.
- \`code **<TAB>\`/\`code $(fzf -m)\`: fuzzy completion for files and directories.
- \`ctrl-k\` / \`ctrl-j\`: move cursor up and down.
- Multi-select(\`-m\`): \`tab\` and \`shift-tab\` to mark multiple items.

See [practical guide](https://thevaluable.dev/practical-guide-fzf-example)
for more \`fzf\` examples.

## Television [#television]

[Television](https://github.com/alexpasmantier/television):

\`\`\`bash
sudo pacman -S television
brew install television
scoop bucket add extras
scoop install television
winget install alexpasmantier.television
\`\`\`

\`\`\`bash
tv
tv files
tv text
tv git-repos
tv env
tv list-channels
\`\`\`

Fetch community [channels](https://alexpasmantier.github.io/television/community/channels-unix)
like \`cargo-crates\`, \`gh-issues\`, \`pacman-packages\`:

\`\`\`bash
tv update-channels
\`\`\`

Custom \`AUR\` channel [\`~/.config/television/cable/aur.toml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/television/cable/aur.toml).

## \`jq\` [#jq]

[\`jq\`](https://github.com/jqlang/jq):

\`\`\`bash
sudo pacman -S jq
brew install jq
scoop install jq
winget install jqlang.jq
\`\`\`

\`\`\`bash
curl -s https://fx.wtf/example.json | jq '.users[] | {name, email}'

# Set up package version for GitHub action workflow
echo "version=$(jq -r '.devDependencies["@playwright/test"]' package.json | sed 's/^[^0-9]*//')"
\`\`\`

## \`fx\` [#fx]

[\`fx\`](https://github.com/antonmedv/fx):

\`\`\`bash
sudo pacman -S fx
brew install fx
scoop install fx
\`\`\`

Terminal JSON [viewer and processor](https://fx.wtf/getting-started):

\`\`\`bash
# Hello world
echo '{"name": "world"}' | fx 'x => x.name' 'x => \`Hello, \${x}!\`'

# Bump version
fx package.json 'x.version = x.version.replace(/\\d+$/, n => +n + 1), x'

# Interactive JSON viewer
curl -s https://fx.wtf/example.json | fx
\`\`\`

## \`doggo\` [#doggo]

[\`doggo\`](https://github.com/mr-karan/doggo):

\`\`\`bash
sudo pacman -S doggo
brew install doggo
scoop install doggo
winget install doggo
\`\`\`

\`\`\`bash
doggo example.com
doggo MX github.com @9.9.9.9
doggo example.com --json | jq '.responses[0].answers[].address'
\`\`\`

## \`ydotool\` [#ydotool]

[\`ydotool\`](https://github.com/ReimuNotMoe/ydotool):

\`\`\`bash
sudo pacman -S ydotool
\`\`\`

\`\`\`bash
sudo usermod -aG input $USER
systemctl --user enable --now ydotool.service
\`\`\`

## Developer [#developer]

- [行书指南](https://github.com/xszn/xszn.github.io):
  高质量免费与开源软件列表.
- [IT](https://github.com/CorentinTh/it-tools):
  Collection of handy online toolkit for developers.
- [Omni](https://github.com/iib0011/omni-tools):
  Collection of powerful web-based toolkit for everyday tasks.
- [\`Miku\`](https://github.com/Ice-Hazymoon/MikuTools):
  Lightweight toolkit collection.

## Dotfiles [#dotfiles]

- [macOS](https://github.com/mathiasbynens/dotfiles)
- [Linux](https://github.com/thoughtbot/dotfiles)
- [Arch](https://github.com/sabertaz/dotfiles)
- [Ubuntu](https://github.com/tracyone/oh-my-ubuntu)

## References [#references]

- Cross-platform Rust rewrite of the [GNU core utils](https://github.com/uutils/coreutils).
- Modern alternatives to [common Linux commands](https://github.com/ibraheemdev/modern-unix).
- Terminal [tool of the week](https://terminaltrove.com/tool-of-the-week).
- \`fzf\` [practical guide](https://thevaluable.dev/practical-guide-fzf-example).
- Animating ASCII art [app](https://github.com/CameronFoxly/Ascii-Motion).
`:null}var a=e=>[{content:`Mirrors`,id:`mirrors`},{content:`Auto:`},{content:`Manual:`},{content:"`scoop`",id:`scoop`},{content:"`scoop`:"},{content:"`winget`",id:`winget`},{content:"`winget`:"},{content:"scoop vs `winget`:"},{content:`Scoop is command line installer,
while WinGet is app installer.`},{content:`Recommended software for Windows:`},{content:"`mise`",id:`mise`},{content:"`mise`:"},{content:"`zoxide`",id:`zoxide`},{content:"`zoxide`:"},{content:"Interactive `fzf` menu:"},{content:"`eza`",id:`eza`},{content:"`eza`:"},{content:"`fd`",id:`fd`},{content:"`fd`:"},{content:"`ripgrep`",id:`ripgrep`},{content:"`rg`:"},{content:'Config with `export RIPGREP_CONFIG_PATH="$HOME/.ripgreprc"`:'},{content:"`fzf`",id:`fzf`},{content:"`fzf`:"},{content:"Config with `FZF_DEFAULT_COMMAND`:"},{content:"`ctrl-r`: find commands."},{content:"`ctrl-t`: find files and directories."},{content:"`alt-c`: `cd` into directory."},{content:"`code **<TAB>`/`code $(fzf -m)`: fuzzy completion for files and directories."},{content:"`ctrl-k` / `ctrl-j`: move cursor up and down."},{content:"Multi-select(`-m`): `tab` and `shift-tab` to mark multiple items."},{content:"See practical guide\nfor more `fzf` examples."},{content:`Television`,id:`television`},{content:`Television:`},{content:"Fetch community channels\nlike `cargo-crates`, `gh-issues`, `pacman-packages`:"},{content:"Custom `AUR` channel `~/.config/television/cable/aur.toml`."},{content:"`jq`",id:`jq`},{content:"`jq`:"},{content:"`fx`",id:`fx`},{content:"`fx`:"},{content:`Terminal JSON viewer and processor:`},{content:"`doggo`",id:`doggo`},{content:"`doggo`:"},{content:"`ydotool`",id:`ydotool`},{content:"`ydotool`:"},{content:`Developer`,id:`developer`},{content:`行书指南:
高质量免费与开源软件列表.`},{content:`IT:
Collection of handy online toolkit for developers.`},{content:`Omni:
Collection of powerful web-based toolkit for everyday tasks.`},{content:"`Miku`:\nLightweight toolkit collection."},{content:`Dotfiles`,id:`dotfiles`},{content:`macOS`},{content:`Linux`},{content:`Arch`},{content:`Ubuntu`},{content:`References`,id:`references`},{content:`Cross-platform Rust rewrite of the GNU core utils.`},{content:`Modern alternatives to common Linux commands.`},{content:`Terminal tool of the week.`},{content:"`fzf` practical guide."},{content:`Animating ASCII art app.`}],o=e=>[{depth:2,url:`#mirrors`,title:n.jsx(n.Fragment,{children:`Mirrors`})},{depth:2,url:`#scoop`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`scoop`})})},{depth:2,url:`#winget`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`winget`})})},{depth:2,url:`#mise`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`mise`})})},{depth:2,url:`#zoxide`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`zoxide`})})},{depth:2,url:`#eza`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`eza`})})},{depth:2,url:`#fd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`fd`})})},{depth:2,url:`#ripgrep`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ripgrep`})})},{depth:2,url:`#fzf`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`fzf`})})},{depth:2,url:`#television`,title:n.jsx(n.Fragment,{children:`Television`})},{depth:2,url:`#jq`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`jq`})})},{depth:2,url:`#fx`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`fx`})})},{depth:2,url:`#doggo`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`doggo`})})},{depth:2,url:`#ydotool`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`ydotool`})})},{depth:2,url:`#developer`,title:n.jsx(n.Fragment,{children:`Developer`})},{depth:2,url:`#dotfiles`,title:n.jsx(n.Fragment,{children:`Dotfiles`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`mirrors`,children:`Mirrors`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">yay </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S chsrc-bin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install chsrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install chsrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install RubyMetric.chsrc</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Auto:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set node</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set python</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set rust</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set docker</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set brew</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set flatpak</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set winget</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chsrc set arch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chsrc set archlinuxcn</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Manual:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls ruby</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set ruby rubychina</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`scoop`,children:n.jsx(t.code,{children:`scoop`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/ScoopInstaller/Scoop`,children:n.jsx(t.code,{children:`scoop`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Set-ExecutionPolicy </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ExecutionPolicy </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">RemoteSigned </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Scope </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CurrentUser</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Invoke-RestMethod </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Uri </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https:</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">//</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scoop</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sh </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Invoke-Expression</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bucket add extras</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bucket add nerd-fonts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install Maple-Mono-NF-CN tlrc less chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  zoxide bat eza fd ripgrep fzf television jq jid fx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  procs duf dust gdu bottom fastfetch gping curlie doggo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  delta lazygit starship chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  gcc luarocks vcredist2022 tree-sitter </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  yazi </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7zip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">poppler imagemagick resvg ffmpeg</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`winget`,children:n.jsx(t.code,{children:`winget`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://learn.microsoft.com/en-us/windows/package-manager/winget`,children:n.jsx(t.code,{children:`winget`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">search steam</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install Microsoft.VisualStudioCode</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">show vscode</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsxs(a,{children:[`scoop vs `,n.jsx(t.code,{children:`winget`})]}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[n.jsxs(t.a,{href:`https://daftdev.blog/2024/04/01/chocolatey-vs-scoop-vs-winget---which-windows-package-manager-to-use`,children:[`scoop vs `,n.jsx(t.code,{children:`winget`})]}),`:`]}),n.jsx(t.p,{children:`Scoop is command line installer,
while WinGet is app installer.`})]})]}),`
`,n.jsx(t.p,{children:`Recommended software for Windows:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;set bell-style none&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.inputrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/Bash-it/bash-it.git ~/.bash_it </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">~/.bash_it/install.sh</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install OpenJS.NodeJS pnpm.pnpm astral-sh.uv Rustlang.Rustup GoLang.Go</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install BellSoft.LibericaJDK.11 BrechtSanders.WinLibs.POSIX.UCRT</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install Anthropic.ClaudeCode farion1231.CC-Switch Git.Git GitHub.cli Neovim.Neovim</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install karlstav.cava glzr-io.glazewm AmN.yasb</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install NetEase.CloudMusic Tencent.QQ.NT Tencent.WeChat Tencent.WeType Valve.Steam</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`mise`,children:n.jsx(t.code,{children:`mise`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/jdx/mise`,children:n.jsx(t.code,{children:`mise`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S mise usage</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install mise</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install mise</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install jdx.mise</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mise </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">u -g node</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lts</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">node </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-v</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`zoxide`,children:n.jsx(t.code,{children:`zoxide`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/ajeetdsouza/zoxide`,children:n.jsx(t.code,{children:`zoxide`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S zoxide</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install zoxide</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install zoxide</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install ajeetdsouza.zoxide</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Interactive `,n.jsx(t.code,{children:`fzf`}),` menu:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cdi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ambiguous-path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Tab</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`eza`,children:n.jsx(t.code,{children:`eza`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/eza-community/eza`,children:n.jsx(t.code,{children:`eza`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S eza</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install eza</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install eza</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install eza-community.eza</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">eza </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--icons --grid --group-directories-first</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`fd`,children:n.jsx(t.code,{children:`fd`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/sharkdp/fd`,children:n.jsx(t.code,{children:`fd`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S fd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install sharkdp.fd</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--hidden --follow --exclude .git</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ripgrep`,children:n.jsx(t.code,{children:`ripgrep`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/BurntSushi/ripgrep`,children:n.jsx(t.code,{children:`rg`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S ripgrep</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install ripgrep</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install BurntSushi.ripgrep.MSVC</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install ripgrep</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Config with `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_ripgreprc`,children:n.jsx(t.code,{children:`export RIPGREP_CONFIG_PATH="$HOME/.ripgreprc"`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vim </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text -l</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`fzf`,children:n.jsx(t.code,{children:`fzf`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/junegunn/fzf`,children:n.jsx(t.code,{children:`fzf`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S fzf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fzf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fzf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fzf</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Config with `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc`,children:n.jsx(t.code,{children:`FZF_DEFAULT_COMMAND`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ctrl-r`}),`: find commands.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ctrl-t`}),`: find files and directories.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`alt-c`}),`: `,n.jsx(t.code,{children:`cd`}),` into directory.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`code **<TAB>`}),`/`,n.jsx(t.code,{children:`code $(fzf -m)`}),`: fuzzy completion for files and directories.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ctrl-k`}),` / `,n.jsx(t.code,{children:`ctrl-j`}),`: move cursor up and down.`]}),`
`,n.jsxs(t.li,{children:[`Multi-select(`,n.jsx(t.code,{children:`-m`}),`): `,n.jsx(t.code,{children:`tab`}),` and `,n.jsx(t.code,{children:`shift-tab`}),` to mark multiple items.`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`See `,n.jsx(t.a,{href:`https://thevaluable.dev/practical-guide-fzf-example`,children:`practical guide`}),`
for more `,n.jsx(t.code,{children:`fzf`}),` examples.`]}),`
`,n.jsx(t.h2,{id:`television`,children:`Television`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/alexpasmantier/television`,children:`Television`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S television</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install television</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bucket add extras</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install television</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install alexpasmantier.television</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">files</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">text</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">git-repos</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">env</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list-channels</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Fetch community `,n.jsx(t.a,{href:`https://alexpasmantier.github.io/television/community/channels-unix`,children:`channels`}),`
like `,n.jsx(t.code,{children:`cargo-crates`}),`, `,n.jsx(t.code,{children:`gh-issues`}),`, `,n.jsx(t.code,{children:`pacman-packages`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update-channels</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Custom `,n.jsx(t.code,{children:`AUR`}),` channel `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/television/cable/aur.toml`,children:n.jsx(t.code,{children:`~/.config/television/cable/aur.toml`})}),`.`]}),`
`,n.jsx(t.h2,{id:`jq`,children:n.jsx(t.code,{children:`jq`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/jqlang/jq`,children:n.jsx(t.code,{children:`jq`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S jq</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install jq</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install jq</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install jqlang.jq</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//fx.wtf/example.json </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.users[] | {name, email}&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Set up package version for GitHub action workflow</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;version=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">jq -r &#x27;.devDependencies[&quot;@playwright/test&quot;]&#x27; package.json | sed &#x27;s/^[^0-9]*//&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`fx`,children:n.jsx(t.code,{children:`fx`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/antonmedv/fx`,children:n.jsx(t.code,{children:`fx`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S fx</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fx</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install fx</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Terminal JSON `,n.jsx(t.a,{href:`https://fx.wtf/getting-started`,children:`viewer and processor`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Hello world</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{&quot;name&quot;: &quot;world&quot;}&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fx </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;x =&gt; x.name&#x27; &#x27;x =&gt; \`Hello, \${x}!\`&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Bump version</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package.json </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;x.version = x.version.replace(/\\d+$/, n =&gt; +n + 1), x&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Interactive JSON viewer</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//fx.wtf/example.json </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fx</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`doggo`,children:n.jsx(t.code,{children:`doggo`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/mr-karan/doggo`,children:n.jsx(t.code,{children:`doggo`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S doggo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install doggo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scoop </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install doggo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install doggo</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">doggo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">example.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">doggo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MX github.com </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">9.9.9.9</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">doggo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">example.com --json </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jq </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.responses[0].answers[].address&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ydotool`,children:n.jsx(t.code,{children:`ydotool`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/ReimuNotMoe/ydotool`,children:n.jsx(t.code,{children:`ydotool`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S ydotool</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">usermod -aG input $USER</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--user enable --now ydotool.service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`developer`,children:`Developer`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/xszn/xszn.github.io`,children:`行书指南`}),`:
高质量免费与开源软件列表.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/CorentinTh/it-tools`,children:`IT`}),`:
Collection of handy online toolkit for developers.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/iib0011/omni-tools`,children:`Omni`}),`:
Collection of powerful web-based toolkit for everyday tasks.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Ice-Hazymoon/MikuTools`,children:n.jsx(t.code,{children:`Miku`})}),`:
Lightweight toolkit collection.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`dotfiles`,children:`Dotfiles`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/mathiasbynens/dotfiles`,children:`macOS`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/thoughtbot/dotfiles`,children:`Linux`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles`,children:`Arch`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/tracyone/oh-my-ubuntu`,children:`Ubuntu`})}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Cross-platform Rust rewrite of the `,n.jsx(t.a,{href:`https://github.com/uutils/coreutils`,children:`GNU core utils`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Modern alternatives to `,n.jsx(t.a,{href:`https://github.com/ibraheemdev/modern-unix`,children:`common Linux commands`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Terminal `,n.jsx(t.a,{href:`https://terminaltrove.com/tool-of-the-week`,children:`tool of the week`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fzf`}),` `,n.jsx(t.a,{href:`https://thevaluable.dev/practical-guide-fzf-example`,children:`practical guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Animating ASCII art `,n.jsx(t.a,{href:`https://github.com/CameronFoxly/Ascii-Motion`,children:`app`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};