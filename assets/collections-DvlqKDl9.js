import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Collections`,tags:[`Language`,`Java`,`Collection`]};function i(e){return t()?`## Abstract [#abstract]

将 size 和 iterator 抽象化, 将 contains、toString 具体化

## Iteration [#iteration]

### Iterator [#iterator]

- 工作位置: 迭代器位于两元素间
- 工作机制
  - previous 方法: 迭代器越过前一元素, 并将该元素的引用作为返回值
  - next 方法: 迭代器越过下一元素, 并将该元素的引用作为返回值
- 工作方法
  - add 方法: 将新元素的引用插入至迭代器当前位置
  - remove 方法: 与 previous/next 相互依赖, 删除前一次越过元素(不可连续调用 remove 方法)
  - next->( remove )->next->remove
- 使用原则
  - 给容器附加多个只读迭代器, 单独附加唯一一个读写迭代器
  - 并发修改检测: 只检测结构性改变(改变长度),不检测数值性改变(如 set 方法)

### Iterable [#iterable]

任何实现了 Iterable 接口及其子接口(如 Collection 接口)的对象都可使用 for each 循环

\`\`\`java
public interface Iterable<E>
{
    Iterator<E> iterator();
}
\`\`\`

## Comparison [#comparison]

### Comparable [#comparable]

\`\`\`java
// A<B负值, A==B零, A>B正值(B代表other)
public interface Comparable<T>
{
    int compareTo(T other);
}
\`\`\`

### Comparator [#comparator]

\`\`\`java
// A<B负值, A==B零, A>B正值
public interface Comparator<T>
{
    int compare(T a, T b);
}

SortedSet<Item> setSortedByName = new TreeSet<>(Comparator comp); //实现比较器的类
\`\`\`

## Random Access [#random-access]

\`RandomAccess\`: 标记接口, 无任何方法, 标记一个集合是否支持高效的随机访问

## 数组列表 [#数组列表]

ArrayList implements List:

- 随机访问: 利用索引值访问元素
- get/set(int Index)方法: 效率高

## 链表 [#链表]

LinkedList implements List, Deque:

- 非随机存取: 必须从头/尾开始遍历链表访问元素
- E get(int Index)方法: 效率极低

ListIterator:

- add 方法: 依赖于迭代器位置
- remove 方法: 依赖于迭代器状态
- previousIndex 方法: 返回迭代器前一元素的整数索引
- nextIndex 方法: 返回迭代器后一元素的整数索引

## 散列集 [#散列集]

HashSet implements Set: 无序无重复元素集, 基于 HashTable

- 散列表: 列表/链表数组(多个列表/链表), 每个列表/链表成为桶(bucket)
  - 元素的桶的整数索引: 元素散列码 mod 桶的总数(余数)
  - 桶数: 预计元素个数的 75%~150% e.g. 标准类库桶数为 2 的 n 次方, 默认值 16
  - 散列冲突(hash collision): 目标桶已满
  - 再散列(rehashed): 创建大通数(如双倍桶数)的新散列表, 丢弃原散列表
  - 装填因子(load factor): 再散列时机决定因素, 一般为 0.75(75%桶中含有至少一个元素)
  - hash 值: return (key.hashCode() & 0x7fffffff) % M;
- 方法
  - add: 先查找对象存在性, 不存在则添加元素
  - contains: 重写方法
- 散列集迭代器: 依次访问所有桶

## 树集 [#树集]

TreeSet implements SortedSet, NavigableSet: 有序集

## 队列 [#队列]

- 双端队列: ArrayDeque 类与 LinkedList 类
- 优先级队列: PriorityQueue 类, 未对所有元素进行排序
  - add 和 remove 方法: 引用最小元素
- Deque extends Queue extends Collection

## 映射表 [#映射表]

实现 Map 接口, 未实现 Collection 接口

- 散列/比较函数只作用于键 key
- 添加/删除/检索对象时, 必须提供键 key
- 键 key 具有唯一性
`:null}var a=e=>[{content:`Abstract`,id:`abstract`},{content:`将 size 和 iterator 抽象化, 将 contains、toString 具体化`},{content:`Iteration`,id:`iteration`},{content:`Iterator`,id:`iterator`},{content:`工作位置: 迭代器位于两元素间`},{content:`工作机制`},{content:`previous 方法: 迭代器越过前一元素, 并将该元素的引用作为返回值`},{content:`next 方法: 迭代器越过下一元素, 并将该元素的引用作为返回值`},{content:`工作方法`},{content:`add 方法: 将新元素的引用插入至迭代器当前位置`},{content:`remove 方法: 与 previous/next 相互依赖, 删除前一次越过元素(不可连续调用 remove 方法)`},{content:`next->( remove )->next->remove`},{content:`使用原则`},{content:`给容器附加多个只读迭代器, 单独附加唯一一个读写迭代器`},{content:`并发修改检测: 只检测结构性改变(改变长度),不检测数值性改变(如 set 方法)`},{content:`Iterable`,id:`iterable`},{content:`任何实现了 Iterable 接口及其子接口(如 Collection 接口)的对象都可使用 for each 循环`},{content:`Comparison`,id:`comparison`},{content:`Comparable`,id:`comparable`},{content:`Comparator`,id:`comparator`},{content:`Random Access`,id:`random-access`},{content:"`RandomAccess`: 标记接口, 无任何方法, 标记一个集合是否支持高效的随机访问"},{content:`数组列表`,id:`数组列表`},{content:`ArrayList implements List:`},{content:`随机访问: 利用索引值访问元素`},{content:`get/set(int Index)方法: 效率高`},{content:`链表`,id:`链表`},{content:`LinkedList implements List, Deque:`},{content:`非随机存取: 必须从头/尾开始遍历链表访问元素`},{content:`E get(int Index)方法: 效率极低`},{content:`ListIterator:`},{content:`add 方法: 依赖于迭代器位置`},{content:`remove 方法: 依赖于迭代器状态`},{content:`previousIndex 方法: 返回迭代器前一元素的整数索引`},{content:`nextIndex 方法: 返回迭代器后一元素的整数索引`},{content:`散列集`,id:`散列集`},{content:`HashSet implements Set: 无序无重复元素集, 基于 HashTable`},{content:`散列表: 列表/链表数组(多个列表/链表), 每个列表/链表成为桶(bucket)`},{content:`元素的桶的整数索引: 元素散列码 mod 桶的总数(余数)`},{content:`桶数: 预计元素个数的 75%~150% e.g. 标准类库桶数为 2 的 n 次方, 默认值 16`},{content:`散列冲突(hash collision): 目标桶已满`},{content:`再散列(rehashed): 创建大通数(如双倍桶数)的新散列表, 丢弃原散列表`},{content:`装填因子(load factor): 再散列时机决定因素, 一般为 0.75(75%桶中含有至少一个元素)`},{content:`hash 值: return (key.hashCode() & 0x7fffffff) % M;`},{content:`方法`},{content:`add: 先查找对象存在性, 不存在则添加元素`},{content:`contains: 重写方法`},{content:`散列集迭代器: 依次访问所有桶`},{content:`树集`,id:`树集`},{content:`TreeSet implements SortedSet, NavigableSet: 有序集`},{content:`队列`,id:`队列`},{content:`双端队列: ArrayDeque 类与 LinkedList 类`},{content:`优先级队列: PriorityQueue 类, 未对所有元素进行排序`},{content:`add 和 remove 方法: 引用最小元素`},{content:`Deque extends Queue extends Collection`},{content:`映射表`,id:`映射表`},{content:`实现 Map 接口, 未实现 Collection 接口`},{content:`散列/比较函数只作用于键 key`},{content:`添加/删除/检索对象时, 必须提供键 key`},{content:`键 key 具有唯一性`}],o=e=>[{depth:2,url:`#abstract`,title:n.jsx(n.Fragment,{children:`Abstract`})},{depth:2,url:`#iteration`,title:n.jsx(n.Fragment,{children:`Iteration`})},{depth:3,url:`#iterator`,title:n.jsx(n.Fragment,{children:`Iterator`})},{depth:3,url:`#iterable`,title:n.jsx(n.Fragment,{children:`Iterable`})},{depth:2,url:`#comparison`,title:n.jsx(n.Fragment,{children:`Comparison`})},{depth:3,url:`#comparable`,title:n.jsx(n.Fragment,{children:`Comparable`})},{depth:3,url:`#comparator`,title:n.jsx(n.Fragment,{children:`Comparator`})},{depth:2,url:`#random-access`,title:n.jsx(n.Fragment,{children:`Random Access`})},{depth:2,url:`#数组列表`,title:n.jsx(n.Fragment,{children:`数组列表`})},{depth:2,url:`#链表`,title:n.jsx(n.Fragment,{children:`链表`})},{depth:2,url:`#散列集`,title:n.jsx(n.Fragment,{children:`散列集`})},{depth:2,url:`#树集`,title:n.jsx(n.Fragment,{children:`树集`})},{depth:2,url:`#队列`,title:n.jsx(n.Fragment,{children:`队列`})},{depth:2,url:`#映射表`,title:n.jsx(n.Fragment,{children:`映射表`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`abstract`,children:`Abstract`}),`
`,n.jsx(t.p,{children:`将 size 和 iterator 抽象化, 将 contains、toString 具体化`}),`
`,n.jsx(t.h2,{id:`iteration`,children:`Iteration`}),`
`,n.jsx(t.h3,{id:`iterator`,children:`Iterator`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`工作位置: 迭代器位于两元素间`}),`
`,n.jsxs(t.li,{children:[`工作机制`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`previous 方法: 迭代器越过前一元素, 并将该元素的引用作为返回值`}),`
`,n.jsx(t.li,{children:`next 方法: 迭代器越过下一元素, 并将该元素的引用作为返回值`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`工作方法`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`add 方法: 将新元素的引用插入至迭代器当前位置`}),`
`,n.jsx(t.li,{children:`remove 方法: 与 previous/next 相互依赖, 删除前一次越过元素(不可连续调用 remove 方法)`}),`
`,n.jsx(t.li,{children:`next->( remove )->next->remove`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`使用原则`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`给容器附加多个只读迭代器, 单独附加唯一一个读写迭代器`}),`
`,n.jsx(t.li,{children:`并发修改检测: 只检测结构性改变(改变长度),不检测数值性改变(如 set 方法)`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`iterable`,children:`Iterable`}),`
`,n.jsx(t.p,{children:`任何实现了 Iterable 接口及其子接口(如 Collection 接口)的对象都可使用 for each 循环`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Iterable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Iterator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">E</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iterator</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`comparison`,children:`Comparison`}),`
`,n.jsx(t.h3,{id:`comparable`,children:`Comparable`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A&lt;B负值, A==B零, A&gt;B正值(B代表other)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Comparable</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compareTo</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">other</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`comparator`,children:`Comparator`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// A&lt;B负值, A==B零, A&gt;B正值</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">public interface </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Comparator</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    int </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compare</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">T </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">SortedSet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Item</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">setSortedByName </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">new </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TreeSet</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&gt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Comparator </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">comp</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">//实现比较器的类</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`random-access`,children:`Random Access`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`RandomAccess`}),`: 标记接口, 无任何方法, 标记一个集合是否支持高效的随机访问`]}),`
`,n.jsx(t.h2,{id:`数组列表`,children:`数组列表`}),`
`,n.jsx(t.p,{children:`ArrayList implements List:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`随机访问: 利用索引值访问元素`}),`
`,n.jsx(t.li,{children:`get/set(int Index)方法: 效率高`}),`
`]}),`
`,n.jsx(t.h2,{id:`链表`,children:`链表`}),`
`,n.jsx(t.p,{children:`LinkedList implements List, Deque:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`非随机存取: 必须从头/尾开始遍历链表访问元素`}),`
`,n.jsx(t.li,{children:`E get(int Index)方法: 效率极低`}),`
`]}),`
`,n.jsx(t.p,{children:`ListIterator:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`add 方法: 依赖于迭代器位置`}),`
`,n.jsx(t.li,{children:`remove 方法: 依赖于迭代器状态`}),`
`,n.jsx(t.li,{children:`previousIndex 方法: 返回迭代器前一元素的整数索引`}),`
`,n.jsx(t.li,{children:`nextIndex 方法: 返回迭代器后一元素的整数索引`}),`
`]}),`
`,n.jsx(t.h2,{id:`散列集`,children:`散列集`}),`
`,n.jsx(t.p,{children:`HashSet implements Set: 无序无重复元素集, 基于 HashTable`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`散列表: 列表/链表数组(多个列表/链表), 每个列表/链表成为桶(bucket)`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`元素的桶的整数索引: 元素散列码 mod 桶的总数(余数)`}),`
`,n.jsx(t.li,{children:`桶数: 预计元素个数的 75%~150% e.g. 标准类库桶数为 2 的 n 次方, 默认值 16`}),`
`,n.jsx(t.li,{children:`散列冲突(hash collision): 目标桶已满`}),`
`,n.jsx(t.li,{children:`再散列(rehashed): 创建大通数(如双倍桶数)的新散列表, 丢弃原散列表`}),`
`,n.jsx(t.li,{children:`装填因子(load factor): 再散列时机决定因素, 一般为 0.75(75%桶中含有至少一个元素)`}),`
`,n.jsx(t.li,{children:`hash 值: return (key.hashCode() & 0x7fffffff) % M;`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`方法`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`add: 先查找对象存在性, 不存在则添加元素`}),`
`,n.jsx(t.li,{children:`contains: 重写方法`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`散列集迭代器: 依次访问所有桶`}),`
`]}),`
`,n.jsx(t.h2,{id:`树集`,children:`树集`}),`
`,n.jsx(t.p,{children:`TreeSet implements SortedSet, NavigableSet: 有序集`}),`
`,n.jsx(t.h2,{id:`队列`,children:`队列`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`双端队列: ArrayDeque 类与 LinkedList 类`}),`
`,n.jsxs(t.li,{children:[`优先级队列: PriorityQueue 类, 未对所有元素进行排序`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`add 和 remove 方法: 引用最小元素`}),`
`]}),`
`]}),`
`,n.jsx(t.li,{children:`Deque extends Queue extends Collection`}),`
`]}),`
`,n.jsx(t.h2,{id:`映射表`,children:`映射表`}),`
`,n.jsx(t.p,{children:`实现 Map 接口, 未实现 Collection 接口`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`散列/比较函数只作用于键 key`}),`
`,n.jsx(t.li,{children:`添加/删除/检索对象时, 必须提供键 key`}),`
`,n.jsx(t.li,{children:`键 key 具有唯一性`}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};