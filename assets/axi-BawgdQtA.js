import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/axi-read-burst-DXfla2uZ.png`,i=`/notes/assets/axi-write-burst-B5DG3SM3.png`,a={title:`AXI Protocol`,tags:[`Language`,`Verilog`,`AXI`]};function o(e){return t()?n.jsxs(n.Fragment,{children:[`Advanced eXtensible Interface Protocol:

- handshake protocol: ready-valid protocol

## Channels [#channels]

### Read Address [#read-address]

- arburst: burst type
- araddr: start address
- arlen: (# of transfers) - 1
- arsize: bytes/transfer
- arready (memory to host)
- arvalid

### Read Data [#read-data]

- rdata: data
- rresp: response (failure check)
- rlast: flag for last piece of data
- rready (host to memory)
- rvalid

### Write Address [#write-address]

- awburst: burst type
- awaddr: start address
- awlen: (# of transfers) - 1
- awsize: bytes/transfer
- awready (memory to host)
- awvalid

### Write Data [#write-data]

- wdata: data
- wstrb: write strobe -> write mask (1 bit mask for 1 byte data)
- wlast: flag for last piece of data
- wready (memory to host)
- wvalid

### Write Response [#write-response]

- bresp: response (failure check)
- bready (host to memory)
- bvalid

## Burst [#burst]

| AxBURST[1:0] | Burst Type |
| -----------: | :--------- |
|         0b00 | FIXED      |
|         0b01 | INCR       |
|         0b10 | WRAP       |
|         0b11 | Reserved   |

burst length = AxLEN[7:0] + 1 (up to 256 transfers in each burst)

| AxSIZE[2:0] | Bytes in Transfer |
| ----------: | ----------------: |
|       0b000 |                 1 |
|       0b001 |                 2 |
|       0b010 |                 4 |
|       0b011 |                 8 |
|       0b100 |                16 |
|       0b101 |                32 |
|       0b110 |                64 |
|       0b111 |               128 |

### Read [#read]

![Read Burst Example](<`,r.src??r,`> "Read Burst Example")

### Write [#write]

![Write Burst Example](<`,i.src??i,`> "Write Burst Example")
`]}):null}var s=e=>[{content:`Advanced eXtensible Interface Protocol:`},{content:`handshake protocol: ready-valid protocol`},{content:`Channels`,id:`channels`},{content:`Read Address`,id:`read-address`},{content:`arburst: burst type`},{content:`araddr: start address`},{content:`arlen: (# of transfers) - 1`},{content:`arsize: bytes/transfer`},{content:`arready (memory to host)`},{content:`arvalid`},{content:`Read Data`,id:`read-data`},{content:`rdata: data`},{content:`rresp: response (failure check)`},{content:`rlast: flag for last piece of data`},{content:`rready (host to memory)`},{content:`rvalid`},{content:`Write Address`,id:`write-address`},{content:`awburst: burst type`},{content:`awaddr: start address`},{content:`awlen: (# of transfers) - 1`},{content:`awsize: bytes/transfer`},{content:`awready (memory to host)`},{content:`awvalid`},{content:`Write Data`,id:`write-data`},{content:`wdata: data`},{content:`wstrb: write strobe -> write mask (1 bit mask for 1 byte data)`},{content:`wlast: flag for last piece of data`},{content:`wready (memory to host)`},{content:`wvalid`},{content:`Write Response`,id:`write-response`},{content:`bresp: response (failure check)`},{content:`bready (host to memory)`},{content:`bvalid`},{content:`Burst`,id:`burst`},{content:`| AxBURST[1:0] | Burst Type |
| ------------ | ---------- |
| 0b00         | FIXED      |`,table:`table-0`},{content:`| AxBURST[1:0] | Burst Type |
| ------------ | ---------- |
| 0b01         | INCR       |`,table:`table-0`},{content:`| AxBURST[1:0] | Burst Type |
| ------------ | ---------- |
| 0b10         | WRAP       |`,table:`table-0`},{content:`| AxBURST[1:0] | Burst Type |
| ------------ | ---------- |
| 0b11         | Reserved   |`,table:`table-0`},{content:`burst length = AxLEN[7:0] + 1 (up to 256 transfers in each burst)`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b000       | 1                 |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b001       | 2                 |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b010       | 4                 |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b011       | 8                 |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b100       | 16                |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b101       | 32                |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b110       | 64                |`,table:`table-1`},{content:`| AxSIZE[2:0] | Bytes in Transfer |
| ----------- | ----------------- |
| 0b111       | 128               |`,table:`table-1`},{content:`Read`,id:`read`},{content:`Write`,id:`write`}],c=e=>[{depth:2,url:`#channels`,title:n.jsx(n.Fragment,{children:`Channels`})},{depth:3,url:`#read-address`,title:n.jsx(n.Fragment,{children:`Read Address`})},{depth:3,url:`#read-data`,title:n.jsx(n.Fragment,{children:`Read Data`})},{depth:3,url:`#write-address`,title:n.jsx(n.Fragment,{children:`Write Address`})},{depth:3,url:`#write-data`,title:n.jsx(n.Fragment,{children:`Write Data`})},{depth:3,url:`#write-response`,title:n.jsx(n.Fragment,{children:`Write Response`})},{depth:2,url:`#burst`,title:n.jsx(n.Fragment,{children:`Burst`})},{depth:3,url:`#read`,title:n.jsx(n.Fragment,{children:`Read`})},{depth:3,url:`#write`,title:n.jsx(n.Fragment,{children:`Write`})}];function l(e){let t={h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.p,{children:`Advanced eXtensible Interface Protocol:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`handshake protocol: ready-valid protocol`}),`
`]}),`
`,n.jsx(t.h2,{id:`channels`,children:`Channels`}),`
`,n.jsx(t.h3,{id:`read-address`,children:`Read Address`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`arburst: burst type`}),`
`,n.jsx(t.li,{children:`araddr: start address`}),`
`,n.jsx(t.li,{children:`arlen: (# of transfers) - 1`}),`
`,n.jsx(t.li,{children:`arsize: bytes/transfer`}),`
`,n.jsx(t.li,{children:`arready (memory to host)`}),`
`,n.jsx(t.li,{children:`arvalid`}),`
`]}),`
`,n.jsx(t.h3,{id:`read-data`,children:`Read Data`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`rdata: data`}),`
`,n.jsx(t.li,{children:`rresp: response (failure check)`}),`
`,n.jsx(t.li,{children:`rlast: flag for last piece of data`}),`
`,n.jsx(t.li,{children:`rready (host to memory)`}),`
`,n.jsx(t.li,{children:`rvalid`}),`
`]}),`
`,n.jsx(t.h3,{id:`write-address`,children:`Write Address`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`awburst: burst type`}),`
`,n.jsx(t.li,{children:`awaddr: start address`}),`
`,n.jsx(t.li,{children:`awlen: (# of transfers) - 1`}),`
`,n.jsx(t.li,{children:`awsize: bytes/transfer`}),`
`,n.jsx(t.li,{children:`awready (memory to host)`}),`
`,n.jsx(t.li,{children:`awvalid`}),`
`]}),`
`,n.jsx(t.h3,{id:`write-data`,children:`Write Data`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`wdata: data`}),`
`,n.jsx(t.li,{children:`wstrb: write strobe -> write mask (1 bit mask for 1 byte data)`}),`
`,n.jsx(t.li,{children:`wlast: flag for last piece of data`}),`
`,n.jsx(t.li,{children:`wready (memory to host)`}),`
`,n.jsx(t.li,{children:`wvalid`}),`
`]}),`
`,n.jsx(t.h3,{id:`write-response`,children:`Write Response`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`bresp: response (failure check)`}),`
`,n.jsx(t.li,{children:`bready (host to memory)`}),`
`,n.jsx(t.li,{children:`bvalid`}),`
`]}),`
`,n.jsx(t.h2,{id:`burst`,children:`Burst`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsxs(t.th,{style:{textAlign:`right`},children:[`AxBURST[1`,`:0`,`]`]}),n.jsx(t.th,{style:{textAlign:`left`},children:`Burst Type`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b00`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FIXED`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b01`}),n.jsx(t.td,{style:{textAlign:`left`},children:`INCR`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b10`}),n.jsx(t.td,{style:{textAlign:`left`},children:`WRAP`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b11`}),n.jsx(t.td,{style:{textAlign:`left`},children:`Reserved`})]})]})]}),`
`,n.jsxs(t.p,{children:[`burst length = AxLEN[7`,`:0`,`] + 1 (up to 256 transfers in each burst)`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsxs(t.th,{style:{textAlign:`right`},children:[`AxSIZE[2`,`:0`,`]`]}),n.jsx(t.th,{style:{textAlign:`right`},children:`Bytes in Transfer`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b000`}),n.jsx(t.td,{style:{textAlign:`right`},children:`1`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b001`}),n.jsx(t.td,{style:{textAlign:`right`},children:`2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b010`}),n.jsx(t.td,{style:{textAlign:`right`},children:`4`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b011`}),n.jsx(t.td,{style:{textAlign:`right`},children:`8`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b100`}),n.jsx(t.td,{style:{textAlign:`right`},children:`16`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b101`}),n.jsx(t.td,{style:{textAlign:`right`},children:`32`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b110`}),n.jsx(t.td,{style:{textAlign:`right`},children:`64`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`right`},children:`0b111`}),n.jsx(t.td,{style:{textAlign:`right`},children:`128`})]})]})]}),`
`,n.jsx(t.h3,{id:`read`,children:`Read`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Read Burst Example`,src:r,title:`Read Burst Example`})}),`
`,n.jsx(t.h3,{id:`write`,children:`Write`}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Write Burst Example`,src:i,title:`Write Burst Example`})})]})}function u(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(l,{...e})}):l(e)}var d=new Date(1798796683e3);export{o as _markdown,u as default,a as frontmatter,d as lastModified,s as structuredData,c as toc};