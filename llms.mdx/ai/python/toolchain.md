# Toolchain (/ai/python/toolchain)

## Installation [#installation]

Set up mirrors and shell completion [`~/.zshrc`](https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc):

```bash
sudo pacman -S uv
```

```bash
uv cache clean
rm -r "$(uv python dir)"
rm -r "$(uv tool dir)"
rm ~/.local/bin/uv ~/.local/bin/uvx
```

## Python [#python]

Install Python:

```bash
uv python install --default      # Global
uv python install 3.14           # Virtual environment
uv python install 3.14 --default # Link python and python3
uv python update-shell           # Add Python executable directory to PATH
uv python list
uv run --python 3.14 script.py
uvx python@3.14 -c "print('hello world')"
```

## Initialization [#initialization]

```bash
uv init hello-app
uv init --package hello-package
uv init --lib hello-lib
uv init --script hello-script.py --python 3.14
```

## Dependencies [#dependencies]

Manage dependencies:

```bash
uv add 'requests==2.31.0' # 增加依赖
uv add -r requirements.txt # Import from requirements files
uv lock --upgrade-package requests # 更新项目依赖
uv remove requests # 删除项目依赖

uv sync
uv tree --outdated
uv tree --depth 2
uv run main.py
```

:::tip[Distribution and Import]

Python 中存在两个不同的[包名](https://packaging.python.org/en/latest/discussions/distribution-package-vs-import-package)：

| 概念     | 英文术语             | 示例            | 用途                  |
| -------- | -------------------- | --------------- | --------------------- |
| 分发包名 | Distribution Package | `python-dotenv` | `uv add xxx`          |
| 导入包名 | Import Package       | `dotenv`        | `from xxx import ...` |

安装包后, `site-packages` 目录会包含两类文件夹:

- `*.dist-info/` 目录名对应 **PyPI 包名**
- 源码目录名对应**导入名**
- `top_level.txt` 文件记录了导入名映射

```bash
# 查看包安装位置和版本
uv pip show python-dotenv

# 查看依赖树
uv tree
```

- [PEP 427](https://peps.python.org/pep-0427): Wheel 格式规范（定义 `.dist-info`）.
- [PEP 503](https://peps.python.org/pep-0503): 包名规范化.
- `.dist-info` [目录结构](https://packaging.python.org/en/latest/specifications/recording-installed-packages).

:::

## Lockfile [#lockfile]

Create lockfile:

```bash
uv lock
```

## Virtual Environment [#virtual-environment]

Manage virtual environments:

```bash
# 创建并激活虚拟环境
uv venv
source .venv/bin/activate

# 退出虚拟环境
deactivate

# 强制安装基础包（如 pip, setuptools, wheel）
uv venv --seed
```

## Scripts [#scripts]

Run standalone scripts:

```bash
uv init --script example.py --python 3.14
uv add --index "https://pypi.tuna.tsinghua.edu.cn/simple/" --script example.py 'requests<3' 'rich'
uv run example.py
uv run --python 3.14 example.py
```

## Tools [#tools]

### Execution [#execution]

```bash
uv tool install black
uv tool run black ./myfile.py

uvx pycowsay 'hello world!'
uvx python@3.14.2 -c "print('hello world')"
```

### Development [#development]

Hot reload:

```bash
uv tool install --editable packages/agent-cli
```

## Project [#project]

```toml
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
```

## Workspace [#workspace]

### Monorepo [#monorepo]

```toml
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
```

```bash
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
```

### Package [#package]

```bash
# Initialize package
uv init --package packages/bash-agent

# Add workspace package as dependency
uv add --workspace bash-agent

# Run package
uv run bash-agent
```

```toml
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
```

### Command [#command]

```bash
uv add --package bash-agent anthropic python-dotenv
```

## Caching [#caching]

```bash
uv cache dir
uv cache clean
uv cache prune
```

## Dockerfile [#dockerfile]

```Dockerfile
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
```

## Linter [#linter]

```bash
uv add --dev pyright ruff
```

```toml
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
```

```bash
uvx ruff check
uvx ruff format ./script.py
```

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