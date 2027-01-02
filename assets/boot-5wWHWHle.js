import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Boot`,tags:[`CS`,`System`,`OS`,`Boot`]};function i(e){return t()?`## GCC Inline Assembly [#gcc-inline-assembly]

\`\`\`cpp
asm ( assembler template // assembly language
  :=output operands // 约定输出
  :input operands // 约定输入
  :clobbers // 约定插入
);
\`\`\`

constraints:

- m/v/o = memory
- r = register
- Q = ea/b/c/dx
- a = eax
- b = ebx
- c = ecx
- d = edx
- D = edi
- S = esi
- 0/n = first/nth constraints

## Sequence [#sequence]

寄存器 -> BIOS -> Boot Loader

## Registers [#registers]

- CF: 初值 F000H
- EIP: 初值 FFF0H

(FFF)F0000H+FFF0H = FFFFFFF0H,
BIOS 的 EPROM(Erasable Programmable Read Only Memory) 处
加电后第一条指令一般是 ljmp(实模式下, 内存 !MB), 跳转地址为 \`CF<<4+EIP\`,
跳转至 BIOS 例行程序起始点.

## BIOS [#bios]

- 基本输入输出程序
- 系统设置信息
- 开机后自检程序
- 系统自启动程序

BIOS 根据设置(硬盘/U 盘/网络启动),
加载存储设备的主引导扇区(Master Boot Record)(第一个扇区)的 512 字节至内存 0x7c00 处,
开始执行第一条指令(Boot Loader)

## Loader [#loader]

实模式与保护模式带来的问题:

- 在实模式的寻址模式中, 令物理地址为 16 位段寄存器左移 4 位加 16 位逻辑地址的偏移所得的 20 位地址
- 若要访问 1MB 之后的内存, 则必须开启 A20 Line 开关(关闭 wrap around),
  将 32 位地址总线打开, 并进入保护模式(Protect Mode)
- 在实模式中, 0~4KB 为中断向量表保留, 640KB ~ 1MB 为显存与 BIOS 保留, 实际可用的内存只有 636KB
- 考虑到日后内核镜像的体积有超过 1MB 的可能, 所以将其装载到物理地址 1MB(0x100000) 之后连续的一块内存中更好.
- 若要装载内核到物理地址 1MB 之后(实模式下无法访问), 可在实模式中暂时将其装载到一个临时位置, 待进入保护模式之后再移动至合适位置

解决方案:

- 将内核镜像装入内存临时地址
- 开启保护模式
- 移动内核镜像至 1MB 之后合适位置
- 跳转至内核入口(\`jmp addr\` 用以修改 cs:eip)

### Flags [#flags]

lab1/tools/sign.c:

- 有效字节小于 510 bytes
- 结尾为 0x55aa
- 总计字节小于 512 bytes

### 基本功能 [#基本功能]

- 切换到保护模式, 启动段机制
- 通过 8042 键盘控制器的端口, 开启 A20, 关闭 memory wrap around, 获取足够内存空间

\`\`\`cpp
; 键盘控制器的命令
; 0xD0 Read Output Port
; 0xD1 Write Output Port
; 0xDD Enable A20 Address Line
; 0xDF Disable A20 Address Line
; 0x60 - 数据端口, 0x64 - 命令端口
call  empty_8042
mov   al,0xd1
out   0x64,al
call  empty_8042
mov   al,0xdf
out   0x60,al
call  empty_8042

empty_8042:
    dw    00ebh, 00ebh
    in    al,64h
    test  al,2
    jnz   empty_8042
    ret
\`\`\`

- 置 cr0 保护模式标志位(bit0) 为 1
- 加载全局描述符表
- 设置各个通用寄存器与段寄存器

- 从硬盘上加载 某种(kernel in ELF) 格式的 os kernel(在硬盘中紧邻 MBR) 至内存的固定区域
- 跳转到 os kernel 的入口点(entry point), 转移控制权至 os

### 保护模式与段机制 [#保护模式与段机制]

- CS -> 全局描述符表(其起始地址与表大小位于 gdt 寄存器中)某项(每项存有 base/limit 等信息)
  -> 局部描述符表 -> 段选择子(段的基本信息) -> 基址+EIP -> 线性地址 ---页机制---> 物理地址
- 将 cr0 寄存器 bit0 置为 1, 表示进入了保护模式, 段机制开始起作用

## Bochs [#bochs]

### Installation [#installation]

\`\`\`bash
wget
\\ http://sourceforge.net/projects/bochs/files/bochs/2.5.1/bochs-2.5.1.tar.gz/download
\\ -O bochs.tar.gz
tar -xvfz bochs.tar.gz
cd bochs-2.5.1
./configure --enable-debugger --enable-debugger-gui --enable-disasm --with-x --with-term
make
sudo cp ./bochs /usr/bin/bochs-dbg
\`\`\`

### Configuration [#configuration]

\`\`\`bash
# BIOS与VGA镜像
romimage: file=/usr/share/bochs/BIOS-bochs-latest
vgaromimage: file=/usr/share/bochs/VGABIOS-lgpl-latest
# 内存大小
megs: 128
# 软盘镜像
floppya: 1_44=bin/kernel.images, status=inserted
# 硬盘镜像
ata0-master: type=disk, path="bin/rootfs.images",
\\ mode=flat, cylinders=2, heads=16, spt=63
# 引导方式(软盘)
boot: a
# 日志输出
log: .bochsout
panic: action=ask
error: action=report
info: action=report
debug: action=ignore
# 杂项
vga_update_interval: 300000
keyboard_serial_delay: 250
keyboard_paste_delay: 100000
mouse: enabled=0
private_colormap: enabled=0
fullscreen: enabled=0
screenmode: name="sample"
keyboard_mapping: enabled=0, map=
keyboard_type: at
# 符号表(调试用)
debug_symbols: file=main.sym
# 键盘类型
keyboard_type: at
\`\`\`

### Run [#run]

\`\`\`bash
bochs -q -f .bochsrc
\`\`\`

- b,vb,lb 分别为物理地址、虚拟地址、逻辑地址设置断点
- c 持续执行，直到遇到断点或者错误
- n 下一步执行
- step 单步执行
- r 显示当前寄存器的值
- sreg 显示当前的段寄存器的值
- info gdt, info idt, info tss, info tab 分别显示当前的 GDT、IDT、TSS、页表信息
- print-stack 打印当前栈顶的值
- help 显示帮助

## GNU Linker [#gnu-linker]

\`ld\`:

\`\`\`cpp
ENTRY(kmain)
SECTIONS {
    __bios__ = 0xa0000; # 绑定BIOS保留内存的地址到__bios__
    vgamem = 0xb8000; # 绑定vga缓冲区的地址到符号vgamem
    .text 0x100000 : { # 内核二进制镜像中的.text段(Section)，从0x100000开始
        __kbegin__ = .; # 内核镜像的开始地址
        __code__ = .;
        bin/entry.o(.text) bin/main.o(.text) *(.text); # 将bin/entry.o中的.text段安排到内核镜像的最前方
        . = ALIGN(4096); # .text段按4kb对齐
    }
    .data : {
        __data__ = .;
        *(.rodata);
        *(.data);
        . = ALIGN(4096);
    }
    .bss : {
        __bss__ = .;
        *(.bss);
        . = ALIGN(4096);
    }
    __kend__ = .; # 内核镜像的结束地址
}
\`\`\`
`:null}var a=e=>[{content:`GCC Inline Assembly`,id:`gcc-inline-assembly`},{content:`constraints:`},{content:`m/v/o = memory`},{content:`r = register`},{content:`Q = ea/b/c/dx`},{content:`a = eax`},{content:`b = ebx`},{content:`c = ecx`},{content:`d = edx`},{content:`D = edi`},{content:`S = esi`},{content:`0/n = first/nth constraints`},{content:`Sequence`,id:`sequence`},{content:`寄存器 -> BIOS -> Boot Loader`},{content:`Registers`,id:`registers`},{content:`CF: 初值 F000H`},{content:`EIP: 初值 FFF0H`},{content:`(FFF)F0000H+FFF0H = FFFFFFF0H,
BIOS 的 EPROM(Erasable Programmable Read Only Memory) 处
加电后第一条指令一般是 ljmp(实模式下, 内存 !MB), 跳转地址为 \`CF<<4+EIP\`,
跳转至 BIOS 例行程序起始点.`},{content:`BIOS`,id:`bios`},{content:`基本输入输出程序`},{content:`系统设置信息`},{content:`开机后自检程序`},{content:`系统自启动程序`},{content:`BIOS 根据设置(硬盘/U 盘/网络启动),
加载存储设备的主引导扇区(Master Boot Record)(第一个扇区)的 512 字节至内存 0x7c00 处,
开始执行第一条指令(Boot Loader)`},{content:`Loader`,id:`loader`},{content:`实模式与保护模式带来的问题:`},{content:`在实模式的寻址模式中, 令物理地址为 16 位段寄存器左移 4 位加 16 位逻辑地址的偏移所得的 20 位地址`},{content:`若要访问 1MB 之后的内存, 则必须开启 A20 Line 开关(关闭 wrap around),
将 32 位地址总线打开, 并进入保护模式(Protect Mode)`},{content:`在实模式中, 0~4KB 为中断向量表保留, 640KB ~ 1MB 为显存与 BIOS 保留, 实际可用的内存只有 636KB`},{content:`考虑到日后内核镜像的体积有超过 1MB 的可能, 所以将其装载到物理地址 1MB(0x100000) 之后连续的一块内存中更好.`},{content:`若要装载内核到物理地址 1MB 之后(实模式下无法访问), 可在实模式中暂时将其装载到一个临时位置, 待进入保护模式之后再移动至合适位置`},{content:`解决方案:`},{content:`将内核镜像装入内存临时地址`},{content:`开启保护模式`},{content:`移动内核镜像至 1MB 之后合适位置`},{content:"跳转至内核入口(`jmp addr` 用以修改 cs:eip)"},{content:`Flags`,id:`flags`},{content:`lab1/tools/sign.c:`},{content:`有效字节小于 510 bytes`},{content:`结尾为 0x55aa`},{content:`总计字节小于 512 bytes`},{content:`基本功能`,id:`基本功能`},{content:`切换到保护模式, 启动段机制`},{content:`通过 8042 键盘控制器的端口, 开启 A20, 关闭 memory wrap around, 获取足够内存空间`},{content:`置 cr0 保护模式标志位(bit0) 为 1`},{content:`加载全局描述符表`},{content:`设置各个通用寄存器与段寄存器`},{content:`从硬盘上加载 某种(kernel in ELF) 格式的 os kernel(在硬盘中紧邻 MBR) 至内存的固定区域`},{content:`跳转到 os kernel 的入口点(entry point), 转移控制权至 os`},{content:`保护模式与段机制`,id:`保护模式与段机制`},{content:`CS -> 全局描述符表(其起始地址与表大小位于 gdt 寄存器中)某项(每项存有 base/limit 等信息)
-> 局部描述符表 -> 段选择子(段的基本信息) -> 基址+EIP -> 线性地址 ---页机制---> 物理地址`},{content:`将 cr0 寄存器 bit0 置为 1, 表示进入了保护模式, 段机制开始起作用`},{content:`Bochs`,id:`bochs`},{content:`Installation`,id:`installation`},{content:`Configuration`,id:`configuration`},{content:`Run`,id:`run`},{content:`b,vb,lb 分别为物理地址、虚拟地址、逻辑地址设置断点`},{content:`c 持续执行，直到遇到断点或者错误`},{content:`n 下一步执行`},{content:`step 单步执行`},{content:`r 显示当前寄存器的值`},{content:`sreg 显示当前的段寄存器的值`},{content:`info gdt, info idt, info tss, info tab 分别显示当前的 GDT、IDT、TSS、页表信息`},{content:`print-stack 打印当前栈顶的值`},{content:`help 显示帮助`},{content:`GNU Linker`,id:`gnu-linker`},{content:"`ld`:"}],o=e=>[{depth:2,url:`#gcc-inline-assembly`,title:n.jsx(n.Fragment,{children:`GCC Inline Assembly`})},{depth:2,url:`#sequence`,title:n.jsx(n.Fragment,{children:`Sequence`})},{depth:2,url:`#registers`,title:n.jsx(n.Fragment,{children:`Registers`})},{depth:2,url:`#bios`,title:n.jsx(n.Fragment,{children:`BIOS`})},{depth:2,url:`#loader`,title:n.jsx(n.Fragment,{children:`Loader`})},{depth:3,url:`#flags`,title:n.jsx(n.Fragment,{children:`Flags`})},{depth:3,url:`#基本功能`,title:n.jsx(n.Fragment,{children:`基本功能`})},{depth:3,url:`#保护模式与段机制`,title:n.jsx(n.Fragment,{children:`保护模式与段机制`})},{depth:2,url:`#bochs`,title:n.jsx(n.Fragment,{children:`Bochs`})},{depth:3,url:`#installation`,title:n.jsx(n.Fragment,{children:`Installation`})},{depth:3,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:3,url:`#run`,title:n.jsx(n.Fragment,{children:`Run`})},{depth:2,url:`#gnu-linker`,title:n.jsx(n.Fragment,{children:`GNU Linker`})}];function s(e){let t={code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`gcc-inline-assembly`,children:`GCC Inline Assembly`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">asm </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">assembler </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">template </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// assembly language</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  :</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output operands </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 约定输出</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input operands </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 约定输入</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  :</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clobbers </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">// 约定插入</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.p,{children:`constraints:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`m/v/o = memory`}),`
`,n.jsx(t.li,{children:`r = register`}),`
`,n.jsx(t.li,{children:`Q = ea/b/c/dx`}),`
`,n.jsx(t.li,{children:`a = eax`}),`
`,n.jsx(t.li,{children:`b = ebx`}),`
`,n.jsx(t.li,{children:`c = ecx`}),`
`,n.jsx(t.li,{children:`d = edx`}),`
`,n.jsx(t.li,{children:`D = edi`}),`
`,n.jsx(t.li,{children:`S = esi`}),`
`,n.jsx(t.li,{children:`0/n = first/nth constraints`}),`
`]}),`
`,n.jsx(t.h2,{id:`sequence`,children:`Sequence`}),`
`,n.jsx(t.p,{children:`寄存器 -> BIOS -> Boot Loader`}),`
`,n.jsx(t.h2,{id:`registers`,children:`Registers`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CF: 初值 F000H`}),`
`,n.jsx(t.li,{children:`EIP: 初值 FFF0H`}),`
`]}),`
`,n.jsxs(t.p,{children:[`(FFF)F0000H+FFF0H = FFFFFFF0H,
BIOS 的 EPROM(Erasable Programmable Read Only Memory) 处
加电后第一条指令一般是 ljmp(实模式下, 内存 !MB), 跳转地址为 `,n.jsx(t.code,{children:`CF<<4+EIP`}),`,
跳转至 BIOS 例行程序起始点.`]}),`
`,n.jsx(t.h2,{id:`bios`,children:`BIOS`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`基本输入输出程序`}),`
`,n.jsx(t.li,{children:`系统设置信息`}),`
`,n.jsx(t.li,{children:`开机后自检程序`}),`
`,n.jsx(t.li,{children:`系统自启动程序`}),`
`]}),`
`,n.jsx(t.p,{children:`BIOS 根据设置(硬盘/U 盘/网络启动),
加载存储设备的主引导扇区(Master Boot Record)(第一个扇区)的 512 字节至内存 0x7c00 处,
开始执行第一条指令(Boot Loader)`}),`
`,n.jsx(t.h2,{id:`loader`,children:`Loader`}),`
`,n.jsx(t.p,{children:`实模式与保护模式带来的问题:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`在实模式的寻址模式中, 令物理地址为 16 位段寄存器左移 4 位加 16 位逻辑地址的偏移所得的 20 位地址`}),`
`,n.jsx(t.li,{children:`若要访问 1MB 之后的内存, 则必须开启 A20 Line 开关(关闭 wrap around),
将 32 位地址总线打开, 并进入保护模式(Protect Mode)`}),`
`,n.jsx(t.li,{children:`在实模式中, 0~4KB 为中断向量表保留, 640KB ~ 1MB 为显存与 BIOS 保留, 实际可用的内存只有 636KB`}),`
`,n.jsx(t.li,{children:`考虑到日后内核镜像的体积有超过 1MB 的可能, 所以将其装载到物理地址 1MB(0x100000) 之后连续的一块内存中更好.`}),`
`,n.jsx(t.li,{children:`若要装载内核到物理地址 1MB 之后(实模式下无法访问), 可在实模式中暂时将其装载到一个临时位置, 待进入保护模式之后再移动至合适位置`}),`
`]}),`
`,n.jsx(t.p,{children:`解决方案:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`将内核镜像装入内存临时地址`}),`
`,n.jsx(t.li,{children:`开启保护模式`}),`
`,n.jsx(t.li,{children:`移动内核镜像至 1MB 之后合适位置`}),`
`,n.jsxs(t.li,{children:[`跳转至内核入口(`,n.jsx(t.code,{children:`jmp addr`}),` 用以修改 cs`,`:eip`,`)`]}),`
`]}),`
`,n.jsx(t.h3,{id:`flags`,children:`Flags`}),`
`,n.jsx(t.p,{children:`lab1/tools/sign.c:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`有效字节小于 510 bytes`}),`
`,n.jsx(t.li,{children:`结尾为 0x55aa`}),`
`,n.jsx(t.li,{children:`总计字节小于 512 bytes`}),`
`]}),`
`,n.jsx(t.h3,{id:`基本功能`,children:`基本功能`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`切换到保护模式, 启动段机制`}),`
`,n.jsx(t.li,{children:`通过 8042 键盘控制器的端口, 开启 A20, 关闭 memory wrap around, 获取足够内存空间`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">键盘控制器的命令</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xD0 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Read Output Port</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xD1 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Write Output Port</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xDD </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Enable </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">A20 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Address Line</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xDF </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Disable </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">A20 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Address Line</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0x60 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">数据端口</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0x64 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">命令端口</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">call  empty_8042</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mov   al</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xd1</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">out   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0x64</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">al</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">call  empty_8042</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mov   al</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xdf</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">out   </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0x60</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">al</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">call  empty_8042</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">empty_8042</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    dw    </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00ebh</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00ebh</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    in    al</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">64h</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    test  al</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    jnz   empty_8042</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    ret</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`置 cr0 保护模式标志位(bit0) 为 1`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`加载全局描述符表`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`设置各个通用寄存器与段寄存器`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`从硬盘上加载 某种(kernel in ELF) 格式的 os kernel(在硬盘中紧邻 MBR) 至内存的固定区域`}),`
`]}),`
`,n.jsxs(t.li,{children:[`
`,n.jsx(t.p,{children:`跳转到 os kernel 的入口点(entry point), 转移控制权至 os`}),`
`]}),`
`]}),`
`,n.jsx(t.h3,{id:`保护模式与段机制`,children:`保护模式与段机制`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`CS -> 全局描述符表(其起始地址与表大小位于 gdt 寄存器中)某项(每项存有 base/limit 等信息)
-> 局部描述符表 -> 段选择子(段的基本信息) -> 基址+EIP -> 线性地址 ---页机制---> 物理地址`}),`
`,n.jsx(t.li,{children:`将 cr0 寄存器 bit0 置为 1, 表示进入了保护模式, 段机制开始起作用`}),`
`]}),`
`,n.jsx(t.h2,{id:`bochs`,children:`Bochs`}),`
`,n.jsx(t.h3,{id:`installation`,children:`Installation`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wget</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">http</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//sourceforge.net/projects/bochs/files/bochs/2.5.1/bochs-2.5.1.tar.gz/download</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-O bochs.tar.gz</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xvfz bochs.tar.gz</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bochs-2.5.1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">./configure </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--enable-debugger --enable-debugger-gui --enable-disasm --with-x --with-term</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">make</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cp ./bochs /usr/bin/bochs-dbg</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># BIOS与VGA镜像</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">romimage</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/share/bochs/BIOS-bochs-latest</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vgaromimage</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/share/bochs/VGABIOS-lgpl-latest</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 内存大小</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">megs</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">128</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 软盘镜像</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">floppya</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1_44</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bin/kernel.images</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">inserted</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 硬盘镜像</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ata0-master</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">disk</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;bin/rootfs.images&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">mode</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flat</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cylinders</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">heads</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">spt</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">63</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 引导方式(软盘)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">boot</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 日志输出</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">log</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.bochsout</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">panic</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ask</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">report</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">info</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">report</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">debug</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">action</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ignore</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 杂项</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">vga_update_interval</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">300000</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">keyboard_serial_delay</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">250</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">keyboard_paste_delay</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">100000</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mouse</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">enabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">private_colormap</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">enabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fullscreen</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">enabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">screenmode</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sample&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">keyboard_mapping</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">enabled</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">map</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">keyboard_type</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">at</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 符号表(调试用)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">debug_symbols</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">main.sym</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 键盘类型</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">keyboard_type</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">at</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`run`,children:`Run`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bochs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q -f .bochsrc</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`b,vb,lb 分别为物理地址、虚拟地址、逻辑地址设置断点`}),`
`,n.jsx(t.li,{children:`c 持续执行，直到遇到断点或者错误`}),`
`,n.jsx(t.li,{children:`n 下一步执行`}),`
`,n.jsx(t.li,{children:`step 单步执行`}),`
`,n.jsx(t.li,{children:`r 显示当前寄存器的值`}),`
`,n.jsx(t.li,{children:`sreg 显示当前的段寄存器的值`}),`
`,n.jsx(t.li,{children:`info gdt, info idt, info tss, info tab 分别显示当前的 GDT、IDT、TSS、页表信息`}),`
`,n.jsx(t.li,{children:`print-stack 打印当前栈顶的值`}),`
`,n.jsx(t.li,{children:`help 显示帮助`}),`
`]}),`
`,n.jsx(t.h2,{id:`gnu-linker`,children:`GNU Linker`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`ld`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ENTRY</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">kmain</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">SECTIONS </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    __bios__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xa0000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">绑定BIOS保留内存的地址到__bios__</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    vgamem </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0xb8000</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">绑定vga缓冲区的地址到符号vgamem</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0x100000 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">内核二进制镜像中的</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">text段</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Section</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">，从0x100000开始</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        __kbegin__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">内核镜像的开始地址</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        __code__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        bin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">o</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">main</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">o</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">将bin</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">entry</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">o中的</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text段安排到内核镜像的最前方</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        . </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ALIGN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4096</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">text段按4kb对齐</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        __data__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">rodata</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">data</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        . </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ALIGN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4096</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    .</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bss </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        __bss__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bss</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        . </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ALIGN</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4096</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    }</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    __kend__ </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49"># </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">内核镜像的结束地址</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};