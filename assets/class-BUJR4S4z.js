import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Object and Class`,tags:[`Language`,`Java`,`OOP`,`Object`,`Class`]};function i(e){return t()?`## 特征 [#特征]

### 封装性 [#封装性]

- 模块化 + 信息隐蔽:
  隐藏细节 (\`private\`), 只提供受保护的访问接口 (\`public\`).
- 只可通过方法改变对象实例的状态 (\`State\`/\`Instance Field\`).

### 继承性 [#继承性]

父类和子类共享数据和方法 (提高代码重用率和可维护性):

- 可继承成员: 公有域, 公有方法.
- 不可继承成员: 私有域, 静态域, 实例域初始化块, 私有方法, 静态方法, 构造器方法.

### 多态性 [#多态性]

不同的对象收到同一个消息 (method 调用) 可产生不同效果 (由对象内封装的细节决定):

- 编译时多态: 重载 (Overload).
- 运行时多态: 覆盖 (Override).
- 根据对象实例的类型进行动态绑定 (Dynamic Binding).
- 虚方法调用 (Virtual Method Invoking):
  - 在调用方法时, 程序会正确地调用子类对象的方法.
  - 无法进行虚方法调用情况.
- \`static\` 方法: 以声明类型 (标识符前的类型) 为准, 无关实例类型.
- \`final\`/\`private\` 方法: 子类无法覆盖/继承父类同名方法, 不存在虚化问题.

## Design [#design]

### Data Encapsulation [#data-encapsulation]

保持封装性

### Data Initialization [#data-initialization]

不依赖实例域默认值, 且应进行数据合法化检查

### Instance Field Encapsulation [#instance-field-encapsulation]

过多相关的基本类型实例域可封装成一个轻型类

### Constructor Diversity [#constructor-diversity]

最低标准为显式无参构造器+一个带参数(包括合法化检查)构造器

### Clear Responsibility [#clear-responsibility]

一个类的方法应与类本身紧密相关, 且不过少也不过多

## JavaBean [#javabean]

JavaBean 是一种符合命名规范的 \`class\`,
它通过 \`getter\` 和 \`setter\` 来定义属性:

\`\`\`java
import java.beans.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BeanInfo info = Introspector.getBeanInfo(Person.class);
        for (PropertyDescriptor pd : info.getPropertyDescriptors()) {
            System.out.println(pd.getName());
            System.out.println("  " + pd.getReadMethod());
            System.out.println("  " + pd.getWriteMethod());
        }
    }
}

class Person {
    private String name;
    private int age;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }
}
\`\`\`

## Class [#class]

\`\`\`java
[public] [abstract|final] class className[extends superclassName]
[implements interfaceNameList] {

//成员变量声明, 可为多个:
//实例域一般添加private修饰符, 保持封装性
[public | protected | private] [static] [final] [transient] [volatile]type variableName;

//方法(包括构造方法)定义及实现, 可为多个
[public | protected | private] [static] [final | abstract] [native] [synchronized]
returnType methodName( [paramList] ) [throws exceptionList]{
    statements;
  }
}

class Class_Name{
   int/String characteristic;   //状态(State): 变量(实例域 instance field)
   constructor(){};             //标识(Identity): 构造器(constructor)
   void function(){};           //行为(Behavior): 函数(方法method)
}
\`\`\`

### Accessor [#accessor]

只访问实例域不进行修改的方法 (accessor method):

\`\`\`java
returnType get() {
    //保持封装性
    //返回引用类型对象时, 必须返回克隆体对象引用而不是实例域对象引用
  return instanceFieldVariable.clone();
}
\`\`\`

### Mutator [#mutator]

修改实例域的方法 (mutator method): e.g. add、set.

## Methods [#methods]

### Parameters [#parameters]

Java 所有普通方法的参数传递方式: 值传递.

- 基本类型: 传递值的拷贝.

方法中无法更改原变量的值.

- 引用类型: 传递引用的拷贝.

方法中无法更改原变量的引用 (指针指向), 只可更改引用对象的状态 (State).

### Signature [#signature]

Signature:

- 方法名称.
- 方法参数.

方法返回值类型不是方法标签 (不存在同名同参而不同返回值的方法).

## Constructor [#constructor]

构造器方法完整定义:

\`\`\`java
ClassName (ClassPropertiesVariableTable) {
    //进行输入参数合法化检查
    Property n = Variable;
    Statement Block;
}
\`\`\`

### Definition [#definition]

- 未定义任何构造器方法.
  系统会自动产生一个构造器方法, 称为无参空默认构造器方法 (default constructor),
  并将所有实例域初始化为默认值.
- 注意事项:
  - 不应在构造器中定义实例域同名变量.
  - 在构造器中尽量只调用 \`final\`/\`private\` 方法 (不会(继承后)被子类方法覆盖).
  - \`this()\` 可调用此类的其他构造方法, \`this()\` 必须位于构造器方法首行.

### Execution [#execution]

- 构造器方法前语句/语句块将先于构造器执行.
- 编译器会在编译时在每个构造器方法内首行自动添加 \`super();\` (若父类没有无参构造器方法编译出错)/人工显式调用父类构造器方法,
  直至实现 Object 类(超类)的构造器方法, 再执行构造器方法语句.

## Enum [#enum]

\`\`\`java
// enum
public class Main {
    public static void main(String[] args) {
        Weekday day = Weekday.SUN;
        if (day.dayValue == 6 || day.dayValue == 0) {
            System.out.println("Today is " + day + ". Work at home!");
        } else {
            System.out.println("Today is " + day + ". Work at office!");
        }
    }
}

enum Weekday {
    MON(1, "星期一"), TUE(2, "星期二"), WED(3, "星期三"), THU(4, "星期四"), FRI(5, "星期五"), SAT(6, "星期六"), SUN(0, "星期日");

    public final int dayValue;
    private final String chinese;

    private Weekday(int dayValue, String chinese) {
        this.dayValue = dayValue;
        this.chinese = chinese;
    }

    @Override
    public String toString() {
        return this.chinese;
    }
}
\`\`\`

## Record [#record]

\`record\` 类:

- 使用 \`record\` 定义的是不变类.
- 可以编写 \`Compact Constructor\` 对参数进行验证.
- 可以定义静态方法.

\`\`\`java
public record Point(int x, int y) {
    public Point {
        if (x < 0 || y < 0) {
            throw new IllegalArgumentException();
        }
    }

    public static Point of() {
        return new Point(0, 0);
    }

    public static Point of(int x, int y) {
        return new Point(x, y);
    }
}
\`\`\`

## 对象包装器与自动装箱 [#对象包装器与自动装箱]

| 基本类型  | 对应的引用类型        |
| --------- | --------------------- |
| \`void\`    | \`java.lang.Void\`      |
| \`boolean\` | \`java.lang.Boolean\`   |
| \`char\`    | \`java.lang.Character\` |
| \`byte\`    | \`java.lang.Byte\`      |
| \`short\`   | \`java.lang.Short\`     |
| \`int\`     | \`java.lang.Integer\`   |
| \`long\`    | \`java.lang.Long\`      |
| \`float\`   | \`java.lang.Float\`     |
| \`double\`  | \`java.lang.Double\`    |

### 父类 [#父类]

\`Number\`.

### Final 类 [#final-类]

所有的包装类型都是不变类 (强不可变类):

- 无子类, 不可改变数.
- 对于较小的数, \`Integer.valueOf()\` 静态工厂方法始终返回相同的实例.
- \`Byte.valueOf()\` 静态工厂方法返回的实例全部是缓存实例.

### 编译器特性 [#编译器特性]

- 自动装箱 (auto-boxing)

\`\`\`java
Integer I = 10;
myArrayList.add(10);
\`\`\`

- 自动拆箱 (auto-unboxing)

\`\`\`java
int i= I;
\`\`\`

- 自动装箱+拆箱

\`\`\`java
Integer I = 0;I++;

// 实际译为:
Integer I = Integer.valueOf(10);
myArrayList.add(Integer.valueOf(10));
Int I =  I.intValue();
\`\`\`

### APIs [#apis]

- \`Boolean.TRUE\`/\`Boolean.FALSE\`.
- \`Long.SIZE\`/\`Long.BYTES\`.
- \`Integer.MAX_VALUE\`/\`Integer.MIN_VALUE\`.
- \`Integer.parseInt()\`.
- \`Integer.toString()\`/\`Integer.toHexString()\`/\`Integer.toOctalString()\`/\`Integer.toBinaryString()\`.

## Reflection [#reflection]

### Mechanism [#mechanism]

- 运行中分析 类的能力
- 运行中查看对象
- 实现通用的数组操作代码
- 利用 Method 对象

### Functions [#functions]

- 分析类的能力
- 分析对象
- 泛型数组实现
- 函数指针: 调用任意方法

## 对象克隆 [#对象克隆]

### Interface [#interface]

标签接口(tagging interface)之一: 无方法

### Object [#object]

浅拷贝: 无法克隆目标对象实例域中的对象成员

### Custom [#custom]

鉴于默认 clone 方法的局限性, 需自定义用户需要的 clone 方法

- 实现接口: implements Cloneable
- 改变可见性&抛出异常: \`public <returnType> clone() throws CloneNotSupportedException {};\`
- 自定义克隆体: 克隆子对象

## 内部类 [#内部类]

- 定义: 应使用 private 关键字
- 访问实例域/方法:
  - 内部类: this.fieldName/methodName
  - 外部类: OuterClass.this.fieldName/methodName
- 声明与构造(实例化):

\`\`\`java
OuterClass.InnerClass variableName = OuterClass/this.new InnerClass();
\`\`\`

### 局部 [#局部]

- 定义在方法中的内部类
- 修饰符: 无/abstract/final
- 可访问外围类成员/final 局部变量

### 匿名 [#匿名]

在实际\`构造父类/实现接口\`时定义在构造器方法中的内部类

- 外围为父类: 内部类需要扩展该父类

\`\`\`java
new SuperType (construction parameters)
{
    inner class methods and data{};  //直接定义实例域和方法, 构造器参数传递给父类构造器
}
\`\`\`

- 外围为接口: 内部类需要实现该接口

\`\`\`java
new InterfaceType () //一对括号
{
    Inner class methods and data{};  //需实现接口中的所有抽象方法
}
\`\`\`

- 例子: 积分、线程、回调函数(HookFunction)、事件处理(ActionListener)

### 静态 [#静态]

- 只可访问外围类的静态域/静态方法(可视作不可访问外围类)
- 实例化: new OuterClass.InnerClass()
`:null}var a=e=>[{content:`特征`,id:`特征`},{content:`封装性`,id:`封装性`},{content:"模块化 + 信息隐蔽:\n隐藏细节 (`private`), 只提供受保护的访问接口 (`public`)."},{content:"只可通过方法改变对象实例的状态 (`State`/`Instance Field`)."},{content:`继承性`,id:`继承性`},{content:`父类和子类共享数据和方法 (提高代码重用率和可维护性):`},{content:`可继承成员: 公有域, 公有方法.`},{content:`不可继承成员: 私有域, 静态域, 实例域初始化块, 私有方法, 静态方法, 构造器方法.`},{content:`多态性`,id:`多态性`},{content:`不同的对象收到同一个消息 (method 调用) 可产生不同效果 (由对象内封装的细节决定):`},{content:`编译时多态: 重载 (Overload).`},{content:`运行时多态: 覆盖 (Override).`},{content:`根据对象实例的类型进行动态绑定 (Dynamic Binding).`},{content:`虚方法调用 (Virtual Method Invoking):`},{content:`在调用方法时, 程序会正确地调用子类对象的方法.`},{content:`无法进行虚方法调用情况.`},{content:"`static` 方法: 以声明类型 (标识符前的类型) 为准, 无关实例类型."},{content:"`final`/`private` 方法: 子类无法覆盖/继承父类同名方法, 不存在虚化问题."},{content:`Design`,id:`design`},{content:`Data Encapsulation`,id:`data-encapsulation`},{content:`保持封装性`},{content:`Data Initialization`,id:`data-initialization`},{content:`不依赖实例域默认值, 且应进行数据合法化检查`},{content:`Instance Field Encapsulation`,id:`instance-field-encapsulation`},{content:`过多相关的基本类型实例域可封装成一个轻型类`},{content:`Constructor Diversity`,id:`constructor-diversity`},{content:`最低标准为显式无参构造器+一个带参数(包括合法化检查)构造器`},{content:`Clear Responsibility`,id:`clear-responsibility`},{content:`一个类的方法应与类本身紧密相关, 且不过少也不过多`},{content:`JavaBean`,id:`javabean`},{content:"JavaBean 是一种符合命名规范的 `class`,\n它通过 `getter` 和 `setter` 来定义属性:"},{content:`Class`,id:`class`},{content:`Accessor`,id:`accessor`},{content:`只访问实例域不进行修改的方法 (accessor method):`},{content:`Mutator`,id:`mutator`},{content:`修改实例域的方法 (mutator method): e.g. add、set.`},{content:`Methods`,id:`methods`},{content:`Parameters`,id:`parameters`},{content:`Java 所有普通方法的参数传递方式: 值传递.`},{content:`基本类型: 传递值的拷贝.`},{content:`方法中无法更改原变量的值.`},{content:`引用类型: 传递引用的拷贝.`},{content:`方法中无法更改原变量的引用 (指针指向), 只可更改引用对象的状态 (State).`},{content:`Signature`,id:`signature`},{content:`Signature:`},{content:`方法名称.`},{content:`方法参数.`},{content:`方法返回值类型不是方法标签 (不存在同名同参而不同返回值的方法).`},{content:`Constructor`,id:`constructor`},{content:`构造器方法完整定义:`},{content:`Definition`,id:`definition`},{content:`未定义任何构造器方法.
系统会自动产生一个构造器方法, 称为无参空默认构造器方法 (default constructor),
并将所有实例域初始化为默认值.`},{content:`注意事项:`},{content:`不应在构造器中定义实例域同名变量.`},{content:"在构造器中尽量只调用 `final`/`private` 方法 (不会(继承后)被子类方法覆盖)."},{content:"`this()` 可调用此类的其他构造方法, `this()` 必须位于构造器方法首行."},{content:`Execution`,id:`execution`},{content:`构造器方法前语句/语句块将先于构造器执行.`},{content:"编译器会在编译时在每个构造器方法内首行自动添加 `super();` (若父类没有无参构造器方法编译出错)/人工显式调用父类构造器方法,\n直至实现 Object 类(超类)的构造器方法, 再执行构造器方法语句."},{content:`Enum`,id:`enum`},{content:`Record`,id:`record`},{content:"`record` 类:"},{content:"使用 `record` 定义的是不变类."},{content:"可以编写 `Compact Constructor` 对参数进行验证."},{content:`可以定义静态方法.`},{content:`对象包装器与自动装箱`,id:`对象包装器与自动装箱`},{content:"| 基本类型   | 对应的引用类型          |\n| ------ | ---------------- |\n| `void` | `java.lang.Void` |",table:`table-0`},{content:"| 基本类型      | 对应的引用类型             |\n| --------- | ------------------- |\n| `boolean` | `java.lang.Boolean` |",table:`table-0`},{content:"| 基本类型   | 对应的引用类型               |\n| ------ | --------------------- |\n| `char` | `java.lang.Character` |",table:`table-0`},{content:"| 基本类型   | 对应的引用类型          |\n| ------ | ---------------- |\n| `byte` | `java.lang.Byte` |",table:`table-0`},{content:"| 基本类型    | 对应的引用类型           |\n| ------- | ----------------- |\n| `short` | `java.lang.Short` |",table:`table-0`},{content:"| 基本类型  | 对应的引用类型             |\n| ----- | ------------------- |\n| `int` | `java.lang.Integer` |",table:`table-0`},{content:"| 基本类型   | 对应的引用类型          |\n| ------ | ---------------- |\n| `long` | `java.lang.Long` |",table:`table-0`},{content:"| 基本类型    | 对应的引用类型           |\n| ------- | ----------------- |\n| `float` | `java.lang.Float` |",table:`table-0`},{content:"| 基本类型     | 对应的引用类型            |\n| -------- | ------------------ |\n| `double` | `java.lang.Double` |",table:`table-0`},{content:`父类`,id:`父类`},{content:"`Number`."},{content:`Final 类`,id:`final-类`},{content:`所有的包装类型都是不变类 (强不可变类):`},{content:`无子类, 不可改变数.`},{content:"对于较小的数, `Integer.valueOf()` 静态工厂方法始终返回相同的实例."},{content:"`Byte.valueOf()` 静态工厂方法返回的实例全部是缓存实例."},{content:`编译器特性`,id:`编译器特性`},{content:`自动装箱 (auto-boxing)`},{content:`自动拆箱 (auto-unboxing)`},{content:`自动装箱+拆箱`},{content:`APIs`,id:`apis`},{content:"`Boolean.TRUE`/`Boolean.FALSE`."},{content:"`Long.SIZE`/`Long.BYTES`."},{content:"`Integer.MAX_VALUE`/`Integer.MIN_VALUE`."},{content:"`Integer.parseInt()`."},{content:"`Integer.toString()`/`Integer.toHexString()`/`Integer.toOctalString()`/`Integer.toBinaryString()`."},{content:`Reflection`,id:`reflection`},{content:`Mechanism`,id:`mechanism`},{content:`运行中分析 类的能力`},{content:`运行中查看对象`},{content:`实现通用的数组操作代码`},{content:`利用 Method 对象`},{content:`Functions`,id:`functions`},{content:`分析类的能力`},{content:`分析对象`},{content:`泛型数组实现`},{content:`函数指针: 调用任意方法`},{content:`对象克隆`,id:`对象克隆`},{content:`Interface`,id:`interface`},{content:`标签接口(tagging interface)之一: 无方法`},{content:`Object`,id:`object`},{content:`浅拷贝: 无法克隆目标对象实例域中的对象成员`},{content:`Custom`,id:`custom`},{content:`鉴于默认 clone 方法的局限性, 需自定义用户需要的 clone 方法`},{content:`实现接口: implements Cloneable`},{content:"改变可见性&抛出异常: `public <returnType> clone() throws CloneNotSupportedException {};`"},{content:`自定义克隆体: 克隆子对象`},{content:`内部类`,id:`内部类`},{content:`定义: 应使用 private 关键字`},{content:`访问实例域/方法:`},{content:`内部类: this.fieldName/methodName`},{content:`外部类: OuterClass.this.fieldName/methodName`},{content:`声明与构造(实例化):`},{content:`局部`,id:`局部`},{content:`定义在方法中的内部类`},{content:`修饰符: 无/abstract/final`},{content:`可访问外围类成员/final 局部变量`},{content:`匿名`,id:`匿名`},{content:"在实际`构造父类/实现接口`时定义在构造器方法中的内部类"},{content:`外围为父类: 内部类需要扩展该父类`},{content:`外围为接口: 内部类需要实现该接口`},{content:`例子: 积分、线程、回调函数(HookFunction)、事件处理(ActionListener)`},{content:`静态`,id:`静态`},{content:`只可访问外围类的静态域/静态方法(可视作不可访问外围类)`},{content:`实例化: new OuterClass.InnerClass()`}],o=e=>[{depth:2,url:`#特征`,title:n.jsx(n.Fragment,{children:`特征`})},{depth:3,url:`#封装性`,title:n.jsx(n.Fragment,{children:`封装性`})},{depth:3,url:`#继承性`,title:n.jsx(n.Fragment,{children:`继承性`})},{depth:3,url:`#多态性`,title:n.jsx(n.Fragment,{children:`多态性`})},{depth:2,url:`#design`,title:n.jsx(n.Fragment,{children:`Design`})},{depth:3,url:`#data-encapsulation`,title:n.jsx(n.Fragment,{children:`Data Encapsulation`})},{depth:3,url:`#data-initialization`,title:n.jsx(n.Fragment,{children:`Data Initialization`})},{depth:3,url:`#instance-field-encapsulation`,title:n.jsx(n.Fragment,{children:`Instance Field Encapsulation`})},{depth:3,url:`#constructor-diversity`,title:n.jsx(n.Fragment,{children:`Constructor Diversity`})},{depth:3,url:`#clear-responsibility`,title:n.jsx(n.Fragment,{children:`Clear Responsibility`})},{depth:2,url:`#javabean`,title:n.jsx(n.Fragment,{children:`JavaBean`})},{depth:2,url:`#class`,title:n.jsx(n.Fragment,{children:`Class`})},{depth:3,url:`#accessor`,title:n.jsx(n.Fragment,{children:`Accessor`})},{depth:3,url:`#mutator`,title:n.jsx(n.Fragment,{children:`Mutator`})},{depth:2,url:`#methods`,title:n.jsx(n.Fragment,{children:`Methods`})},{depth:3,url:`#parameters`,title:n.jsx(n.Fragment,{children:`Parameters`})},{depth:3,url:`#signature`,title:n.jsx(n.Fragment,{children:`Signature`})},{depth:2,url:`#constructor`,title:n.jsx(n.Fragment,{children:`Constructor`})},{depth:3,url:`#definition`,title:n.jsx(n.Fragment,{children:`Definition`})},{depth:3,url:`#execution`,title:n.jsx(n.Fragment,{children:`Execution`})},{depth:2,url:`#enum`,title:n.jsx(n.Fragment,{children:`Enum`})},{depth:2,url:`#record`,title:n.jsx(n.Fragment,{children:`Record`})},{depth:2,url:`#对象包装器与自动装箱`,title:n.jsx(n.Fragment,{children:`对象包装器与自动装箱`})},{depth:3,url:`#父类`,title:n.jsx(n.Fragment,{children:`父类`})},{depth:3,url:`#final-类`,title:n.jsx(n.Fragment,{children:`Final 类`})},{depth:3,url:`#编译器特性`,title:n.jsx(n.Fragment,{children:`编译器特性`})},{depth:3,url:`#apis`,title:n.jsx(n.Fragment,{children:`APIs`})},{depth:2,url:`#reflection`,title:n.jsx(n.Fragment,{children:`Reflection`})},{depth:3,url:`#mechanism`,title:n.jsx(n.Fragment,{children:`Mechanism`})},{depth:3,url:`#functions`,title:n.jsx(n.Fragment,{children:`Functions`})},{depth:2,url:`#对象克隆`,title:n.jsx(n.Fragment,{children:`对象克隆`})},{depth:3,url:`#interface`,title:n.jsx(n.Fragment,{children:`Interface`})},{depth:3,url:`#object`,title:n.jsx(n.Fragment,{children:`Object`})},{depth:3,url:`#custom`,title:n.jsx(n.Fragment,{children:`Custom`})},{depth:2,url:`#内部类`,title:n.jsx(n.Fragment,{children:`内部类`})},{depth:3,url:`#局部`,title:n.jsx(n.Fragment,{children:`局部`})},{depth:3,url:`#匿名`,title:n.jsx(n.Fragment,{children:`匿名`})},{depth:3,url:`#静态`,title:n.jsx(n.Fragment,{children:`静态`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`特征`,children:`特征`}),`
`,n.jsx(t.h3,{id:`封装性`,children:`封装性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`模块化 + 信息隐蔽:
隐藏细节 (`,n.jsx(t.code,{children:`private`}),`), 只提供受保护的访问接口 (`,n.jsx(t.code,{children:`public`}),`).`]}),`
`,n.jsxs(t.li,{children:[`只可通过方法改变对象实例的状态 (`,n.jsx(t.code,{children:`State`}),`/`,n.jsx(t.code,{children:`Instance Field`}),`).`]}),`
`]}),`
`,n.jsx(t.h3,{id:`继承性`,children:`继承性`}),`
`,n.jsx(t.p,{children:`父类和子类共享数据和方法 (提高代码重用率和可维护性):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`可继承成员: 公有域, 公有方法.`}),`
`,n.jsx(t.li,{children:`不可继承成员: 私有域, 静态域, 实例域初始化块, 私有方法, 静态方法, 构造器方法.`}),`
`]}),`
`,n.jsx(t.h3,{id:`多态性`,children:`多态性`}),`
`,n.jsx(t.p,{children:`不同的对象收到同一个消息 (method 调用) 可产生不同效果 (由对象内封装的细节决定):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`编译时多态: 重载 (Overload).`}),`
`,n.jsx(t.li,{children:`运行时多态: 覆盖 (Override).`}),`
`,n.jsx(t.li,{children:`根据对象实例的类型进行动态绑定 (Dynamic Binding).`}),`
`,n.jsxs(t.li,{children:[`虚方法调用 (Virtual Method Invoking):`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在调用方法时, 程序会正确地调用子类对象的方法.`}),`
`,n.jsx(t.li,{children:`无法进行虚方法调用情况.`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`static`}),` 方法: 以声明类型 (标识符前的类型) 为准, 无关实例类型.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`final`}),`/`,n.jsx(t.code,{children:`private`}),` 方法: 子类无法覆盖/继承父类同名方法, 不存在虚化问题.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`design`,children:`Design`}),`
`,n.jsx(t.h3,{id:`data-encapsulation`,children:`Data Encapsulation`}),`
`,n.jsx(t.p,{children:`保持封装性`}),`
`,n.jsx(t.h3,{id:`data-initialization`,children:`Data Initialization`}),`
`,n.jsx(t.p,{children:`不依赖实例域默认值, 且应进行数据合法化检查`}),`
`,n.jsx(t.h3,{id:`instance-field-encapsulation`,children:`Instance Field Encapsulation`}),`
`,n.jsx(t.p,{children:`过多相关的基本类型实例域可封装成一个轻型类`}),`
`,n.jsx(t.h3,{id:`constructor-diversity`,children:`Constructor Diversity`}),`
`,n.jsx(t.p,{children:`最低标准为显式无参构造器+一个带参数(包括合法化检查)构造器`}),`
`,n.jsx(t.h3,{id:`clear-responsibility`,children:`Clear Responsibility`}),`
`,n.jsx(t.p,{children:`一个类的方法应与类本身紧密相关, 且不过少也不过多`}),`
`,n.jsx(t.h2,{id:`javabean`,children:`JavaBean`}),`
`,n.jsxs(t.p,{children:[`JavaBean 是一种符合命名规范的 `,n.jsx(t.code,{children:`class`}),`,
它通过 `,n.jsx(t.code,{children:`getter`}),` 和 `,n.jsx(t.code,{children:`setter`}),` 来定义属性:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">java</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">beans</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Main </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">throws </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Exception </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        BeanInfo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Introspector</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getBeanInfo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Person</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">PropertyDescriptor </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pd </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getPropertyDescriptors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">println</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">println</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;  &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getReadMethod</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">println</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;  &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pd</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getWriteMethod</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">())</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Person </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">age</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">name </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getAge</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">age</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">setAge</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">age</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">age </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">age</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`class`,children:`Class`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">abstract</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">final</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">className</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">extends </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">superclassName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">implements </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interfaceNameList</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] {</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//成员变量声明, 可为多个:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//实例域一般添加private修饰符, 保持封装性</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">protected </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">private</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">static</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">final</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">transient</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">volatile</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">type variableName</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//方法(包括构造方法)定义及实现, 可为多个</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">protected </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">private</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">static</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">final </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">abstract</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">native</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">synchronized</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">returnType </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">methodName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( [</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">paramList</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] ) [</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">throws </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exceptionList</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    statements</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Class_Name</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">   int</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">characteristic</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//状态(State): 变量(实例域 instance field)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">   constructor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(){}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;             </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//标识(Identity): 构造器(constructor)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">   void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">function</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(){}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;           </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//行为(Behavior): 函数(方法method)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`accessor`,children:`Accessor`}),`
`,n.jsx(t.p,{children:`只访问实例域不进行修改的方法 (accessor method):`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">returnType </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    //保持封装性</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    //返回引用类型对象时, 必须返回克隆体对象引用而不是实例域对象引用</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">instanceFieldVariable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clone</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`mutator`,children:`Mutator`}),`
`,n.jsx(t.p,{children:`修改实例域的方法 (mutator method): e.g. add、set.`}),`
`,n.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,n.jsx(t.h3,{id:`parameters`,children:`Parameters`}),`
`,n.jsx(t.p,{children:`Java 所有普通方法的参数传递方式: 值传递.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`基本类型: 传递值的拷贝.`}),`
`]}),`
`,n.jsx(t.p,{children:`方法中无法更改原变量的值.`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`引用类型: 传递引用的拷贝.`}),`
`]}),`
`,n.jsx(t.p,{children:`方法中无法更改原变量的引用 (指针指向), 只可更改引用对象的状态 (State).`}),`
`,n.jsx(t.h3,{id:`signature`,children:`Signature`}),`
`,n.jsx(t.p,{children:`Signature:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`方法名称.`}),`
`,n.jsx(t.li,{children:`方法参数.`}),`
`]}),`
`,n.jsx(t.p,{children:`方法返回值类型不是方法标签 (不存在同名同参而不同返回值的方法).`}),`
`,n.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,n.jsx(t.p,{children:`构造器方法完整定义:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ClassName </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ClassPropertiesVariableTable</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    //进行输入参数合法化检查</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Property </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">n </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Variable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Statement Block</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`definition`,children:`Definition`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`未定义任何构造器方法.
系统会自动产生一个构造器方法, 称为无参空默认构造器方法 (default constructor),
并将所有实例域初始化为默认值.`}),`
`,n.jsxs(t.li,{children:[`注意事项:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不应在构造器中定义实例域同名变量.`}),`
`,n.jsxs(t.li,{children:[`在构造器中尽量只调用 `,n.jsx(t.code,{children:`final`}),`/`,n.jsx(t.code,{children:`private`}),` 方法 (不会(继承后)被子类方法覆盖).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`this()`}),` 可调用此类的其他构造方法, `,n.jsx(t.code,{children:`this()`}),` 必须位于构造器方法首行.`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`构造器方法前语句/语句块将先于构造器执行.`}),`
`,n.jsxs(t.li,{children:[`编译器会在编译时在每个构造器方法内首行自动添加 `,n.jsx(t.code,{children:`super();`}),` (若父类没有无参构造器方法编译出错)/人工显式调用父类构造器方法,
直至实现 Object 类(超类)的构造器方法, 再执行构造器方法语句.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`enum`,children:`Enum`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// enum</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Main </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">args</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        Weekday </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Weekday</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SUN</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dayValue </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dayValue </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">println</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Today is &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;. Work at home!&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        } </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            System</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">println</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Today is &quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">day </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;. Work at office!&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">enum </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Weekday </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    MON</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期一&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TUE</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期二&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">WED</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期三&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">THU</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期四&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">FRI</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期五&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SAT</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期六&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SUN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;星期日&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dayValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private final </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chinese</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    private </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Weekday</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dayValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chinese</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">dayValue </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dayValue</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">chinese </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chinese</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    @Override</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">toString</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">chinese</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`record`,children:`Record`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`record`}),` 类:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`使用 `,n.jsx(t.code,{children:`record`}),` 定义的是不变类.`]}),`
`,n.jsxs(t.li,{children:[`可以编写 `,n.jsx(t.code,{children:`Compact Constructor`}),` 对参数进行验证.`]}),`
`,n.jsx(t.li,{children:`可以定义静态方法.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public record </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            throw </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">IllegalArgumentException</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">of</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    public static </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">of</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Point</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`对象包装器与自动装箱`,children:`对象包装器与自动装箱`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{children:`基本类型`}),n.jsx(t.th,{children:`对应的引用类型`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`void`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Void`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`boolean`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Boolean`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`char`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Character`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`byte`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Byte`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`short`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Short`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`int`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Integer`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`long`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Long`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`float`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Float`})})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{children:n.jsx(t.code,{children:`double`})}),n.jsx(t.td,{children:n.jsx(t.code,{children:`java.lang.Double`})})]})]})]}),`
`,n.jsx(t.h3,{id:`父类`,children:`父类`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Number`}),`.`]}),`
`,n.jsx(t.h3,{id:`final-类`,children:`Final 类`}),`
`,n.jsx(t.p,{children:`所有的包装类型都是不变类 (强不可变类):`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`无子类, 不可改变数.`}),`
`,n.jsxs(t.li,{children:[`对于较小的数, `,n.jsx(t.code,{children:`Integer.valueOf()`}),` 静态工厂方法始终返回相同的实例.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Byte.valueOf()`}),` 静态工厂方法返回的实例全部是缓存实例.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`编译器特性`,children:`编译器特性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`自动装箱 (auto-boxing)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integer I </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myArrayList</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`自动拆箱 (auto-unboxing)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">I</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`自动装箱+拆箱`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integer I </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">I</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 实际译为:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integer I </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">valueOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">myArrayList</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Integer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">valueOf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Int I </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">I</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">intValue</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`apis`,children:`APIs`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Boolean.TRUE`}),`/`,n.jsx(t.code,{children:`Boolean.FALSE`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Long.SIZE`}),`/`,n.jsx(t.code,{children:`Long.BYTES`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Integer.MAX_VALUE`}),`/`,n.jsx(t.code,{children:`Integer.MIN_VALUE`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Integer.parseInt()`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Integer.toString()`}),`/`,n.jsx(t.code,{children:`Integer.toHexString()`}),`/`,n.jsx(t.code,{children:`Integer.toOctalString()`}),`/`,n.jsx(t.code,{children:`Integer.toBinaryString()`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`reflection`,children:`Reflection`}),`
`,n.jsx(t.h3,{id:`mechanism`,children:`Mechanism`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`运行中分析 类的能力`}),`
`,n.jsx(t.li,{children:`运行中查看对象`}),`
`,n.jsx(t.li,{children:`实现通用的数组操作代码`}),`
`,n.jsx(t.li,{children:`利用 Method 对象`}),`
`]}),`
`,n.jsx(t.h3,{id:`functions`,children:`Functions`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`分析类的能力`}),`
`,n.jsx(t.li,{children:`分析对象`}),`
`,n.jsx(t.li,{children:`泛型数组实现`}),`
`,n.jsx(t.li,{children:`函数指针: 调用任意方法`}),`
`]}),`
`,n.jsx(t.h2,{id:`对象克隆`,children:`对象克隆`}),`
`,n.jsx(t.h3,{id:`interface`,children:`Interface`}),`
`,n.jsx(t.p,{children:`标签接口(tagging interface)之一: 无方法`}),`
`,n.jsx(t.h3,{id:`object`,children:`Object`}),`
`,n.jsx(t.p,{children:`浅拷贝: 无法克隆目标对象实例域中的对象成员`}),`
`,n.jsx(t.h3,{id:`custom`,children:`Custom`}),`
`,n.jsx(t.p,{children:`鉴于默认 clone 方法的局限性, 需自定义用户需要的 clone 方法`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`实现接口: implements Cloneable`}),`
`,n.jsxs(t.li,{children:[`改变可见性&抛出异常: `,n.jsx(t.code,{children:`public <returnType> clone() throws CloneNotSupportedException {};`})]}),`
`,n.jsx(t.li,{children:`自定义克隆体: 克隆子对象`}),`
`]}),`
`,n.jsx(t.h2,{id:`内部类`,children:`内部类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`定义: 应使用 private 关键字`}),`
`,n.jsxs(t.li,{children:[`访问实例域/方法:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内部类: this.fieldName/methodName`}),`
`,n.jsx(t.li,{children:`外部类: OuterClass.this.fieldName/methodName`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`声明与构造(实例化):`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OuterClass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InnerClass </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">variableName </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OuterClass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">this</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InnerClass</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`局部`,children:`局部`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`定义在方法中的内部类`}),`
`,n.jsx(t.li,{children:`修饰符: 无/abstract/final`}),`
`,n.jsx(t.li,{children:`可访问外围类成员/final 局部变量`}),`
`]}),`
`,n.jsx(t.h3,{id:`匿名`,children:`匿名`}),`
`,n.jsxs(t.p,{children:[`在实际`,n.jsx(t.code,{children:`构造父类/实现接口`}),`时定义在构造器方法中的内部类`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`外围为父类: 内部类需要扩展该父类`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SuperType </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">construction parameters</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    inner </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">methods </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">and data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//直接定义实例域和方法, 构造器参数传递给父类构造器</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`外围为接口: 内部类需要实现该接口`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">InterfaceType </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//一对括号</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Inner </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">methods </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">and data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//需实现接口中的所有抽象方法</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`例子: 积分、线程、回调函数(HookFunction)、事件处理(ActionListener)`}),`
`]}),`
`,n.jsx(t.h3,{id:`静态`,children:`静态`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只可访问外围类的静态域/静态方法(可视作不可访问外围类)`}),`
`,n.jsx(t.li,{children:`实例化: new OuterClass.InnerClass()`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};