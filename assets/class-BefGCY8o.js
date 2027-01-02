import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Class`,tags:[`Language`,`C++`,`Class`]};function i(e){return t()?`## 初始化与回收 [#初始化与回收]

- Treat global program as a object: 开工函数与收工函数
- Normal Object: 构造函数与析构函数

## Access Control [#access-control]

public > protected > private + friend > private

## 构造函数 [#构造函数]

### 调用形式 [#调用形式]

构造函数不可被显式调用(类前缀), 必须隐式调用(省略类前缀)

### 函数体 [#函数体]

- 构造函数体前: 初始化只读成员、引用成员、对象成员、其他数据成员, 初始化顺序以**定义顺序**为准, **无关构造函数体前出现顺序**
- 构造函数体内: 再次赋值其他数据成员(不可再次只读成员、引用成员、对象成员)

### 默认无参 [#默认无参]

- 当定义了含参构造函数后, 编译器将不会再为对象自动添加无参构造函数
- 默认无参构造函数不会初始化只读/引用成员, 且只会调用对象成员的无参构造函数(若对象成员没有无参构造函数,则编译器报错)
- 对于局部对象, 将随机初始化普通数据成员; 对于全局对象, 将普通数据成员初始化为 0.
  由于默认无参构造函数的存在, 当对象只含有普通数据成员(无只读/引用/指针成员, 且对象成员有无参构造函数), 可以不显式定义构造函数

\`\`\`cpp
class Foo {
    const int b;
    int c, &d, e, f;
    String g, h;

public:
    // 初始化顺序: b, c, d, e, f, g, h
    Foo(int bar): d(c), c(bar), g(bar), b(bar), e(bar) {
        c += bar;
        f = bar;
    }
};
\`\`\`

\`\`\`cpp
B z(7, 8); => B z(7, 8);    ///< 2 参
B z = (7, 8); => B z(8);    ///< 1 参
\`\`\`

### 顺序 [#顺序]

- 同一派生树上所有虚基类(自左向右, 自下向上)(递归)
- (继承顺序)直接基类(递归)
- (定义顺序)所有成员
- 构造函数体

### 深拷贝 [#深拷贝]

- 形式为 Foo:Foo(Foo &obj) 的构造函数,可使得对象作为实参传递时自动进行深拷贝复制

\`\`\`cpp
ARRAY::ARRAY(ARRAY &r) {
    p = new int[size = r.size];

    for (int i = 0;i < size; i++) {
        p[i] = r.p[i];
    }
}
\`\`\`

### Move [#move]

\`\`\`cpp
class A {
  A(const A&& a) {
    // move constructor
    // set a == null_ptr
  }
}
\`\`\`

## 析构函数 [#析构函数]

- 析构函数即可显式调用,又可隐式调用
- 析构函数与全局 main 函数 没有重载函数
- 作用域结束时会自动调用析构函数
- 调用 exit/abort 时, 需手动调用析构函数释放资源

\`\`\`cpp
String x("global");

int main(void) {
    short error = 0;
    String y("local");

    // set error flag
    switch (error) {
        case 0:
            return;
        case 1:
            y.~String();
            exit(1);
        default:
            x.~String();
            y.~String();
            abort();
    }

    return 0;
}
\`\`\`

- 设置 **析构标志** 防止重复析构同一对象

\`\`\`cpp
String::~String() {
    // check flag
    if (s == NULL) {
        return;
    }

    cout<<"Deconstruct:"<<s;

    free(s);

    // set flag
    s = NULL;
}
\`\`\`

## 构造与析构函数 [#构造与析构函数]

- 按定义顺序自左下至右上地构造**所有**虚基类
- 按定义顺序构造直接基类
- 按定义顺序构造数据成员(对象/const/引用/普通成员)
- 执行类构造函数体
- 递归执行以上过程

### 派生树 [#派生树]

- 一个对象/对象成员一颗单独的派生树
- 单独的派生树中, 合并同名虚基类, 不合并同名基类,
  并 \`{ name(type), ...}\` 标示数据成员

## New and Delete [#new-and-delete]

### Stack and Heap [#stack-and-heap]

- string str("sabertaz") 创建在栈上, 自动析构
- new/malloc 返回堆指针, delete/free 的对象是**堆指针**/**(&引用变量)**, 完全由程序员管理创建与回收

\`\`\`cpp
int x = 5;
int *p = &x;
int &q = x;

delete p;   // address of x
delete &q;  // address of x
\`\`\`

### 指针成员 [#指针成员]

- 普通指针/不含指针成员的对象变量分配/回收内存可**混用** malloc/new/free/delete/delete []
- 创建/回收含有**指针成员**的类时,只能用 \`new/delete/delete [](分配对象内存+调用构造/析构函数)\`,
  不能用 malloc/free(只作用于对象本身,不调用构造/析构函数,即不为指针成员分配/回收内存), 否则会造成**指针成员**未分配内存/内存泄露
- new 对象数组实质: malloc 对象 + 调用对象无参构造函数

## This Pointer [#this-pointer]

普通函数成员比**静态函数**成员多一个隐含参数 this 指针, 其会随着函数类型的不同而改变类型

- this 指针指向对象起始地址处(对象首成员地址)
- 一般函数: \`class_type *const this;\`
- const 函数: \`const class_type *const this;\`, 可以修改 this 所指对象的**非只读静态数据成员**
- volatile 函数: \`volatile class_type *const this;\`
- 当 this 指针类型不同时, 亦会**产生重载函数**

## 成员指针与指针成员 [#成员指针与指针成员]

### 成员指针 [#成员指针]

- 成员指针**不是地址**, 而是**偏移量**
- 考虑到越界问题,成员指针不可移动
- 成员指针不可进行类型转换, 不可将其转换为其他类型, 也不可将其他类型转换为它
- 作用: 成员别名 \`(a.*pf)() => a.size()\`
- 优先级: \`. > * > .*\`(结合性: 自左向右)

\`\`\`cpp
int A::*pi = &A::i;         ///< 数据成员指针
int (A::*pf)(void) = &A::f;     ///< 函数成员指针

long x = a.*pi;     ///< x = a.*pi = a.*(&A::i) = a.A::i = a.i;
x = (a.*pf)();      ///< x = (a.*pf)() = (a.*(&A::f))() = (a.A::f)() = a.f()

pi++, pf+=1;        ///< Error: 成员指针不可移动
x = (long)pi;       ///< Error: pi 不能转换为 long int
\`\`\`

### 定义含指针成员的类 [#定义含指针成员的类]

- 深拷贝构造函数: T(const T &)
- 深拷贝赋值运算函数: virtual T& operator=(const T &)
- 虚析构函数: virtual ~T()
- 定义\`T &p = *new T()\`后, 使用\`delete &p\`释放内存
- 定义\`T *p = new T()\`后, 使用\`delete p\`释放内存

## Const and Volatile [#const-and-volatile]

- 修饰函数成员隐含参数 \`*this\` 对象指针,表示不可修改/挥发对象
- 被修饰函数成员不能修改对象自身(即对象的**普通数据成员**), 可以修改对象的**非只读静态**数据成员
- 构造函数/析构函数不可被 const/volatile 修饰: 在构造/析构函数中, 对象必须可以被修改(No const), 且处于稳定状态(No volatile)

## Mutable [#mutable]

- mutable 不可修饰引用成员
- mutable 成员不可用 const/volatile/static 修饰
- const 函数中可以修改 mutable 成员

## Static [#static]

\`static\`:

- 位于 class 体内: 表示该成员/方法共享存储单元(不限定作用域)
- 位于 class 体外: 表示该变量/函数具有静态存储周期(限定作用域为当前文件)

### Field [#field]

- 静态数据成员脱离对象实例存在 \`Person::totalNum\`
- 静态数据成员存储单元不属于任何对象实例
- 不能在**构造函数/析构函数**中**创建/释放**静态数据成员的存储单元
- 在类体内声明静态数据成员, 在类体外定义并初始化静态数据成员 \`List * List::head = NULL;\`(包括**私有**静态数据成员)
- **局部类/union 类不可定义静态数据成员, 局部类/union 类可以定义静态函数成员**

### Function [#function]

- 静态函数成员不含隐含参数(this 对象指针)
- 构造/析构/virtual/const/volatile 函数(均有 this 对象指针)不能定义为静态函数成员
- 体内实现为 inline 函数, 体外实现不能有 static 关键字
- 只能直接修改当前对象静态数据成员
- 可以通过静态函数成员的函数参数, 传入对象实例指针, 从而间接修改非静态数据成员
- Refer: 抽象类型 \`List::sort()\`, 对象实例 \`list.sort()\`

### Pointer [#pointer]

除了具有访问权限外, 静态成员指针就是普通指针(可以进行指针加减运算)

\`\`\`cpp
int *d = &CROWD::number;
int (*f)() = &CROWD::getnumber;
\`\`\`

## 友元 [#友元]

- 在重载函数中, (函数签名不一致的) 未声明的函数只能访问类的共有成员
- friend 声明不能与存储类型关键字共用(static/virtual)
- 定义友元函数(使用 friend 修饰函数声明)时: 友元函数**不是此处**的函数成员, 可随意指定 返回类型与访问控制权限

### 成员友元函数 [#成员友元函数]

可在 3 处实现函数体:

- 函数定义处(本类): 内联函数成员
- 友元声明处(它类): 内联友元函数(作用域局限于**当前程序文件**)
- 类体外(**不使用 friend 关键字**)

## 单继承 [#单继承]

### 派生控制权限 [#派生控制权限]

- 降低/维持权限
- class 缺省为 private 派生控制, struct 缺省为 public 派生控制
- 只可恢复至基类原权限, 不可随意修改基类成员权限

### 父类与子类 [#父类与子类]

- 子类对象地址可以赋值给父类指针, 子类指针可以直接赋值给父类指针
- 父类对象地址不可以赋值给子类指针, 父类指针即使强制类型转换后也不可以赋值给子类指针

## 虚函数 [#虚函数]

### 特性 [#特性]

- 无限传递性: 派生类中原型相同的函数自动成为虚函数
- 具有隐式参数(this 对象指针): 不能为静态函数成员(静态函数无 this 参数)/非函数成员(本类友元函数), 可以为它类成员友元函数
- 构造函数不能为虚函数, 析构函数可以为虚函数
- virtual 与 friend/static 关键字不可共用
- union 既不能定义基类也不能定义派生类, 故不能在 union 中定义虚函数

### 功能 [#功能]

实现运行时多态. 最好将普通函数成员**全部**定义为 虚函数

### 抽象类 [#抽象类]

- 纯虚函数具有虚函数的所有特性
- 具有纯虚函数的类自动成为抽象类

\`\`\`cpp
struct A {
    virtual void f1() = 0;
    virtual void f2() = 0;
};
\`\`\`

### 易错点 [#易错点]

- virtual 关键字只能在 struct/class 体内使用, 在体外实现相应函数成员时, 应**去掉** virtual 关键字
- 当在**函数成员**中调用虚函数时, 会根据 this 所指真实对象动态调用虚函数(如在基类函数成员中调用虚函数, 可能实际调用的是子类的虚函数)
- 使用**基类指针/基类引用**指向派生类时, 只可按**基类访问控制权限**调用**基类**拥有的方法
- 不可以**new 抽象类(堆实例)/构造抽象类的栈实例**, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为**抽象类的引用/指针**

\`\`\`cpp
Parent *p = new Child(5);
p->~Child();    // Error: method not defined
p->~Parent();   // Success: invoke Child::~Child()
\`\`\`

## 多态 [#多态]

- 编译时多态(重载): 静态绑定(同名不同参的)重载函数 - 一个方法, 多种参数
  \`(f(void) => f@, f(int) => f@i, f(int, int) => f@ii)\`
- 运行时多态(多态): 动态绑定(upcasting)虚函数 - 一个接口, 多个方法(父子表现不同, 兄弟表现不同)

\`\`\`cpp
Parent c = new Child();
c.speak("Hello World!") // => "Child: Hello World!"
\`\`\`

- 每一行输出都为新的派生树(拥有独立的虚基类)
- 每个对象成员都为新的派生树(拥有独立的虚基类)
`:null}var a=e=>[{content:`初始化与回收`,id:`初始化与回收`},{content:`Treat global program as a object: 开工函数与收工函数`},{content:`Normal Object: 构造函数与析构函数`},{content:`Access Control`,id:`access-control`},{content:`public > protected > private + friend > private`},{content:`构造函数`,id:`构造函数`},{content:`调用形式`,id:`调用形式`},{content:`构造函数不可被显式调用(类前缀), 必须隐式调用(省略类前缀)`},{content:`函数体`,id:`函数体`},{content:`构造函数体前: 初始化只读成员、引用成员、对象成员、其他数据成员, 初始化顺序以**定义顺序**为准, **无关构造函数体前出现顺序**`},{content:`构造函数体内: 再次赋值其他数据成员(不可再次只读成员、引用成员、对象成员)`},{content:`默认无参`,id:`默认无参`},{content:`当定义了含参构造函数后, 编译器将不会再为对象自动添加无参构造函数`},{content:`默认无参构造函数不会初始化只读/引用成员, 且只会调用对象成员的无参构造函数(若对象成员没有无参构造函数,则编译器报错)`},{content:`对于局部对象, 将随机初始化普通数据成员; 对于全局对象, 将普通数据成员初始化为 0.
由于默认无参构造函数的存在, 当对象只含有普通数据成员(无只读/引用/指针成员, 且对象成员有无参构造函数), 可以不显式定义构造函数`},{content:`顺序`,id:`顺序`},{content:`同一派生树上所有虚基类(自左向右, 自下向上)(递归)`},{content:`(继承顺序)直接基类(递归)`},{content:`(定义顺序)所有成员`},{content:`构造函数体`},{content:`深拷贝`,id:`深拷贝`},{content:`形式为 Foo:Foo(Foo &obj) 的构造函数,可使得对象作为实参传递时自动进行深拷贝复制`},{content:`Move`,id:`move`},{content:`析构函数`,id:`析构函数`},{content:`析构函数即可显式调用,又可隐式调用`},{content:`析构函数与全局 main 函数 没有重载函数`},{content:`作用域结束时会自动调用析构函数`},{content:`调用 exit/abort 时, 需手动调用析构函数释放资源`},{content:`设置 **析构标志** 防止重复析构同一对象`},{content:`构造与析构函数`,id:`构造与析构函数`},{content:`按定义顺序自左下至右上地构造**所有**虚基类`},{content:`按定义顺序构造直接基类`},{content:`按定义顺序构造数据成员(对象/const/引用/普通成员)`},{content:`执行类构造函数体`},{content:`递归执行以上过程`},{content:`派生树`,id:`派生树`},{content:`一个对象/对象成员一颗单独的派生树`},{content:"单独的派生树中, 合并同名虚基类, 不合并同名基类,\n并 `{ name(type), ...}` 标示数据成员"},{content:`New and Delete`,id:`new-and-delete`},{content:`Stack and Heap`,id:`stack-and-heap`},{content:`string str("sabertaz") 创建在栈上, 自动析构`},{content:`new/malloc 返回堆指针, delete/free 的对象是**堆指针**/**(&引用变量)**, 完全由程序员管理创建与回收`},{content:`指针成员`,id:`指针成员`},{content:`普通指针/不含指针成员的对象变量分配/回收内存可**混用** malloc/new/free/delete/delete []`},{content:"创建/回收含有**指针成员**的类时,只能用 `new/delete/delete [](分配对象内存+调用构造/析构函数)`,\n不能用 malloc/free(只作用于对象本身,不调用构造/析构函数,即不为指针成员分配/回收内存), 否则会造成**指针成员**未分配内存/内存泄露"},{content:`new 对象数组实质: malloc 对象 + 调用对象无参构造函数`},{content:`This Pointer`,id:`this-pointer`},{content:`普通函数成员比**静态函数**成员多一个隐含参数 this 指针, 其会随着函数类型的不同而改变类型`},{content:`this 指针指向对象起始地址处(对象首成员地址)`},{content:"一般函数: `class_type *const this;`"},{content:"const 函数: `const class_type *const this;`, 可以修改 this 所指对象的**非只读静态数据成员**"},{content:"volatile 函数: `volatile class_type *const this;`"},{content:`当 this 指针类型不同时, 亦会**产生重载函数**`},{content:`成员指针与指针成员`,id:`成员指针与指针成员`},{content:`成员指针`,id:`成员指针`},{content:`成员指针**不是地址**, 而是**偏移量**`},{content:`考虑到越界问题,成员指针不可移动`},{content:`成员指针不可进行类型转换, 不可将其转换为其他类型, 也不可将其他类型转换为它`},{content:"作用: 成员别名 `(a.*pf)() => a.size()`"},{content:"优先级: `. > * > .*`(结合性: 自左向右)"},{content:`定义含指针成员的类`,id:`定义含指针成员的类`},{content:`深拷贝构造函数: T(const T &)`},{content:`深拷贝赋值运算函数: virtual T& operator=(const T &)`},{content:`虚析构函数: virtual ~T()`},{content:"定义`T &p = *new T()`后, 使用`delete &p`释放内存"},{content:"定义`T *p = new T()`后, 使用`delete p`释放内存"},{content:`Const and Volatile`,id:`const-and-volatile`},{content:"修饰函数成员隐含参数 `*this` 对象指针,表示不可修改/挥发对象"},{content:`被修饰函数成员不能修改对象自身(即对象的**普通数据成员**), 可以修改对象的**非只读静态**数据成员`},{content:`构造函数/析构函数不可被 const/volatile 修饰: 在构造/析构函数中, 对象必须可以被修改(No const), 且处于稳定状态(No volatile)`},{content:`Mutable`,id:`mutable`},{content:`mutable 不可修饰引用成员`},{content:`mutable 成员不可用 const/volatile/static 修饰`},{content:`const 函数中可以修改 mutable 成员`},{content:`Static`,id:`static`},{content:"`static`:"},{content:`位于 class 体内: 表示该成员/方法共享存储单元(不限定作用域)`},{content:`位于 class 体外: 表示该变量/函数具有静态存储周期(限定作用域为当前文件)`},{content:`Field`,id:`field`},{content:"静态数据成员脱离对象实例存在 `Person::totalNum`"},{content:`静态数据成员存储单元不属于任何对象实例`},{content:`不能在**构造函数/析构函数**中**创建/释放**静态数据成员的存储单元`},{content:"在类体内声明静态数据成员, 在类体外定义并初始化静态数据成员 `List * List::head = NULL;`(包括**私有**静态数据成员)"},{content:`**局部类/union 类不可定义静态数据成员, 局部类/union 类可以定义静态函数成员**`},{content:`Function`,id:`function`},{content:`静态函数成员不含隐含参数(this 对象指针)`},{content:`构造/析构/virtual/const/volatile 函数(均有 this 对象指针)不能定义为静态函数成员`},{content:`体内实现为 inline 函数, 体外实现不能有 static 关键字`},{content:`只能直接修改当前对象静态数据成员`},{content:`可以通过静态函数成员的函数参数, 传入对象实例指针, 从而间接修改非静态数据成员`},{content:"Refer: 抽象类型 `List::sort()`, 对象实例 `list.sort()`"},{content:`Pointer`,id:`pointer`},{content:`除了具有访问权限外, 静态成员指针就是普通指针(可以进行指针加减运算)`},{content:`友元`,id:`友元`},{content:`在重载函数中, (函数签名不一致的) 未声明的函数只能访问类的共有成员`},{content:`friend 声明不能与存储类型关键字共用(static/virtual)`},{content:`定义友元函数(使用 friend 修饰函数声明)时: 友元函数**不是此处**的函数成员, 可随意指定 返回类型与访问控制权限`},{content:`成员友元函数`,id:`成员友元函数`},{content:`可在 3 处实现函数体:`},{content:`函数定义处(本类): 内联函数成员`},{content:`友元声明处(它类): 内联友元函数(作用域局限于**当前程序文件**)`},{content:`类体外(**不使用 friend 关键字**)`},{content:`单继承`,id:`单继承`},{content:`派生控制权限`,id:`派生控制权限`},{content:`降低/维持权限`},{content:`class 缺省为 private 派生控制, struct 缺省为 public 派生控制`},{content:`只可恢复至基类原权限, 不可随意修改基类成员权限`},{content:`父类与子类`,id:`父类与子类`},{content:`子类对象地址可以赋值给父类指针, 子类指针可以直接赋值给父类指针`},{content:`父类对象地址不可以赋值给子类指针, 父类指针即使强制类型转换后也不可以赋值给子类指针`},{content:`虚函数`,id:`虚函数`},{content:`特性`,id:`特性`},{content:`无限传递性: 派生类中原型相同的函数自动成为虚函数`},{content:`具有隐式参数(this 对象指针): 不能为静态函数成员(静态函数无 this 参数)/非函数成员(本类友元函数), 可以为它类成员友元函数`},{content:`构造函数不能为虚函数, 析构函数可以为虚函数`},{content:`virtual 与 friend/static 关键字不可共用`},{content:`union 既不能定义基类也不能定义派生类, 故不能在 union 中定义虚函数`},{content:`功能`,id:`功能`},{content:`实现运行时多态. 最好将普通函数成员**全部**定义为 虚函数`},{content:`抽象类`,id:`抽象类`},{content:`纯虚函数具有虚函数的所有特性`},{content:`具有纯虚函数的类自动成为抽象类`},{content:`易错点`,id:`易错点`},{content:`virtual 关键字只能在 struct/class 体内使用, 在体外实现相应函数成员时, 应**去掉** virtual 关键字`},{content:`当在**函数成员**中调用虚函数时, 会根据 this 所指真实对象动态调用虚函数(如在基类函数成员中调用虚函数, 可能实际调用的是子类的虚函数)`},{content:`使用**基类指针/基类引用**指向派生类时, 只可按**基类访问控制权限**调用**基类**拥有的方法`},{content:`不可以**new 抽象类(堆实例)/构造抽象类的栈实例**, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为**抽象类的引用/指针**`},{content:`多态`,id:`多态`},{content:"编译时多态(重载): 静态绑定(同名不同参的)重载函数 - 一个方法, 多种参数\n`(f(void) => f@, f(int) => f@i, f(int, int) => f@ii)`"},{content:`运行时多态(多态): 动态绑定(upcasting)虚函数 - 一个接口, 多个方法(父子表现不同, 兄弟表现不同)`},{content:`每一行输出都为新的派生树(拥有独立的虚基类)`},{content:`每个对象成员都为新的派生树(拥有独立的虚基类)`}],o=e=>[{depth:2,url:`#初始化与回收`,title:n.jsx(n.Fragment,{children:`初始化与回收`})},{depth:2,url:`#access-control`,title:n.jsx(n.Fragment,{children:`Access Control`})},{depth:2,url:`#构造函数`,title:n.jsx(n.Fragment,{children:`构造函数`})},{depth:3,url:`#调用形式`,title:n.jsx(n.Fragment,{children:`调用形式`})},{depth:3,url:`#函数体`,title:n.jsx(n.Fragment,{children:`函数体`})},{depth:3,url:`#默认无参`,title:n.jsx(n.Fragment,{children:`默认无参`})},{depth:3,url:`#顺序`,title:n.jsx(n.Fragment,{children:`顺序`})},{depth:3,url:`#深拷贝`,title:n.jsx(n.Fragment,{children:`深拷贝`})},{depth:3,url:`#move`,title:n.jsx(n.Fragment,{children:`Move`})},{depth:2,url:`#析构函数`,title:n.jsx(n.Fragment,{children:`析构函数`})},{depth:2,url:`#构造与析构函数`,title:n.jsx(n.Fragment,{children:`构造与析构函数`})},{depth:3,url:`#派生树`,title:n.jsx(n.Fragment,{children:`派生树`})},{depth:2,url:`#new-and-delete`,title:n.jsx(n.Fragment,{children:`New and Delete`})},{depth:3,url:`#stack-and-heap`,title:n.jsx(n.Fragment,{children:`Stack and Heap`})},{depth:3,url:`#指针成员`,title:n.jsx(n.Fragment,{children:`指针成员`})},{depth:2,url:`#this-pointer`,title:n.jsx(n.Fragment,{children:`This Pointer`})},{depth:2,url:`#成员指针与指针成员`,title:n.jsx(n.Fragment,{children:`成员指针与指针成员`})},{depth:3,url:`#成员指针`,title:n.jsx(n.Fragment,{children:`成员指针`})},{depth:3,url:`#定义含指针成员的类`,title:n.jsx(n.Fragment,{children:`定义含指针成员的类`})},{depth:2,url:`#const-and-volatile`,title:n.jsx(n.Fragment,{children:`Const and Volatile`})},{depth:2,url:`#mutable`,title:n.jsx(n.Fragment,{children:`Mutable`})},{depth:2,url:`#static`,title:n.jsx(n.Fragment,{children:`Static`})},{depth:3,url:`#field`,title:n.jsx(n.Fragment,{children:`Field`})},{depth:3,url:`#function`,title:n.jsx(n.Fragment,{children:`Function`})},{depth:3,url:`#pointer`,title:n.jsx(n.Fragment,{children:`Pointer`})},{depth:2,url:`#友元`,title:n.jsx(n.Fragment,{children:`友元`})},{depth:3,url:`#成员友元函数`,title:n.jsx(n.Fragment,{children:`成员友元函数`})},{depth:2,url:`#单继承`,title:n.jsx(n.Fragment,{children:`单继承`})},{depth:3,url:`#派生控制权限`,title:n.jsx(n.Fragment,{children:`派生控制权限`})},{depth:3,url:`#父类与子类`,title:n.jsx(n.Fragment,{children:`父类与子类`})},{depth:2,url:`#虚函数`,title:n.jsx(n.Fragment,{children:`虚函数`})},{depth:3,url:`#特性`,title:n.jsx(n.Fragment,{children:`特性`})},{depth:3,url:`#功能`,title:n.jsx(n.Fragment,{children:`功能`})},{depth:3,url:`#抽象类`,title:n.jsx(n.Fragment,{children:`抽象类`})},{depth:3,url:`#易错点`,title:n.jsx(n.Fragment,{children:`易错点`})},{depth:2,url:`#多态`,title:n.jsx(n.Fragment,{children:`多态`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`初始化与回收`,children:`初始化与回收`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Treat global program as a object: 开工函数与收工函数`}),`
`,n.jsx(t.li,{children:`Normal Object: 构造函数与析构函数`}),`
`]}),`
`,n.jsx(t.h2,{id:`access-control`,children:`Access Control`}),`
`,n.jsx(t.p,{children:`public > protected > private + friend > private`}),`
`,n.jsx(t.h2,{id:`构造函数`,children:`构造函数`}),`
`,n.jsx(t.h3,{id:`调用形式`,children:`调用形式`}),`
`,n.jsx(t.p,{children:`构造函数不可被显式调用(类前缀), 必须隐式调用(省略类前缀)`}),`
`,n.jsx(t.h3,{id:`函数体`,children:`函数体`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`构造函数体前: 初始化只读成员、引用成员、对象成员、其他数据成员, 初始化顺序以`,n.jsx(t.strong,{children:`定义顺序`}),`为准, `,n.jsx(t.strong,{children:`无关构造函数体前出现顺序`})]}),`
`,n.jsx(t.li,{children:`构造函数体内: 再次赋值其他数据成员(不可再次只读成员、引用成员、对象成员)`}),`
`]}),`
`,n.jsx(t.h3,{id:`默认无参`,children:`默认无参`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`当定义了含参构造函数后, 编译器将不会再为对象自动添加无参构造函数`}),`
`,n.jsx(t.li,{children:`默认无参构造函数不会初始化只读/引用成员, 且只会调用对象成员的无参构造函数(若对象成员没有无参构造函数,则编译器报错)`}),`
`,n.jsx(t.li,{children:`对于局部对象, 将随机初始化普通数据成员; 对于全局对象, 将普通数据成员初始化为 0.
由于默认无参构造函数的存在, 当对象只含有普通数据成员(无只读/引用/指针成员, 且对象成员有无参构造函数), 可以不显式定义构造函数`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Foo </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">e</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    String </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">g</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">h</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 初始化顺序: b, c, d, e, f, g, h</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Foo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">d</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">g</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">z</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">z</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 2 参</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">z </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">B </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">z</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 1 参</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`顺序`,children:`顺序`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`同一派生树上所有虚基类(自左向右, 自下向上)(递归)`}),`
`,n.jsx(t.li,{children:`(继承顺序)直接基类(递归)`}),`
`,n.jsx(t.li,{children:`(定义顺序)所有成员`}),`
`,n.jsx(t.li,{children:`构造函数体`}),`
`]}),`
`,n.jsx(t.h3,{id:`深拷贝`,children:`深拷贝`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`形式为 Foo`,`:Foo`,`(Foo &obj) 的构造函数,可使得对象作为实参传递时自动进行深拷贝复制`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ARRAY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ARRAY</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">ARRAY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">size</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">size</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">r</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">p</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`move`,children:`Move`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">const </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // move constructor</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // set a == null_ptr</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  }</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`析构函数`,children:`析构函数`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`析构函数即可显式调用,又可隐式调用`}),`
`,n.jsx(t.li,{children:`析构函数与全局 main 函数 没有重载函数`}),`
`,n.jsx(t.li,{children:`作用域结束时会自动调用析构函数`}),`
`,n.jsx(t.li,{children:`调用 exit/abort 时, 需手动调用析构函数释放资源`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">x</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;global&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    short </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    String </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;local&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // set error flag</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    switch </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            return</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        case </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            exit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        default</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            abort</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`设置 `,n.jsx(t.strong,{children:`析构标志`}),` 防止重复析构同一对象`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">String</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // check flag</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        return</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    cout</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Deconstruct:&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    free</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // set flag</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">NULL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`构造与析构函数`,children:`构造与析构函数`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`按定义顺序自左下至右上地构造`,n.jsx(t.strong,{children:`所有`}),`虚基类`]}),`
`,n.jsx(t.li,{children:`按定义顺序构造直接基类`}),`
`,n.jsx(t.li,{children:`按定义顺序构造数据成员(对象/const/引用/普通成员)`}),`
`,n.jsx(t.li,{children:`执行类构造函数体`}),`
`,n.jsx(t.li,{children:`递归执行以上过程`}),`
`]}),`
`,n.jsx(t.h3,{id:`派生树`,children:`派生树`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`一个对象/对象成员一颗单独的派生树`}),`
`,n.jsxs(t.li,{children:[`单独的派生树中, 合并同名虚基类, 不合并同名基类,
并 `,n.jsx(t.code,{children:`{ name(type), ...}`}),` 标示数据成员`]}),`
`]}),`
`,n.jsx(t.h2,{id:`new-and-delete`,children:`New and Delete`}),`
`,n.jsx(t.h3,{id:`stack-and-heap`,children:`Stack and Heap`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`string str("sabertaz") 创建在栈上, 自动析构`}),`
`,n.jsxs(t.li,{children:[`new/malloc 返回堆指针, delete/free 的对象是`,n.jsx(t.strong,{children:`堆指针`}),`/`,n.jsx(t.strong,{children:`(&引用变量)`}),`, 完全由程序员管理创建与回收`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">q </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">delete </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// address of x</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">delete </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">q</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// address of x</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`指针成员`,children:`指针成员`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`普通指针/不含指针成员的对象变量分配/回收内存可`,n.jsx(t.strong,{children:`混用`}),` malloc/new/free/delete/delete []`]}),`
`,n.jsxs(t.li,{children:[`创建/回收含有`,n.jsx(t.strong,{children:`指针成员`}),`的类时,只能用 `,n.jsx(t.code,{children:`new/delete/delete [](分配对象内存+调用构造/析构函数)`}),`,
不能用 malloc/free(只作用于对象本身,不调用构造/析构函数,即不为指针成员分配/回收内存), 否则会造成`,n.jsx(t.strong,{children:`指针成员`}),`未分配内存/内存泄露`]}),`
`,n.jsx(t.li,{children:`new 对象数组实质: malloc 对象 + 调用对象无参构造函数`}),`
`]}),`
`,n.jsx(t.h2,{id:`this-pointer`,children:`This Pointer`}),`
`,n.jsxs(t.p,{children:[`普通函数成员比`,n.jsx(t.strong,{children:`静态函数`}),`成员多一个隐含参数 this 指针, 其会随着函数类型的不同而改变类型`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`this 指针指向对象起始地址处(对象首成员地址)`}),`
`,n.jsxs(t.li,{children:[`一般函数: `,n.jsx(t.code,{children:`class_type *const this;`})]}),`
`,n.jsxs(t.li,{children:[`const 函数: `,n.jsx(t.code,{children:`const class_type *const this;`}),`, 可以修改 this 所指对象的`,n.jsx(t.strong,{children:`非只读静态数据成员`})]}),`
`,n.jsxs(t.li,{children:[`volatile 函数: `,n.jsx(t.code,{children:`volatile class_type *const this;`})]}),`
`,n.jsxs(t.li,{children:[`当 this 指针类型不同时, 亦会`,n.jsx(t.strong,{children:`产生重载函数`})]}),`
`]}),`
`,n.jsx(t.h2,{id:`成员指针与指针成员`,children:`成员指针与指针成员`}),`
`,n.jsx(t.h3,{id:`成员指针`,children:`成员指针`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`成员指针`,n.jsx(t.strong,{children:`不是地址`}),`, 而是`,n.jsx(t.strong,{children:`偏移量`})]}),`
`,n.jsx(t.li,{children:`考虑到越界问题,成员指针不可移动`}),`
`,n.jsx(t.li,{children:`成员指针不可进行类型转换, 不可将其转换为其他类型, 也不可将其他类型转换为它`}),`
`,n.jsxs(t.li,{children:[`作用: 成员别名 `,n.jsx(t.code,{children:`(a.*pf)() => a.size()`})]}),`
`,n.jsxs(t.li,{children:[`优先级: `,n.jsx(t.code,{children:`. > * > .*`}),`(结合性: 自左向右)`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pi </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;         </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 数据成员指针</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; 函数成员指针</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">long </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; x = a.*pi = a.*(&amp;A::i) = a.A::i = a.i;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pf</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; x = (a.*pf)() = (a.*(&amp;A::f))() = (a.A::f)() = a.f()</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">++</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pf</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;        </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; Error: 成员指针不可移动</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">long</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;       </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">///&lt; Error: pi 不能转换为 long int</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`定义含指针成员的类`,children:`定义含指针成员的类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`深拷贝构造函数: T(const T &)`}),`
`,n.jsx(t.li,{children:`深拷贝赋值运算函数: virtual T& operator=(const T &)`}),`
`,n.jsx(t.li,{children:`虚析构函数: virtual ~T()`}),`
`,n.jsxs(t.li,{children:[`定义`,n.jsx(t.code,{children:`T &p = *new T()`}),`后, 使用`,n.jsx(t.code,{children:`delete &p`}),`释放内存`]}),`
`,n.jsxs(t.li,{children:[`定义`,n.jsx(t.code,{children:`T *p = new T()`}),`后, 使用`,n.jsx(t.code,{children:`delete p`}),`释放内存`]}),`
`]}),`
`,n.jsx(t.h2,{id:`const-and-volatile`,children:`Const and Volatile`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`修饰函数成员隐含参数 `,n.jsx(t.code,{children:`*this`}),` 对象指针,表示不可修改/挥发对象`]}),`
`,n.jsxs(t.li,{children:[`被修饰函数成员不能修改对象自身(即对象的`,n.jsx(t.strong,{children:`普通数据成员`}),`), 可以修改对象的`,n.jsx(t.strong,{children:`非只读静态`}),`数据成员`]}),`
`,n.jsx(t.li,{children:`构造函数/析构函数不可被 const/volatile 修饰: 在构造/析构函数中, 对象必须可以被修改(No const), 且处于稳定状态(No volatile)`}),`
`]}),`
`,n.jsx(t.h2,{id:`mutable`,children:`Mutable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`mutable 不可修饰引用成员`}),`
`,n.jsx(t.li,{children:`mutable 成员不可用 const/volatile/static 修饰`}),`
`,n.jsx(t.li,{children:`const 函数中可以修改 mutable 成员`}),`
`]}),`
`,n.jsx(t.h2,{id:`static`,children:`Static`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`static`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`位于 class 体内: 表示该成员/方法共享存储单元(不限定作用域)`}),`
`,n.jsx(t.li,{children:`位于 class 体外: 表示该变量/函数具有静态存储周期(限定作用域为当前文件)`}),`
`]}),`
`,n.jsx(t.h3,{id:`field`,children:`Field`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`静态数据成员脱离对象实例存在 `,n.jsx(t.code,{children:`Person::totalNum`})]}),`
`,n.jsx(t.li,{children:`静态数据成员存储单元不属于任何对象实例`}),`
`,n.jsxs(t.li,{children:[`不能在`,n.jsx(t.strong,{children:`构造函数/析构函数`}),`中`,n.jsx(t.strong,{children:`创建/释放`}),`静态数据成员的存储单元`]}),`
`,n.jsxs(t.li,{children:[`在类体内声明静态数据成员, 在类体外定义并初始化静态数据成员 `,n.jsx(t.code,{children:`List * List::head = NULL;`}),`(包括`,n.jsx(t.strong,{children:`私有`}),`静态数据成员)`]}),`
`,n.jsx(t.li,{children:n.jsx(t.strong,{children:`局部类/union 类不可定义静态数据成员, 局部类/union 类可以定义静态函数成员`})}),`
`]}),`
`,n.jsx(t.h3,{id:`function`,children:`Function`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`静态函数成员不含隐含参数(this 对象指针)`}),`
`,n.jsx(t.li,{children:`构造/析构/virtual/const/volatile 函数(均有 this 对象指针)不能定义为静态函数成员`}),`
`,n.jsx(t.li,{children:`体内实现为 inline 函数, 体外实现不能有 static 关键字`}),`
`,n.jsx(t.li,{children:`只能直接修改当前对象静态数据成员`}),`
`,n.jsx(t.li,{children:`可以通过静态函数成员的函数参数, 传入对象实例指针, 从而间接修改非静态数据成员`}),`
`,n.jsxs(t.li,{children:[`Refer: 抽象类型 `,n.jsx(t.code,{children:`List::sort()`}),`, 对象实例 `,n.jsx(t.code,{children:`list.sort()`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`pointer`,children:`Pointer`}),`
`,n.jsx(t.p,{children:`除了具有访问权限外, 静态成员指针就是普通指针(可以进行指针加减运算)`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">CROWD</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">int </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= &amp;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">CROWD</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">::</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getnumber</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`友元`,children:`友元`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在重载函数中, (函数签名不一致的) 未声明的函数只能访问类的共有成员`}),`
`,n.jsx(t.li,{children:`friend 声明不能与存储类型关键字共用(static/virtual)`}),`
`,n.jsxs(t.li,{children:[`定义友元函数(使用 friend 修饰函数声明)时: 友元函数`,n.jsx(t.strong,{children:`不是此处`}),`的函数成员, 可随意指定 返回类型与访问控制权限`]}),`
`]}),`
`,n.jsx(t.h3,{id:`成员友元函数`,children:`成员友元函数`}),`
`,n.jsx(t.p,{children:`可在 3 处实现函数体:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`函数定义处(本类): 内联函数成员`}),`
`,n.jsxs(t.li,{children:[`友元声明处(它类): 内联友元函数(作用域局限于`,n.jsx(t.strong,{children:`当前程序文件`}),`)`]}),`
`,n.jsxs(t.li,{children:[`类体外(`,n.jsx(t.strong,{children:`不使用 friend 关键字`}),`)`]}),`
`]}),`
`,n.jsx(t.h2,{id:`单继承`,children:`单继承`}),`
`,n.jsx(t.h3,{id:`派生控制权限`,children:`派生控制权限`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`降低/维持权限`}),`
`,n.jsx(t.li,{children:`class 缺省为 private 派生控制, struct 缺省为 public 派生控制`}),`
`,n.jsx(t.li,{children:`只可恢复至基类原权限, 不可随意修改基类成员权限`}),`
`]}),`
`,n.jsx(t.h3,{id:`父类与子类`,children:`父类与子类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`子类对象地址可以赋值给父类指针, 子类指针可以直接赋值给父类指针`}),`
`,n.jsx(t.li,{children:`父类对象地址不可以赋值给子类指针, 父类指针即使强制类型转换后也不可以赋值给子类指针`}),`
`]}),`
`,n.jsx(t.h2,{id:`虚函数`,children:`虚函数`}),`
`,n.jsx(t.h3,{id:`特性`,children:`特性`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`无限传递性: 派生类中原型相同的函数自动成为虚函数`}),`
`,n.jsx(t.li,{children:`具有隐式参数(this 对象指针): 不能为静态函数成员(静态函数无 this 参数)/非函数成员(本类友元函数), 可以为它类成员友元函数`}),`
`,n.jsx(t.li,{children:`构造函数不能为虚函数, 析构函数可以为虚函数`}),`
`,n.jsx(t.li,{children:`virtual 与 friend/static 关键字不可共用`}),`
`,n.jsx(t.li,{children:`union 既不能定义基类也不能定义派生类, 故不能在 union 中定义虚函数`}),`
`]}),`
`,n.jsx(t.h3,{id:`功能`,children:`功能`}),`
`,n.jsxs(t.p,{children:[`实现运行时多态. 最好将普通函数成员`,n.jsx(t.strong,{children:`全部`}),`定义为 虚函数`]}),`
`,n.jsx(t.h3,{id:`抽象类`,children:`抽象类`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`纯虚函数具有虚函数的所有特性`}),`
`,n.jsx(t.li,{children:`具有纯虚函数的类自动成为抽象类`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">struct </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">A </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    virtual </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    virtual </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">void </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">f2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`易错点`,children:`易错点`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`virtual 关键字只能在 struct/class 体内使用, 在体外实现相应函数成员时, 应`,n.jsx(t.strong,{children:`去掉`}),` virtual 关键字`]}),`
`,n.jsxs(t.li,{children:[`当在`,n.jsx(t.strong,{children:`函数成员`}),`中调用虚函数时, 会根据 this 所指真实对象动态调用虚函数(如在基类函数成员中调用虚函数, 可能实际调用的是子类的虚函数)`]}),`
`,n.jsxs(t.li,{children:[`使用`,n.jsx(t.strong,{children:`基类指针/基类引用`}),`指向派生类时, 只可按`,n.jsx(t.strong,{children:`基类访问控制权限`}),`调用`,n.jsx(t.strong,{children:`基类`}),`拥有的方法`]}),`
`,n.jsxs(t.li,{children:[`不可以`,n.jsx(t.strong,{children:`new 抽象类(堆实例)/构造抽象类的栈实例`}),`, 函数参数/返回值不可直接定义为抽象类(调用时无法构造栈实例), 但可以定义为`,n.jsx(t.strong,{children:`抽象类的引用/指针`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Parent </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Error: method not defined</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">p</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt;~</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Parent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Success: invoke Child::~Child()</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`多态`,children:`多态`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`编译时多态(重载): 静态绑定(同名不同参的)重载函数 - 一个方法, 多种参数
`,n.jsx(t.code,{children:`(f(void) => f@, f(int) => f@i, f(int, int) => f@ii)`})]}),`
`,n.jsx(t.li,{children:`运行时多态(多态): 动态绑定(upcasting)虚函数 - 一个接口, 多个方法(父子表现不同, 兄弟表现不同)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Parent </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Child</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">speak</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hello World!&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// =&gt; &quot;Child: Hello World!&quot;</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`每一行输出都为新的派生树(拥有独立的虚基类)`}),`
`,n.jsx(t.li,{children:`每个对象成员都为新的派生树(拥有独立的虚基类)`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};