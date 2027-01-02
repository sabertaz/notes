import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Zero Trust`,tags:[`Web`,`Security`,`Zero Trust`,`Access Control`]};function i(e){return t()?`从防御的角度来讲, 内部风险是外部风险的超集:
当攻击者攻陷任何一个内部人员 (合法用户或员工) 的设备后,
攻击者便成了内部人员.
[零信任](https://zchn.github.io/j/ztcn)
从这个角度看就是假设任何一台主机都有可能被攻陷.

## Chain of Trust [#chain-of-trust]

零信任并不是完全没有信任,
而是几个基本的最小化的信任根 (Root of Trust),
重构信任链 (Chain of Trust).
通过一系列的标准化流程 (Standard Process) 建立的一个完整的信任链
(信任树 Tree of Trust 或者信任网 Web of Trust).

几个典型的例子包括:

- 多因子认证 (MFA, Multi-Factor Authentication):
  人的身份的信任根.
- 可信平台模块 (TPM, Trusted Platform Module)和可信启动 (Trusted Boot):
  机器的身份的信任根.
- 源代码和可信编译 (Trusted Build):
  软件的信任根.

## Identity 2.0 [#identity-20]

身份 2.0 是对于以上的信任链的标准化,
以便于在安全访问策略中使用这些在建立信任过程中收集到的信息.

在身份 2.0 中, 一切本体 (Entity) 都有身份.
用户有用户身份, 员工有员工身份, 机器有机器身份, 软件有软件身份.

在身份 2.0 中, 一切访问 (Access) 都带有访问背景 (Access Context):

- 目的: 为了帮助用户解决一个技术问题
- 访问者: 员工 A
- 授权者: 用户 B
- 访问方式: 软件 C
- 访问地点: 机器 D

## Continuous Access Control [#continuous-access-control]

持续访问控制会在软件开发和运行的各个环节持续地进行访问控制:

- 在员工登录时要求提供多因子认证.
- 在部署软件时要求软件是从信任的源码库在安全的环境中编译而来,
  并经过代码评估 (Code Review).
- 在主机之间建立连接时要求双方提供主机完整性证明.
- 在微服务获取特定用户数据时要求提供该用户的授权令牌 (Authorization Token).

## Basement [#basement]

零信任的实施依赖于扎实的基础安全架构, 没有基础就没有上层建筑.
谷歌零信任依赖于以下基础设施提供的基本安全保障:

- 数据加密和密钥管理 (Encryption and Key Management)
- 身份和访问管理 (Identity and Access Management)
- 数字化人力资源管理 (Digital Human Resource)
- 数字化设备管理 (Digital Device Management)
- 数据中心安全 (Data Center Security)
- 网络安全 (Network Security)
- 主机安全 (Host Security)
- 容器隔离 (Container Isolation, gVisor)
- 可信启动 (Trusted Boot)
- 可验证编译 (Verifiable Build)
- 软件完整性验证 (Software Integrity Verification)
- 双向 TLS (mTLS)
- 基于服务的访问策略 (Service Access Policy)
- 终端用户令牌 (End User Context Tokens)
- 配置即代码 (Configuration as Code)
- 标准化开发和部署 (Standard Development and Deployment)
`:null}var a=e=>[{content:`从防御的角度来讲, 内部风险是外部风险的超集:
当攻击者攻陷任何一个内部人员 (合法用户或员工) 的设备后,
攻击者便成了内部人员.
零信任
从这个角度看就是假设任何一台主机都有可能被攻陷.`},{content:`Chain of Trust`,id:`chain-of-trust`},{content:`零信任并不是完全没有信任,
而是几个基本的最小化的信任根 (Root of Trust),
重构信任链 (Chain of Trust).
通过一系列的标准化流程 (Standard Process) 建立的一个完整的信任链
(信任树 Tree of Trust 或者信任网 Web of Trust).`},{content:`几个典型的例子包括:`},{content:`多因子认证 (MFA, Multi-Factor Authentication):
人的身份的信任根.`},{content:`可信平台模块 (TPM, Trusted Platform Module)和可信启动 (Trusted Boot):
机器的身份的信任根.`},{content:`源代码和可信编译 (Trusted Build):
软件的信任根.`},{content:`Identity 2.0`,id:`identity-20`},{content:`身份 2.0 是对于以上的信任链的标准化,
以便于在安全访问策略中使用这些在建立信任过程中收集到的信息.`},{content:`在身份 2.0 中, 一切本体 (Entity) 都有身份.
用户有用户身份, 员工有员工身份, 机器有机器身份, 软件有软件身份.`},{content:`在身份 2.0 中, 一切访问 (Access) 都带有访问背景 (Access Context):`},{content:`目的: 为了帮助用户解决一个技术问题`},{content:`访问者: 员工 A`},{content:`授权者: 用户 B`},{content:`访问方式: 软件 C`},{content:`访问地点: 机器 D`},{content:`Continuous Access Control`,id:`continuous-access-control`},{content:`持续访问控制会在软件开发和运行的各个环节持续地进行访问控制:`},{content:`在员工登录时要求提供多因子认证.`},{content:`在部署软件时要求软件是从信任的源码库在安全的环境中编译而来,
并经过代码评估 (Code Review).`},{content:`在主机之间建立连接时要求双方提供主机完整性证明.`},{content:`在微服务获取特定用户数据时要求提供该用户的授权令牌 (Authorization Token).`},{content:`Basement`,id:`basement`},{content:`零信任的实施依赖于扎实的基础安全架构, 没有基础就没有上层建筑.
谷歌零信任依赖于以下基础设施提供的基本安全保障:`},{content:`数据加密和密钥管理 (Encryption and Key Management)`},{content:`身份和访问管理 (Identity and Access Management)`},{content:`数字化人力资源管理 (Digital Human Resource)`},{content:`数字化设备管理 (Digital Device Management)`},{content:`数据中心安全 (Data Center Security)`},{content:`网络安全 (Network Security)`},{content:`主机安全 (Host Security)`},{content:`容器隔离 (Container Isolation, gVisor)`},{content:`可信启动 (Trusted Boot)`},{content:`可验证编译 (Verifiable Build)`},{content:`软件完整性验证 (Software Integrity Verification)`},{content:`双向 TLS (mTLS)`},{content:`基于服务的访问策略 (Service Access Policy)`},{content:`终端用户令牌 (End User Context Tokens)`},{content:`配置即代码 (Configuration as Code)`},{content:`标准化开发和部署 (Standard Development and Deployment)`}],o=e=>[{depth:2,url:`#chain-of-trust`,title:n.jsx(n.Fragment,{children:`Chain of Trust`})},{depth:2,url:`#identity-20`,title:n.jsx(n.Fragment,{children:`Identity 2.0`})},{depth:2,url:`#continuous-access-control`,title:n.jsx(n.Fragment,{children:`Continuous Access Control`})},{depth:2,url:`#basement`,title:n.jsx(n.Fragment,{children:`Basement`})}];function s(e){let t={a:`a`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.p,{children:[`从防御的角度来讲, 内部风险是外部风险的超集:
当攻击者攻陷任何一个内部人员 (合法用户或员工) 的设备后,
攻击者便成了内部人员.
`,n.jsx(t.a,{href:`https://zchn.github.io/j/ztcn`,children:`零信任`}),`
从这个角度看就是假设任何一台主机都有可能被攻陷.`]}),`
`,n.jsx(t.h2,{id:`chain-of-trust`,children:`Chain of Trust`}),`
`,n.jsx(t.p,{children:`零信任并不是完全没有信任,
而是几个基本的最小化的信任根 (Root of Trust),
重构信任链 (Chain of Trust).
通过一系列的标准化流程 (Standard Process) 建立的一个完整的信任链
(信任树 Tree of Trust 或者信任网 Web of Trust).`}),`
`,n.jsx(t.p,{children:`几个典型的例子包括:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`多因子认证 (MFA, Multi-Factor Authentication):
人的身份的信任根.`}),`
`,n.jsx(t.li,{children:`可信平台模块 (TPM, Trusted Platform Module)和可信启动 (Trusted Boot):
机器的身份的信任根.`}),`
`,n.jsx(t.li,{children:`源代码和可信编译 (Trusted Build):
软件的信任根.`}),`
`]}),`
`,n.jsx(t.h2,{id:`identity-20`,children:`Identity 2.0`}),`
`,n.jsx(t.p,{children:`身份 2.0 是对于以上的信任链的标准化,
以便于在安全访问策略中使用这些在建立信任过程中收集到的信息.`}),`
`,n.jsx(t.p,{children:`在身份 2.0 中, 一切本体 (Entity) 都有身份.
用户有用户身份, 员工有员工身份, 机器有机器身份, 软件有软件身份.`}),`
`,n.jsx(t.p,{children:`在身份 2.0 中, 一切访问 (Access) 都带有访问背景 (Access Context):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`目的: 为了帮助用户解决一个技术问题`}),`
`,n.jsx(t.li,{children:`访问者: 员工 A`}),`
`,n.jsx(t.li,{children:`授权者: 用户 B`}),`
`,n.jsx(t.li,{children:`访问方式: 软件 C`}),`
`,n.jsx(t.li,{children:`访问地点: 机器 D`}),`
`]}),`
`,n.jsx(t.h2,{id:`continuous-access-control`,children:`Continuous Access Control`}),`
`,n.jsx(t.p,{children:`持续访问控制会在软件开发和运行的各个环节持续地进行访问控制:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在员工登录时要求提供多因子认证.`}),`
`,n.jsx(t.li,{children:`在部署软件时要求软件是从信任的源码库在安全的环境中编译而来,
并经过代码评估 (Code Review).`}),`
`,n.jsx(t.li,{children:`在主机之间建立连接时要求双方提供主机完整性证明.`}),`
`,n.jsx(t.li,{children:`在微服务获取特定用户数据时要求提供该用户的授权令牌 (Authorization Token).`}),`
`]}),`
`,n.jsx(t.h2,{id:`basement`,children:`Basement`}),`
`,n.jsx(t.p,{children:`零信任的实施依赖于扎实的基础安全架构, 没有基础就没有上层建筑.
谷歌零信任依赖于以下基础设施提供的基本安全保障:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`数据加密和密钥管理 (Encryption and Key Management)`}),`
`,n.jsx(t.li,{children:`身份和访问管理 (Identity and Access Management)`}),`
`,n.jsx(t.li,{children:`数字化人力资源管理 (Digital Human Resource)`}),`
`,n.jsx(t.li,{children:`数字化设备管理 (Digital Device Management)`}),`
`,n.jsx(t.li,{children:`数据中心安全 (Data Center Security)`}),`
`,n.jsx(t.li,{children:`网络安全 (Network Security)`}),`
`,n.jsx(t.li,{children:`主机安全 (Host Security)`}),`
`,n.jsx(t.li,{children:`容器隔离 (Container Isolation, gVisor)`}),`
`,n.jsx(t.li,{children:`可信启动 (Trusted Boot)`}),`
`,n.jsx(t.li,{children:`可验证编译 (Verifiable Build)`}),`
`,n.jsx(t.li,{children:`软件完整性验证 (Software Integrity Verification)`}),`
`,n.jsx(t.li,{children:`双向 TLS (mTLS)`}),`
`,n.jsx(t.li,{children:`基于服务的访问策略 (Service Access Policy)`}),`
`,n.jsx(t.li,{children:`终端用户令牌 (End User Context Tokens)`}),`
`,n.jsx(t.li,{children:`配置即代码 (Configuration as Code)`}),`
`,n.jsx(t.li,{children:`标准化开发和部署 (Standard Development and Deployment)`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};