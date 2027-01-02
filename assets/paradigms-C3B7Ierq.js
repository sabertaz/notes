import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/programming-paradigms-DFtOvtcK.jpg`,i={title:`Paradigms`,tags:[`Programming`,`DevOps`,`Design Pattern`,`Paradigm`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`## Programming [#programming]

Each programming language realizes one or more paradigms.
Each paradigm is defined by a set of programming concepts.
每个范式都约束了某种编写代码的方式:

- 结构化编程是对程序控制权的直接转移的限制.
- 面向对象编程是对程序控制权的间接转移的限制.
- 函数式编程是对程序中赋值操作的限制.

## Taxonomy [#taxonomy]

![Taxonomy of Programming Paradigms](<`,r.src??r,`> "Taxonomy of Programming Paradigms")

Nondeterminism is important for real-world interaction.
Named state is important for modularity.

### Observable Nondeterminism [#observable-nondeterminism]

During the execution, this choice is made by
a part of the run-time system called the scheduler.
The nondeterminism is observable
if a user can see **different results** from executions
that start at the **same internal configuration**.

- concurrency or race condition (timing effects)
- shared-state concurrency or message-passing concurrency
- concurrent programming language e.g. Java

### Named State [#named-state]

State is the ability to remember information (a sequence of values in time).
Distinguish three axes of expressiveness, depending on whether the state is:

- Unnamed or named.
- Deterministic or nondeterministic.
- Sequential or concurrent.
- Named, nondeterministic and concurrent paradigm
  as the most expressiveness of state.
- Named state for updatable memory (mutable state) and modularity.

The least expressive combination is functional programming
(threaded state: unnamed, deterministic, sequential).
Adding concurrency gives declarative concurrent programming
(synchronous cells: unnamed, deterministic, concurrent).
Adding nondeterministic choice gives concurrent logic programming
(stream mergers: unnamed, nondeterministic, concurrent).
Adding ports or cells, gives message passing or shared state
(named, nondeterministic, concurrent).

## Object-Oriented Programming [#object-oriented-programming]

- 封装: 模块化代码, 信息隐蔽.
- 继承: 父类和子类共享数据和方法, 高代码重用率和可维护性.
- 多态.

## Functional Programming [#functional-programming]

Based on the concept of first-class function or closure,
which makes it equivalent to the λ-calculus which is \`Turing complete\`.

## Framework [#framework]

- full-featured frameworks vs composing micro-libs
- JSX vs templates

Evan You on Vue.js: **Seeking the Balance in Framework Design**
on [JSConf.Asia 2019](https://www.youtube.com/watch?v=ANtSWq-zI0s):

- \`Functional Logic\` vs \`Imperative Logic\`.
- \`Declarative UI\` vs \`Imperative UI\`.
- \`Immutable Data\` vs \`Mutable Data\`.
- \`Referential Equality Testing\` vs \`Change Tracking\`.
- \`Runtime\` vs \`Compilation\`.

> 打破框架的范式之争, 其实是改变思路. 从思考不同范式之间的竞争关系, 转变成思考多个范式之间的协同关系.
> UseRef in React, Composition in Vue

### Third-party Libraries [#third-party-libraries]

- Look for Libraries that Have Accessibility Built in.
- Limit the Number of Third-party Libraries Use.
- Wrap Third-party Dependencies:

\`\`\`tsx
import { DatePicker as LibraryXDatePicker } from 'LibraryX'

function DatePicker(props) {
  return <LibraryXDatePicker {...props} />
}

export default DatePicker
\`\`\`

:::tip[Frameworks]

- 初始渲染: Virtual DOM > 脏检查 >= 依赖收集.
- 小量数据更新: 依赖收集 >> Virtual DOM + 优化 > 脏检查（无法优化） > Virtual DOM 无优化.
- 大量数据更新: 脏检查 + 优化 >= 依赖收集 + 优化 > Virtual DOM（无法/无需优化）>> MVVM 无优化.
- Angular: 脏检查, React: Virtual DOM, Vue: Watch.

:::

## MVC [#mvc]

组件三要素: 状态、外观、行为:

- 模型类: 存储状态 (state getter/setter).
- 视图类: 显示状态对应外观, 一个模型可以有多个视图 (模型的不同部分/形式).
- 控制器类: 处理用户输入事件 (点击鼠标、敲击键盘), 改变模型类/视图类状态, 调用模型类/视图类中方法.

在 MVC 中, 视图位于我们架构的顶部, 其背后是控制器.
模型在控制器后面, 而因此我们的视图了解得到我们的控制器, 而控制器了解得到模型.
这里, 我们的视图有对模型的直接访问.
然而将整个模型完全暴露给视图可能会有安全和性能损失,
这取决于我们应用程序的复杂性.
MVVM 则尝试去避免这些问题.

在 MVP 中, 控制器的角色被代理器所取代, 代理器和视图处于同样的地位,
视图和模型的事件都被它侦听着并且接受它的调解.
不同于 MVVM, 没有一个将视图绑定到视图模型的机制, 因此我们转而依赖于每一个视图都实现一个允许代理器同视图去交互的接口.

MVVM 进一步允许我们创建一个模型的特定视图子集, 包含了状态和逻辑信息,
避免了将模型完全暴露给视图的必要.
不同于 MVP 的代理器, 视图模型并不需要去引用一个视图.
视图可以绑定到视图模型的属性上面, 视图模型则去将包含在模型中的数据暴露给视图.
像我们所提到过的, 对视图的抽象意味着其背后的代码需要较少的逻辑.

### Controller [#controller]

- 处理请求的参数.
- 渲染和重定向.
- 选择 Model 和 Service.
- 处理 Session 和 Cookies.

## MVVM [#mvvm]

- \`View\` and \`ViewModel\` communicate using data-bindings and events.
- \`ViewModel\` can expose \`Model\` attributes for data-binding.
- \`ViewModel\` can contain interfaces
  for fetching and manipulating properties exposed in \`View\`.

## AOP [#aop]

AOP (Aspect Oriented Programming)
把通用逻辑抽离出来,
通过切面的方式添加到某个地方,
可以复用和动态增删切面逻辑:

- Chain of responsibility pattern.
- Decorator pattern.
- Proxy pattern.

Nest.js:
Middleware, Guard, Interceptor, Pipe, ExceptionFilter 通过 AOP 思想,
灵活地作用在某个路由或者全部路由.

Middleware 在最外层, 到达某个路由之后,
先调用 Guard, Guard 用于判断路由有没有权限访问,
再调用 Interceptor, 对 Controller 前后扩展一些逻辑,
在到达目标 Controller 之前, 会调用 Pipe 来对参数做验证和转换.
所有的 HttpException 的异常都会被 ExceptionFilter 处理, 返回不同的响应.

Nest.js 通过 AOP 的架构方式, 实现了松耦合, 易于维护与扩展的架构.

## jQuery [#jquery]

- Adapter pattern:
  adapted \`$.css()\` API.
- Facade pattern:
  simple \`$.get()\`/\`$.post()\` API over complicated \`$.ajax()\` API.
- Pub-Sub pattern:
  - \`$.on()\`/\`$.off()\`/\`$.trigger()\` event system.
  - AJAX callback.
- Iterator pattern:
  iterable \`$.each()\` API.
- Proxy pattern:
  \`$.proxy()\` context binding.
- Builder pattern:
  \`$.text()\`/\`$.appendTo()\` DOM builder.
- Dependency injection pattern:
  custom plugin system.

## References [#references]

- Even You presentation on [JSConf Asia 2019](https://www.youtube.com/watch?v=ANtSWq-zI0s).
- Framework paradigms [guide](https://mp.weixin.qq.com/s/mZ7KuFjyCWNCAq7HnXg96A).
`]}):null}var o=e=>[{content:`Programming`,id:`programming`},{content:`Each programming language realizes one or more paradigms.
Each paradigm is defined by a set of programming concepts.
每个范式都约束了某种编写代码的方式:`},{content:`结构化编程是对程序控制权的直接转移的限制.`},{content:`面向对象编程是对程序控制权的间接转移的限制.`},{content:`函数式编程是对程序中赋值操作的限制.`},{content:`Taxonomy`,id:`taxonomy`},{content:`Nondeterminism is important for real-world interaction.
Named state is important for modularity.`},{content:`Observable Nondeterminism`,id:`observable-nondeterminism`},{content:`During the execution, this choice is made by
a part of the run-time system called the scheduler.
The nondeterminism is observable
if a user can see **different results** from executions
that start at the **same internal configuration**.`},{content:`concurrency or race condition (timing effects)`},{content:`shared-state concurrency or message-passing concurrency`},{content:`concurrent programming language e.g. Java`},{content:`Named State`,id:`named-state`},{content:`State is the ability to remember information (a sequence of values in time).
Distinguish three axes of expressiveness, depending on whether the state is:`},{content:`Unnamed or named.`},{content:`Deterministic or nondeterministic.`},{content:`Sequential or concurrent.`},{content:`Named, nondeterministic and concurrent paradigm
as the most expressiveness of state.`},{content:`Named state for updatable memory (mutable state) and modularity.`},{content:`The least expressive combination is functional programming
(threaded state: unnamed, deterministic, sequential).
Adding concurrency gives declarative concurrent programming
(synchronous cells: unnamed, deterministic, concurrent).
Adding nondeterministic choice gives concurrent logic programming
(stream mergers: unnamed, nondeterministic, concurrent).
Adding ports or cells, gives message passing or shared state
(named, nondeterministic, concurrent).`},{content:`Object-Oriented Programming`,id:`object-oriented-programming`},{content:`封装: 模块化代码, 信息隐蔽.`},{content:`继承: 父类和子类共享数据和方法, 高代码重用率和可维护性.`},{content:`多态.`},{content:`Functional Programming`,id:`functional-programming`},{content:"Based on the concept of first-class function or closure,\nwhich makes it equivalent to the λ-calculus which is `Turing complete`."},{content:`Framework`,id:`framework`},{content:`full-featured frameworks vs composing micro-libs`},{content:`JSX vs templates`},{content:`Evan You on Vue.js: **Seeking the Balance in Framework Design**
on JSConf.Asia 2019:`},{content:"`Functional Logic` vs `Imperative Logic`."},{content:"`Declarative UI` vs `Imperative UI`."},{content:"`Immutable Data` vs `Mutable Data`."},{content:"`Referential Equality Testing` vs `Change Tracking`."},{content:"`Runtime` vs `Compilation`."},{content:`> 打破框架的范式之争, 其实是改变思路. 从思考不同范式之间的竞争关系, 转变成思考多个范式之间的协同关系.
> UseRef in React, Composition in Vue`},{content:`Third-party Libraries`,id:`third-party-libraries`},{content:`Look for Libraries that Have Accessibility Built in.`},{content:`Limit the Number of Third-party Libraries Use.`},{content:`Wrap Third-party Dependencies:`},{content:`初始渲染: Virtual DOM > 脏检查 >= 依赖收集.`},{content:`小量数据更新: 依赖收集 >> Virtual DOM + 优化 > 脏检查（无法优化） > Virtual DOM 无优化.`},{content:`大量数据更新: 脏检查 + 优化 >= 依赖收集 + 优化 > Virtual DOM（无法/无需优化）>> MVVM 无优化.`},{content:`Angular: 脏检查, React: Virtual DOM, Vue: Watch.`},{content:`MVC`,id:`mvc`},{content:`组件三要素: 状态、外观、行为:`},{content:`模型类: 存储状态 (state getter/setter).`},{content:`视图类: 显示状态对应外观, 一个模型可以有多个视图 (模型的不同部分/形式).`},{content:`控制器类: 处理用户输入事件 (点击鼠标、敲击键盘), 改变模型类/视图类状态, 调用模型类/视图类中方法.`},{content:`在 MVC 中, 视图位于我们架构的顶部, 其背后是控制器.
模型在控制器后面, 而因此我们的视图了解得到我们的控制器, 而控制器了解得到模型.
这里, 我们的视图有对模型的直接访问.
然而将整个模型完全暴露给视图可能会有安全和性能损失,
这取决于我们应用程序的复杂性.
MVVM 则尝试去避免这些问题.`},{content:`在 MVP 中, 控制器的角色被代理器所取代, 代理器和视图处于同样的地位,
视图和模型的事件都被它侦听着并且接受它的调解.
不同于 MVVM, 没有一个将视图绑定到视图模型的机制, 因此我们转而依赖于每一个视图都实现一个允许代理器同视图去交互的接口.`},{content:`MVVM 进一步允许我们创建一个模型的特定视图子集, 包含了状态和逻辑信息,
避免了将模型完全暴露给视图的必要.
不同于 MVP 的代理器, 视图模型并不需要去引用一个视图.
视图可以绑定到视图模型的属性上面, 视图模型则去将包含在模型中的数据暴露给视图.
像我们所提到过的, 对视图的抽象意味着其背后的代码需要较少的逻辑.`},{content:`Controller`,id:`controller`},{content:`处理请求的参数.`},{content:`渲染和重定向.`},{content:`选择 Model 和 Service.`},{content:`处理 Session 和 Cookies.`},{content:`MVVM`,id:`mvvm`},{content:"`View` and `ViewModel` communicate using data-bindings and events."},{content:"`ViewModel` can expose `Model` attributes for data-binding."},{content:"`ViewModel` can contain interfaces\nfor fetching and manipulating properties exposed in `View`."},{content:`AOP`,id:`aop`},{content:`AOP (Aspect Oriented Programming)
把通用逻辑抽离出来,
通过切面的方式添加到某个地方,
可以复用和动态增删切面逻辑:`},{content:`Chain of responsibility pattern.`},{content:`Decorator pattern.`},{content:`Proxy pattern.`},{content:`Nest.js:
Middleware, Guard, Interceptor, Pipe, ExceptionFilter 通过 AOP 思想,
灵活地作用在某个路由或者全部路由.`},{content:`Middleware 在最外层, 到达某个路由之后,
先调用 Guard, Guard 用于判断路由有没有权限访问,
再调用 Interceptor, 对 Controller 前后扩展一些逻辑,
在到达目标 Controller 之前, 会调用 Pipe 来对参数做验证和转换.
所有的 HttpException 的异常都会被 ExceptionFilter 处理, 返回不同的响应.`},{content:`Nest.js 通过 AOP 的架构方式, 实现了松耦合, 易于维护与扩展的架构.`},{content:`jQuery`,id:`jquery`},{content:"Adapter pattern:\nadapted `$.css()` API."},{content:"Facade pattern:\nsimple `$.get()`/`$.post()` API over complicated `$.ajax()` API."},{content:`Pub-Sub pattern:`},{content:"`$.on()`/`$.off()`/`$.trigger()` event system."},{content:`AJAX callback.`},{content:"Iterator pattern:\niterable `$.each()` API."},{content:"Proxy pattern:\n`$.proxy()` context binding."},{content:"Builder pattern:\n`$.text()`/`$.appendTo()` DOM builder."},{content:`Dependency injection pattern:
custom plugin system.`},{content:`References`,id:`references`},{content:`Even You presentation on JSConf Asia 2019.`},{content:`Framework paradigms guide.`}],s=e=>[{depth:2,url:`#programming`,title:n.jsx(n.Fragment,{children:`Programming`})},{depth:2,url:`#taxonomy`,title:n.jsx(n.Fragment,{children:`Taxonomy`})},{depth:3,url:`#observable-nondeterminism`,title:n.jsx(n.Fragment,{children:`Observable Nondeterminism`})},{depth:3,url:`#named-state`,title:n.jsx(n.Fragment,{children:`Named State`})},{depth:2,url:`#object-oriented-programming`,title:n.jsx(n.Fragment,{children:`Object-Oriented Programming`})},{depth:2,url:`#functional-programming`,title:n.jsx(n.Fragment,{children:`Functional Programming`})},{depth:2,url:`#framework`,title:n.jsx(n.Fragment,{children:`Framework`})},{depth:3,url:`#third-party-libraries`,title:n.jsx(n.Fragment,{children:`Third-party Libraries`})},{depth:2,url:`#mvc`,title:n.jsx(n.Fragment,{children:`MVC`})},{depth:3,url:`#controller`,title:n.jsx(n.Fragment,{children:`Controller`})},{depth:2,url:`#mvvm`,title:n.jsx(n.Fragment,{children:`MVVM`})},{depth:2,url:`#aop`,title:n.jsx(n.Fragment,{children:`AOP`})},{depth:2,url:`#jquery`,title:n.jsx(n.Fragment,{children:`jQuery`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`programming`,children:`Programming`}),`
`,n.jsx(t.p,{children:`Each programming language realizes one or more paradigms.
Each paradigm is defined by a set of programming concepts.
每个范式都约束了某种编写代码的方式:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`结构化编程是对程序控制权的直接转移的限制.`}),`
`,n.jsx(t.li,{children:`面向对象编程是对程序控制权的间接转移的限制.`}),`
`,n.jsx(t.li,{children:`函数式编程是对程序中赋值操作的限制.`}),`
`]}),`
`,n.jsx(t.h2,{id:`taxonomy`,children:`Taxonomy`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Taxonomy of Programming Paradigms`,src:r,title:`Taxonomy of Programming Paradigms`})}),`
`,n.jsx(t.p,{children:`Nondeterminism is important for real-world interaction.
Named state is important for modularity.`}),`
`,n.jsx(t.h3,{id:`observable-nondeterminism`,children:`Observable Nondeterminism`}),`
`,n.jsxs(t.p,{children:[`During the execution, this choice is made by
a part of the run-time system called the scheduler.
The nondeterminism is observable
if a user can see `,n.jsx(t.strong,{children:`different results`}),` from executions
that start at the `,n.jsx(t.strong,{children:`same internal configuration`}),`.`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`concurrency or race condition (timing effects)`}),`
`,n.jsx(t.li,{children:`shared-state concurrency or message-passing concurrency`}),`
`,n.jsx(t.li,{children:`concurrent programming language e.g. Java`}),`
`]}),`
`,n.jsx(t.h3,{id:`named-state`,children:`Named State`}),`
`,n.jsx(t.p,{children:`State is the ability to remember information (a sequence of values in time).
Distinguish three axes of expressiveness, depending on whether the state is:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Unnamed or named.`}),`
`,n.jsx(t.li,{children:`Deterministic or nondeterministic.`}),`
`,n.jsx(t.li,{children:`Sequential or concurrent.`}),`
`,n.jsx(t.li,{children:`Named, nondeterministic and concurrent paradigm
as the most expressiveness of state.`}),`
`,n.jsx(t.li,{children:`Named state for updatable memory (mutable state) and modularity.`}),`
`]}),`
`,n.jsx(t.p,{children:`The least expressive combination is functional programming
(threaded state: unnamed, deterministic, sequential).
Adding concurrency gives declarative concurrent programming
(synchronous cells: unnamed, deterministic, concurrent).
Adding nondeterministic choice gives concurrent logic programming
(stream mergers: unnamed, nondeterministic, concurrent).
Adding ports or cells, gives message passing or shared state
(named, nondeterministic, concurrent).`}),`
`,n.jsx(t.h2,{id:`object-oriented-programming`,children:`Object-Oriented Programming`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`封装: 模块化代码, 信息隐蔽.`}),`
`,n.jsx(t.li,{children:`继承: 父类和子类共享数据和方法, 高代码重用率和可维护性.`}),`
`,n.jsx(t.li,{children:`多态.`}),`
`]}),`
`,n.jsx(t.h2,{id:`functional-programming`,children:`Functional Programming`}),`
`,n.jsxs(t.p,{children:[`Based on the concept of first-class function or closure,
which makes it equivalent to the λ-calculus which is `,n.jsx(t.code,{children:`Turing complete`}),`.`]}),`
`,n.jsx(t.h2,{id:`framework`,children:`Framework`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`full-featured frameworks vs composing micro-libs`}),`
`,n.jsx(t.li,{children:`JSX vs templates`}),`
`]}),`
`,n.jsxs(t.p,{children:[`Evan You on Vue.js: `,n.jsx(t.strong,{children:`Seeking the Balance in Framework Design`}),`
on `,n.jsx(t.a,{href:`https://www.youtube.com/watch?v=ANtSWq-zI0s`,children:`JSConf.Asia 2019`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Functional Logic`}),` vs `,n.jsx(t.code,{children:`Imperative Logic`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Declarative UI`}),` vs `,n.jsx(t.code,{children:`Imperative UI`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Immutable Data`}),` vs `,n.jsx(t.code,{children:`Mutable Data`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Referential Equality Testing`}),` vs `,n.jsx(t.code,{children:`Change Tracking`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Runtime`}),` vs `,n.jsx(t.code,{children:`Compilation`}),`.`]}),`
`]}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`打破框架的范式之争, 其实是改变思路. 从思考不同范式之间的竞争关系, 转变成思考多个范式之间的协同关系.
UseRef in React, Composition in Vue`}),`
`]}),`
`,n.jsx(t.h3,{id:`third-party-libraries`,children:`Third-party Libraries`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Look for Libraries that Have Accessibility Built in.`}),`
`,n.jsx(t.li,{children:`Limit the Number of Third-party Libraries Use.`}),`
`,n.jsx(t.li,{children:`Wrap Third-party Dependencies:`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DatePicker </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">LibraryXDatePicker </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;LibraryX&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DatePicker</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">LibraryXDatePicker </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">props</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">/&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">default </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DatePicker</span></span>`}})})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`Frameworks`}),n.jsx(a,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`初始渲染: Virtual DOM > 脏检查 >= 依赖收集.`}),`
`,n.jsx(t.li,{children:`小量数据更新: 依赖收集 >> Virtual DOM + 优化 > 脏检查（无法优化） > Virtual DOM 无优化.`}),`
`,n.jsx(t.li,{children:`大量数据更新: 脏检查 + 优化 >= 依赖收集 + 优化 > Virtual DOM（无法/无需优化）>> MVVM 无优化.`}),`
`,n.jsx(t.li,{children:`Angular: 脏检查, React: Virtual DOM, Vue: Watch.`}),`
`]})})]}),`
`,n.jsx(t.h2,{id:`mvc`,children:`MVC`}),`
`,n.jsx(t.p,{children:`组件三要素: 状态、外观、行为:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`模型类: 存储状态 (state getter/setter).`}),`
`,n.jsx(t.li,{children:`视图类: 显示状态对应外观, 一个模型可以有多个视图 (模型的不同部分/形式).`}),`
`,n.jsx(t.li,{children:`控制器类: 处理用户输入事件 (点击鼠标、敲击键盘), 改变模型类/视图类状态, 调用模型类/视图类中方法.`}),`
`]}),`
`,n.jsx(t.p,{children:`在 MVC 中, 视图位于我们架构的顶部, 其背后是控制器.
模型在控制器后面, 而因此我们的视图了解得到我们的控制器, 而控制器了解得到模型.
这里, 我们的视图有对模型的直接访问.
然而将整个模型完全暴露给视图可能会有安全和性能损失,
这取决于我们应用程序的复杂性.
MVVM 则尝试去避免这些问题.`}),`
`,n.jsx(t.p,{children:`在 MVP 中, 控制器的角色被代理器所取代, 代理器和视图处于同样的地位,
视图和模型的事件都被它侦听着并且接受它的调解.
不同于 MVVM, 没有一个将视图绑定到视图模型的机制, 因此我们转而依赖于每一个视图都实现一个允许代理器同视图去交互的接口.`}),`
`,n.jsx(t.p,{children:`MVVM 进一步允许我们创建一个模型的特定视图子集, 包含了状态和逻辑信息,
避免了将模型完全暴露给视图的必要.
不同于 MVP 的代理器, 视图模型并不需要去引用一个视图.
视图可以绑定到视图模型的属性上面, 视图模型则去将包含在模型中的数据暴露给视图.
像我们所提到过的, 对视图的抽象意味着其背后的代码需要较少的逻辑.`}),`
`,n.jsx(t.h3,{id:`controller`,children:`Controller`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`处理请求的参数.`}),`
`,n.jsx(t.li,{children:`渲染和重定向.`}),`
`,n.jsx(t.li,{children:`选择 Model 和 Service.`}),`
`,n.jsx(t.li,{children:`处理 Session 和 Cookies.`}),`
`]}),`
`,n.jsx(t.h2,{id:`mvvm`,children:`MVVM`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`View`}),` and `,n.jsx(t.code,{children:`ViewModel`}),` communicate using data-bindings and events.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ViewModel`}),` can expose `,n.jsx(t.code,{children:`Model`}),` attributes for data-binding.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`ViewModel`}),` can contain interfaces
for fetching and manipulating properties exposed in `,n.jsx(t.code,{children:`View`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`aop`,children:`AOP`}),`
`,n.jsx(t.p,{children:`AOP (Aspect Oriented Programming)
把通用逻辑抽离出来,
通过切面的方式添加到某个地方,
可以复用和动态增删切面逻辑:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Chain of responsibility pattern.`}),`
`,n.jsx(t.li,{children:`Decorator pattern.`}),`
`,n.jsx(t.li,{children:`Proxy pattern.`}),`
`]}),`
`,n.jsx(t.p,{children:`Nest.js:
Middleware, Guard, Interceptor, Pipe, ExceptionFilter 通过 AOP 思想,
灵活地作用在某个路由或者全部路由.`}),`
`,n.jsx(t.p,{children:`Middleware 在最外层, 到达某个路由之后,
先调用 Guard, Guard 用于判断路由有没有权限访问,
再调用 Interceptor, 对 Controller 前后扩展一些逻辑,
在到达目标 Controller 之前, 会调用 Pipe 来对参数做验证和转换.
所有的 HttpException 的异常都会被 ExceptionFilter 处理, 返回不同的响应.`}),`
`,n.jsx(t.p,{children:`Nest.js 通过 AOP 的架构方式, 实现了松耦合, 易于维护与扩展的架构.`}),`
`,n.jsx(t.h2,{id:`jquery`,children:`jQuery`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Adapter pattern:
adapted `,n.jsx(t.code,{children:`$.css()`}),` API.`]}),`
`,n.jsxs(t.li,{children:[`Facade pattern:
simple `,n.jsx(t.code,{children:`$.get()`}),`/`,n.jsx(t.code,{children:`$.post()`}),` API over complicated `,n.jsx(t.code,{children:`$.ajax()`}),` API.`]}),`
`,n.jsxs(t.li,{children:[`Pub-Sub pattern:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$.on()`}),`/`,n.jsx(t.code,{children:`$.off()`}),`/`,n.jsx(t.code,{children:`$.trigger()`}),` event system.`]}),`
`,n.jsx(t.li,{children:`AJAX callback.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Iterator pattern:
iterable `,n.jsx(t.code,{children:`$.each()`}),` API.`]}),`
`,n.jsxs(t.li,{children:[`Proxy pattern:
`,n.jsx(t.code,{children:`$.proxy()`}),` context binding.`]}),`
`,n.jsxs(t.li,{children:[`Builder pattern:
`,n.jsx(t.code,{children:`$.text()`}),`/`,n.jsx(t.code,{children:`$.appendTo()`}),` DOM builder.`]}),`
`,n.jsx(t.li,{children:`Dependency injection pattern:
custom plugin system.`}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Even You presentation on `,n.jsx(t.a,{href:`https://www.youtube.com/watch?v=ANtSWq-zI0s`,children:`JSConf Asia 2019`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Framework paradigms `,n.jsx(t.a,{href:`https://mp.weixin.qq.com/s/mZ7KuFjyCWNCAq7HnXg96A`,children:`guide`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};