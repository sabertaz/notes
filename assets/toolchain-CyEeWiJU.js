import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Toolchain`,tags:[`AI`,`Language`,`Python`,`Toolchain`,`UV`]};function i(e){return t()?`## Installation [#installation]

Set up mirrors and shell completion [\`~/.zshrc\`](https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc):

\`\`\`bash
sudo pacman -S uv
\`\`\`

\`\`\`bash
uv cache clean
rm -r "$(uv python dir)"
rm -r "$(uv tool dir)"
rm ~/.local/bin/uv ~/.local/bin/uvx
\`\`\`

## Python [#python]

Install Python:

\`\`\`bash
uv python install --default      # Global
uv python install 3.14           # Virtual environment
uv python install 3.14 --default # Link python and python3
uv python update-shell           # Add Python executable directory to PATH
uv python list
uv run --python 3.14 script.py
uvx python@3.14 -c "print('hello world')"
\`\`\`

## Initialization [#initialization]

\`\`\`bash
uv init hello-app
uv init --package hello-package
uv init --lib hello-lib
uv init --script hello-script.py --python 3.14
\`\`\`

## Dependencies [#dependencies]

Manage dependencies:

\`\`\`bash
uv add 'requests==2.31.0' # 增加依赖
uv add -r requirements.txt # Import from requirements files
uv lock --upgrade-package requests # 更新项目依赖
uv remove requests # 删除项目依赖

uv sync
uv tree --outdated
uv tree --depth 2
uv run main.py
\`\`\`

:::tip[Distribution and Import]

Python 中存在两个不同的[包名](https://packaging.python.org/en/latest/discussions/distribution-package-vs-import-package)：

| 概念     | 英文术语             | 示例            | 用途                  |
| -------- | -------------------- | --------------- | --------------------- |
| 分发包名 | Distribution Package | \`python-dotenv\` | \`uv add xxx\`          |
| 导入包名 | Import Package       | \`dotenv\`        | \`from xxx import ...\` |

安装包后, \`site-packages\` 目录会包含两类文件夹:

- \`*.dist-info/\` 目录名对应 **PyPI 包名**
- 源码目录名对应**导入名**
- \`top_level.txt\` 文件记录了导入名映射

\`\`\`bash
# 查看包安装位置和版本
uv pip show python-dotenv

# 查看依赖树
uv tree
\`\`\`

- [PEP 427](https://peps.python.org/pep-0427): Wheel 格式规范（定义 \`.dist-info\`）.
- [PEP 503](https://peps.python.org/pep-0503): 包名规范化.
- \`.dist-info\` [目录结构](https://packaging.python.org/en/latest/specifications/recording-installed-packages).

:::

## Lockfile [#lockfile]

Create lockfile:

\`\`\`bash
uv lock
\`\`\`

## Virtual Environment [#virtual-environment]

Manage virtual environments:

\`\`\`bash
# 创建并激活虚拟环境
uv venv
source .venv/bin/activate

# 退出虚拟环境
deactivate

# 强制安装基础包（如 pip, setuptools, wheel）
uv venv --seed
\`\`\`

## Scripts [#scripts]

Run standalone scripts:

\`\`\`bash
uv init --script example.py --python 3.14
uv add --index "https://pypi.tuna.tsinghua.edu.cn/simple/" --script example.py 'requests<3' 'rich'
uv run example.py
uv run --python 3.14 example.py
\`\`\`

## Tools [#tools]

### Execution [#execution]

\`\`\`bash
uv tool install black
uv tool run black ./myfile.py

uvx pycowsay 'hello world!'
uvx python@3.14.2 -c "print('hello world')"
\`\`\`

### Development [#development]

Hot reload:

\`\`\`bash
uv tool install --editable packages/agent-cli
\`\`\`

## Project [#project]

\`\`\`toml
[project]
name = "project"
version = "0.1.0"
requires-python = ">=3.12.0"
dependencies = [ "torch>=2.6.0" ]

[tool.uv.sources]
torch = [
  { index = "pytorch-cpu", marker = "sys_platform != 'linux'" },
  { index = "pytorch-cu124", marker = "sys_platform == 'linux'" },
]

[[tool.uv.index]]
name = "pytorch-cpu"
url = "https://pypi.tuna.tsinghua.edu.cn/simple/"
explicit = true

[[tool.uv.index]]
name = "pytorch-cu124"
url = "https://mirrors.aliyun.com/pytorch-wheels/cu124/"
explicit = true
\`\`\`

## Workspace [#workspace]

### Monorepo [#monorepo]

\`\`\`toml
[project]
name = "albatross"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = [
  "bird-feeder",
  "tqdm>=4,<5",
]

[tool.uv.sources]
bird-feeder = { workspace = true }

[tool.uv.workspace]
members = [ "packages/*" ]
exclude = [ "packages/seeds" ]
\`\`\`

\`\`\`bash
albatross
├── packages
│   ├── bird-feeder
│   │   ├── pyproject.toml
│   │   └── src
│   │       └── bird_feeder
│   │           ├── __init__.py
│   │           └── foo.py
│   └── seeds
│       ├── pyproject.toml
│       └── src
│           └── seeds
│               ├── __init__.py
│               └── bar.py
├── pyproject.toml
├── README.md
├── uv.lock
└── src
    └── albatross
        └── main.py
\`\`\`

### Package [#package]

\`\`\`bash
# Initialize package
uv init --package packages/bash-agent

# Add workspace package as dependency
uv add --workspace bash-agent

# Run package
uv run bash-agent
\`\`\`

\`\`\`toml
[project]
name = "bash-agent"
version = "0.1.0"
description = "Minimal Claude Code."
readme = "README.md"
requires-python = ">=3.14"

[project.scripts]
bash-agent = "bash_agent:main"

[build-system]
requires = [ "uv_build>=0.9.27,<0.10.0" ]
build-backend = "uv_build"
\`\`\`

### Command [#command]

\`\`\`bash
uv add --package bash-agent anthropic python-dotenv
\`\`\`

## Caching [#caching]

\`\`\`bash
uv cache dir
uv cache clean
uv cache prune
\`\`\`

## Dockerfile [#dockerfile]

\`\`\`Dockerfile
FROM python:3.12-slim-bookworm
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/
ENV UV_SYSTEM_PYTHON=1

# Copy the project into the image
ADD . /app

WORKDIR /app

# Install dependencies
RUN uv sync --locked

# Install requirements
COPY requirements.txt .
RUN uv pip install -r requirements.txt

CMD ["uv", "run", "my_app"]
\`\`\`

## Linter [#linter]

\`\`\`bash
uv add --dev pyright ruff
\`\`\`

\`\`\`toml
[tool.pyright]
typeCheckingMode = "strict"
include = [ "packages" ]
extraPaths = [ "packages/agent-cli/src" ]

[tool.ruff.lint]
select = [
  "E", # pycodestyle
  "F", # Pyflakes
  "UP", # pyupgrade
  "B", # flake8-bugbear
  "SIM", # flake8-simplify
  "I", # isort
]
ignore = [ "E501" ] # 忽略行长度限制
\`\`\`

\`\`\`bash
uvx ruff check
uvx ruff format ./script.py
\`\`\`

## Library [#library]

### ASGI [#asgi]

- [FastAPI](https://github.com/fastapi/fastapi):
  High-performance web framework.
- [Uvicorn](https://github.com/Kludex/uvicorn):
  ASGI web server.

### HTTP [#http]

- [HTTPX](https://github.com/encode/httpx):
  Next generation HTTP client.
- [Requests](https://github.com/psf/requests):
  HTTP client for humans.
- [DDGS](https://github.com/deedy5/ddgs):
  DuckDuckGo search.
- [Markdownify](https://github.com/matthewwithanm/python-markdownify):
  Convert HTML to Markdown.

### UI [#ui]

- [Rich](https://github.com/Textualize/rich):
  Rich text and beautiful formatting for terminal.
- [Textual](https://github.com/Textualize/textual):
  Build sophisticated user interfaces.
- [Progress](https://github.com/tqdm/tqdm):
  Fast, Extensible Progress Bar for CLI.
- [IPython](https://github.com/ipython/ipython):
  Productive interactive computing.
- [Art](https://github.com/sepandhaghighi/art):
  ASCII art.

### AI [#ai]

- [Extract](https://github.com/google/langextract):
  Extracting structured information from unstructured text using LLMs.
- [Toad](https://github.com/batrachianai/toad):
  Unified client for terminal agents.

### Debugging [#debugging]

- [Snooper](https://github.com/cool-RR/PySnooper):
  Poor man's debugger.

### Testing [#testing]

- [Pytest](https://github.com/pytest-dev/pytest):
  Testing framework.
- [Coverage](https://github.com/pytest-dev/pytest-cov):
  Coverage reporting.
`:null}var a=e=>[{content:`Installation`,id:`installation`},{content:"Set up mirrors and shell completion `~/.zshrc`:"},{content:`Python`,id:`python`},{content:`Install Python:`},{content:`Initialization`,id:`initialization`},{content:`Dependencies`,id:`dependencies`},{content:`Manage dependencies:`},{content:`Python 中存在两个不同的包名：`},{content:"| 概念   | 英文术语                 | 示例              | 用途           |\n| ---- | -------------------- | --------------- | ------------ |\n| 分发包名 | Distribution Package | `python-dotenv` | `uv add xxx` |",table:`table-0`},{content:"| 概念   | 英文术语           | 示例       | 用途                    |\n| ---- | -------------- | -------- | --------------------- |\n| 导入包名 | Import Package | `dotenv` | `from xxx import ...` |",table:`table-0`},{content:"安装包后, `site-packages` 目录会包含两类文件夹:"},{content:"`*.dist-info/` 目录名对应 **PyPI 包名**"},{content:`源码目录名对应**导入名**`},{content:"`top_level.txt` 文件记录了导入名映射"},{content:"PEP 427: Wheel 格式规范（定义 `.dist-info`）."},{content:`PEP 503: 包名规范化.`},{content:"`.dist-info` 目录结构."},{content:`Lockfile`,id:`lockfile`},{content:`Create lockfile:`},{content:`Virtual Environment`,id:`virtual-environment`},{content:`Manage virtual environments:`},{content:`Scripts`,id:`scripts`},{content:`Run standalone scripts:`},{content:`Tools`,id:`tools`},{content:`Execution`,id:`execution`},{content:`Development`,id:`development`},{content:`Hot reload:`},{content:`Project`,id:`project`},{content:`Workspace`,id:`workspace`},{content:`Monorepo`,id:`monorepo`},{content:`Package`,id:`package`},{content:`Command`,id:`command`},{content:`Caching`,id:`caching`},{content:`Dockerfile`,id:`dockerfile`},{content:`Linter`,id:`linter`},{content:`Library`,id:`library`},{content:`ASGI`,id:`asgi`},{content:`FastAPI:
High-performance web framework.`},{content:`Uvicorn:
ASGI web server.`},{content:`HTTP`,id:`http`},{content:`HTTPX:
Next generation HTTP client.`},{content:`Requests:
HTTP client for humans.`},{content:`DDGS:
DuckDuckGo search.`},{content:`Markdownify:
Convert HTML to Markdown.`},{content:`UI`,id:`ui`},{content:`Rich:
Rich text and beautiful formatting for terminal.`},{content:`Textual:
Build sophisticated user interfaces.`},{content:`Progress:
Fast, Extensible Progress Bar for CLI.`},{content:`IPython:
Productive interactive computing.`},{content:`Art:
ASCII art.`},{content:`AI`,id:`ai`},{content:`Extract:
Extracting structured information from unstructured text using LLMs.`},{content:`Toad:
Unified client for terminal agents.`},{content:`Debugging`,id:`debugging`},{content:`Snooper:
Poor man's debugger.`},{content:`Testing`,id:`testing`},{content:`Pytest:
Testing framework.`},{content:`Coverage:
Coverage reporting.`}],o=e=>[{depth:2,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:2,url:`#python`,title:n.jsx(n.Fragment,{children:`Python`})},{depth:2,url:`#initialization`,title:n.jsx(n.Fragment,{children:`Initialization`})},{depth:2,url:`#dependencies`,title:n.jsx(n.Fragment,{children:`Dependencies`})},{depth:2,url:`#lockfile`,title:n.jsx(n.Fragment,{children:`Lockfile`})},{depth:2,url:`#virtual-environment`,title:n.jsx(n.Fragment,{children:`Virtual Environment`})},{depth:2,url:`#scripts`,title:n.jsx(n.Fragment,{children:`Scripts`})},{depth:2,url:`#tools`,title:n.jsx(n.Fragment,{children:`Tools`})},{depth:3,url:`#execution`,title:n.jsx(n.Fragment,{children:`Execution`})},{depth:3,url:`#development`,title:n.jsx(n.Fragment,{children:`Development`})},{depth:2,url:`#project`,title:n.jsx(n.Fragment,{children:`Project`})},{depth:2,url:`#workspace`,title:n.jsx(n.Fragment,{children:`Workspace`})},{depth:3,url:`#monorepo`,title:n.jsx(n.Fragment,{children:`Monorepo`})},{depth:3,url:`#package`,title:n.jsx(n.Fragment,{children:`Package`})},{depth:3,url:`#command`,title:n.jsx(n.Fragment,{children:`Command`})},{depth:2,url:`#caching`,title:n.jsx(n.Fragment,{children:`Caching`})},{depth:2,url:`#dockerfile`,title:n.jsx(n.Fragment,{children:`Dockerfile`})},{depth:2,url:`#linter`,title:n.jsx(n.Fragment,{children:`Linter`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:3,url:`#asgi`,title:n.jsx(n.Fragment,{children:`ASGI`})},{depth:3,url:`#http`,title:n.jsx(n.Fragment,{children:`HTTP`})},{depth:3,url:`#ui`,title:n.jsx(n.Fragment,{children:`UI`})},{depth:3,url:`#ai`,title:n.jsx(n.Fragment,{children:`AI`})},{depth:3,url:`#debugging`,title:n.jsx(n.Fragment,{children:`Debugging`})},{depth:3,url:`#testing`,title:n.jsx(n.Fragment,{children:`Testing`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,n.jsxs(t.p,{children:[`Set up mirrors and shell completion `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc`,children:n.jsx(t.code,{children:`~/.zshrc`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S uv</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache clean</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">uv python dir</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">uv tool dir</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.local/bin/uv ~/.local/bin/uvx</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`python`,children:`Python`}),`
`,n.jsx(t.p,{children:`Install Python:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python install --default      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Global</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python install </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14           </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Virtual environment</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python install </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--default </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Link python and python3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python update-shell           </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Add Python executable directory to PATH</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python list</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run --python </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">script.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uvx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;print(&#x27;hello world&#x27;)&quot;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init hello-app</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --package hello-package</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --lib hello-lib</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --script hello-script.py --python </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dependencies`,children:`Dependencies`}),`
`,n.jsx(t.p,{children:`Manage dependencies:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;requests==2.31.0&#x27; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 增加依赖</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add -r requirements.txt </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Import from requirements files</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock --upgrade-package requests </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 更新项目依赖</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remove requests </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 删除项目依赖</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sync</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tree --outdated</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tree --depth </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run main.py</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Distribution and Import`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`Python 中存在两个不同的`,n.jsx(t.a,{href:`https://packaging.python.org/en/latest/discussions/distribution-package-vs-import-package`,children:`包名`}),`：`]}),n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`概念`}),n.jsx(t.th,{children:`英文术语`}),n.jsx(t.th,{children:`示例`}),n.jsx(t.th,{children:`用途`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`分发包名`}),n.jsx(t.td,{children:`Distribution Package`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`python-dotenv`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`uv add xxx`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:`导入包名`}),n.jsx(t.td,{children:`Import Package`}),n.jsx(t.td,{children:n.jsx(t.code,{children:`dotenv`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`from xxx import ...`})})]})]})]}),n.jsxs(t.p,{children:[`安装包后, `,n.jsx(t.code,{children:`site-packages`}),` 目录会包含两类文件夹:`]}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`*.dist-info/`}),` 目录名对应 `,n.jsx(t.strong,{children:`PyPI 包名`})]}),`
`,n.jsxs(t.li,{children:[`源码目录名对应`,n.jsx(t.strong,{children:`导入名`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`top_level.txt`}),` 文件记录了导入名映射`]}),`
`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看包安装位置和版本</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pip show python-dotenv</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看依赖树</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tree</span></span>`}})})}),n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://peps.python.org/pep-0427`,children:`PEP 427`}),`: Wheel 格式规范（定义 `,n.jsx(t.code,{children:`.dist-info`}),`）.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://peps.python.org/pep-0503`,children:`PEP 503`}),`: 包名规范化.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`.dist-info`}),` `,n.jsx(t.a,{href:`https://packaging.python.org/en/latest/specifications/recording-installed-packages`,children:`目录结构`}),`.`]}),`
`]})]})]}),`
`,n.jsx(t.h2,{id:`lockfile`,children:`Lockfile`}),`
`,n.jsx(t.p,{children:`Create lockfile:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lock</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`virtual-environment`,children:`Virtual Environment`}),`
`,n.jsx(t.p,{children:`Manage virtual environments:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 创建并激活虚拟环境</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">venv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">source </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.venv/bin/activate</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 退出虚拟环境</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">deactivate</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 强制安装基础包（如 pip, setuptools, wheel）</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">venv --seed</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`scripts`,children:`Scripts`}),`
`,n.jsx(t.p,{children:`Run standalone scripts:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --script example.py --python </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add --index </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://pypi.tuna.tsinghua.edu.cn/simple/&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--script example.py </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;requests&lt;3&#x27; &#x27;rich&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run example.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run --python </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">example.py</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`tools`,children:`Tools`}),`
`,n.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tool install black</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tool run black ./myfile.py</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uvx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pycowsay </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;hello world!&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uvx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3.14.2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;print(&#x27;hello world&#x27;)&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`development`,children:`Development`}),`
`,n.jsx(t.p,{children:`Hot reload:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tool install --editable packages/agent-cli</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`project`,children:`Project`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">project</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;project&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0.1.0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">requires-python </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&gt;=3.12.0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dependencies </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;torch&gt;=2.6.0&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sources</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">torch </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pytorch-cpu&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">marker </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sys_platform != &#x27;linux&#x27;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  { </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pytorch-cu124&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">marker </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sys_platform == &#x27;linux&#x27;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pytorch-cpu&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">url </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://pypi.tuna.tsinghua.edu.cn/simple/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">explicit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">index</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;pytorch-cu124&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">url </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;https://mirrors.aliyun.com/pytorch-wheels/cu124/&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">explicit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`workspace`,children:`Workspace`}),`
`,n.jsx(t.h3,{id:`monorepo`,children:`Monorepo`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">project</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;albatross&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0.1.0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">requires-python </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&gt;=3.12&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dependencies </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;bird-feeder&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;tqdm&gt;=4,&lt;5&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sources</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bird-feeder </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">workspace </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uv</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">workspace</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">members </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;packages/*&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">exclude </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;packages/seeds&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">albatross</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">packages</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">├── bird-feeder</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">│   ├── pyproject.toml</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">│   └── src</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">│       └── bird_feeder</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">│           ├── __init__.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">│           └── foo.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">└── seeds</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│       </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">├── pyproject.toml</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│       </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">└── src</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│           </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">└── seeds</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│               </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">├── __init__.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">│               </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">└── bar.py</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pyproject.toml</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">README.md</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">├── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">uv.lock</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">└── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">src</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    └── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">albatross</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        └── </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">main.py</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`package`,children:`Package`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Initialize package</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --package packages/bash-agent</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Add workspace package as dependency</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add --workspace bash-agent</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Run package</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run bash-agent</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">project</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bash-agent&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">version </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0.1.0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">description </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Minimal Claude Code.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">readme </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;README.md&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">requires-python </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&gt;=3.14&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">project</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">scripts</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bash-agent </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bash_agent:main&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">build-system</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">requires </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;uv_build&gt;=0.9.27,&lt;0.10.0&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">build-backend </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;uv_build&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`command`,children:`Command`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add --package bash-agent anthropic python-dotenv</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`caching`,children:`Caching`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache dir</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache clean</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cache prune</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dockerfile`,children:`Dockerfile`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">FROM </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">python:3.12-slim-bookworm</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">COPY </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--from</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">ENV </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">UV_SYSTEM_PYTHON</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">1</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Copy the project into the image</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">ADD </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">. /app</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">WORKDIR </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/app</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Install dependencies</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">RUN </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sync </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--locked</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Install requirements</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">COPY </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">requirements.txt .</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">RUN </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pip install -r requirements.txt</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">CMD </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;uv&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;run&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;my_app&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`linter`,children:`Linter`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add --dev pyright ruff</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pyright</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">typeCheckingMode </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;strict&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">include </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;packages&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">extraPaths </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;packages/agent-cli/src&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ruff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">lint</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">select </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;E&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># pycodestyle</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;F&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Pyflakes</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;UP&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># pyupgrade</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;B&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># flake8-bugbear</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;SIM&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># flake8-simplify</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  &quot;I&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># isort</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ignore </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;E501&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 忽略行长度限制</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uvx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ruff check</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uvx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ruff format ./script.py</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsx(t.h3,{id:`asgi`,children:`ASGI`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/fastapi/fastapi`,children:`FastAPI`}),`:
High-performance web framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Kludex/uvicorn`,children:`Uvicorn`}),`:
ASGI web server.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`http`,children:`HTTP`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/encode/httpx`,children:`HTTPX`}),`:
Next generation HTTP client.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/psf/requests`,children:`Requests`}),`:
HTTP client for humans.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/deedy5/ddgs`,children:`DDGS`}),`:
DuckDuckGo search.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/matthewwithanm/python-markdownify`,children:`Markdownify`}),`:
Convert HTML to Markdown.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`ui`,children:`UI`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Textualize/rich`,children:`Rich`}),`:
Rich text and beautiful formatting for terminal.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/Textualize/textual`,children:`Textual`}),`:
Build sophisticated user interfaces.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/tqdm/tqdm`,children:`Progress`}),`:
Fast, Extensible Progress Bar for CLI.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/ipython/ipython`,children:`IPython`}),`:
Productive interactive computing.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/sepandhaghighi/art`,children:`Art`}),`:
ASCII art.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`ai`,children:`AI`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/google/langextract`,children:`Extract`}),`:
Extracting structured information from unstructured text using LLMs.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/batrachianai/toad`,children:`Toad`}),`:
Unified client for terminal agents.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`debugging`,children:`Debugging`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/cool-RR/PySnooper`,children:`Snooper`}),`:
Poor man's debugger.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`testing`,children:`Testing`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/pytest-dev/pytest`,children:`Pytest`}),`:
Testing framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/pytest-dev/pytest-cov`,children:`Coverage`}),`:
Coverage reporting.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798816123e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};