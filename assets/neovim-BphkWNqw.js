import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Neovim`,tags:[`Programming`,`Vim`,`Neovim`]};function i(e){return t()?`\`\`\`bash
sudo pacman -S neovim
brew install neovim
winget install Neovim.Neovim
\`\`\`

## \`LazyVim\` [#lazyvim]

[\`LazyVim\`](https://github.com/LazyVim/LazyVim) setup:

\`\`\`bash
mv ~/.config/nvim{,.bak}
mv ~/.local/share/nvim{,.bak}
mv ~/.local/state/nvim{,.bak}
mv ~/.cache/nvim{,.bak}
git clone --depth=1 https://github.com/LazyVim/starter ~/.config/nvim
\`\`\`

## \`AstroNvim\` [#astronvim]

[\`AstroNvim\`](https://github.com/AstroNvim/AstroNvim) setup:

\`\`\`bash
mv ~/.config/nvim{,.bak}
mv ~/.local/share/nvim{,.bak}
mv ~/.local/state/nvim{,.bak}
mv ~/.cache/nvim{,.bak}
git clone --depth=1 https://github.com/AstroNvim/template ~/.config/nvim
\`\`\`

## Extras Plugins [#extras-plugins]

Config \`LazyVim\` extras plugins [\`~/.config/nvim/lazyvim.json\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lazyvim.json),
installed in \`~/.local/share/nvim/lazy/LazyVim/lua/lazyvim/plugins/extras\`.

## Community Plugins [#community-plugins]

\`AstroNvim\` community plugins (\`~/.config/nvim/lua/community.lua\`):

\`\`\`lua
return {
  "AstroNvim/astrocommunity",
  { import = "astrocommunity.pack.lua" },
  { import = "astrocommunity.colorscheme.catppuccin" },
  { import = "astrocommunity.completion.copilot-lua-cmp" },
  -- import/override with your plugins folder
}
\`\`\`

See plugins list on [Astro Community](https://github.com/AstroNvim/astrocommunity).

## Language Server [#language-server]

[LSP Config](https://github.com/neovim/nvim-lspconfig/blob/master/doc/server_configurations.md):

\`\`\`vim
:LspInstall typescript
\`\`\`

- \`K\`: \`vim.lsp.buf.hover()\` show types.

## Linter [#linter]

Config ESLint LSP server
[\`~/.config/nvim/lua/plugins/lsp.lua\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/plugins/lsp.lua):

- \`<Sapce>xq\`: show quick fix list.
- \`]q\`: jump to next quick fix.
- \`<Space>xx\`: show diagnostics list.
- \`]d\`: jump to next diagnostic.
- \`<C-w>d\`: show diagnostics under the cursor.

## Spell [#spell]

:::tip[Grammar]

\`:LspInstall harper_ls\` Grammarly LSP with \`<Leader>ca\` LSP code action.

:::

### Option [#option]

Enable spell options
[\`~/.config/nvim/lua/config/options.lua\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/options.lua):

\`\`\`lua
vim.opt.spelllang = { "en", "cjk" }
vim.opt.spell = true
vim.opt.spelloptions = "camel"
\`\`\`

### Dictionary [#dictionary]

- \`zg\` 添加到字典 (\`~/.config/nvim/spell/en.utf-8.add\` 或 \`~/.vim/spell/en.utf-8.add\`).
- Rebuild dictionary with \`mkspell!\`
  [\`~/.config/nvim/lua/config/keymaps.lua\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/keymaps.lua).

## Markdown [#markdown]

关闭 render [\`~/.config/nvim/lua/plugins/markdown.lua\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/plugins/markdown.lua)
和 conceal [\`~/.config/nvim/lua/config/autocmds.lua\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/autocmds.lua).

## Clipboard [#clipboard]

\`\`\`bash
sudo pacman -S wl-clipboard
\`\`\`

\`\`\`vim
:checkhealth vim.provider
\`\`\`

## \`flash.nvim\` [#flashnvim]

[\`flash.nvim\`](https://github.com/folke/flash.nvim) key bindings:

| Key | Command                  |
| :-- | :----------------------- |
| \`s\` | Search character         |
| \`f\` | Find character forwards  |
| \`F\` | Find character backwards |
| \`t\` | Til character forwards   |
| \`T\` | Til character backwards  |

## Telescope [#telescope]

\`<Esc>\`/\`<C-[\` enter normal mode:

- \`?\`: help menu.
- \`<M-w>\`: cycle window.
- \`<C-Q>\`: send to [quick fix](./toolchain.md#quick-fix) list.

:::tip[Quick Traverse]

Use \`<C-Q>\` to send to quick fix list,
then use \`]q\` to quick traverse.

:::

## Debugging [#debugging]

- \`:help\` 显示文档: e.g. \`:help vim.opt\`.
- \`:Inspect\` (\`<Space>ui\`) 显示 highlight group.
- \`:messages\` 显示日志信息.
`:null}var a=e=>[{content:"`LazyVim`",id:`lazyvim`},{content:"`LazyVim` setup:"},{content:"`AstroNvim`",id:`astronvim`},{content:"`AstroNvim` setup:"},{content:`Extras Plugins`,id:`extras-plugins`},{content:"Config `LazyVim` extras plugins `~/.config/nvim/lazyvim.json`,\ninstalled in `~/.local/share/nvim/lazy/LazyVim/lua/lazyvim/plugins/extras`."},{content:`Community Plugins`,id:`community-plugins`},{content:"`AstroNvim` community plugins (`~/.config/nvim/lua/community.lua`):"},{content:`See plugins list on Astro Community.`},{content:`Language Server`,id:`language-server`},{content:`LSP Config:`},{content:"`K`: `vim.lsp.buf.hover()` show types."},{content:`Linter`,id:`linter`},{content:"Config ESLint LSP server\n`~/.config/nvim/lua/plugins/lsp.lua`:"},{content:"`<Sapce>xq`: show quick fix list."},{content:"`]q`: jump to next quick fix."},{content:"`<Space>xx`: show diagnostics list."},{content:"`]d`: jump to next diagnostic."},{content:"`<C-w>d`: show diagnostics under the cursor."},{content:`Spell`,id:`spell`},{content:"`:LspInstall harper_ls` Grammarly LSP with `<Leader>ca` LSP code action."},{content:`Option`,id:`option`},{content:"Enable spell options\n`~/.config/nvim/lua/config/options.lua`:"},{content:`Dictionary`,id:`dictionary`},{content:"`zg` 添加到字典 (`~/.config/nvim/spell/en.utf-8.add` 或 `~/.vim/spell/en.utf-8.add`)."},{content:"Rebuild dictionary with `mkspell!`\n`~/.config/nvim/lua/config/keymaps.lua`."},{content:`Markdown`,id:`markdown`},{content:"关闭 render `~/.config/nvim/lua/plugins/markdown.lua`\n和 conceal `~/.config/nvim/lua/config/autocmds.lua`."},{content:`Clipboard`,id:`clipboard`},{content:"`flash.nvim`",id:`flashnvim`},{content:"`flash.nvim` key bindings:"},{content:`| Key | Command          |
| --- | ---------------- |
| \`s\` | Search character |`,table:`table-0`},{content:`| Key | Command                 |
| --- | ----------------------- |
| \`f\` | Find character forwards |`,table:`table-0`},{content:`| Key | Command                  |
| --- | ------------------------ |
| \`F\` | Find character backwards |`,table:`table-0`},{content:`| Key | Command                |
| --- | ---------------------- |
| \`t\` | Til character forwards |`,table:`table-0`},{content:`| Key | Command                 |
| --- | ----------------------- |
| \`T\` | Til character backwards |`,table:`table-0`},{content:`Telescope`,id:`telescope`},{content:"`<Esc>`/`<C-[` enter normal mode:"},{content:"`?`: help menu."},{content:"`<M-w>`: cycle window."},{content:"`<C-Q>`: send to quick fix list."},{content:"Use `<C-Q>` to send to quick fix list,\nthen use `]q` to quick traverse."},{content:`Debugging`,id:`debugging`},{content:"`:help` 显示文档: e.g. `:help vim.opt`."},{content:"`:Inspect` (`<Space>ui`) 显示 highlight group."},{content:"`:messages` 显示日志信息."}],o=e=>[{depth:2,url:`#lazyvim`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`LazyVim`})})},{depth:2,url:`#astronvim`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`AstroNvim`})})},{depth:2,url:`#extras-plugins`,title:n.jsx(n.Fragment,{children:`Extras Plugins`})},{depth:2,url:`#community-plugins`,title:n.jsx(n.Fragment,{children:`Community Plugins`})},{depth:2,url:`#language-server`,title:n.jsx(n.Fragment,{children:`Language Server`})},{depth:2,url:`#linter`,title:n.jsx(n.Fragment,{children:`Linter`})},{depth:2,url:`#spell`,title:n.jsx(n.Fragment,{children:`Spell`})},{depth:3,url:`#option`,title:n.jsx(n.Fragment,{children:`Option`})},{depth:3,url:`#dictionary`,title:n.jsx(n.Fragment,{children:`Dictionary`})},{depth:2,url:`#markdown`,title:n.jsx(n.Fragment,{children:`Markdown`})},{depth:2,url:`#clipboard`,title:n.jsx(n.Fragment,{children:`Clipboard`})},{depth:2,url:`#flashnvim`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`flash.nvim`})})},{depth:2,url:`#telescope`,title:n.jsx(n.Fragment,{children:`Telescope`})},{depth:2,url:`#debugging`,title:n.jsx(n.Fragment,{children:`Debugging`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S neovim</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">brew </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install neovim</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">winget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install Neovim.Neovim</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`lazyvim`,children:n.jsx(t.code,{children:`LazyVim`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/LazyVim/LazyVim`,children:n.jsx(t.code,{children:`LazyVim`})}),` setup:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.config/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.local/share/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.local/state/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cache/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/LazyVim/starter ~/.config/nvim</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`astronvim`,children:n.jsx(t.code,{children:`AstroNvim`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/AstroNvim/AstroNvim`,children:n.jsx(t.code,{children:`AstroNvim`})}),` setup:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.config/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.local/share/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.local/state/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.cache/nvim</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/AstroNvim/template ~/.config/nvim</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`extras-plugins`,children:`Extras Plugins`}),`
`,n.jsxs(t.p,{children:[`Config `,n.jsx(t.code,{children:`LazyVim`}),` extras plugins `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lazyvim.json`,children:n.jsx(t.code,{children:`~/.config/nvim/lazyvim.json`})}),`,
installed in `,n.jsx(t.code,{children:`~/.local/share/nvim/lazy/LazyVim/lua/lazyvim/plugins/extras`}),`.`]}),`
`,n.jsx(t.h2,{id:`community-plugins`,children:`Community Plugins`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`AstroNvim`}),` community plugins (`,n.jsx(t.code,{children:`~/.config/nvim/lua/community.lua`}),`):`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;AstroNvim/astrocommunity&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  { </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;astrocommunity.pack.lua&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  { </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;astrocommunity.colorscheme.catppuccin&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  { </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;astrocommunity.completion.copilot-lua-cmp&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  -- import/override with your plugins folder</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`See plugins list on `,n.jsx(t.a,{href:`https://github.com/AstroNvim/astrocommunity`,children:`Astro Community`}),`.`]}),`
`,n.jsx(t.h2,{id:`language-server`,children:`Language Server`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/neovim/nvim-lspconfig/blob/master/doc/server_configurations.md`,children:`LSP Config`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">LspInstall </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">typescript</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`K`}),`: `,n.jsx(t.code,{children:`vim.lsp.buf.hover()`}),` show types.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`linter`,children:`Linter`}),`
`,n.jsxs(t.p,{children:[`Config ESLint LSP server
`,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/plugins/lsp.lua`,children:n.jsx(t.code,{children:`~/.config/nvim/lua/plugins/lsp.lua`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<Sapce>xq`}),`: show quick fix list.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`]q`}),`: jump to next quick fix.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<Space>xx`}),`: show diagnostics list.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`]d`}),`: jump to next diagnostic.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-w>d`}),`: show diagnostics under the cursor.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`spell`,children:`Spell`}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Grammar`}),n.jsx(i,{children:n.jsxs(t.p,{children:[n.jsx(t.code,{children:`:LspInstall harper_ls`}),` Grammarly LSP with `,n.jsx(t.code,{children:`<Leader>ca`}),` LSP code action.`]})})]}),`
`,n.jsx(t.h3,{id:`option`,children:`Option`}),`
`,n.jsxs(t.p,{children:[`Enable spell options
`,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/options.lua`,children:n.jsx(t.code,{children:`~/.config/nvim/lua/config/options.lua`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">opt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">spelllang </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;en&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;cjk&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">opt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">spell </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">opt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">spelloptions </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;camel&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`dictionary`,children:`Dictionary`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`zg`}),` 添加到字典 (`,n.jsx(t.code,{children:`~/.config/nvim/spell/en.utf-8.add`}),` 或 `,n.jsx(t.code,{children:`~/.vim/spell/en.utf-8.add`}),`).`]}),`
`,n.jsxs(t.li,{children:[`Rebuild dictionary with `,n.jsx(t.code,{children:`mkspell!`}),`
`,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/keymaps.lua`,children:n.jsx(t.code,{children:`~/.config/nvim/lua/config/keymaps.lua`})}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`markdown`,children:`Markdown`}),`
`,n.jsxs(t.p,{children:[`关闭 render `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/plugins/markdown.lua`,children:n.jsx(t.code,{children:`~/.config/nvim/lua/plugins/markdown.lua`})}),`
和 conceal `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/nvim/lua/config/autocmds.lua`,children:n.jsx(t.code,{children:`~/.config/nvim/lua/config/autocmds.lua`})}),`.`]}),`
`,n.jsx(t.h2,{id:`clipboard`,children:`Clipboard`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S wl-clipboard</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">checkhealth </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vim</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">provider</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`flashnvim`,children:n.jsx(t.code,{children:`flash.nvim`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/folke/flash.nvim`,children:n.jsx(t.code,{children:`flash.nvim`})}),` key bindings:`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`Key`}),n.jsx(t.th,{style:{textAlign:`left`},children:`Command`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`s`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Search character`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`f`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Find character forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`F`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Find character backwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`t`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Til character forwards`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`T`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`Til character backwards`})]})]})]}),`
`,n.jsx(t.h2,{id:`telescope`,children:`Telescope`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`<Esc>`}),`/`,n.jsx(t.code,{children:`<C-[`}),` enter normal mode:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`?`}),`: help menu.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<M-w>`}),`: cycle window.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-Q>`}),`: send to `,n.jsx(t.a,{href:`/programming/vim/toolchain#quick-fix`,children:`quick fix`}),` list.`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Quick Traverse`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`Use `,n.jsx(t.code,{children:`<C-Q>`}),` to send to quick fix list,
then use `,n.jsx(t.code,{children:`]q`}),` to quick traverse.`]})})]}),`
`,n.jsx(t.h2,{id:`debugging`,children:`Debugging`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:help`}),` 显示文档: e.g. `,n.jsx(t.code,{children:`:help vim.opt`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:Inspect`}),` (`,n.jsx(t.code,{children:`<Space>ui`}),`) 显示 highlight group.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`:messages`}),` 显示日志信息.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};