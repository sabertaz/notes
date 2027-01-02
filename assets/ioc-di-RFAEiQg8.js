import{t}from"./jsx-runtime-Cc41bMZE.js";import{t as e}from"./server.browser-1vc4CRSt.js";var n=t(),r={title:`IoC and DI`,tags:[`Programming`,`Design`,`Design Pattern`,`Dependency Pattern`]};function i(t){return e()?`- IoC (Inversion of Control) 控制反转模式: 将组件间的依赖关系从程序内部提到外部来管理.
- DI (Dependency Injection) 依赖注入模式: 将组件的依赖通过外部以参数或其他形式注入.

A 依赖 B, 若在 A 中实例化 B,
则会形成 A 与 B 间的高度耦合,
使得 A 可测试性与可维护性变差.

将 A 对 B 的控制权抽离出来,
把控制权反转给第三方 (IoC Container),
实现控制反转 (IoC).

IoC Container 将 B 实例化后,
通过构造函数/接口方法/设置属性/工厂模式等方法注入 A 中,
实现依赖注入 (DI).

## Inversion of Control [#inversion-of-control]

\`\`\`ts
class Component {
  // 构造函数注入.
  constructor(dep) {
    this.dep = dep
  }

  // 接口方法注入.
  run(context, options = {}) {
    const dep1 = context.getDep1()
    const dep2 = context.getDep2()
    dep1.run()
    dep2.run()
  }

  // 设置属性注入.
  getDep(dep) {
    this.dep = dep
  }

  // 工厂模式注入.
  static createComponent(dep) {
    return new Component(dep)
  }

  action() {
    this.dep.run()
  }
}

// IoC.
const s1 = new Service('s1')
const s2 = Container.getService('s2')
const s3 = Context.getDep('s3')
const s4 = Context.getInstance()

// DI.
const c1 = new Component(s1)
c1.action() // s1 run.
c1.getDep(s2)
c1.action() // s2 run.
const c2 = Component.createComponent(s3)
c2.action() // s3 run.
c2.run(s4) // s4 run.
\`\`\`

## Depends on Abstraction [#depends-on-abstraction]

\`\`\`ts
interface Database {
  query: () => void
}

class DbMysql extends Database {
  public query() {
    console.log('Querying by MySQL')
  }
}

class Controller {
  private db: Database

  public constructor(db: Database) {
    this.db = db
  }

  public action() {
    this.db.query()
  }
}

const db = new DbMysql()
const c = new Controller(db)
c.action()
\`\`\`

## Injection Container [#injection-container]

\`\`\`tsx
import type { IProvider } from './providers'
import * as React from 'react'

class Injector {
  private static container = new Map<string, any>()

  static resolve<T>(Target: Type<T>): T {
    if (Injector.container.has(Target.name))
      return Injector.container.get(Target.name)

    const tokens = Reflect.getMetadata('design:types', Target) || []
    const injections = tokens.map((token: Type<any>): any =>
      Injector.resolve(token)
    )
    const instance = new Target(...injections)
    Injector.container.set(Target.name, instance)
    return instance
  }
}

export interface IProvider<T> {
  provide: () => T
}

@injectable()
export class NameProvider implements IProvider<string> {
  provide() {
    return 'World'
  }
}

export class Hello extends React.Component {
  private readonly nameProvider: IProvider<string>

  render() {
    return (
      <h1>
        Hello
        {this.nameProvider.provide()}
        !
      </h1>
    )
  }
}
\`\`\`
`:null}var a=t=>[{content:`IoC (Inversion of Control) 控制反转模式: 将组件间的依赖关系从程序内部提到外部来管理.`},{content:`DI (Dependency Injection) 依赖注入模式: 将组件的依赖通过外部以参数或其他形式注入.`},{content:`A 依赖 B, 若在 A 中实例化 B,
则会形成 A 与 B 间的高度耦合,
使得 A 可测试性与可维护性变差.`},{content:`将 A 对 B 的控制权抽离出来,
把控制权反转给第三方 (IoC Container),
实现控制反转 (IoC).`},{content:`IoC Container 将 B 实例化后,
通过构造函数/接口方法/设置属性/工厂模式等方法注入 A 中,
实现依赖注入 (DI).`},{content:`Inversion of Control`,id:`inversion-of-control`},{content:`Depends on Abstraction`,id:`depends-on-abstraction`},{content:`Injection Container`,id:`injection-container`}],o=t=>[{depth:2,url:`#inversion-of-control`,title:n.jsx(n.Fragment,{children:`Inversion of Control`})},{depth:2,url:`#depends-on-abstraction`,title:n.jsx(n.Fragment,{children:`Depends on Abstraction`})},{depth:2,url:`#injection-container`,title:n.jsx(n.Fragment,{children:`Injection Container`})}];function s(t){let e={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t.components};return n.jsxs(n.Fragment,{children:[n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:`IoC (Inversion of Control) 控制反转模式: 将组件间的依赖关系从程序内部提到外部来管理.`}),`
`,n.jsx(e.li,{children:`DI (Dependency Injection) 依赖注入模式: 将组件的依赖通过外部以参数或其他形式注入.`}),`
`]}),`
`,n.jsx(e.p,{children:`A 依赖 B, 若在 A 中实例化 B,
则会形成 A 与 B 间的高度耦合,
使得 A 可测试性与可维护性变差.`}),`
`,n.jsx(e.p,{children:`将 A 对 B 的控制权抽离出来,
把控制权反转给第三方 (IoC Container),
实现控制反转 (IoC).`}),`
`,n.jsx(e.p,{children:`IoC Container 将 B 实例化后,
通过构造函数/接口方法/设置属性/工厂模式等方法注入 A 中,
实现依赖注入 (DI).`}),`
`,n.jsx(e.h2,{id:`inversion-of-control`,children:`Inversion of Control`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Component </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 构造函数注入.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  constructor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dep </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 接口方法注入.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">options </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getDep1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getDep2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    dep1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    dep2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 设置属性注入.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  getDep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dep </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // 工厂模式注入.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createComponent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Component</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dep</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// IoC.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Service</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s1&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getService</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s2&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s3 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getDep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s3&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s4 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getInstance</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// DI.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Component</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// s1 run.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getDep</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// s2 run.</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Component</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">createComponent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// s3 run.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// s4 run.</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`depends-on-abstraction`,children:`Depends on Abstraction`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Database </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  query</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">void</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DbMysql </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Database </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">query</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    console</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Querying by MySQL&#x27;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Controller </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  private </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">db</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Database</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">constructor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">db</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Database</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">db </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">db</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">db</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">query</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">db </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DbMysql</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Controller</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">db</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">action</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>`}})})}),`
`,n.jsx(e.h2,{id:`injection-container`,children:`Injection Container`}),`
`,n.jsx(n.Fragment,{children:n.jsx(e.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" fill="currentColor" /></svg>`,children:n.jsx(e.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">type </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IProvider </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;./providers&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">* </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">as </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;react&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Injector </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  private static </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">container </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Map</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Target</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Injector</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">has</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Injector</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tokens </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Reflect</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getMetadata</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;design:types&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Target</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">injections </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tokens</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">map</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">token</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">any </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      Injector</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">resolve</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">token</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    )</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">instance </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Target</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">injections</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Injector</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">container</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">instance</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">instance</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IProvider</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  provide</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">T</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@injectable</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">NameProvider </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">implements </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IProvider</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  provide</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;World&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Hello </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">React</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">Component </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  private readonly </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nameProvider</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IProvider</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">string</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  render</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        Hello</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        {</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">nameProvider</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">provide</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        !</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      &lt;/</span><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">h1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    )</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(t={}){let{wrapper:e}=t.components||{};return e?n.jsx(e,{...t,children:n.jsx(s,{...t})}):s(t)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};