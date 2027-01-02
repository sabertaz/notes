import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Toolchain`,tags:[`Language`,`Rust`,`Toolchain`]};function i(e){return t()?`## Installation [#installation]

Set up mirrors [\`~/.cargo/config.toml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_cargo/config.toml):

\`\`\`bash
# curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
# sudo apt install build-essential libssl-dev pkg-config
sudo pacman -S rustup
echo 'source $HOME/.cargo/env' >> ~/.zshrc

cargo -V
rustc -V
\`\`\`

## Cargo [#cargo]

### Commands [#commands]

\`\`\`bash
cargo new hello_world
cargo run
cargo build
cargo run --release
cargo build --release
cargo check
cargo generate-lockfile
\`\`\`

\`\`\`bash
cargo fmt --check
cargo clippy
cargo test
\`\`\`

\`\`\`bash
cargo install cargo-edit
cargo install cargo-release
cargo install cargo-tarpaulin
cargo install cargo-watch
cargo install cargo-workspaces
\`\`\`

Cargo release configuration:

\`\`\`toml
[workspace.metadata.release]
# cargo install cargo-release
# cargo release -x
sign-commit = true
sign-tag = true
release = false
push = false
publish = false
shared-version = true
pre-release-commit-message = "chore(release): {{version}}"
post-release-commit-message = "chore(release): {{version}}"
tag-message = "{{tag_name}}"
\`\`\`

### Cache [#cache]

\`~/.cargo/\`:

- \`config.toml\`: global configuration.
- \`credentials.toml\`: \`cargo login\` related file.
- \`.crates.toml\`/\`.crates2.json\`: installed package information.
- \`bin/\`: installed binaries.
- \`git/\`: installed rust git repositories.
  - \`git/db/\`: installed git repositories.
  - \`git/checkouts/\`: branches of git repositories.
- \`registry/\`: \`crates.io\` metadata and packages.
  - \`registry/index/\`: metadata git repository.
  - \`registry/cache/\`: dependencies cache (\`.crate\` gzip files).
  - \`registry/src/\`: package source files.

### Configuration [#configuration]

\`Cargo.toml\`:

- \`cargo-features\`: 只能用于 \`nightly\`版本的 \`feature\`.
- \`[package]\`: 定义项目( \`package\` )的元信息.
  - \`name\`: 名称.
  - \`version\`: 版本.
  - \`authors\`: 开发作者.
  - \`edition\`: Rust edition.
  - \`rust-version\`: 支持的最小化 Rust 版本.
  - \`description\`: 描述.
  - \`documentation\`: 文档 URL.
  - \`readme\`: README 文件的路径.
  - \`homepage\`: 主页 URL.
  - \`repository\`: 源代码仓库的 URL.
  - \`license\`: 开源协议 License.
  - \`license-file\`: License 文件的路径.
  - \`keywords\`: 项目的关键词.
  - \`categories\`: 项目分类.
  - \`workspace\`: 工作空间 workspace 的路径.
  - \`build\`: 构建脚本的路径.
  - \`links\`: 本地链接库的名称.
  - \`exclude\`: 发布时排除的文件.
  - \`include\`: 发布时包含的文件.
  - \`publish\`: 用于阻止项目的发布.
  - \`metadata\`: 额外的配置信息，用于提供给外部工具.
  - \`default-run\`: [\`cargo run\`] 所使用的默认可执行文件( binary ).
  - \`autobins\`: 禁止可执行文件的自动发现.
  - \`autoexamples\`: 禁止示例文件的自动发现.
  - \`autotests\`: 禁止测试文件的自动发现.
  - \`autobenches\`: 禁止 bench 文件的自动发现.
  - \`resolver\`: 设置依赖解析器( dependency resolver).
- Cargo target configuration:
  - \`[lib]\`: Library target.
  - \`[[bin]]\`: Binary target.
  - \`[[example]]\`: Example target.
  - \`[[test]]\`: Test target.
  - \`[[bench]]\`: Benchmark target.
- Dependency tables:
  - \`[dependencies]\`: 项目依赖包.
  - \`[dev-dependencies]\`:
    用于 examples、tests 和 benchmarks 的依赖包.
  - \`[build-dependencies]\`: 用于构建脚本的依赖包.
  - \`[target]\`: 平台特定的依赖包.
- \`[badges]\`: 维护状态.
- \`[features]\`: \`features\` 可以用于条件编译.
- \`[patch]\`: 推荐使用的依赖覆盖方式.
- \`[profile]\`: 编译器设置和优化.
- \`[workspace]\`: 工作空间的定义.

## GitHub Action [#github-action]

- Use [tool](https://github.com/mozilla/sccache) to speed up compilation.

\`\`\`yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  CARGO_TERM_COLOR: always

jobs:
  test:
    name: Test Suite
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
      - uses: actions-rs/cargo@v1
        with:
          command: test
          args: --all-features --workspace

  rustfmt:
    name: Rustfmt
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
          components: rustfmt
      - name: Check formatting
        uses: actions-rs/cargo@v1
        with:
          command: fmt
          args: --all -- --check

  clippy:
    name: Clippy
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
          components: clippy
      - name: Clippy check
        uses: actions-rs/cargo@v1
        with:
          command: clippy
          args: --all-targets --all-features --workspace -- -D warnings

  docs:
    name: Docs
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
      - name: Check documentation
        env:
          RUSTDOCFLAGS: -D warnings
        uses: actions-rs/cargo@v1
        with:
          command: doc
          args: --no-deps --document-private-items --all-features --workspace

  publish-dry-run:
    name: Publish dry run
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
      - uses: actions-rs/cargo@v1
        with:
          command: publish
          args: --dry-run

  coverage:
    name: Code coverage
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v2
      - name: Install Rust toolchain
        uses: actions-rs/toolchain@v1
        with:
          toolchain: stable
          profile: minimal
          override: true
      - name: Run cargo-tarpaulin
        uses: actions-rs/tarpaulin@v0.1
        with:
          args: --all-features --workspace --ignore-tests --out Lcov
      - name: Upload to Coveralls
        if: \${{ github.event_name == 'push' }}
        uses: coverallsapp/github-action@v1
        with:
          github-token: \${{ secrets.GITHUB_TOKEN }}
          path-to-lcov: ./lcov.info
\`\`\`

## Node.js Bindings [#nodejs-bindings]

Tasks suite for native \`Node.js\` add-ons:

- Computing intensive tasks with simple I/O:
  e.g. \`@node-rs/crc32\` (CPU SIMD instruction), \`@node-rs/bcrypt\`, \`@node-rs/jieba\`.
- System call tasks:
  SIMD instruction, GPU instruction.

[Napi](https://github.com/napi-rs/napi-rs):
Framework for building compiled \`Node.js\` add-ons in \`Rust\` via Node API.

\`\`\`rust
#[macro_use]
extern crate napi;

/// import the preludes
use napi::bindgen_prelude::*;

/// module registration is done by the runtime, no need to explicitly do it now.
#[napi]
fn fibonacci(n: u32) -> u32 {
    match n {
        1 | 2 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2),
    }
}

/// use \`Fn\`, \`FnMut\` or \`FnOnce\` traits to defined JavaScript callbacks
/// the return type of callbacks can only be \`Result\`.
#[napi]
fn get_cwd<T: Fn(String) -> Result<()>>(callback: T) {
    callback(env::current_dir().unwrap().to_string_lossy().to_string()).unwrap();
}

/// or, define the callback signature in where clause
#[napi]
fn test_callback<T>(callback: T)
where T: Fn(String) -> Result<()>
{}

/// async fn, require \`async\` feature enabled.
/// [dependencies]
/// napi = {version="2", features=["async"]}
#[napi]
async fn read_file_async(path: String) -> Result<Buffer> {
    tokio::fs::read(path)
        .map(|r| match r {
            Ok(content) => Ok(content.into()),
            Err(e) => Err(Error::new(
                Status::GenericFailure,
                format!("failed to read file, {}", e),
            )),
        })
        .await
}
\`\`\`

[Neon](https://github.com/neon-bindings/neon):
\`Rust\` bindings for safe and fast native \`Node.js\` modules.

\`\`\`rust
use neon::context::{Context, ModuleContext, FunctionContext};
use neon::types::JsNumber;
use neon::result::JsResult;
use neon::result::NeonResult;

fn fibonacci(n: i32) -> i32 {
    return match n {
        n if n < 1 => 0,
        n if n <= 2 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2)
  }
}

fn fibonacci_api(mut cx: FunctionContext) -> JsResult<JsNumber> {
    let handle = cx.argument::<JsNumber>(0).unwrap();
    let res = fibonacci(handle.value(&mut cx) as i32);
    Ok(cx.number(res))
}

#[neon::main]
fn main(mut cx: ModuleContext) -> NeonResult<()> {
    cx.export_function("fibonacci_rs", fibonacci_api)?;
    Ok(())
}
\`\`\`

\`\`\`ts
const { fibonacci_rs } = require('./index.node')

const value = process.argv[2] || null
const number = Number.parseInt(value)

if (Number.isNaN(number)) {
  console.log('Provided value is not a number')
  return
}

const result = fibonacci_rs(number)
console.log(result)
\`\`\`

## Standard Library [#standard-library]

- \`as_\`: \`borrowed\` -> \`borrowed\`.
- \`into_\`: \`owned\` -> \`owned\` (移除所有权).
- \`to_\`:
  \`borrowed\` -> \`borrowed\`,
  \`borrowed\` -> \`owned\` on non-copy types,
  \`owned\` -> \`owned\` on copy types.
- \`try_\`: 尝试一次, 失败则返回或报错.
- \`_mut\`: 可变借用.

## Library [#library]

### Number [#number]

- [Num](https://github.com/rust-num/num):
  Numeric Types and Traits.
- [Rand](https://github.com/rust-random/rand):
  Random Number Generator.

### String [#string]

- [Regex](https://github.com/rust-lang/regex):
  Regular Expression Engine.
- [RuleX](https://github.com/rulex-rs/rulex):
  A New and Portable Regular Expression Language.

### DateTime [#datetime]

- [Chrono](https://github.com/chronotope/chrono):
  DateTime Library.

### Asynchronous and Concurrency [#asynchronous-and-concurrency]

- [AsyncStd](https://github.com/async-rs/async-std):
  Asynchronous Version Standard Library.
- [Crossbeam](https://github.com/crossbeam-rs/crossbeam):
  Concurrent Programming.
- [Tokio](https://github.com/tokio-rs/tokio):
  Asynchronous Runtime.
- [Rayon](https://github.com/rayon-rs/rayon):
  Data Parallelism Library.

### Network [#network]

- [Reqwest](https://github.com/seanmonstar/reqwest):
  HTTP Client.
- [Quiche](https://github.com/cloudflare/quiche):
  QUIC and HTTP/3 Library.
- [Tonic](https://github.com/hyperium/tonic):
  gRPC Framework.

### Serialization [#serialization]

- [Serde](https://github.com/serde-rs/serde):
  Serialization Framework.

### Web Frameworks [#web-frameworks]

- [Axum](https://github.com/tokio-rs/axum):
  Tokio Web Framework.
- [Rocket](https://github.com/SergioBenitez/Rocket):
  Web Framework.
- [Actix](https://github.com/actix/actix-web):
  Web Framework.
- [Warp](https://github.com/seanmonstar/warp):
  Web Framework.

### Search Engines [#search-engines]

- [QuickWit](https://github.com/quickwit-oss/quickwit):
  Distributed Search Engine.
- [MeiliSearch](https://github.com/meilisearch/MeiliSearch):
  Realtime Search Engine.
- [DocFind](https://github.com/microsoft/docfind):
  High-performance document search engine with WebAssembly support.

### Command Line Interface [#command-line-interface]

- [Rata](https://github.com/ratatui/ratatui):
  Cook up terminal user interfaces.
- [Clap](https://github.com/clap-rs/clap):
  CLI Framework.
- [Console](https://github.com/console-rs/indicatif):
  ProgressBar.

### Language Bindings [#language-bindings]

- [Neon](https://github.com/neon-bindings/neon):
  Node.js Bindings Library.
- [Git](https://github.com/rust-lang/git2-rs):
  Git Bindings Library.

### Testing [#testing]

- [PrettyAssertions](https://github.com/colin-kiegel/rust-pretty-assertions):
  Overwrite \`assert_eq!\` with a drop-in replacement, adding a colorful diff.
- [Criterion](https://github.com/bheisler/criterion.rs):
  Benchmarking Library.

### Logging and Tracing [#logging-and-tracing]

- [Log](https://github.com/rust-lang/log):
  Logging Library.
- [Tracing](https://github.com/tokio-rs/tracing):
  Tracing Library.

### Code Analysis [#code-analysis]

- [Syn](https://github.com/dtolnay/syn):
  Source Code Parser.

### Documentation [#documentation]

- [Clog](https://github.com/clog-tool/clog-cli):
  Conventional Changelog.

## References [#references]

- [Rust Book](https://github.com/rust-lang/book)
- [Rust Nomicon](https://github.com/rust-lang/nomicon)
- [Rust Asynchronism](https://github.com/rust-lang/async-book)
- [Rust Data Structures](https://github.com/rust-unofficial/too-many-lists)
- [Rust Example](https://github.com/rust-lang/rust-by-example)
- [Rust Lings](https://github.com/rust-lang/rustlings)
- [Rust Course](https://github.com/sunface/rust-course)
`:null}var a=e=>[{content:`Installation`,id:`installation`},{content:"Set up mirrors `~/.cargo/config.toml`:"},{content:`Cargo`,id:`cargo`},{content:`Commands`,id:`commands`},{content:`Cargo release configuration:`},{content:`Cache`,id:`cache`},{content:"`~/.cargo/`:"},{content:"`config.toml`: global configuration."},{content:"`credentials.toml`: `cargo login` related file."},{content:"`.crates.toml`/`.crates2.json`: installed package information."},{content:"`bin/`: installed binaries."},{content:"`git/`: installed rust git repositories."},{content:"`git/db/`: installed git repositories."},{content:"`git/checkouts/`: branches of git repositories."},{content:"`registry/`: `crates.io` metadata and packages."},{content:"`registry/index/`: metadata git repository."},{content:"`registry/cache/`: dependencies cache (`.crate` gzip files)."},{content:"`registry/src/`: package source files."},{content:`Configuration`,id:`configuration`},{content:"`Cargo.toml`:"},{content:"`cargo-features`: 只能用于 `nightly`版本的 `feature`."},{content:"`[package]`: 定义项目( `package` )的元信息."},{content:"`name`: 名称."},{content:"`version`: 版本."},{content:"`authors`: 开发作者."},{content:"`edition`: Rust edition."},{content:"`rust-version`: 支持的最小化 Rust 版本."},{content:"`description`: 描述."},{content:"`documentation`: 文档 URL."},{content:"`readme`: README 文件的路径."},{content:"`homepage`: 主页 URL."},{content:"`repository`: 源代码仓库的 URL."},{content:"`license`: 开源协议 License."},{content:"`license-file`: License 文件的路径."},{content:"`keywords`: 项目的关键词."},{content:"`categories`: 项目分类."},{content:"`workspace`: 工作空间 workspace 的路径."},{content:"`build`: 构建脚本的路径."},{content:"`links`: 本地链接库的名称."},{content:"`exclude`: 发布时排除的文件."},{content:"`include`: 发布时包含的文件."},{content:"`publish`: 用于阻止项目的发布."},{content:"`metadata`: 额外的配置信息，用于提供给外部工具."},{content:"`default-run`: [`cargo run`] 所使用的默认可执行文件( binary )."},{content:"`autobins`: 禁止可执行文件的自动发现."},{content:"`autoexamples`: 禁止示例文件的自动发现."},{content:"`autotests`: 禁止测试文件的自动发现."},{content:"`autobenches`: 禁止 bench 文件的自动发现."},{content:"`resolver`: 设置依赖解析器( dependency resolver)."},{content:`Cargo target configuration:`},{content:"`[lib]`: Library target."},{content:"`[[bin]]`: Binary target."},{content:"`[[example]]`: Example target."},{content:"`[[test]]`: Test target."},{content:"`[[bench]]`: Benchmark target."},{content:`Dependency tables:`},{content:"`[dependencies]`: 项目依赖包."},{content:"`[dev-dependencies]`:\n用于 examples、tests 和 benchmarks 的依赖包."},{content:"`[build-dependencies]`: 用于构建脚本的依赖包."},{content:"`[target]`: 平台特定的依赖包."},{content:"`[badges]`: 维护状态."},{content:"`[features]`: `features` 可以用于条件编译."},{content:"`[patch]`: 推荐使用的依赖覆盖方式."},{content:"`[profile]`: 编译器设置和优化."},{content:"`[workspace]`: 工作空间的定义."},{content:`GitHub Action`,id:`github-action`},{content:`Use tool to speed up compilation.`},{content:`Node.js Bindings`,id:`nodejs-bindings`},{content:"Tasks suite for native `Node.js` add-ons:"},{content:"Computing intensive tasks with simple I/O:\ne.g. `@node-rs/crc32` (CPU SIMD instruction), `@node-rs/bcrypt`, `@node-rs/jieba`."},{content:`System call tasks:
SIMD instruction, GPU instruction.`},{content:"Napi:\nFramework for building compiled `Node.js` add-ons in `Rust` via Node API."},{content:"Neon:\n`Rust` bindings for safe and fast native `Node.js` modules."},{content:`Standard Library`,id:`standard-library`},{content:"`as_`: `borrowed` -> `borrowed`."},{content:"`into_`: `owned` -> `owned` (移除所有权)."},{content:"`to_`:\n`borrowed` -> `borrowed`,\n`borrowed` -> `owned` on non-copy types,\n`owned` -> `owned` on copy types."},{content:"`try_`: 尝试一次, 失败则返回或报错."},{content:"`_mut`: 可变借用."},{content:`Library`,id:`library`},{content:`Number`,id:`number`},{content:`Num:
Numeric Types and Traits.`},{content:`Rand:
Random Number Generator.`},{content:`String`,id:`string`},{content:`Regex:
Regular Expression Engine.`},{content:`RuleX:
A New and Portable Regular Expression Language.`},{content:`DateTime`,id:`datetime`},{content:`Chrono:
DateTime Library.`},{content:`Asynchronous and Concurrency`,id:`asynchronous-and-concurrency`},{content:`AsyncStd:
Asynchronous Version Standard Library.`},{content:`Crossbeam:
Concurrent Programming.`},{content:`Tokio:
Asynchronous Runtime.`},{content:`Rayon:
Data Parallelism Library.`},{content:`Network`,id:`network`},{content:`Reqwest:
HTTP Client.`},{content:`Quiche:
QUIC and HTTP/3 Library.`},{content:`Tonic:
gRPC Framework.`},{content:`Serialization`,id:`serialization`},{content:`Serde:
Serialization Framework.`},{content:`Web Frameworks`,id:`web-frameworks`},{content:`Axum:
Tokio Web Framework.`},{content:`Rocket:
Web Framework.`},{content:`Actix:
Web Framework.`},{content:`Warp:
Web Framework.`},{content:`Search Engines`,id:`search-engines`},{content:`QuickWit:
Distributed Search Engine.`},{content:`MeiliSearch:
Realtime Search Engine.`},{content:`DocFind:
High-performance document search engine with WebAssembly support.`},{content:`Command Line Interface`,id:`command-line-interface`},{content:`Rata:
Cook up terminal user interfaces.`},{content:`Clap:
CLI Framework.`},{content:`Console:
ProgressBar.`},{content:`Language Bindings`,id:`language-bindings`},{content:`Neon:
Node.js Bindings Library.`},{content:`Git:
Git Bindings Library.`},{content:`Testing`,id:`testing`},{content:"PrettyAssertions:\nOverwrite `assert_eq!` with a drop-in replacement, adding a colorful diff."},{content:`Criterion:
Benchmarking Library.`},{content:`Logging and Tracing`,id:`logging-and-tracing`},{content:`Log:
Logging Library.`},{content:`Tracing:
Tracing Library.`},{content:`Code Analysis`,id:`code-analysis`},{content:`Syn:
Source Code Parser.`},{content:`Documentation`,id:`documentation`},{content:`Clog:
Conventional Changelog.`},{content:`References`,id:`references`},{content:`Rust Book`},{content:`Rust Nomicon`},{content:`Rust Asynchronism`},{content:`Rust Data Structures`},{content:`Rust Example`},{content:`Rust Lings`},{content:`Rust Course`}],o=e=>[{depth:2,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:2,url:`#cargo`,title:n.jsx(n.Fragment,{children:`Cargo`})},{depth:3,url:`#commands`,title:n.jsx(n.Fragment,{children:`Commands`})},{depth:3,url:`#cache`,title:n.jsx(n.Fragment,{children:`Cache`})},{depth:3,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:2,url:`#github-action`,title:n.jsx(n.Fragment,{children:`GitHub Action`})},{depth:2,url:`#nodejs-bindings`,title:n.jsx(n.Fragment,{children:`Node.js Bindings`})},{depth:2,url:`#standard-library`,title:n.jsx(n.Fragment,{children:`Standard Library`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:3,url:`#number`,title:n.jsx(n.Fragment,{children:`Number`})},{depth:3,url:`#string`,title:n.jsx(n.Fragment,{children:`String`})},{depth:3,url:`#datetime`,title:n.jsx(n.Fragment,{children:`DateTime`})},{depth:3,url:`#asynchronous-and-concurrency`,title:n.jsx(n.Fragment,{children:`Asynchronous and Concurrency`})},{depth:3,url:`#network`,title:n.jsx(n.Fragment,{children:`Network`})},{depth:3,url:`#serialization`,title:n.jsx(n.Fragment,{children:`Serialization`})},{depth:3,url:`#web-frameworks`,title:n.jsx(n.Fragment,{children:`Web Frameworks`})},{depth:3,url:`#search-engines`,title:n.jsx(n.Fragment,{children:`Search Engines`})},{depth:3,url:`#command-line-interface`,title:n.jsx(n.Fragment,{children:`Command Line Interface`})},{depth:3,url:`#language-bindings`,title:n.jsx(n.Fragment,{children:`Language Bindings`})},{depth:3,url:`#testing`,title:n.jsx(n.Fragment,{children:`Testing`})},{depth:3,url:`#logging-and-tracing`,title:n.jsx(n.Fragment,{children:`Logging and Tracing`})},{depth:3,url:`#code-analysis`,title:n.jsx(n.Fragment,{children:`Code Analysis`})},{depth:3,url:`#documentation`,title:n.jsx(n.Fragment,{children:`Documentation`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,n.jsxs(t.p,{children:[`Set up mirrors `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_cargo/config.toml`,children:n.jsx(t.code,{children:`~/.cargo/config.toml`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># curl --proto &#x27;=https&#x27; --tlsv1.2 https://sh.rustup.rs -sSf | sh</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># sudo apt install build-essential libssl-dev pkg-config</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S rustup</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;source $HOME/.cargo/env&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-V</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rustc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-V</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`cargo`,children:`Cargo`}),`
`,n.jsx(t.h3,{id:`commands`,children:`Commands`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">new hello_world</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">build</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">run --release</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">build --release</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">check</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">generate-lockfile</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fmt --check</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clippy</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">test</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install cargo-edit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install cargo-release</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install cargo-tarpaulin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install cargo-watch</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cargo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">install cargo-workspaces</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Cargo release configuration:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">workspace</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">metadata</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">release</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># cargo install cargo-release</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># cargo release -x</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sign-commit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">sign-tag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">release </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">push </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">publish </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">false</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">shared-version </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">pre-release-commit-message </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;chore(release): {{version}}&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">post-release-commit-message </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;chore(release): {{version}}&quot;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">tag-message </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{{tag_name}}&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`cache`,children:`Cache`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`~/.cargo/`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`config.toml`}),`: global configuration.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`credentials.toml`}),`: `,n.jsx(t.code,{children:`cargo login`}),` related file.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`.crates.toml`}),`/`,n.jsx(t.code,{children:`.crates2.json`}),`: installed package information.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bin/`}),`: installed binaries.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git/`}),`: installed rust git repositories.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git/db/`}),`: installed git repositories.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`git/checkouts/`}),`: branches of git repositories.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`registry/`}),`: `,n.jsx(t.code,{children:`crates.io`}),` metadata and packages.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`registry/index/`}),`: metadata git repository.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`registry/cache/`}),`: dependencies cache (`,n.jsx(t.code,{children:`.crate`}),` gzip files).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`registry/src/`}),`: package source files.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Cargo.toml`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`cargo-features`}),`: 只能用于 `,n.jsx(t.code,{children:`nightly`}),`版本的 `,n.jsx(t.code,{children:`feature`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[package]`}),`: 定义项目( `,n.jsx(t.code,{children:`package`}),` )的元信息.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`name`}),`: 名称.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`version`}),`: 版本.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`authors`}),`: 开发作者.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`edition`}),`: Rust edition.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`rust-version`}),`: 支持的最小化 Rust 版本.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`description`}),`: 描述.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`documentation`}),`: 文档 URL.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`readme`}),`: README 文件的路径.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`homepage`}),`: 主页 URL.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`repository`}),`: 源代码仓库的 URL.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`license`}),`: 开源协议 License.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`license-file`}),`: License 文件的路径.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`keywords`}),`: 项目的关键词.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`categories`}),`: 项目分类.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`workspace`}),`: 工作空间 workspace 的路径.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`build`}),`: 构建脚本的路径.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`links`}),`: 本地链接库的名称.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`exclude`}),`: 发布时排除的文件.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`include`}),`: 发布时包含的文件.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`publish`}),`: 用于阻止项目的发布.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`metadata`}),`: 额外的配置信息，用于提供给外部工具.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`default-run`}),`: [`,n.jsx(t.code,{children:`cargo run`}),`] 所使用的默认可执行文件( binary ).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`autobins`}),`: 禁止可执行文件的自动发现.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`autoexamples`}),`: 禁止示例文件的自动发现.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`autotests`}),`: 禁止测试文件的自动发现.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`autobenches`}),`: 禁止 bench 文件的自动发现.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`resolver`}),`: 设置依赖解析器( dependency resolver).`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Cargo target configuration:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[lib]`}),`: Library target.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[[bin]]`}),`: Binary target.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[[example]]`}),`: Example target.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[[test]]`}),`: Test target.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[[bench]]`}),`: Benchmark target.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Dependency tables:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[dependencies]`}),`: 项目依赖包.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[dev-dependencies]`}),`:
用于 examples、tests 和 benchmarks 的依赖包.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[build-dependencies]`}),`: 用于构建脚本的依赖包.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[target]`}),`: 平台特定的依赖包.`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[badges]`}),`: 维护状态.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[features]`}),`: `,n.jsx(t.code,{children:`features`}),` 可以用于条件编译.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[patch]`}),`: 推荐使用的依赖覆盖方式.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[profile]`}),`: 编译器设置和优化.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[workspace]`}),`: 工作空间的定义.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`github-action`,children:`GitHub Action`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Use `,n.jsx(t.a,{href:`https://github.com/mozilla/sccache`,children:`tool`}),` to speed up compilation.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">CI</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  push</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    branches</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  pull_request</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    branches</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  CARGO_TERM_COLOR</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">always</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">jobs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  test</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Test Suite</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/cargo@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">test</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--all-features --workspace</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  rustfmt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Rustfmt</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">rustfmt</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Check formatting</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/cargo@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">fmt</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--all -- --check</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clippy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Clippy</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          components</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">clippy</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Clippy check</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/cargo@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">clippy</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--all-targets --all-features --workspace -- -D warnings</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  docs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Docs</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Check documentation</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          RUSTDOCFLAGS</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">-D warnings</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/cargo@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">doc</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--no-deps --document-private-items --all-features --workspace</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  publish-dry-run</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Publish dry run</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/cargo@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          command</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">publish</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--dry-run</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  coverage</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Code coverage</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    runs-on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ubuntu-latest</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    steps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Checkout repository</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions/checkout@v2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Install Rust toolchain</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/toolchain@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          toolchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">stable</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          profile</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">minimal</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          override</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Run cargo-tarpaulin</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">actions-rs/tarpaulin@v0.1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          args</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">--all-features --workspace --ignore-tests --out Lcov</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Upload to Coveralls</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\${{ github.event_name == &#x27;push&#x27; }}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        uses</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">coverallsapp/github-action@v1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        with</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          github-token</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\${{ secrets.GITHUB_TOKEN }}</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">          path-to-lcov</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">./lcov.info</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`nodejs-bindings`,children:`Node.js Bindings`}),`
`,n.jsxs(t.p,{children:[`Tasks suite for native `,n.jsx(t.code,{children:`Node.js`}),` add-ons:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Computing intensive tasks with simple I/O:
e.g. `,n.jsx(t.code,{children:`@node-rs/crc32`}),` (CPU SIMD instruction), `,n.jsx(t.code,{children:`@node-rs/bcrypt`}),`, `,n.jsx(t.code,{children:`@node-rs/jieba`}),`.`]}),`
`,n.jsx(t.li,{children:`System call tasks:
SIMD instruction, GPU instruction.`}),`
`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/napi-rs/napi-rs`,children:`Napi`}),`:
Framework for building compiled `,n.jsx(t.code,{children:`Node.js`}),` add-ons in `,n.jsx(t.code,{children:`Rust`}),` via Node API.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">macro_use</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extern crate </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">napi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// import the preludes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">use </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">napi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bindgen_prelude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// module registration is done by the runtime, no need to explicitly do it now.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">napi</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">u32</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">u32 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    match </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        _ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// use \`Fn\`, \`FnMut\` or \`FnOnce\` traits to defined JavaScript callbacks</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// the return type of callbacks can only be \`Result\`.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">napi</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_cwd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">callback</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    callback</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">env</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">current_dir</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unwrap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">to_string_lossy</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">to_string</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unwrap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// or, define the callback signature in where clause</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">napi</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">test_callback</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">callback</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">where </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Fn</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// async fn, require \`async\` feature enabled.</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// [dependencies]</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">/// napi = {version=&quot;2&quot;, features=[&quot;async&quot;]}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">napi</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read_file_async</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Buffer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    tokio</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        .</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">match </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            Ok</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">content</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Ok</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">content</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">into</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            Err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Err</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Error</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">new</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                Status</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GenericFailure</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                format</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;failed to read file, {}&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            ))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        })</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        .</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/neon-bindings/neon`,children:`Neon`}),`:
`,n.jsx(t.code,{children:`Rust`}),` bindings for safe and fast native `,n.jsx(t.code,{children:`Node.js`}),` modules.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">use </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">neon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ModuleContext</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FunctionContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">use </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">neon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">types</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JsNumber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">use </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">neon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JsResult</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">use </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">neon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NeonResult</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">i32</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">i32 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return match </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        _ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci_api</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">mut </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FunctionContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JsResult</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JsNumber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">argument</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JsNumber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unwrap</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">res </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">handle</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">mut </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">i32</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Ok</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">res</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">neon</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fn </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">mut </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ModuleContext</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NeonResult</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">export_function</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;fibonacci_rs&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fibonacci_api</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">?</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Ok</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(())</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fibonacci_rs </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">require</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./index.node&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">argv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">null</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parseInt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">value</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">isNaN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Provided value is not a number&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fibonacci_rs</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`standard-library`,children:`Standard Library`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`as_`}),`: `,n.jsx(t.code,{children:`borrowed`}),` -> `,n.jsx(t.code,{children:`borrowed`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`into_`}),`: `,n.jsx(t.code,{children:`owned`}),` -> `,n.jsx(t.code,{children:`owned`}),` (移除所有权).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`to_`}),`:
`,n.jsx(t.code,{children:`borrowed`}),` -> `,n.jsx(t.code,{children:`borrowed`}),`,
`,n.jsx(t.code,{children:`borrowed`}),` -> `,n.jsx(t.code,{children:`owned`}),` on non-copy types,
`,n.jsx(t.code,{children:`owned`}),` -> `,n.jsx(t.code,{children:`owned`}),` on copy types.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`try_`}),`: 尝试一次, 失败则返回或报错.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`_mut`}),`: 可变借用.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsx(t.h3,{id:`number`,children:`Number`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rust-num/num`,children:`Num`}),`:
Numeric Types and Traits.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rust-random/rand`,children:`Rand`}),`:
Random Number Generator.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`string`,children:`String`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rust-lang/regex`,children:`Regex`}),`:
Regular Expression Engine.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rulex-rs/rulex`,children:`RuleX`}),`:
A New and Portable Regular Expression Language.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`datetime`,children:`DateTime`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/chronotope/chrono`,children:`Chrono`}),`:
DateTime Library.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`asynchronous-and-concurrency`,children:`Asynchronous and Concurrency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/async-rs/async-std`,children:`AsyncStd`}),`:
Asynchronous Version Standard Library.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/crossbeam-rs/crossbeam`,children:`Crossbeam`}),`:
Concurrent Programming.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/tokio-rs/tokio`,children:`Tokio`}),`:
Asynchronous Runtime.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rayon-rs/rayon`,children:`Rayon`}),`:
Data Parallelism Library.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`network`,children:`Network`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/seanmonstar/reqwest`,children:`Reqwest`}),`:
HTTP Client.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/cloudflare/quiche`,children:`Quiche`}),`:
QUIC and HTTP/3 Library.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/hyperium/tonic`,children:`Tonic`}),`:
gRPC Framework.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`serialization`,children:`Serialization`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/serde-rs/serde`,children:`Serde`}),`:
Serialization Framework.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`web-frameworks`,children:`Web Frameworks`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/tokio-rs/axum`,children:`Axum`}),`:
Tokio Web Framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/SergioBenitez/Rocket`,children:`Rocket`}),`:
Web Framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/actix/actix-web`,children:`Actix`}),`:
Web Framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/seanmonstar/warp`,children:`Warp`}),`:
Web Framework.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`search-engines`,children:`Search Engines`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/quickwit-oss/quickwit`,children:`QuickWit`}),`:
Distributed Search Engine.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/meilisearch/MeiliSearch`,children:`MeiliSearch`}),`:
Realtime Search Engine.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/microsoft/docfind`,children:`DocFind`}),`:
High-performance document search engine with WebAssembly support.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`command-line-interface`,children:`Command Line Interface`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/ratatui/ratatui`,children:`Rata`}),`:
Cook up terminal user interfaces.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/clap-rs/clap`,children:`Clap`}),`:
CLI Framework.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/console-rs/indicatif`,children:`Console`}),`:
ProgressBar.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`language-bindings`,children:`Language Bindings`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/neon-bindings/neon`,children:`Neon`}),`:
Node.js Bindings Library.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rust-lang/git2-rs`,children:`Git`}),`:
Git Bindings Library.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`testing`,children:`Testing`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/colin-kiegel/rust-pretty-assertions`,children:`PrettyAssertions`}),`:
Overwrite `,n.jsx(t.code,{children:`assert_eq!`}),` with a drop-in replacement, adding a colorful diff.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/bheisler/criterion.rs`,children:`Criterion`}),`:
Benchmarking Library.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`logging-and-tracing`,children:`Logging and Tracing`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rust-lang/log`,children:`Log`}),`:
Logging Library.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/tokio-rs/tracing`,children:`Tracing`}),`:
Tracing Library.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`code-analysis`,children:`Code Analysis`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/dtolnay/syn`,children:`Syn`}),`:
Source Code Parser.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`documentation`,children:`Documentation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/clog-tool/clog-cli`,children:`Clog`}),`:
Conventional Changelog.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-lang/book`,children:`Rust Book`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-lang/nomicon`,children:`Rust Nomicon`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-lang/async-book`,children:`Rust Asynchronism`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-unofficial/too-many-lists`,children:`Rust Data Structures`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-lang/rust-by-example`,children:`Rust Example`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/rust-lang/rustlings`,children:`Rust Lings`})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/sunface/rust-course`,children:`Rust Course`})}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};