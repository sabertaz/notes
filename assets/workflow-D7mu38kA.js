import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Workflow`,tags:[`Language`,`Verilog`,`FPGA`]};function i(e){return t()?`## Create Project [#create-project]

- \`.v\` (sources)
- \`.xdc\` (constraints)

## RTL Analysis [#rtl-analysis]

Schematic

## Simulate Design [#simulate-design]

- \`_tb.v\`: test bench
- simulation options: 500ns
- Scopes -> dut -> swt/led
- Schematic

## Synthesize Design [#synthesize-design]

Schematic

## Implement Design [#implement-design]

Schematic

## Post-Implementation Timing Simulate Design [#post-implementation-timing-simulate-design]

## Generate Bit Stream [#generate-bit-stream]

## Testing and Verification [#testing-and-verification]

low-level (circuit) simulation is much slower than high-level (C, HDL) simulation:

- check only functionality at high level (C, HDL)
- check only timing, power at low level (circuit)

\`\`\`verilog
module testBench();
  reg         clk, reset;           // clock and reset are internal
  reg         a, b, c, yExpected;   // values from testVectors
  wire        y;                    // output of circuit
  reg  [31:0] vectorNum, errors;    // bookkeeping variables
  reg  [3:0]  testVectors[10000:0]; // array of testVectors

  // instantiate device under test
  sillyFunction dut(.a(a), .b(b), .c(c), .y(y) );

  // generate clock
  always     // no sensitivity list, so it always executes
    begin
      clk = 1; #5; clk = 0; #5;     // 10ns period
    end

  // at start of test, load vectors and pulse reset
  initial   // Only executes once
  begin
    $readmemb("example.tv", testVectors); // Read vectors: e.g. 000_0 001_1 ... xxx_x
    vectorNum = 0; errors = 0;            // Initialize
    reset = 1; #27; reset = 0;            // Apply reset wait
  end

  // Note: $readmemh reads testVector files written in
  // hexadecimal
  // apply test vectors on rising edge of clk
  always @(posedge clk)
  begin
    #1; {a, b, c, yExpected} = testVectors[vectorNum];
  end

  always @(negedge clk)
  begin
    if (~reset) // don't test during reset
    begin
      if (y !== yExpected)
      begin
        $display("Error: inputs = %b", {a, b, c});
        $display("  outputs = %b (%b exp)",y,yExpected);
        errors = errors + 1;
      end

      // increment array index and read next testVector
      vectorNum = vectorNum + 1;

      if (testVectors[vectorNum] === 4'bx)
      begin
        $display("%d tests completed with %d errors", vectorNum, errors);
        $finish;                 // End simulation
      end
    end
  end
endmodule
\`\`\`
`:null}var a=e=>[{content:`Create Project`,id:`create-project`},{content:"`.v` (sources)"},{content:"`.xdc` (constraints)"},{content:`RTL Analysis`,id:`rtl-analysis`},{content:`Schematic`},{content:`Simulate Design`,id:`simulate-design`},{content:"`_tb.v`: test bench"},{content:`simulation options: 500ns`},{content:`Scopes -> dut -> swt/led`},{content:`Schematic`},{content:`Synthesize Design`,id:`synthesize-design`},{content:`Schematic`},{content:`Implement Design`,id:`implement-design`},{content:`Schematic`},{content:`Post-Implementation Timing Simulate Design`,id:`post-implementation-timing-simulate-design`},{content:`Generate Bit Stream`,id:`generate-bit-stream`},{content:`Testing and Verification`,id:`testing-and-verification`},{content:`low-level (circuit) simulation is much slower than high-level (C, HDL) simulation:`},{content:`check only functionality at high level (C, HDL)`},{content:`check only timing, power at low level (circuit)`}],o=e=>[{depth:2,url:`#create-project`,title:n.jsx(n.Fragment,{children:`Create Project`})},{depth:2,url:`#rtl-analysis`,title:n.jsx(n.Fragment,{children:`RTL Analysis`})},{depth:2,url:`#simulate-design`,title:n.jsx(n.Fragment,{children:`Simulate Design`})},{depth:2,url:`#synthesize-design`,title:n.jsx(n.Fragment,{children:`Synthesize Design`})},{depth:2,url:`#implement-design`,title:n.jsx(n.Fragment,{children:`Implement Design`})},{depth:2,url:`#post-implementation-timing-simulate-design`,title:n.jsx(n.Fragment,{children:`Post-Implementation Timing Simulate Design`})},{depth:2,url:`#generate-bit-stream`,title:n.jsx(n.Fragment,{children:`Generate Bit Stream`})},{depth:2,url:`#testing-and-verification`,title:n.jsx(n.Fragment,{children:`Testing and Verification`})}];function s(e){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`create-project`,children:`Create Project`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`.v`}),` (sources)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`.xdc`}),` (constraints)`]}),`
`]}),`
`,n.jsx(t.h2,{id:`rtl-analysis`,children:`RTL Analysis`}),`
`,n.jsx(t.p,{children:`Schematic`}),`
`,n.jsx(t.h2,{id:`simulate-design`,children:`Simulate Design`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`_tb.v`}),`: test bench`]}),`
`,n.jsx(t.li,{children:`simulation options: 500ns`}),`
`,n.jsx(t.li,{children:`Scopes -> dut -> swt/led`}),`
`,n.jsx(t.li,{children:`Schematic`}),`
`]}),`
`,n.jsx(t.h2,{id:`synthesize-design`,children:`Synthesize Design`}),`
`,n.jsx(t.p,{children:`Schematic`}),`
`,n.jsx(t.h2,{id:`implement-design`,children:`Implement Design`}),`
`,n.jsx(t.p,{children:`Schematic`}),`
`,n.jsx(t.h2,{id:`post-implementation-timing-simulate-design`,children:`Post-Implementation Timing Simulate Design`}),`
`,n.jsx(t.h2,{id:`generate-bit-stream`,children:`Generate Bit Stream`}),`
`,n.jsx(t.h2,{id:`testing-and-verification`,children:`Testing and Verification`}),`
`,n.jsx(t.p,{children:`low-level (circuit) simulation is much slower than high-level (C, HDL) simulation:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`check only functionality at high level (C, HDL)`}),`
`,n.jsx(t.li,{children:`check only timing, power at low level (circuit)`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">module </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">testBench</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  reg         </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;           </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// clock and reset are internal</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  reg         </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yExpected</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// values from testVectors</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  wire        </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;                    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// output of circuit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  reg  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">31</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vectorNum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errors</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// bookkeeping variables</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  reg  </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">testVectors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// array of testVectors</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // instantiate device under test</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sillyFunction </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dut</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) )</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // generate clock</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  always     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// no sensitivity list, so it always executes</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    begin</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      clk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 10ns period</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // at start of test, load vectors and pulse reset</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  initial   </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Only executes once</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  begin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    $readmemb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;example.tv&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">testVectors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Read vectors: e.g. 000_0 001_1 ... xxx_x</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    vectorNum </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errors </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;            </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Initialize</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    reset </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">#</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">27</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;            </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// Apply reset wait</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  end</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // Note: $readmemh reads testVector files written in</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // hexadecimal</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  // apply test vectors on rising edge of clk</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">posedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    #</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yExpected</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">} </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">testVectors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vectorNum</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  end</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  always </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">negedge </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clk</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">reset</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// don&#x27;t test during reset</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    begin</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!== </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yExpected</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      begin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        $display</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Error: inputs = %b&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">})</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        $display</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;  outputs = %b (%b exp)&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yExpected</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        errors </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errors </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      end</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">      // increment array index and read next testVector</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      vectorNum </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vectorNum </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">testVectors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vectorNum</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4&#x27;bx</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      begin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        $display</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;%d tests completed with %d errors&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vectorNum</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">errors</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        $finish</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;                 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// End simulation</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  end</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">endmodule</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};