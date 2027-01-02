import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/design-patterns-CMjFoVAV.png`,i={title:`Patterns`,tags:[`Programming`,`DevOps`,`Design Pattern`]};function a(e){return t()?n.jsxs(n.Fragment,{children:[`:::tip[Design Patterns]

Software design is the art of managing dependencies and abstractions.

:::

- Minimizing dependencies.
- Introduce fitting abstractions.

![Common Design Patterns](<`,r.src??r,`> "Common Design Patterns")

## Creation [#creation]

- [Factory Method](./factory-method.md) (工厂方法): 通过将数据和事件接口化来构建若干个子类.
- [Abstract Factory](./abstract-factory.md) (抽象工厂): 建立若干族类的一个实例, 这个实例不需要具体类的细节信息 (抽象类).
- [Builder](./builder.md) (建造者): 将对象的构建方法和其表现形式分离开来, 总是构建相同类型的对象.
- [Prototype](./prototype.md) (原型): 一个完全初始化的实例, 用于拷贝或者克隆.
- [Singleton](./singleton.md) (单例): 一个类只有唯一的一个实例, 这个实例在整个程序中有一个全局的访问点.

## Structural [#structural]

- [Adapter](./adapter.md) (适配器模式): 将不同类的接口进行匹配与调整, 使得内部接口不兼容的类可以协同工作.
- [Bridge](./bridge.md) (桥接模式): 将对象的接口从其实现中分离出来, 这样对象的实现和接口可以独立的变化.
- [Composite](./composite.md) (组合模式):
  通过将简单可组合的对象组合起来, 构成一个完整的对象,
  这个对象的能力将会超过这些组成部分的能力的总和, 产生新的能力.
- [Decorator](./decorator.md) (装饰器): 动态给对象增加一些可替换的处理流程.
- [Facade](./facade.md) (外观模式): 一个类隐藏了内部子系统的复杂度, 只暴露出一些简单的接口.
- [Flyweight](./flyweight.md) (享元模式) 一个细粒度对象, 用于将包含在其它地方的信息 在不同对象之间高效地共享.
- [Proxy](./proxy.md) (代理模式): 一个充当占位符的对象用来代表一个真实的对象.

## Behavioral [#behavioral]

- [Chain of Responsibility](./chain-of-responsibility.md) (响应链): 一种将请求在一串对象中传递的方式, 寻找可以处理这个请求的对象.
- [Command](./command.md) (命令): 封装命令请求为一个对象, 从而使记录日志, 队列缓存请求, 未处理请求进行错误处理 这些功能称为可能.
- Interpreter (解释器): 将语言元素包含在一个应用中的一种方式, 用于匹配目标语言的语法.
- [Iterator](./iterator.md) (迭代器): 在不需要直到集合内部工作原理的情况下, 顺序访问一个集合里面的元素.
- [Mediator](./mediator.md) (中介者模式): 在类之间定义简化的通信方式, 用于避免类之间显式的持有彼此的引用.
- [Observer](./observer.md) (观察者模式): 用于将变化通知给多个类的方式, 可以保证类之间的一致性.
- [State](./state.md) (状态): 当对象状态改变时, 改变对象的行为.
- [Strategy](./strategy.md) (策略): 将算法封装到类中, 将选择和实现分离开来.
- [Template Method](./template-method.md) (模板方法): 在一个方法中为某个算法建立一层外壳, 将算法的具体步骤交付给子类去做.
- [Visitor](./visitor.md) (访问者): 为类增加新的操作而不改变类本身.

## Dependency [#dependency]

- [IoC and DI](./ioc-di.md) (控制反转与依赖注入模式):
  将组件间的依赖关系从程序内部提到外部来管理, 将组件的依赖通过外部以参数或其他形式注入.
- [Mixin](./mixin.md) (混入模式): 将多个对象的属性混入同一个对象, 达到继承/扩展/组合的效果.

## References [#references]

- JavaScript [patterns](https://www.patterns.dev)
- JavaScript design [patterns](http://www.dofactory.com/javascript/design-patterns)
- Refactoring design [patterns](https://refactoring.guru/design-patterns)
- Battle-tested [patterns](https://github.com/Totoro-jam/battle-tested-patterns):
  Code-level programming patterns extracted from production codebases
`]}):null}var o=e=>[{content:`Software design is the art of managing dependencies and abstractions.`},{content:`Minimizing dependencies.`},{content:`Introduce fitting abstractions.`},{content:`Creation`,id:`creation`},{content:`Factory Method (工厂方法): 通过将数据和事件接口化来构建若干个子类.`},{content:`Abstract Factory (抽象工厂): 建立若干族类的一个实例, 这个实例不需要具体类的细节信息 (抽象类).`},{content:`Builder (建造者): 将对象的构建方法和其表现形式分离开来, 总是构建相同类型的对象.`},{content:`Prototype (原型): 一个完全初始化的实例, 用于拷贝或者克隆.`},{content:`Singleton (单例): 一个类只有唯一的一个实例, 这个实例在整个程序中有一个全局的访问点.`},{content:`Structural`,id:`structural`},{content:`Adapter (适配器模式): 将不同类的接口进行匹配与调整, 使得内部接口不兼容的类可以协同工作.`},{content:`Bridge (桥接模式): 将对象的接口从其实现中分离出来, 这样对象的实现和接口可以独立的变化.`},{content:`Composite (组合模式):
通过将简单可组合的对象组合起来, 构成一个完整的对象,
这个对象的能力将会超过这些组成部分的能力的总和, 产生新的能力.`},{content:`Decorator (装饰器): 动态给对象增加一些可替换的处理流程.`},{content:`Facade (外观模式): 一个类隐藏了内部子系统的复杂度, 只暴露出一些简单的接口.`},{content:`Flyweight (享元模式) 一个细粒度对象, 用于将包含在其它地方的信息 在不同对象之间高效地共享.`},{content:`Proxy (代理模式): 一个充当占位符的对象用来代表一个真实的对象.`},{content:`Behavioral`,id:`behavioral`},{content:`Chain of Responsibility (响应链): 一种将请求在一串对象中传递的方式, 寻找可以处理这个请求的对象.`},{content:`Command (命令): 封装命令请求为一个对象, 从而使记录日志, 队列缓存请求, 未处理请求进行错误处理 这些功能称为可能.`},{content:`Interpreter (解释器): 将语言元素包含在一个应用中的一种方式, 用于匹配目标语言的语法.`},{content:`Iterator (迭代器): 在不需要直到集合内部工作原理的情况下, 顺序访问一个集合里面的元素.`},{content:`Mediator (中介者模式): 在类之间定义简化的通信方式, 用于避免类之间显式的持有彼此的引用.`},{content:`Observer (观察者模式): 用于将变化通知给多个类的方式, 可以保证类之间的一致性.`},{content:`State (状态): 当对象状态改变时, 改变对象的行为.`},{content:`Strategy (策略): 将算法封装到类中, 将选择和实现分离开来.`},{content:`Template Method (模板方法): 在一个方法中为某个算法建立一层外壳, 将算法的具体步骤交付给子类去做.`},{content:`Visitor (访问者): 为类增加新的操作而不改变类本身.`},{content:`Dependency`,id:`dependency`},{content:`IoC and DI (控制反转与依赖注入模式):
将组件间的依赖关系从程序内部提到外部来管理, 将组件的依赖通过外部以参数或其他形式注入.`},{content:`Mixin (混入模式): 将多个对象的属性混入同一个对象, 达到继承/扩展/组合的效果.`},{content:`References`,id:`references`},{content:`JavaScript patterns`},{content:`JavaScript design patterns`},{content:`Refactoring design patterns`},{content:`Battle-tested patterns:
Code-level programming patterns extracted from production codebases`}],s=e=>[{depth:2,url:`#creation`,title:n.jsx(n.Fragment,{children:`Creation`})},{depth:2,url:`#structural`,title:n.jsx(n.Fragment,{children:`Structural`})},{depth:2,url:`#behavioral`,title:n.jsx(n.Fragment,{children:`Behavioral`})},{depth:2,url:`#dependency`,title:n.jsx(n.Fragment,{children:`Dependency`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function c(e){let t={a:`a`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...e.components},{CalloutContainer:i,CalloutDescription:a,CalloutTitle:o}=t;return i||u(`CalloutContainer`,!0),a||u(`CalloutDescription`,!0),o||u(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(i,{type:`info`,children:[n.jsx(o,{children:`Design Patterns`}),n.jsx(a,{children:n.jsx(t.p,{children:`Software design is the art of managing dependencies and abstractions.`})})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Minimizing dependencies.`}),`
`,n.jsx(t.li,{children:`Introduce fitting abstractions.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Common Design Patterns`,src:r,title:`Common Design Patterns`})}),`
`,n.jsx(t.h2,{id:`creation`,children:`Creation`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/factory-method`,children:`Factory Method`}),` (工厂方法): 通过将数据和事件接口化来构建若干个子类.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/abstract-factory`,children:`Abstract Factory`}),` (抽象工厂): 建立若干族类的一个实例, 这个实例不需要具体类的细节信息 (抽象类).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/builder`,children:`Builder`}),` (建造者): 将对象的构建方法和其表现形式分离开来, 总是构建相同类型的对象.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/prototype`,children:`Prototype`}),` (原型): 一个完全初始化的实例, 用于拷贝或者克隆.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/singleton`,children:`Singleton`}),` (单例): 一个类只有唯一的一个实例, 这个实例在整个程序中有一个全局的访问点.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`structural`,children:`Structural`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/adapter`,children:`Adapter`}),` (适配器模式): 将不同类的接口进行匹配与调整, 使得内部接口不兼容的类可以协同工作.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/bridge`,children:`Bridge`}),` (桥接模式): 将对象的接口从其实现中分离出来, 这样对象的实现和接口可以独立的变化.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/composite`,children:`Composite`}),` (组合模式):
通过将简单可组合的对象组合起来, 构成一个完整的对象,
这个对象的能力将会超过这些组成部分的能力的总和, 产生新的能力.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/decorator`,children:`Decorator`}),` (装饰器): 动态给对象增加一些可替换的处理流程.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/facade`,children:`Facade`}),` (外观模式): 一个类隐藏了内部子系统的复杂度, 只暴露出一些简单的接口.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/flyweight`,children:`Flyweight`}),` (享元模式) 一个细粒度对象, 用于将包含在其它地方的信息 在不同对象之间高效地共享.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/proxy`,children:`Proxy`}),` (代理模式): 一个充当占位符的对象用来代表一个真实的对象.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`behavioral`,children:`Behavioral`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/chain-of-responsibility`,children:`Chain of Responsibility`}),` (响应链): 一种将请求在一串对象中传递的方式, 寻找可以处理这个请求的对象.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/command`,children:`Command`}),` (命令): 封装命令请求为一个对象, 从而使记录日志, 队列缓存请求, 未处理请求进行错误处理 这些功能称为可能.`]}),`
`,n.jsx(t.li,{children:`Interpreter (解释器): 将语言元素包含在一个应用中的一种方式, 用于匹配目标语言的语法.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/iterator`,children:`Iterator`}),` (迭代器): 在不需要直到集合内部工作原理的情况下, 顺序访问一个集合里面的元素.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/mediator`,children:`Mediator`}),` (中介者模式): 在类之间定义简化的通信方式, 用于避免类之间显式的持有彼此的引用.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/observer`,children:`Observer`}),` (观察者模式): 用于将变化通知给多个类的方式, 可以保证类之间的一致性.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/state`,children:`State`}),` (状态): 当对象状态改变时, 改变对象的行为.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/strategy`,children:`Strategy`}),` (策略): 将算法封装到类中, 将选择和实现分离开来.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/template-method`,children:`Template Method`}),` (模板方法): 在一个方法中为某个算法建立一层外壳, 将算法的具体步骤交付给子类去做.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/visitor`,children:`Visitor`}),` (访问者): 为类增加新的操作而不改变类本身.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`dependency`,children:`Dependency`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/ioc-di`,children:`IoC and DI`}),` (控制反转与依赖注入模式):
将组件间的依赖关系从程序内部提到外部来管理, 将组件的依赖通过外部以参数或其他形式注入.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`/programming/design/patterns/mixin`,children:`Mixin`}),` (混入模式): 将多个对象的属性混入同一个对象, 达到继承/扩展/组合的效果.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`JavaScript `,n.jsx(t.a,{href:`https://www.patterns.dev`,children:`patterns`})]}),`
`,n.jsxs(t.li,{children:[`JavaScript design `,n.jsx(t.a,{href:`http://www.dofactory.com/javascript/design-patterns`,children:`patterns`})]}),`
`,n.jsxs(t.li,{children:[`Refactoring design `,n.jsx(t.a,{href:`https://refactoring.guru/design-patterns`,children:`patterns`})]}),`
`,n.jsxs(t.li,{children:[`Battle-tested `,n.jsx(t.a,{href:`https://github.com/Totoro-jam/battle-tested-patterns`,children:`patterns`}),`:
Code-level programming patterns extracted from production codebases`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var d=new Date(1798796683e3);export{a as _markdown,l as default,i as frontmatter,d as lastModified,o as structuredData,s as toc};