import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Best Practices`,tags:[`Language`,`Verilog`,`Best Practice`]};function i(e){return t()?`## 不可综合结构 [#不可综合结构]

- initial: 只用于 test bench
- events: Events 同步测试各个组件
- real: Real 数据类型不可综合
- time: Time 数据类型不可综合
- force/release
- assign(reg)/deassign(reg)
- fork join
- primitive: 只有门级的原语（primitives）可综合
- table: 用户自定义原语（UDP）及 table 不可综合
- \`#1\` 延迟只用于仿真，综合器直接忽略延迟

## 混合编程 [#混合编程]

- 内部变量用 assign 赋值
- 输出变量通过监听 内部变量 改变输出值

\`\`\`verilog
    assign DT0 = ...;
    assign DT1 = ...;

    always @(DT0) begin
        AOut <= DT0;
    end
    always @(DT1) begin
        BOut <= DT1;
    end
\`\`\`

## 上升沿/下降沿 [#上升沿下降沿]

\`\`\`verilog
    always @(posedge A or negedge B) begin
        if (A) ...
        else if (!B) ...
        else ...
    end
\`\`\`

## Parameter [#parameter]

- 只在定义的模块内部起作用

### Overload Method [#overload-method]

\`\`\`verilog
module data_path
#(parameter DATA_WIDTH = 8)
(
    input A,
    input [(DATA_WIDTH - 1): 0] B,
    output [(DATA_WIDTH - 1): 0] C
);

    ......

endmodule
\`\`\`

\`\`\`verilog
module data_path_tb
(
);
    data_path #(.DATA_WIDTH(16)) DUT (.A(A), .B(B), .C(C));

    ......

endmodule
\`\`\`

### Constant Variable [#constant-variable]

\`\`\`verilog
reset_value = {{(DATA_WIDTH/2){1'b0}}, {(DATA_WIDTH/2){1'b1}}};
\`\`\`

### Test Bench [#test-bench]

\`\`\`verilog
always begin
    clk = 0;
    forever #DELAY clk = ~clk;
end
\`\`\`

\`\`\`verilog
reg clock;
integer no_of_clocks;

parameter CLOCK_PERIOD = 5;
parameter TIME = 50000;

initial no_of_clocks = 0;
initial clock = 1'b0;

always #(CLOCK_PERIOD/2.0) clock = ~clock;

always @(posedge clock)
    no_of_clocks = no_of_clocks +1 ;

initial begin
    #TIME;
    $display("End of simulation time is %d ,
      total number of clocks seen is %d expected is %d",$time,no_of_clocks,($time/5));
    $finish;
end
\`\`\`

## References [#references]

- Verilog HDL [guide](https://hom-wang.gitbooks.io/verilog-hdl/content/Chapter_07.html).
`:null}var a=e=>[{content:`不可综合结构`,id:`不可综合结构`},{content:`initial: 只用于 test bench`},{content:`events: Events 同步测试各个组件`},{content:`real: Real 数据类型不可综合`},{content:`time: Time 数据类型不可综合`},{content:`force/release`},{content:`assign(reg)/deassign(reg)`},{content:`fork join`},{content:`primitive: 只有门级的原语（primitives）可综合`},{content:`table: 用户自定义原语（UDP）及 table 不可综合`},{content:"`#1` 延迟只用于仿真，综合器直接忽略延迟"},{content:`混合编程`,id:`混合编程`},{content:`内部变量用 assign 赋值`},{content:`输出变量通过监听 内部变量 改变输出值`},{content:`上升沿/下降沿`,id:`上升沿下降沿`},{content:`Parameter`,id:`parameter`},{content:`只在定义的模块内部起作用`},{content:`Overload Method`,id:`overload-method`},{content:`Constant Variable`,id:`constant-variable`},{content:`Test Bench`,id:`test-bench`},{content:`References`,id:`references`},{content:`Verilog HDL guide.`}],o=e=>[{depth:2,url:`#不可综合结构`,title:n.jsx(n.Fragment,{children:`不可综合结构`})},{depth:2,url:`#混合编程`,title:n.jsx(n.Fragment,{children:`混合编程`})},{depth:2,url:`#上升沿下降沿`,title:n.jsx(n.Fragment,{children:`上升沿/下降沿`})},{depth:2,url:`#parameter`,title:n.jsx(n.Fragment,{children:`Parameter`})},{depth:3,url:`#overload-method`,title:n.jsx(n.Fragment,{children:`Overload Method`})},{depth:3,url:`#constant-variable`,title:n.jsx(n.Fragment,{children:`Constant Variable`})},{depth:3,url:`#test-bench`,title:n.jsx(n.Fragment,{children:`Test Bench`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`不可综合结构`,children:`不可综合结构`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`initial: 只用于 test bench`}),`
`,n.jsx(t.li,{children:`events: Events 同步测试各个组件`}),`
`,n.jsx(t.li,{children:`real: Real 数据类型不可综合`}),`
`,n.jsx(t.li,{children:`time: Time 数据类型不可综合`}),`
`,n.jsx(t.li,{children:`force/release`}),`
`,n.jsx(t.li,{children:`assign(reg)/deassign(reg)`}),`
`,n.jsx(t.li,{children:`fork join`}),`
`,n.jsx(t.li,{children:`primitive: 只有门级的原语（primitives）可综合`}),`
`,n.jsx(t.li,{children:`table: 用户自定义原语（UDP）及 table 不可综合`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`#1`}),` 延迟只用于仿真，综合器直接忽略延迟`]}),`
`]}),`
`,n.jsx(t.h2,{id:`混合编程`,children:`混合编程`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`内部变量用 assign 赋值`}),`
`,n.jsx(t.li,{children:`输出变量通过监听 内部变量 改变输出值`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    assign </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT0 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    assign </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        AOut </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        BOut </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DT1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`上升沿下降沿`,children:`上升沿/下降沿`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">posedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">or negedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">...</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`parameter`,children:`Parameter`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`只在定义的模块内部起作用`}),`
`]}),`
`,n.jsx(t.h3,{id:`overload-method`,children:`Overload Method`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">data_path</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">parameter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    output </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ......</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">data_path_tb</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    data_path </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DUT </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    ......</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`constant-variable`,children:`Constant Variable`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset_value </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{{(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">){</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_WIDTH</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">){</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}}}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`test-bench`,children:`Test Bench`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">always begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    clk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    forever </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">DELAY </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">end</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">integer </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no_of_clocks</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">parameter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLOCK_PERIOD </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">parameter </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">TIME </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">50000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">initial </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no_of_clocks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">initial </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1&#x27;b0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">CLOCK_PERIOD</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2.0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clock </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= ~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">posedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clock</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    no_of_clocks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no_of_clocks </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">initial begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    #</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">TIME</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    $display</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;End of simulation time is %d ,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">      total number of clocks seen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">is </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">d expected </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">is </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;,$time,no_of_clocks,($time/5));</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    $finish</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">end</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Verilog HDL `,n.jsx(t.a,{href:`https://hom-wang.gitbooks.io/verilog-hdl/content/Chapter_07.html`,children:`guide`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};