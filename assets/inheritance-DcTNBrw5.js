import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Inheritance`,tags:[`Language`,`Java`,`Inheritance`]};function i(e){return t()?`## 属性 [#属性]

- 可继承: 公有域
- 不可继承: 私有域、静态域、实例域初始化块
- 若要访问(修改)父类私有域, 必须使用调用公有的 super.get()方法得到父类私有域
- 初始化父类私有域: super(ParamList); 调用父类构造方法进行初始化

## 方法 [#方法]

- 可继承: 公有方法
- 不可继承: 私有方法、静态方法、构造器方法

### 覆盖 [#覆盖]

标签相同(不可降低父类方法可见性)

### 重载 [#重载]

标签不同, 属于新加方法

## \`super\` [#super]

不是隐式参数, 是提示编译器执行的特殊关键字

## 父类与子类的转换 [#父类与子类的转换]

\`Is-A\` 关系,
Subclass must be superclass,superclass may not be subclass.

- 可将子类引用赋值给父类变量(Upcasting)或替换父类作参数

\`\`\`java
Person p = new Student();  //p仍是父类变量
\`\`\`

> 注: 若父类变量和子类变量引用同一个子类对象实例时, 父类某些操作可能引起内存混乱
> 例如: 先调用父类构造器方法构造子类, 再调用子类扩展方法访问子类扩展私有域(根本未分配内存空间)

- 不可将父类引用赋值给子类变量

\`\`\`java
Student s = new Person();  //ERROR:e.g. s.getStuID();
\`\`\`

## Object [#object]

### Equals [#equals]

- 子类中覆盖(@override)父类 equals 方法: super.equals(superClassName other);
- 显式参数名: Object otherObject
- if (this == otherObject) return true;
- if (otherObject == null) return false;
- if (getClass != otherObject.getClass()) return false;
- ClassName other = (ClassName) otherObject;
- return field == other.field

### Hash Code [#hash-code]

- String 类 hashCode: \`ΣStringChar[i]^(n-i-1), (i:0~(n-1))\`.
- Object 对象 hashCode: 内部 ID(存储地址)
- 若重写 equals 方法, 也应重写 hashCode 方法, 使对象实例 hashCode 分布散列化
  - return 各域 hashCode 值加权和:31x+y rule
    - 引用类型、包装类: hashCode()
    - 数组: Arrays.deepHashCode()
  - return Objects.hash(field1,..,fieldN); //自动组合各域 hashCode
  - hash 值: return (key.hashCode() & 0x7fffffff) % M;

### ToString [#tostring]

- 设计 \`return getClass().getName() + "[" + field + "]";\`
- Object 类 toString 方法: 用于输出 ClassName 和 hashCode
- 数组直接继承 Object 类 toString 方法, 输出数组需调用 Arrays.(deep)toString();
- 自动调用: + 字符串连接符、println(obj)

## 访问控制符 [#访问控制符]

public>protected(包作用域+)>默认(包作用域)>private(类作用域)

最大限度: 不同包的非子类(所有类)、同一个包/不同包的子类、同一个包、同一个类

## abstract [#abstract]

### abstract 方法 [#abstract-方法]

语法形式: \`abstract + MethodName(ParamList);\`.

### abstract 类 [#abstract-类]

- 定义
  - 若一个类包含 abstract 方法, 则必须是 abstract 类
  - 一个 abstract 类可以不包含 abstract 方法
  - 一个 abstract 类可以包含具体数据和具体方法
- 构造器方法
  - 需要实现构造器方法
  - 构造器方法可以被非 abstract 子类调用
  - 不能使用 new 构造 abstract 类对象实例

## final [#final]

### final 局部变量 [#final-局部变量]

方法内的变量: 只读常量, 必须进行一次初始化

### final 实例域 [#final-实例域]

- 必须进行一次(类定义/构造器)初始化
- final 引用类型实例域的引用不可更改, 但所引用对象的状态(State)可被更改

### final 方法 [#final-方法]

可继承, 不可重写

### final 类 [#final-类]

- 不可继承
- 实例域可以不是 final 实例域, 方法自动成为 final 方法

## static [#static]

### static 实例域 [#static-实例域]

类域:

- 属于类整体, 保存在类的内存区域的公共存储单元(不可继承)
- 可通过类名/对象实例名访问该属性

### static 方法 [#static-方法]

- 类方法, 属于类整体(不可继承).
- 没有隐式参数(this/super).
- 只能处理该类中的 static 实例域/调用该类中的 static 方法.
- 既可通过类名调用该方法(推荐), 又可通过对象实例名调用 static 方法.

:::tip[工厂模式]

利用 static 方法可模拟构造器方法, 可自定义构造器名和返回对象类型.

:::

### static final 实例域 [#static-final-实例域]

- 默认初始化(数值型为 0, 布尔型为 false, 引用型为 null)
- 常结合 public 将变量设置为全局静态常量 e.g. e、PI

## 接口 [#接口]

\`interface\` 类型是引用类型, 不能创建实例, 只能被其他类实现:

\`\`\`java
 [修饰符(public)]interface 接口名 [extends 父接口名列表(多个接口)] {
//常量声明, 可为多个
[public] [static] [final] type constantName= Value;
//方法声明, 可为多个
[public] [abstract] returnType methodName( [paramList] );
}
\`\`\`

### Methods [#methods]

自动默认: public abstract 方法(声明时无需关键字)

### Implements [#implements]

在类中必须实现(override)接口中的所有方法

### 方法参数 [#方法参数]

- 设计此类方法时:
  - 可调用接口中公有静态常量/公有方法(interfaceVariableName.invokeMethod)
  - 可将接口参数传递给其他接口作参数的方法, 调用其他方法
- 实际调用方法时: 将实现了该接口的类作为参数传递给方法, 可提高方法的灵活性

例子: \`Comparable\` 接口和 \`sort\` 静态方法

### 接口变量 [#接口变量]

- 不可创建 interface 实例(即不可用 new 关键字)
- 可声明一个 interface 变量, 并使其引用实现了该接口的对象实例

\`\`\`java
//TimePrinter: 实现了ActionListener接口的类
ActionListener myListener = new TimePrinter();
\`\`\`
`:null}var a=e=>[{content:`属性`,id:`属性`},{content:`可继承: 公有域`},{content:`不可继承: 私有域、静态域、实例域初始化块`},{content:`若要访问(修改)父类私有域, 必须使用调用公有的 super.get()方法得到父类私有域`},{content:`初始化父类私有域: super(ParamList); 调用父类构造方法进行初始化`},{content:`方法`,id:`方法`},{content:`可继承: 公有方法`},{content:`不可继承: 私有方法、静态方法、构造器方法`},{content:`覆盖`,id:`覆盖`},{content:`标签相同(不可降低父类方法可见性)`},{content:`重载`,id:`重载`},{content:`标签不同, 属于新加方法`},{content:"`super`",id:`super`},{content:`不是隐式参数, 是提示编译器执行的特殊关键字`},{content:`父类与子类的转换`,id:`父类与子类的转换`},{content:"`Is-A` 关系,\nSubclass must be superclass,superclass may not be subclass."},{content:`可将子类引用赋值给父类变量(Upcasting)或替换父类作参数`},{content:`> 注: 若父类变量和子类变量引用同一个子类对象实例时, 父类某些操作可能引起内存混乱
> 例如: 先调用父类构造器方法构造子类, 再调用子类扩展方法访问子类扩展私有域(根本未分配内存空间)`},{content:`不可将父类引用赋值给子类变量`},{content:`Object`,id:`object`},{content:`Equals`,id:`equals`},{content:`子类中覆盖(@override)父类 equals 方法: super.equals(superClassName other);`},{content:`显式参数名: Object otherObject`},{content:`if (this == otherObject) return true;`},{content:`if (otherObject == null) return false;`},{content:`if (getClass != otherObject.getClass()) return false;`},{content:`ClassName other = (ClassName) otherObject;`},{content:`return field == other.field`},{content:`Hash Code`,id:`hash-code`},{content:"String 类 hashCode: `ΣStringChar[i]^(n-i-1), (i:0~(n-1))`."},{content:`Object 对象 hashCode: 内部 ID(存储地址)`},{content:`若重写 equals 方法, 也应重写 hashCode 方法, 使对象实例 hashCode 分布散列化`},{content:`return 各域 hashCode 值加权和:31x+y rule`},{content:`引用类型、包装类: hashCode()`},{content:`数组: Arrays.deepHashCode()`},{content:`return Objects.hash(field1,..,fieldN); //自动组合各域 hashCode`},{content:`hash 值: return (key.hashCode() & 0x7fffffff) % M;`},{content:`ToString`,id:`tostring`},{content:'设计 `return getClass().getName() + "[" + field + "]";`'},{content:`Object 类 toString 方法: 用于输出 ClassName 和 hashCode`},{content:`数组直接继承 Object 类 toString 方法, 输出数组需调用 Arrays.(deep)toString();`},{content:`自动调用: + 字符串连接符、println(obj)`},{content:`访问控制符`,id:`访问控制符`},{content:`public>protected(包作用域+)>默认(包作用域)>private(类作用域)`},{content:`最大限度: 不同包的非子类(所有类)、同一个包/不同包的子类、同一个包、同一个类`},{content:`abstract`,id:`abstract`},{content:`abstract 方法`,id:`abstract-方法`},{content:"语法形式: `abstract + MethodName(ParamList);`."},{content:`abstract 类`,id:`abstract-类`},{content:`定义`},{content:`若一个类包含 abstract 方法, 则必须是 abstract 类`},{content:`一个 abstract 类可以不包含 abstract 方法`},{content:`一个 abstract 类可以包含具体数据和具体方法`},{content:`构造器方法`},{content:`需要实现构造器方法`},{content:`构造器方法可以被非 abstract 子类调用`},{content:`不能使用 new 构造 abstract 类对象实例`},{content:`final`,id:`final`},{content:`final 局部变量`,id:`final-局部变量`},{content:`方法内的变量: 只读常量, 必须进行一次初始化`},{content:`final 实例域`,id:`final-实例域`},{content:`必须进行一次(类定义/构造器)初始化`},{content:`final 引用类型实例域的引用不可更改, 但所引用对象的状态(State)可被更改`},{content:`final 方法`,id:`final-方法`},{content:`可继承, 不可重写`},{content:`final 类`,id:`final-类`},{content:`不可继承`},{content:`实例域可以不是 final 实例域, 方法自动成为 final 方法`},{content:`static`,id:`static`},{content:`static 实例域`,id:`static-实例域`},{content:`类域:`},{content:`属于类整体, 保存在类的内存区域的公共存储单元(不可继承)`},{content:`可通过类名/对象实例名访问该属性`},{content:`static 方法`,id:`static-方法`},{content:`类方法, 属于类整体(不可继承).`},{content:`没有隐式参数(this/super).`},{content:`只能处理该类中的 static 实例域/调用该类中的 static 方法.`},{content:`既可通过类名调用该方法(推荐), 又可通过对象实例名调用 static 方法.`},{content:`利用 static 方法可模拟构造器方法, 可自定义构造器名和返回对象类型.`},{content:`static final 实例域`,id:`static-final-实例域`},{content:`默认初始化(数值型为 0, 布尔型为 false, 引用型为 null)`},{content:`常结合 public 将变量设置为全局静态常量 e.g. e、PI`},{content:`接口`,id:`接口`},{content:"`interface` 类型是引用类型, 不能创建实例, 只能被其他类实现:"},{content:`Methods`,id:`methods`},{content:`自动默认: public abstract 方法(声明时无需关键字)`},{content:`Implements`,id:`implements`},{content:`在类中必须实现(override)接口中的所有方法`},{content:`方法参数`,id:`方法参数`},{content:`设计此类方法时:`},{content:`可调用接口中公有静态常量/公有方法(interfaceVariableName.invokeMethod)`},{content:`可将接口参数传递给其他接口作参数的方法, 调用其他方法`},{content:`实际调用方法时: 将实现了该接口的类作为参数传递给方法, 可提高方法的灵活性`},{content:"例子: `Comparable` 接口和 `sort` 静态方法"},{content:`接口变量`,id:`接口变量`},{content:`不可创建 interface 实例(即不可用 new 关键字)`},{content:`可声明一个 interface 变量, 并使其引用实现了该接口的对象实例`}],o=e=>[{depth:2,url:`#属性`,title:n.jsx(n.Fragment,{children:`属性`})},{depth:2,url:`#方法`,title:n.jsx(n.Fragment,{children:`方法`})},{depth:3,url:`#覆盖`,title:n.jsx(n.Fragment,{children:`覆盖`})},{depth:3,url:`#重载`,title:n.jsx(n.Fragment,{children:`重载`})},{depth:2,url:`#super`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`super`})})},{depth:2,url:`#父类与子类的转换`,title:n.jsx(n.Fragment,{children:`父类与子类的转换`})},{depth:2,url:`#object`,title:n.jsx(n.Fragment,{children:`Object`})},{depth:3,url:`#equals`,title:n.jsx(n.Fragment,{children:`Equals`})},{depth:3,url:`#hash-code`,title:n.jsx(n.Fragment,{children:`Hash Code`})},{depth:3,url:`#tostring`,title:n.jsx(n.Fragment,{children:`ToString`})},{depth:2,url:`#访问控制符`,title:n.jsx(n.Fragment,{children:`访问控制符`})},{depth:2,url:`#abstract`,title:n.jsx(n.Fragment,{children:`abstract`})},{depth:3,url:`#abstract-方法`,title:n.jsx(n.Fragment,{children:`abstract 方法`})},{depth:3,url:`#abstract-类`,title:n.jsx(n.Fragment,{children:`abstract 类`})},{depth:2,url:`#final`,title:n.jsx(n.Fragment,{children:`final`})},{depth:3,url:`#final-局部变量`,title:n.jsx(n.Fragment,{children:`final 局部变量`})},{depth:3,url:`#final-实例域`,title:n.jsx(n.Fragment,{children:`final 实例域`})},{depth:3,url:`#final-方法`,title:n.jsx(n.Fragment,{children:`final 方法`})},{depth:3,url:`#final-类`,title:n.jsx(n.Fragment,{children:`final 类`})},{depth:2,url:`#static`,title:n.jsx(n.Fragment,{children:`static`})},{depth:3,url:`#static-实例域`,title:n.jsx(n.Fragment,{children:`static 实例域`})},{depth:3,url:`#static-方法`,title:n.jsx(n.Fragment,{children:`static 方法`})},{depth:3,url:`#static-final-实例域`,title:n.jsx(n.Fragment,{children:`static final 实例域`})},{depth:2,url:`#接口`,title:n.jsx(n.Fragment,{children:`接口`})},{depth:3,url:`#methods`,title:n.jsx(n.Fragment,{children:`Methods`})},{depth:3,url:`#implements`,title:n.jsx(n.Fragment,{children:`Implements`})},{depth:3,url:`#方法参数`,title:n.jsx(n.Fragment,{children:`方法参数`})},{depth:3,url:`#接口变量`,title:n.jsx(n.Fragment,{children:`接口变量`})}];function s(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`属性`,children:`属性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可继承: 公有域`}),`
`,n.jsx(t.li,{children:`不可继承: 私有域、静态域、实例域初始化块`}),`
`,n.jsx(t.li,{children:`若要访问(修改)父类私有域, 必须使用调用公有的 super.get()方法得到父类私有域`}),`
`,n.jsx(t.li,{children:`初始化父类私有域: super(ParamList); 调用父类构造方法进行初始化`}),`
`]}),`
`,n.jsx(t.h2,{id:`方法`,children:`方法`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可继承: 公有方法`}),`
`,n.jsx(t.li,{children:`不可继承: 私有方法、静态方法、构造器方法`}),`
`]}),`
`,n.jsx(t.h3,{id:`覆盖`,children:`覆盖`}),`
`,n.jsx(t.p,{children:`标签相同(不可降低父类方法可见性)`}),`
`,n.jsx(t.h3,{id:`重载`,children:`重载`}),`
`,n.jsx(t.p,{children:`标签不同, 属于新加方法`}),`
`,n.jsx(t.h2,{id:`super`,children:n.jsx(t.code,{children:`super`})}),`
`,n.jsx(t.p,{children:`不是隐式参数, 是提示编译器执行的特殊关键字`}),`
`,n.jsx(t.h2,{id:`父类与子类的转换`,children:`父类与子类的转换`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Is-A`}),` 关系,
Subclass must be superclass,superclass may not be subclass.`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可将子类引用赋值给父类变量(Upcasting)或替换父类作参数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Person </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Student</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//p仍是父类变量</span></span>`}})})}),`
`,n.jsxs(t.blockquote,{children:[`
`,n.jsx(t.p,{children:`注: 若父类变量和子类变量引用同一个子类对象实例时, 父类某些操作可能引起内存混乱
例如: 先调用父类构造器方法构造子类, 再调用子类扩展方法访问子类扩展私有域(根本未分配内存空间)`}),`
`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不可将父类引用赋值给子类变量`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Student </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Person</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//ERROR:e.g. s.getStuID();</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`object`,children:`Object`}),`
`,n.jsx(t.h3,{id:`equals`,children:`Equals`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`子类中覆盖(@override)父类 equals 方法: super.equals(superClassName other);`}),`
`,n.jsx(t.li,{children:`显式参数名: Object otherObject`}),`
`,n.jsx(t.li,{children:`if (this == otherObject) return true;`}),`
`,n.jsx(t.li,{children:`if (otherObject == null) return false;`}),`
`,n.jsx(t.li,{children:`if (getClass != otherObject.getClass()) return false;`}),`
`,n.jsx(t.li,{children:`ClassName other = (ClassName) otherObject;`}),`
`,n.jsx(t.li,{children:`return field == other.field`}),`
`]}),`
`,n.jsx(t.h3,{id:`hash-code`,children:`Hash Code`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`String 类 hashCode: `,n.jsx(t.code,{children:`ΣStringChar[i]^(n-i-1), (i:0~(n-1))`}),`.`]}),`
`,n.jsx(t.li,{children:`Object 对象 hashCode: 内部 ID(存储地址)`}),`
`,n.jsxs(t.li,{children:[`若重写 equals 方法, 也应重写 hashCode 方法, 使对象实例 hashCode 分布散列化`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`return 各域 hashCode 值加权和`,`:31x`,`+y rule`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`引用类型、包装类: hashCode()`}),`
`,n.jsx(t.li,{children:`数组: Arrays.deepHashCode()`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`return Objects.hash(field1,..,fieldN); //自动组合各域 hashCode`}),`
`,n.jsx(t.li,{children:`hash 值: return (key.hashCode() & 0x7fffffff) % M;`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`tostring`,children:`ToString`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`设计 `,n.jsx(t.code,{children:`return getClass().getName() + "[" + field + "]";`})]}),`
`,n.jsx(t.li,{children:`Object 类 toString 方法: 用于输出 ClassName 和 hashCode`}),`
`,n.jsx(t.li,{children:`数组直接继承 Object 类 toString 方法, 输出数组需调用 Arrays.(deep)toString();`}),`
`,n.jsx(t.li,{children:`自动调用: + 字符串连接符、println(obj)`}),`
`]}),`
`,n.jsx(t.h2,{id:`访问控制符`,children:`访问控制符`}),`
`,n.jsx(t.p,{children:`public>protected(包作用域+)>默认(包作用域)>private(类作用域)`}),`
`,n.jsx(t.p,{children:`最大限度: 不同包的非子类(所有类)、同一个包/不同包的子类、同一个包、同一个类`}),`
`,n.jsx(t.h2,{id:`abstract`,children:`abstract`}),`
`,n.jsx(t.h3,{id:`abstract-方法`,children:`abstract 方法`}),`
`,n.jsxs(t.p,{children:[`语法形式: `,n.jsx(t.code,{children:`abstract + MethodName(ParamList);`}),`.`]}),`
`,n.jsx(t.h3,{id:`abstract-类`,children:`abstract 类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`定义`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`若一个类包含 abstract 方法, 则必须是 abstract 类`}),`
`,n.jsx(t.li,{children:`一个 abstract 类可以不包含 abstract 方法`}),`
`,n.jsx(t.li,{children:`一个 abstract 类可以包含具体数据和具体方法`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`构造器方法`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`需要实现构造器方法`}),`
`,n.jsx(t.li,{children:`构造器方法可以被非 abstract 子类调用`}),`
`,n.jsx(t.li,{children:`不能使用 new 构造 abstract 类对象实例`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h2,{id:`final`,children:`final`}),`
`,n.jsx(t.h3,{id:`final-局部变量`,children:`final 局部变量`}),`
`,n.jsx(t.p,{children:`方法内的变量: 只读常量, 必须进行一次初始化`}),`
`,n.jsx(t.h3,{id:`final-实例域`,children:`final 实例域`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`必须进行一次(类定义/构造器)初始化`}),`
`,n.jsx(t.li,{children:`final 引用类型实例域的引用不可更改, 但所引用对象的状态(State)可被更改`}),`
`]}),`
`,n.jsx(t.h3,{id:`final-方法`,children:`final 方法`}),`
`,n.jsx(t.p,{children:`可继承, 不可重写`}),`
`,n.jsx(t.h3,{id:`final-类`,children:`final 类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不可继承`}),`
`,n.jsx(t.li,{children:`实例域可以不是 final 实例域, 方法自动成为 final 方法`}),`
`]}),`
`,n.jsx(t.h2,{id:`static`,children:`static`}),`
`,n.jsx(t.h3,{id:`static-实例域`,children:`static 实例域`}),`
`,n.jsx(t.p,{children:`类域:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`属于类整体, 保存在类的内存区域的公共存储单元(不可继承)`}),`
`,n.jsx(t.li,{children:`可通过类名/对象实例名访问该属性`}),`
`]}),`
`,n.jsx(t.h3,{id:`static-方法`,children:`static 方法`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`类方法, 属于类整体(不可继承).`}),`
`,n.jsx(t.li,{children:`没有隐式参数(this/super).`}),`
`,n.jsx(t.li,{children:`只能处理该类中的 static 实例域/调用该类中的 static 方法.`}),`
`,n.jsx(t.li,{children:`既可通过类名调用该方法(推荐), 又可通过对象实例名调用 static 方法.`}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`工厂模式`}),n.jsx(i,{children:n.jsx(t.p,{children:`利用 static 方法可模拟构造器方法, 可自定义构造器名和返回对象类型.`})})]}),`
`,n.jsx(t.h3,{id:`static-final-实例域`,children:`static final 实例域`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`默认初始化(数值型为 0, 布尔型为 false, 引用型为 null)`}),`
`,n.jsx(t.li,{children:`常结合 public 将变量设置为全局静态常量 e.g. e、PI`}),`
`]}),`
`,n.jsx(t.h2,{id:`接口`,children:`接口`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`interface`}),` 类型是引用类型, 不能创建实例, 只能被其他类实现:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5"> [</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">修饰符</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">接口名 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">父接口名列表</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">多个接口</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)] {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//常量声明, 可为多个</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">static</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">final</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">type constantName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Value</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//方法声明, 可为多个</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">abstract</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">returnType </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">methodName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">paramList</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] )</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`methods`,children:`Methods`}),`
`,n.jsx(t.p,{children:`自动默认: public abstract 方法(声明时无需关键字)`}),`
`,n.jsx(t.h3,{id:`implements`,children:`Implements`}),`
`,n.jsx(t.p,{children:`在类中必须实现(override)接口中的所有方法`}),`
`,n.jsx(t.h3,{id:`方法参数`,children:`方法参数`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`设计此类方法时:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可调用接口中公有静态常量/公有方法(interfaceVariableName.invokeMethod)`}),`
`,n.jsx(t.li,{children:`可将接口参数传递给其他接口作参数的方法, 调用其他方法`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`实际调用方法时: 将实现了该接口的类作为参数传递给方法, 可提高方法的灵活性`}),`
`]}),`
`,n.jsxs(t.p,{children:[`例子: `,n.jsx(t.code,{children:`Comparable`}),` 接口和 `,n.jsx(t.code,{children:`sort`}),` 静态方法`]}),`
`,n.jsx(t.h3,{id:`接口变量`,children:`接口变量`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不可创建 interface 实例(即不可用 new 关键字)`}),`
`,n.jsx(t.li,{children:`可声明一个 interface 变量, 并使其引用实现了该接口的对象实例`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//TimePrinter: 实现了ActionListener接口的类</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ActionListener </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myListener </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TimePrinter</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};