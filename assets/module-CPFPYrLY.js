import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Module`,tags:[`Language`,`Verilog`,`Module`,`Function`,`Task`]};function i(e){return t()?`- Inout(Net) -> (Net)Module(Net) -> Inout(Net)
- Input(Net/Register) -> (Net)Module(Net/Register) -> Output(Net)

\`\`\`verilog
module moduleName( In1, In2, Out1, Out2, InOut1);
    // 输入输出定义: 说明端口是输入还是输出
    input In1, In2;
    output Out1, Out2;
    inout InOut1;

    // 数据类型定义: 说明端口数据类型 - Net/Register
    wire In1, In2, Out1;
    wire InOut1;
    reg Out2;
    // Instantiation of lower level modules
    Design u_2(.(端口(信号1), .(端口2(信号2), .(端口3(信号3));

    // Functionality

    // 三种层次的描述: 逻辑层次(Gate Level), 数据流层次(Dataflow Level), 行为层次(Behavior Level)
    // and/or - gate level
    and and1( Out1, In1, In2);
    // assign - dataflow level
    assign #2 Out1 = In1 & In2;
    // always/initial - behavior level
    always @(*)
        begin
            Out2 = In1 & In2
        end

    // Timing specification

endmodule
\`\`\`

## 外部端口 [#外部端口]

- 封装内部端口,装饰者模式
- 一个内部端口可与多个外部端口相连

\`\`\`verilog
module scram_b (
    .data(arb),
    .control(ctrl),
    .mem_word(mem_blk),
    .addr(byte)
);

    input [0:3] arb;
    input ctrl;
    input [8:0] mem_blk;
    output [0:3] byte;

endmodule
\`\`\`

## Function [#function]

- 不含时间/事件控制
- 至少 1 个输入
- 至多 1 个输出
- 只含行为模块
- 只含阻塞赋值语句

\`\`\`verilog
function  [7: 0]  aligned_word;    // function declaration
    input  [7: 0]  word;
    begin
      aligned_word = word;
      if (aligned_word != 0)
        while (aligned_word[7] == 0) aligned_word = aligned_word << 1;
    end
  endfunction
\`\`\`

\`\`\`verilog
module arithmetic_unit (result_1, result_2, operand_1, operand_2,);
  output   [4: 0] result_1;
  output  [3: 0] result_2;
  input   [3: 0] operand_1, operand_2;
  assign result_1 = sum_of_operands (operand_1, operand_2);
  assign result_2 = larger_operand (operand_1, operand_2);

  function [4: 0] sum_of_operands(input [3:0] operand_1, operand_2);
    sum_of_operands = operand_1 + operand_2;
  endfunction

  function [3: 0] larger_operand(input [3:0] operand_1, operand_2);
    larger_operand = (operand_1 >= operand_2) ? operand_1 : operand_2;
  endfunction
endmodule
\`\`\`

## Task [#task]

将测试流程分为多个任务:

- 初始化任务
- 模拟生成任务
- 自我检查任务

\`\`\`verilog
module adder_task (c_out, sum, clk, reset, c_in, data_a, data_b);
  output reg [3: 0]  sum;
  output reg  c_out;
  input  [3: 0]  data_a, data_b;
  input   clk, reset, c_in;

  always @(posedge clk or posedge reset) begin
    if (reset) {c_out, sum} <= 0;
    else add_values (sum, c_out, data_a, data_b, c_in); // invoke task
  end
  task add_values; // task declaration
    output reg [3: 0]  SUM;
    output reg  C_OUT;
    input  [3: 0]  DATA_A, DATA_B;
    input   C_IN;
            {C_OUT, SUM} = DATA_A + (DATA_B + C_IN);
   endtask
endmodule
\`\`\`

常用的 task 有: $display("fmt", ...), $monitor("fmt", ...), $time, $finish
`:null}var a=e=>[{content:`Inout(Net) -> (Net)Module(Net) -> Inout(Net)`},{content:`Input(Net/Register) -> (Net)Module(Net/Register) -> Output(Net)`},{content:`外部端口`,id:`外部端口`},{content:`封装内部端口,装饰者模式`},{content:`一个内部端口可与多个外部端口相连`},{content:`Function`,id:`function`},{content:`不含时间/事件控制`},{content:`至少 1 个输入`},{content:`至多 1 个输出`},{content:`只含行为模块`},{content:`只含阻塞赋值语句`},{content:`Task`,id:`task`},{content:`将测试流程分为多个任务:`},{content:`初始化任务`},{content:`模拟生成任务`},{content:`自我检查任务`},{content:`常用的 task 有: $display("fmt", ...), $monitor("fmt", ...), $time, $finish`}],o=e=>[{depth:2,url:`#外部端口`,title:n.jsx(n.Fragment,{children:`外部端口`})},{depth:2,url:`#function`,title:n.jsx(n.Fragment,{children:`Function`})},{depth:2,url:`#task`,title:n.jsx(n.Fragment,{children:`Task`})}];function s(e){let t={annotation:`annotation`,code:`code`,h2:`h2`,li:`li`,math:`math`,mi:`mi`,mo:`mo`,mrow:`mrow`,p:`p`,pre:`pre`,semantics:`semantics`,span:`span`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Inout(Net) -> (Net)Module(Net) -> Inout(Net)`}),`
`,n.jsx(t.li,{children:`Input(Net/Register) -> (Net)Module(Net/Register) -> Output(Net)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">moduleName</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">InOut1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 输入输出定义: 说明端口是输入还是输出</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    output </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    inout </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">InOut1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 数据类型定义: 说明端口数据类型 - Net/Register</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    wire </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    wire </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">InOut1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    reg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Instantiation of lower level modules</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Design </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">u_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">端口</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">信号1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">端口2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">信号2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">端口3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">信号3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Functionality</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // 三种层次的描述: 逻辑层次(Gate Level), 数据流层次(Dataflow Level), 行为层次(Behavior Level)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // and/or - gate level</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    and </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">and1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // assign - dataflow level</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    assign </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Out1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // always/initial - behavior level</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            Out2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">In2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        end</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    // Timing specification</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`外部端口`,children:`外部端口`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`封装内部端口,装饰者模式`}),`
`,n.jsx(t.li,{children:`一个内部端口可与多个外部端口相连`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scram_b </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">control</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctrl</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">mem_word</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mem_blk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">addr</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">arb</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctrl</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mem_blk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    output </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">byte</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`function`,children:`Function`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`不含时间/事件控制`}),`
`,n.jsx(t.li,{children:`至少 1 个输入`}),`
`,n.jsx(t.li,{children:`至多 1 个输出`}),`
`,n.jsx(t.li,{children:`只含行为模块`}),`
`,n.jsx(t.li,{children:`只含阻塞赋值语句`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aligned_word</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// function declaration</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">word</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      aligned_word </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">word</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aligned_word </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aligned_word</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aligned_word </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aligned_word </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  endfunction</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">arithmetic_unit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  output   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  output  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  input   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  assign </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sum_of_operands </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  assign </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result_2 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">larger_operand </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sum_of_operands</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    sum_of_operands </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  endfunction</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  function </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">larger_operand</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    larger_operand </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">operand_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  endfunction</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`task`,children:`Task`}),`
`,n.jsx(t.p,{children:`将测试流程分为多个任务:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`初始化任务`}),`
`,n.jsx(t.li,{children:`模拟生成任务`}),`
`,n.jsx(t.li,{children:`自我检查任务`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">adder_task </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_in</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  output </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reg </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  output </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reg  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  input  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  input   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_in</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">posedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">or posedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) {</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sum</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add_values </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_out</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">data_b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c_in</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// invoke task</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  task </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">add_values</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// task declaration</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    output </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reg </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SUM</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    output </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reg  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">C_OUT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_A</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_B</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    input   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">C_IN</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">            {</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">C_OUT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SUM</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_A </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATA_B </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">C_IN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">   endtask</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`常用的 task 有: `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`d`}),n.jsx(t.mi,{children:`i`}),n.jsx(t.mi,{children:`s`}),n.jsx(t.mi,{children:`p`}),n.jsx(t.mi,{children:`l`}),n.jsx(t.mi,{children:`a`}),n.jsx(t.mi,{children:`y`}),n.jsx(t.mo,{stretchy:`false`,children:`(`}),n.jsx(t.mi,{mathvariant:`normal`,children:`"`}),n.jsx(t.mi,{children:`f`}),n.jsx(t.mi,{children:`m`}),n.jsx(t.mi,{children:`t`}),n.jsx(t.mi,{mathvariant:`normal`,children:`"`}),n.jsx(t.mo,{separator:`true`,children:`,`}),n.jsx(t.mi,{mathvariant:`normal`,children:`.`}),n.jsx(t.mi,{mathvariant:`normal`,children:`.`}),n.jsx(t.mi,{mathvariant:`normal`,children:`.`}),n.jsx(t.mo,{stretchy:`false`,children:`)`}),n.jsx(t.mo,{separator:`true`,children:`,`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`display("fmt", ...), `})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`1em`,verticalAlign:`-0.25em`}}),n.jsx(t.span,{className:`mord mathnormal`,children:`d`}),n.jsx(t.span,{className:`mord mathnormal`,children:`i`}),n.jsx(t.span,{className:`mord mathnormal`,children:`s`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0197em`},children:`pl`}),n.jsx(t.span,{className:`mord mathnormal`,children:`a`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.0359em`},children:`y`}),n.jsx(t.span,{className:`mopen`,children:`(`}),n.jsx(t.span,{className:`mord`,children:`"`}),n.jsx(t.span,{className:`mord mathnormal`,style:{marginRight:`0.1076em`},children:`f`}),n.jsx(t.span,{className:`mord mathnormal`,children:`m`}),n.jsx(t.span,{className:`mord mathnormal`,children:`t`}),n.jsx(t.span,{className:`mord`,children:`"`}),n.jsx(t.span,{className:`mpunct`,children:`,`}),n.jsx(t.span,{className:`mspace`,style:{marginRight:`0.1667em`}}),n.jsx(t.span,{className:`mord`,children:`...`}),n.jsx(t.span,{className:`mclose`,children:`)`}),n.jsx(t.span,{className:`mpunct`,children:`,`})]})})]}),`monitor("fmt", ...), `,n.jsxs(t.span,{className:`katex`,children:[n.jsx(t.span,{className:`katex-mathml`,children:n.jsx(t.math,{xmlns:`http://www.w3.org/1998/Math/MathML`,children:n.jsxs(t.semantics,{children:[n.jsxs(t.mrow,{children:[n.jsx(t.mi,{children:`t`}),n.jsx(t.mi,{children:`i`}),n.jsx(t.mi,{children:`m`}),n.jsx(t.mi,{children:`e`}),n.jsx(t.mo,{separator:`true`,children:`,`})]}),n.jsx(t.annotation,{encoding:`application/x-tex`,children:`time, `})]})})}),n.jsx(t.span,{className:`katex-html`,"aria-hidden":`true`,children:n.jsxs(t.span,{className:`base`,children:[n.jsx(t.span,{className:`strut`,style:{height:`0.854em`,verticalAlign:`-0.1944em`}}),n.jsx(t.span,{className:`mord mathnormal`,children:`t`}),n.jsx(t.span,{className:`mord mathnormal`,children:`im`}),n.jsx(t.span,{className:`mord mathnormal`,children:`e`}),n.jsx(t.span,{className:`mpunct`,children:`,`})]})})]}),`finish`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};