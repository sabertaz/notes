import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Style Guide`,tags:[`Language`,`Java`,`Style Guide`]};function i(e){return t()?`- 由于 Java 面向对象编程的特性, 在命名时应尽量选择名词
- 驼峰命名法 (Camel-Case)
  - 当变量名或函式名是由一个或多个单字连结在一起, 而构成的唯一识别字时, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).

## Package [#package]

推荐使用公司或机构的顶级域名为包名的前缀, 目的是保证各公司/机构内所使用的包名的唯一性.
包名全部为小写字母, 且具有实际的区分意义:

- 选择有意义的名字, 能快速地传达该类的用途.
- 所有包的命名必须采用小写英文字母.

应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类)

- 包名的前几个为固定名称, 如果是网站的话, 采用网站的域名的反写, 如果域名还没有确定的话, 采用公司固定的几个名称.
  如: net.vschool.
- 在包名的接下来一个单词为模块的名称. 如: 用户模块, 包名为 net.vschool.user
- 关于模块的访问操作, 采用分层形式,一般分为:

Dao 层操作: 一般定义在 net.vschool.xxx.dao 中, 其中 xxx 为模块名称.
Service 层操作: 一般定义在 net.vschool.xxx.service 中.
web 层操作: 一般定义在 net.vschool.xxx.action 中.

\`\`\`java
net.vschool.user
net.vschool.user.dao
net.vschool.user.action
net.vschool.user.service
\`\`\`

## Class [#class]

类名必须使用名词, 如果一个类名内含多个单词, 那么各个单词第一个字母大写, 后续字母小写, 起伏呈驼峰状, 人称驼峰式命名.
给类名命名时, 必须保证准确、简洁且容易理解.
尽量使用完整单词, 避免使用缩写词 (除了大家公认的):

- 选择有意义的名字, 能快速地传达该类的用途.
- 参照 Java 驼峰命名法, 类名的首字母必须采用大写的形式, 如果类名为多词组合而成的话, 那么每个词的首字母必须采用大写.
  如: \`StudentAnswer.java\`.
- 当要区别接口类和实现类的时候, 可以在类的后面加上 \`Impl\`.
- 推荐实体类没有后缀名.
- \`public class\` 应与 \`.java\` 文件同名.

应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类), 每一层的类的名称尽量带上该层后缀.

- Dao 层
  - 接口类: 采用 JavaBean+Interface+Dao 的形式来定义,即, 实体对象+Interface+Dao
  - 实现类: 采用 JavaBean+Interface+Impl+Dao 的形式来定义,即, 实体对象+Interface+Impl+Dao
- Service 层
  - 接口类: 采用 Xxx+Interface+Service 的形式来定义,即, 模块+Interface+Service
  - 实现类: 采用 Xxx+Interface+Impl+Service 的形式来定义,即, 模块+Interface+Impl+Service
- Web 层 (action 类)
  - 实现类: 采用县 Xxx+Operator+Action 的形式来定义,即, 模块+操作+Action

## Variable [#variable]

- 选择有意义的名字, 能快速地传达该变量的用途.
- 参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).

### Normal [#normal]

- 变量命名采用基本结构为 typeVariableName, 使用 3 字符前缀来表示数据类型.
  - 做数组用时, 再加前缀-a,如字符串数组: astr,
  - 自定义类型的变量可以采用本身的名称, 把首字母改为小写.
  - 采用名称要能代表在方法中的意义. 如果员工列表: employeeList

| 原词          | 缩写 |
| :------------ | :--- |
| byte          | byt  |
| char          | chr  |
| float         | flt  |
| boolean       | bln  |
| Integer/int   | int  |
| short         | sht  |
| Long/long     | lng  |
| Double/double | dbl  |
| string        | str  |

- 在一段函数中不使用同一个变量表示前后意义不同的两个数值.
- 除非是在循环中, 否则一般不推荐使用单个字母作为变量名, i、j、k 等只作为小型循环的循环索引变量.
- 避免用 Flag 来命名状态变量.
- 用 Is 来命名逻辑变量, 如: blnFileIsFound.
  通过这种给布尔变量肯定形式的命名方式, 使得其它开发人员能够更为清楚的理解布尔变量所代表的意义.
- 如果需要对变量名进行缩写时, 一定要注意整个代码中缩写规则的一致性.
  例如, 如果在代码的某些区域中使用 intCnt, 而在另一些区域中又使用 intCount, 就会给代码增加不必要的复杂性.
  建议变量名中尽量不要出现缩写.

### Static [#static]

- 选择有意义的名字, 能快速地传达该变量的用途.
- 参照 Java 驼峰命名法, 采用全部大写的形式来书写, 对于采用多词合成的变量采用\`-\`来连接各单词.
  如: \`USER_LIST\`

## Method [#method]

- 选择有意义的名字, 能快速地传达该方法的用途.
- 参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).

- 方法表示一种行为, 它代表一种动作, 最好是一个动词或者动词词组或者第一个单词为一个动词.
- 属性方法: 以 get/set 开头, 其后跟字段名称, 字段名称首字母大写. 如: getUserName()
- 数据层方法: 只能以 insert (插入), delete (删除), update (更新), select (查找), count (统计)开头.
  他层方法避免以这个 5 个单词开头, 以免造成误解.
- 服务层方法, 根据方法的行为命名, 只描述方法的意义, 而不采用方法的目的命名.
  比如系统的添加新用户, 用户可以前台注册, 也可以管理员后台添加, 方法会被重用, 所以最好不要用使用 register, 采用 add 会更好写.
  避免使用与 web 层相关的方法.
- Web 层方法最好是贴近 web 的语言, 如 register, login, logout 等方法.
`:null}var a=e=>[{content:`由于 Java 面向对象编程的特性, 在命名时应尽量选择名词`},{content:`驼峰命名法 (Camel-Case)`},{content:`当变量名或函式名是由一个或多个单字连结在一起, 而构成的唯一识别字时, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`},{content:`Package`,id:`package`},{content:`推荐使用公司或机构的顶级域名为包名的前缀, 目的是保证各公司/机构内所使用的包名的唯一性.
包名全部为小写字母, 且具有实际的区分意义:`},{content:`选择有意义的名字, 能快速地传达该类的用途.`},{content:`所有包的命名必须采用小写英文字母.`},{content:`应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类)`},{content:`包名的前几个为固定名称, 如果是网站的话, 采用网站的域名的反写, 如果域名还没有确定的话, 采用公司固定的几个名称.
如: net.vschool.`},{content:`在包名的接下来一个单词为模块的名称. 如: 用户模块, 包名为 net.vschool.user`},{content:`关于模块的访问操作, 采用分层形式,一般分为:`},{content:`Dao 层操作: 一般定义在 net.vschool.xxx.dao 中, 其中 xxx 为模块名称.
Service 层操作: 一般定义在 net.vschool.xxx.service 中.
web 层操作: 一般定义在 net.vschool.xxx.action 中.`},{content:`Class`,id:`class`},{content:`类名必须使用名词, 如果一个类名内含多个单词, 那么各个单词第一个字母大写, 后续字母小写, 起伏呈驼峰状, 人称驼峰式命名.
给类名命名时, 必须保证准确、简洁且容易理解.
尽量使用完整单词, 避免使用缩写词 (除了大家公认的):`},{content:`选择有意义的名字, 能快速地传达该类的用途.`},{content:"参照 Java 驼峰命名法, 类名的首字母必须采用大写的形式, 如果类名为多词组合而成的话, 那么每个词的首字母必须采用大写.\n如: `StudentAnswer.java`."},{content:"当要区别接口类和实现类的时候, 可以在类的后面加上 `Impl`."},{content:`推荐实体类没有后缀名.`},{content:"`public class` 应与 `.java` 文件同名."},{content:`应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类), 每一层的类的名称尽量带上该层后缀.`},{content:`Dao 层`},{content:`接口类: 采用 JavaBean+Interface+Dao 的形式来定义,即, 实体对象+Interface+Dao`},{content:`实现类: 采用 JavaBean+Interface+Impl+Dao 的形式来定义,即, 实体对象+Interface+Impl+Dao`},{content:`Service 层`},{content:`接口类: 采用 Xxx+Interface+Service 的形式来定义,即, 模块+Interface+Service`},{content:`实现类: 采用 Xxx+Interface+Impl+Service 的形式来定义,即, 模块+Interface+Impl+Service`},{content:`Web 层 (action 类)`},{content:`实现类: 采用县 Xxx+Operator+Action 的形式来定义,即, 模块+操作+Action`},{content:`Variable`,id:`variable`},{content:`选择有意义的名字, 能快速地传达该变量的用途.`},{content:`参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`},{content:`Normal`,id:`normal`},{content:`变量命名采用基本结构为 typeVariableName, 使用 3 字符前缀来表示数据类型.`},{content:`做数组用时, 再加前缀-a,如字符串数组: astr,`},{content:`自定义类型的变量可以采用本身的名称, 把首字母改为小写.`},{content:`采用名称要能代表在方法中的意义. 如果员工列表: employeeList`},{content:`| 原词   | 缩写  |
| ---- | --- |
| byte | byt |`,table:`table-0`},{content:`| 原词   | 缩写  |
| ---- | --- |
| char | chr |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| float | flt |`,table:`table-0`},{content:`| 原词      | 缩写  |
| ------- | --- |
| boolean | bln |`,table:`table-0`},{content:`| 原词          | 缩写  |
| ----------- | --- |
| Integer/int | int |`,table:`table-0`},{content:`| 原词    | 缩写  |
| ----- | --- |
| short | sht |`,table:`table-0`},{content:`| 原词        | 缩写  |
| --------- | --- |
| Long/long | lng |`,table:`table-0`},{content:`| 原词            | 缩写  |
| ------------- | --- |
| Double/double | dbl |`,table:`table-0`},{content:`| 原词     | 缩写  |
| ------ | --- |
| string | str |`,table:`table-0`},{content:`在一段函数中不使用同一个变量表示前后意义不同的两个数值.`},{content:`除非是在循环中, 否则一般不推荐使用单个字母作为变量名, i、j、k 等只作为小型循环的循环索引变量.`},{content:`避免用 Flag 来命名状态变量.`},{content:`用 Is 来命名逻辑变量, 如: blnFileIsFound.
通过这种给布尔变量肯定形式的命名方式, 使得其它开发人员能够更为清楚的理解布尔变量所代表的意义.`},{content:`如果需要对变量名进行缩写时, 一定要注意整个代码中缩写规则的一致性.
例如, 如果在代码的某些区域中使用 intCnt, 而在另一些区域中又使用 intCount, 就会给代码增加不必要的复杂性.
建议变量名中尽量不要出现缩写.`},{content:`Static`,id:`static`},{content:`选择有意义的名字, 能快速地传达该变量的用途.`},{content:"参照 Java 驼峰命名法, 采用全部大写的形式来书写, 对于采用多词合成的变量采用`-`来连接各单词.\n如: `USER_LIST`"},{content:`Method`,id:`method`},{content:`选择有意义的名字, 能快速地传达该方法的用途.`},{content:`参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`},{content:`方法表示一种行为, 它代表一种动作, 最好是一个动词或者动词词组或者第一个单词为一个动词.`},{content:`属性方法: 以 get/set 开头, 其后跟字段名称, 字段名称首字母大写. 如: getUserName()`},{content:`数据层方法: 只能以 insert (插入), delete (删除), update (更新), select (查找), count (统计)开头.
他层方法避免以这个 5 个单词开头, 以免造成误解.`},{content:`服务层方法, 根据方法的行为命名, 只描述方法的意义, 而不采用方法的目的命名.
比如系统的添加新用户, 用户可以前台注册, 也可以管理员后台添加, 方法会被重用, 所以最好不要用使用 register, 采用 add 会更好写.
避免使用与 web 层相关的方法.`},{content:`Web 层方法最好是贴近 web 的语言, 如 register, login, logout 等方法.`}],o=e=>[{depth:2,url:`#package`,title:n.jsx(n.Fragment,{children:`Package`})},{depth:2,url:`#class`,title:n.jsx(n.Fragment,{children:`Class`})},{depth:2,url:`#variable`,title:n.jsx(n.Fragment,{children:`Variable`})},{depth:3,url:`#normal`,title:n.jsx(n.Fragment,{children:`Normal`})},{depth:3,url:`#static`,title:n.jsx(n.Fragment,{children:`Static`})},{depth:2,url:`#method`,title:n.jsx(n.Fragment,{children:`Method`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`由于 Java 面向对象编程的特性, 在命名时应尽量选择名词`}),`
`,n.jsxs(t.li,{children:[`驼峰命名法 (Camel-Case)`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当变量名或函式名是由一个或多个单字连结在一起, 而构成的唯一识别字时, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`package`,children:`Package`}),`
`,n.jsx(t.p,{children:`推荐使用公司或机构的顶级域名为包名的前缀, 目的是保证各公司/机构内所使用的包名的唯一性.
包名全部为小写字母, 且具有实际的区分意义:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`选择有意义的名字, 能快速地传达该类的用途.`}),`
`,n.jsx(t.li,{children:`所有包的命名必须采用小写英文字母.`}),`
`]}),`
`,n.jsx(t.p,{children:`应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类)`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`包名的前几个为固定名称, 如果是网站的话, 采用网站的域名的反写, 如果域名还没有确定的话, 采用公司固定的几个名称.
如: net.vschool.`}),`
`,n.jsx(t.li,{children:`在包名的接下来一个单词为模块的名称. 如: 用户模块, 包名为 net.vschool.user`}),`
`,n.jsx(t.li,{children:`关于模块的访问操作, 采用分层形式,一般分为:`}),`
`]}),`
`,n.jsx(t.p,{children:`Dao 层操作: 一般定义在 net.vschool.xxx.dao 中, 其中 xxx 为模块名称.
Service 层操作: 一般定义在 net.vschool.xxx.service 中.
web 层操作: 一般定义在 net.vschool.xxx.action 中.`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">net</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">vschool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">user</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">net</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">vschool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">user</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dao</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">net</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">vschool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">user</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">action</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">net</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">vschool</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">user</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`class`,children:`Class`}),`
`,n.jsx(t.p,{children:`类名必须使用名词, 如果一个类名内含多个单词, 那么各个单词第一个字母大写, 后续字母小写, 起伏呈驼峰状, 人称驼峰式命名.
给类名命名时, 必须保证准确、简洁且容易理解.
尽量使用完整单词, 避免使用缩写词 (除了大家公认的):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`选择有意义的名字, 能快速地传达该类的用途.`}),`
`,n.jsxs(t.li,{children:[`参照 Java 驼峰命名法, 类名的首字母必须采用大写的形式, 如果类名为多词组合而成的话, 那么每个词的首字母必须采用大写.
如: `,n.jsx(t.code,{children:`StudentAnswer.java`}),`.`]}),`
`,n.jsxs(t.li,{children:[`当要区别接口类和实现类的时候, 可以在类的后面加上 `,n.jsx(t.code,{children:`Impl`}),`.`]}),`
`,n.jsx(t.li,{children:`推荐实体类没有后缀名.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`public class`}),` 应与 `,n.jsx(t.code,{children:`.java`}),` 文件同名.`]}),`
`]}),`
`,n.jsx(t.p,{children:`应用系统中经常应用分层, Dao 层 (数据库访问)、Service 层 (业务处理)、Web 层 (页面控制 action 类), 每一层的类的名称尽量带上该层后缀.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Dao 层`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`接口类: 采用 JavaBean+Interface+Dao 的形式来定义,即, 实体对象+Interface+Dao`}),`
`,n.jsx(t.li,{children:`实现类: 采用 JavaBean+Interface+Impl+Dao 的形式来定义,即, 实体对象+Interface+Impl+Dao`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Service 层`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`接口类: 采用 Xxx+Interface+Service 的形式来定义,即, 模块+Interface+Service`}),`
`,n.jsx(t.li,{children:`实现类: 采用 Xxx+Interface+Impl+Service 的形式来定义,即, 模块+Interface+Impl+Service`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Web 层 (action 类)`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实现类: 采用县 Xxx+Operator+Action 的形式来定义,即, 模块+操作+Action`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`variable`,children:`Variable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`选择有意义的名字, 能快速地传达该变量的用途.`}),`
`,n.jsx(t.li,{children:`参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`}),`
`]}),`
`,n.jsx(t.h3,{id:`normal`,children:`Normal`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`变量命名采用基本结构为 typeVariableName, 使用 3 字符前缀来表示数据类型.`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`做数组用时, 再加前缀-a,如字符串数组: astr,`}),`
`,n.jsx(t.li,{children:`自定义类型的变量可以采用本身的名称, 把首字母改为小写.`}),`
`,n.jsx(t.li,{children:`采用名称要能代表在方法中的意义. 如果员工列表: employeeList`}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`原词`}),n.jsx(t.th,{style:{textAlign:`left`},children:`缩写`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`byte`}),n.jsx(t.td,{style:{textAlign:`left`},children:`byt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`char`}),n.jsx(t.td,{style:{textAlign:`left`},children:`chr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`float`}),n.jsx(t.td,{style:{textAlign:`left`},children:`flt`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`boolean`}),n.jsx(t.td,{style:{textAlign:`left`},children:`bln`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Integer/int`}),n.jsx(t.td,{style:{textAlign:`left`},children:`int`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`short`}),n.jsx(t.td,{style:{textAlign:`left`},children:`sht`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Long/long`}),n.jsx(t.td,{style:{textAlign:`left`},children:`lng`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`Double/double`}),n.jsx(t.td,{style:{textAlign:`left`},children:`dbl`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`string`}),n.jsx(t.td,{style:{textAlign:`left`},children:`str`})]})]})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在一段函数中不使用同一个变量表示前后意义不同的两个数值.`}),`
`,n.jsx(t.li,{children:`除非是在循环中, 否则一般不推荐使用单个字母作为变量名, i、j、k 等只作为小型循环的循环索引变量.`}),`
`,n.jsx(t.li,{children:`避免用 Flag 来命名状态变量.`}),`
`,n.jsx(t.li,{children:`用 Is 来命名逻辑变量, 如: blnFileIsFound.
通过这种给布尔变量肯定形式的命名方式, 使得其它开发人员能够更为清楚的理解布尔变量所代表的意义.`}),`
`,n.jsx(t.li,{children:`如果需要对变量名进行缩写时, 一定要注意整个代码中缩写规则的一致性.
例如, 如果在代码的某些区域中使用 intCnt, 而在另一些区域中又使用 intCount, 就会给代码增加不必要的复杂性.
建议变量名中尽量不要出现缩写.`}),`
`]}),`
`,n.jsx(t.h3,{id:`static`,children:`Static`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`选择有意义的名字, 能快速地传达该变量的用途.`}),`
`,n.jsxs(t.li,{children:[`参照 Java 驼峰命名法, 采用全部大写的形式来书写, 对于采用多词合成的变量采用`,n.jsx(t.code,{children:`-`}),`来连接各单词.
如: `,n.jsx(t.code,{children:`USER_LIST`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`method`,children:`Method`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`选择有意义的名字, 能快速地传达该方法的用途.`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`参照 Java 驼峰命名法, 首字母以小写开头, 每个单词首字母大写 (第一个单词除外).`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`方法表示一种行为, 它代表一种动作, 最好是一个动词或者动词词组或者第一个单词为一个动词.`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`属性方法: 以 get/set 开头, 其后跟字段名称, 字段名称首字母大写. 如: getUserName()`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`数据层方法: 只能以 insert (插入), delete (删除), update (更新), select (查找), count (统计)开头.
他层方法避免以这个 5 个单词开头, 以免造成误解.`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`服务层方法, 根据方法的行为命名, 只描述方法的意义, 而不采用方法的目的命名.
比如系统的添加新用户, 用户可以前台注册, 也可以管理员后台添加, 方法会被重用, 所以最好不要用使用 register, 采用 add 会更好写.
避免使用与 web 层相关的方法.`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`Web 层方法最好是贴近 web 的语言, 如 register, login, logout 等方法.`}),`
`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};