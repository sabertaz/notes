import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Authentication`,tags:[`Web`,`Security`,`Authentication`,`Vulnerability`]};function i(e){return t()?`## Password [#password]

Password [mis-management](https://www.hacksplaining.com/prevention/password-mismanagement),
使用同一个密钥 (reused key) 进行多次加/解密, 将使得破解流密码变得非常简单:

- Require complex password.
- Require multi-factor authentication.
- Secure and robust password hashing: \`bcrypt\`.
- Secure and robust password salting.
- Secure password resets.
- Validate email address.
- Ban disposable email account.
- 密钥管理:
  - 防止密钥从非正常的渠道泄露.
  - 定期更换密钥.
  - 采用安全的密钥管理系统: Web 应用通过 service API 动态获取密钥, 只加载到内存中, 不写入本地文件.

## User Enumeration [#user-enumeration]

通过暴力工具得到被攻击网站的用户名单, 并利用社工得到密码:

REST API 无法抵抗此种攻击,
e.g. GitHub [user profile](https://github.com).

### API [#api]

- 限制 API 访问频率与次数.
- 设置 IP 黑名单.
- 记录登陆日志.
- [CAPTCHA](https://www.google.com/recaptcha/about):
  completely automated public turing test to tell computers and humans apart.
- 隐藏用户 ID, 只显示昵称.

### Login [#login]

使攻击者无法枚举用户名, 他无法确定是用户不存在还是密码错误:

- Login error message: Unknown User **or** Password.
- All login code-paths take **same time** on average: time consuming operations.
- All login code-paths take **same context**: session ID, cookie.

### Signup and Reset [#signup-and-reset]

Not with name, should with email:

- 使攻击者无法枚举用户名, 他无法确定是用户不存在还是用户已存在.
- Not Exist: Sending sign-up email.
- Exist: Sending pwd-reset email.
`:null}var a=e=>[{content:`Password`,id:`password`},{content:`Password mis-management,
使用同一个密钥 (reused key) 进行多次加/解密, 将使得破解流密码变得非常简单:`},{content:`Require complex password.`},{content:`Require multi-factor authentication.`},{content:"Secure and robust password hashing: `bcrypt`."},{content:`Secure and robust password salting.`},{content:`Secure password resets.`},{content:`Validate email address.`},{content:`Ban disposable email account.`},{content:`密钥管理:`},{content:`防止密钥从非正常的渠道泄露.`},{content:`定期更换密钥.`},{content:`采用安全的密钥管理系统: Web 应用通过 service API 动态获取密钥, 只加载到内存中, 不写入本地文件.`},{content:`User Enumeration`,id:`user-enumeration`},{content:`通过暴力工具得到被攻击网站的用户名单, 并利用社工得到密码:`},{content:`REST API 无法抵抗此种攻击,
e.g. GitHub user profile.`},{content:`API`,id:`api`},{content:`限制 API 访问频率与次数.`},{content:`设置 IP 黑名单.`},{content:`记录登陆日志.`},{content:`CAPTCHA:
completely automated public turing test to tell computers and humans apart.`},{content:`隐藏用户 ID, 只显示昵称.`},{content:`Login`,id:`login`},{content:`使攻击者无法枚举用户名, 他无法确定是用户不存在还是密码错误:`},{content:`Login error message: Unknown User **or** Password.`},{content:`All login code-paths take **same time** on average: time consuming operations.`},{content:`All login code-paths take **same context**: session ID, cookie.`},{content:`Signup and Reset`,id:`signup-and-reset`},{content:`Not with name, should with email:`},{content:`使攻击者无法枚举用户名, 他无法确定是用户不存在还是用户已存在.`},{content:`Not Exist: Sending sign-up email.`},{content:`Exist: Sending pwd-reset email.`}],o=e=>[{depth:2,url:`#password`,title:n.jsx(n.Fragment,{children:`Password`})},{depth:2,url:`#user-enumeration`,title:n.jsx(n.Fragment,{children:`User Enumeration`})},{depth:3,url:`#api`,title:n.jsx(n.Fragment,{children:`API`})},{depth:3,url:`#login`,title:n.jsx(n.Fragment,{children:`Login`})},{depth:3,url:`#signup-and-reset`,title:n.jsx(n.Fragment,{children:`Signup and Reset`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`password`,children:`Password`}),`
`,n.jsxs(t.p,{children:[`Password `,n.jsx(t.a,{href:`https://www.hacksplaining.com/prevention/password-mismanagement`,children:`mis-management`}),`,
使用同一个密钥 (reused key) 进行多次加/解密, 将使得破解流密码变得非常简单:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Require complex password.`}),`
`,n.jsx(t.li,{children:`Require multi-factor authentication.`}),`
`,n.jsxs(t.li,{children:[`Secure and robust password hashing: `,n.jsx(t.code,{children:`bcrypt`}),`.`]}),`
`,n.jsx(t.li,{children:`Secure and robust password salting.`}),`
`,n.jsx(t.li,{children:`Secure password resets.`}),`
`,n.jsx(t.li,{children:`Validate email address.`}),`
`,n.jsx(t.li,{children:`Ban disposable email account.`}),`
`,n.jsxs(t.li,{children:[`密钥管理:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`防止密钥从非正常的渠道泄露.`}),`
`,n.jsx(t.li,{children:`定期更换密钥.`}),`
`,n.jsx(t.li,{children:`采用安全的密钥管理系统: Web 应用通过 service API 动态获取密钥, 只加载到内存中, 不写入本地文件.`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`user-enumeration`,children:`User Enumeration`}),`
`,n.jsx(t.p,{children:`通过暴力工具得到被攻击网站的用户名单, 并利用社工得到密码:`}),`
`,n.jsxs(t.p,{children:[`REST API 无法抵抗此种攻击,
e.g. GitHub `,n.jsx(t.a,{href:`https://github.com`,children:`user profile`}),`.`]}),`
`,n.jsx(t.h3,{id:`api`,children:`API`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`限制 API 访问频率与次数.`}),`
`,n.jsx(t.li,{children:`设置 IP 黑名单.`}),`
`,n.jsx(t.li,{children:`记录登陆日志.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://www.google.com/recaptcha/about`,children:`CAPTCHA`}),`:
completely automated public turing test to tell computers and humans apart.`]}),`
`,n.jsx(t.li,{children:`隐藏用户 ID, 只显示昵称.`}),`
`]}),`
`,n.jsx(t.h3,{id:`login`,children:`Login`}),`
`,n.jsx(t.p,{children:`使攻击者无法枚举用户名, 他无法确定是用户不存在还是密码错误:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Login error message: Unknown User `,n.jsx(t.strong,{children:`or`}),` Password.`]}),`
`,n.jsxs(t.li,{children:[`All login code-paths take `,n.jsx(t.strong,{children:`same time`}),` on average: time consuming operations.`]}),`
`,n.jsxs(t.li,{children:[`All login code-paths take `,n.jsx(t.strong,{children:`same context`}),`: session ID, cookie.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`signup-and-reset`,children:`Signup and Reset`}),`
`,n.jsx(t.p,{children:`Not with name, should with email:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`使攻击者无法枚举用户名, 他无法确定是用户不存在还是用户已存在.`}),`
`,n.jsx(t.li,{children:`Not Exist: Sending sign-up email.`}),`
`,n.jsx(t.li,{children:`Exist: Sending pwd-reset email.`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};