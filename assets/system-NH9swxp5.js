import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`System`,tags:[`Programming`,`OS`,`Linux`,`System`,`Boot`,`Grub`,`SSH`,`Administration`,`Monitoring`,`Crontab`,`Power`]};function i(e){return t()?`## Information [#information]

\`\`\`bash
sudo pacman -S dmidecode
sudo dmidecode
\`\`\`

## GRUB [#grub]

### Boot System [#boot-system]

- 自动挂载项 \`/etc/fstab\`, \`etc/rc.local\`.
- 自定义脚本: 新建目录 (加入环境变量).
- 自定义别名 \`~/.bashrc\`.

\`\`\`bash
genfstab -U /mnt > /mnt/etc/fstab
pacman -S grub efibootmgr
grub-install --target=x86_64-efi --efi-directory=/boot --boot-directory=/boot --removable
# grub-install --target=x86_64-efi --efi-directory=/efi --boot-directory=/efi --removable
# ln -s /efi/grub /boot/grub
grub-mkconfig -o /boot/grub/grub.cfg
\`\`\`

:::tip[UEFI Mode]

\`\`\`bash
ls /sys/firmware/efi/efivars
\`\`\`

:::

### Configuration [#configuration]

\`/etc/default/grub\`配置文件, 用于一些基本的修改项,
如默认启动项, GRUB 界面等待时长, GRUB 主题 etc.
\`info -f grub -n 'Simple configuration'\`:

\`\`\`bash
# Default Startup OS
GRUB_DEFAULT=0

# Default Timeout
GRUB_TIMEOUT=5

# https://github.com/vinceliuice/grub2-themes
GRUB_THEME="/boot/grub/themes/tela/theme.txt"
\`\`\`

\`/etc/grub.d/*\`生成\`/boot/grub/grub.cfg\`的执行脚本 (\`update-grub\`命令),
可以更细致地修改启动项, 如各个启动项的名称、顺序等.

### Windows Repair [#windows-repair]

1. \`easyBCD\` for non-EFI loader.
2. For EFI loader, run command:

\`\`\`bash
# root commander
bcdedit /set "{bootmgr}" path \\EFI\\ubuntu\\grubx64.efi
\`\`\`

### Ubuntu Live Repair [#ubuntu-live-repair]

\`\`\`bash
sudo add-apt add-apt-repository ppa:yannubuntu/boot-repair
sudo apt update
sudo apt install boot-repair
boot-repair
\`\`\`

## Firmware [#firmware]

\`\`\`bash
fwupdmgr get-devices
fwupdmgr refresh
fwupdmgr get-updates
fwupdmgr update
\`\`\`

## \`systemctl\` [#systemctl]

### Service [#service]

\`\`\`bash
sudo vim /etc/systemd/system/ruoyi-server.service
sudo systemctl daemon-reload
sudo systemctl enable --now ruoyi-server.service
sudo systemctl status ruoyi-server.service
sudo journalctl -u ruoyi-server.service -e -f
\`\`\`

\`\`\`bash
[Unit]
Description=RuoYi Server Service
After=network.target

[Service]
ExecStart=/usr/bin/java -jar /root/ruoyi-admin.jar
WorkingDirectory=/root
User=root
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
\`\`\`

### Query [#query]

\`\`\`bash
# 列出已加载单元
systemctl list-units

# 列出配置文件及状态
systemctl list-unit-files

# 查看完整配置
systemctl cat <unit>

# 列出计时器
systemctl list-timers

# 验证 OnCalendar 时间表达式
systemd-analyze calendar --iterations=5 "Fri 13:00:00"
\`\`\`

### Analyze [#analyze]

系统启动性能分析工具, 用于诊断启动时间和服务依赖:

\`\`\`bash
# 查看总体启动时间
systemd-analyze time

# 按服务启动耗时排序, 找出启动最慢的服务
systemd-analyze blame

# 显示启动关键路径, 找出影响启动时间的瓶颈
systemd-analyze critical-chain

# 生成 SVG 启动依赖图
systemd-analyze plot > boot.svg

# 生成点格式依赖图 (需 graphviz 渲染)
systemd-analyze dot | dot -Tsvg > boot-deps.svg
\`\`\`

### Verify [#verify]

检查服务配置文件语法:

\`\`\`bash
systemd-analyze verify [service-file]
\`\`\`

## Time [#time]

\`\`\`bash
date
\`\`\`

Change NTP (Network Time Protocol) time:

\`\`\`bash
sudo apt-get install ntpdate
sudo iptables -A OUTPUT -p udp --dport 123 -j ACCEPT
sudo iptables -A INPUT -p udp --sport 123 -j ACCEPT
sudo ntpdate time.windows.com
sudo hwclock --localtime --systohc
\`\`\`

Use local time (not UTC time):

\`\`\`bash
sudo timedatectl set-local-rtc 1
\`\`\`

NTP servers:

\`\`\`bash
ntpd
ntpq -p
\`\`\`

## \`crontab\` [#crontab]

- \`/etc/crontab\`
- \`crontab\` quick [tutorial](https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/crontab.html)
- \`crontab\` [generator](https://crontab.guru)

\`\`\`bash
crontab -l(list)
crontab -e(establish)
\`\`\`

- \`m,n\`: 分隔多个时间.
- \`m-n\`: 表示时间范围.
- \`/n\`: 表示每隔 n 时间.
- \`天数\`与\`星期\`之间为\`逻辑或\`关系.
- \`/var/spool/cron/user_name/\`.
- \`/var/log/con\`.
- \`/etc/cron.*ly\`: 时间表.
- \`/etc/anacrontab\`: 异步时间表.

## Job [#job]

### Background [#background]

- \`jobs\` —— 所有作业
- \`atq\` —— 延时作业队列
- \`at -M (不使用邮件发送运行结果) -f filename deltaTime\`
- \`atrm\` 作业号/名
- \`bg\`/\`fg\` 作业号/名
- \`nohup\` 脚本 \`&\` —— 脱离控制台并后台运行脚本
  19 ~ -20 （-20 优先级最高）
- \`nice -n number\` 作业号/名
- \`renice number -p PID\`

### Startup [#startup]

- \`/etc/rc.local\` —— 系统开机任务
- \`/etc/profile/\` \`/etc/bash.bashrc\` —— bash 启动任务/远程登陆任务
- \`/etc/bash.bashrc\` —— SSH 连接任务

## Parallel Execution [#parallel-execution]

命令间插入符

- \`command1;command2\` 顺序执行，相当于 C 语言中语句结束符
- \`command1 && command2\` 命令同时执行(当 1 正确时)或同时不执行(当 1 出错时)
- \`command1 || command2\` 只执行一个命令(正确命令)
- \`command1 | command2\` 前一正确命令的输出结果作为后一命令的输入结果

\`\`\`bash
ls && echo yes >> .log || echo no >> .log
\`\`\`

## Power Management [#power-management]

### \`upower\` [#upower]

Enumerate power devices:

\`\`\`bash
upower -e
\`\`\`

Show detailed device information:

\`\`\`bash
upower -i /org/freedesktop/UPower/devices/battery_BAT0
\`\`\`

Monitor device changes:

\`\`\`bash
upower --monitor
upower --monitor-detail
\`\`\`

### Systemd Power Targets [#systemd-power-targets]

\`\`\`bash
systemctl suspend      # Suspend to RAM
systemctl hibernate    # Suspend to disk
systemctl hybrid-sleep # Both RAM and disk
systemctl suspend-then-hibernate
\`\`\`

### \`tlp\` [#tlp]

Advanced power management for Linux (optimize battery life):

\`\`\`bash
sudo tlp start        # Start battery saving
sudo tlp-stat -s      # Show battery status
sudo tlp-stat         # Show all configuration
\`\`\`

### CPU Power [#cpu-power]

CPU frequency and voltage scaling:

\`\`\`bash
cpupower frequency-info
cpupower frequency-set -g performance  # performance / powersave / conservative
\`\`\`

### \`thermald\` [#thermald]

Thermal daemon for Intel CPUs:

\`\`\`bash
systemctl status thermald.service
\`\`\`

## Kernel Module [#kernel-module]

### Blocklist [#blocklist]

\`/etc/modprobe.d/blacklist.conf\`:

\`\`\`bash
# 禁用蜂鸣器内核模块
blacklist pcspkr
\`\`\`
`:null}var a=e=>[{content:`Information`,id:`information`},{content:`GRUB`,id:`grub`},{content:`Boot System`,id:`boot-system`},{content:"自动挂载项 `/etc/fstab`, `etc/rc.local`."},{content:`自定义脚本: 新建目录 (加入环境变量).`},{content:"自定义别名 `~/.bashrc`."},{content:`Configuration`,id:`configuration`},{content:"`/etc/default/grub`配置文件, 用于一些基本的修改项,\n如默认启动项, GRUB 界面等待时长, GRUB 主题 etc.\n`info -f grub -n 'Simple configuration'`:"},{content:"`/etc/grub.d/*`生成`/boot/grub/grub.cfg`的执行脚本 (`update-grub`命令),\n可以更细致地修改启动项, 如各个启动项的名称、顺序等."},{content:`Windows Repair`,id:`windows-repair`},{content:"`easyBCD` for non-EFI loader."},{content:`For EFI loader, run command:`},{content:`Ubuntu Live Repair`,id:`ubuntu-live-repair`},{content:`Firmware`,id:`firmware`},{content:"`systemctl`",id:`systemctl`},{content:`Service`,id:`service`},{content:`Query`,id:`query`},{content:`Analyze`,id:`analyze`},{content:`系统启动性能分析工具, 用于诊断启动时间和服务依赖:`},{content:`Verify`,id:`verify`},{content:`检查服务配置文件语法:`},{content:`Time`,id:`time`},{content:`Change NTP (Network Time Protocol) time:`},{content:`Use local time (not UTC time):`},{content:`NTP servers:`},{content:"`crontab`",id:`crontab`},{content:"`/etc/crontab`"},{content:"`crontab` quick tutorial"},{content:"`crontab` generator"},{content:"`m,n`: 分隔多个时间."},{content:"`m-n`: 表示时间范围."},{content:"`/n`: 表示每隔 n 时间."},{content:"`天数`与`星期`之间为`逻辑或`关系."},{content:"`/var/spool/cron/user_name/`."},{content:"`/var/log/con`."},{content:"`/etc/cron.*ly`: 时间表."},{content:"`/etc/anacrontab`: 异步时间表."},{content:`Job`,id:`job`},{content:`Background`,id:`background`},{content:"`jobs` —— 所有作业"},{content:"`atq` —— 延时作业队列"},{content:"`at -M (不使用邮件发送运行结果) -f filename deltaTime`"},{content:"`atrm` 作业号/名"},{content:"`bg`/`fg` 作业号/名"},{content:"`nohup` 脚本 `&` —— 脱离控制台并后台运行脚本\n19 ~ -20 （-20 优先级最高）"},{content:"`nice -n number` 作业号/名"},{content:"`renice number -p PID`"},{content:`Startup`,id:`startup`},{content:"`/etc/rc.local` —— 系统开机任务"},{content:"`/etc/profile/` `/etc/bash.bashrc` —— bash 启动任务/远程登陆任务"},{content:"`/etc/bash.bashrc` —— SSH 连接任务"},{content:`Parallel Execution`,id:`parallel-execution`},{content:`命令间插入符`},{content:"`command1;command2` 顺序执行，相当于 C 语言中语句结束符"},{content:"`command1 && command2` 命令同时执行(当 1 正确时)或同时不执行(当 1 出错时)"},{content:"`command1 || command2` 只执行一个命令(正确命令)"},{content:"`command1 | command2` 前一正确命令的输出结果作为后一命令的输入结果"},{content:`Power Management`,id:`power-management`},{content:"`upower`",id:`upower`},{content:`Enumerate power devices:`},{content:`Show detailed device information:`},{content:`Monitor device changes:`},{content:`Systemd Power Targets`,id:`systemd-power-targets`},{content:"`tlp`",id:`tlp`},{content:`Advanced power management for Linux (optimize battery life):`},{content:`CPU Power`,id:`cpu-power`},{content:`CPU frequency and voltage scaling:`},{content:"`thermald`",id:`thermald`},{content:`Thermal daemon for Intel CPUs:`},{content:`Kernel Module`,id:`kernel-module`},{content:`Blocklist`,id:`blocklist`},{content:"`/etc/modprobe.d/blacklist.conf`:"}],o=e=>[{depth:2,url:`#information`,title:n.jsx(n.Fragment,{children:`Information`})},{depth:2,url:`#grub`,title:n.jsx(n.Fragment,{children:`GRUB`})},{depth:3,url:`#boot-system`,title:n.jsx(n.Fragment,{children:`Boot System`})},{depth:3,url:`#configuration`,title:n.jsx(n.Fragment,{children:`Configuration`})},{depth:3,url:`#windows-repair`,title:n.jsx(n.Fragment,{children:`Windows Repair`})},{depth:3,url:`#ubuntu-live-repair`,title:n.jsx(n.Fragment,{children:`Ubuntu Live Repair`})},{depth:2,url:`#firmware`,title:n.jsx(n.Fragment,{children:`Firmware`})},{depth:2,url:`#systemctl`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`systemctl`})})},{depth:3,url:`#service`,title:n.jsx(n.Fragment,{children:`Service`})},{depth:3,url:`#query`,title:n.jsx(n.Fragment,{children:`Query`})},{depth:3,url:`#analyze`,title:n.jsx(n.Fragment,{children:`Analyze`})},{depth:3,url:`#verify`,title:n.jsx(n.Fragment,{children:`Verify`})},{depth:2,url:`#time`,title:n.jsx(n.Fragment,{children:`Time`})},{depth:2,url:`#crontab`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`crontab`})})},{depth:2,url:`#job`,title:n.jsx(n.Fragment,{children:`Job`})},{depth:3,url:`#background`,title:n.jsx(n.Fragment,{children:`Background`})},{depth:3,url:`#startup`,title:n.jsx(n.Fragment,{children:`Startup`})},{depth:2,url:`#parallel-execution`,title:n.jsx(n.Fragment,{children:`Parallel Execution`})},{depth:2,url:`#power-management`,title:n.jsx(n.Fragment,{children:`Power Management`})},{depth:3,url:`#upower`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`upower`})})},{depth:3,url:`#systemd-power-targets`,title:n.jsx(n.Fragment,{children:`Systemd Power Targets`})},{depth:3,url:`#tlp`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`tlp`})})},{depth:3,url:`#cpu-power`,title:n.jsx(n.Fragment,{children:`CPU Power`})},{depth:3,url:`#thermald`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`thermald`})})},{depth:2,url:`#kernel-module`,title:n.jsx(n.Fragment,{children:`Kernel Module`})},{depth:3,url:`#blocklist`,title:n.jsx(n.Fragment,{children:`Blocklist`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`information`,children:`Information`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S dmidecode</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dmidecode</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`grub`,children:`GRUB`}),`
`,n.jsx(t.h3,{id:`boot-system`,children:`Boot System`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`自动挂载项 `,n.jsx(t.code,{children:`/etc/fstab`}),`, `,n.jsx(t.code,{children:`etc/rc.local`}),`.`]}),`
`,n.jsx(t.li,{children:`自定义脚本: 新建目录 (加入环境变量).`}),`
`,n.jsxs(t.li,{children:[`自定义别名 `,n.jsx(t.code,{children:`~/.bashrc`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genfstab </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-U /mnt </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt/etc/fstab</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S grub efibootmgr</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grub-install </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x86_64-efi --efi-directory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/boot --boot-directory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/boot --removable</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># grub-install --target=x86_64-efi --efi-directory=/efi --boot-directory=/efi --removable</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ln -s /efi/grub /boot/grub</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grub-mkconfig </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-o /boot/grub/grub.cfg</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`UEFI Mode`}),n.jsx(i,{children:n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ls </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/sys/firmware/efi/efivars</span></span>`}})})})})]}),`
`,n.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`/etc/default/grub`}),`配置文件, 用于一些基本的修改项,
如默认启动项, GRUB 界面等待时长, GRUB 主题 etc.
`,n.jsx(t.code,{children:`info -f grub -n 'Simple configuration'`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Default Startup OS</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GRUB_DEFAULT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Default Timeout</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GRUB_TIMEOUT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://github.com/vinceliuice/grub2-themes</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">GRUB_THEME</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/boot/grub/themes/tela/theme.txt&quot;</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`/etc/grub.d/*`}),`生成`,n.jsx(t.code,{children:`/boot/grub/grub.cfg`}),`的执行脚本 (`,n.jsx(t.code,{children:`update-grub`}),`命令),
可以更细致地修改启动项, 如各个启动项的名称、顺序等.`]}),`
`,n.jsx(t.h3,{id:`windows-repair`,children:`Windows Repair`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`easyBCD`}),` for non-EFI loader.`]}),`
`,n.jsx(t.li,{children:`For EFI loader, run command:`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># root commander</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bcdedit </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/set </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;{bootmgr}&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">path \\EFI\\ubuntu\\grubx64.efi</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`ubuntu-live-repair`,children:`Ubuntu Live Repair`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add-apt add-apt-repository ppa</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yannubuntu/boot-repair</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt update</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt install boot-repair</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">boot-repair</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`firmware`,children:`Firmware`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fwupdmgr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get-devices</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fwupdmgr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">refresh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fwupdmgr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get-updates</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fwupdmgr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`systemctl`,children:n.jsx(t.code,{children:`systemctl`})}),`
`,n.jsx(t.h3,{id:`service`,children:`Service`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">vim /etc/systemd/system/ruoyi-server.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl daemon-reload</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now ruoyi-server.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl status ruoyi-server.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">journalctl -u ruoyi-server.service -e -f</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Unit</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Description</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">RuoYi </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Server </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Service</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">After</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">network.target</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Service</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ExecStart</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/bin/java </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">-jar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/root/ruoyi-admin.jar</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">WorkingDirectory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/root</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">User</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Restart</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on-failure</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">RestartSec</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5s</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Install</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">WantedBy</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">multi-user.target</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`query`,children:`Query`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出已加载单元</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list-units</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出配置文件及状态</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list-unit-files</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看完整配置</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unit</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出计时器</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list-timers</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 验证 OnCalendar 时间表达式</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">calendar --iterations</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Fri 13:00:00&quot;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`analyze`,children:`Analyze`}),`
`,n.jsx(t.p,{children:`系统启动性能分析工具, 用于诊断启动时间和服务依赖:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看总体启动时间</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">time</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 按服务启动耗时排序, 找出启动最慢的服务</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">blame</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 显示启动关键路径, 找出影响启动时间的瓶颈</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">critical-chain</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 生成 SVG 启动依赖图</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">boot.svg</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 生成点格式依赖图 (需 graphviz 渲染)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dot </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dot </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Tsvg </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">boot-deps.svg</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`verify`,children:`Verify`}),`
`,n.jsx(t.p,{children:`检查服务配置文件语法:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemd-analyze </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">verify </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">service-file</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`time`,children:`Time`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">date</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Change NTP (Network Time Protocol) time:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt-get install ntpdate</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">iptables -A OUTPUT -p udp --dport </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">123 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-j ACCEPT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">iptables -A INPUT -p udp --sport </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">123 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-j ACCEPT</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ntpdate time.windows.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hwclock --localtime --systohc</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Use local time (not UTC time):`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">timedatectl set-local-rtc </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>`}})})}),`
`,n.jsx(t.p,{children:`NTP servers:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ntpd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ntpq </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`crontab`,children:n.jsx(t.code,{children:`crontab`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`/etc/crontab`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`crontab`}),` quick `,n.jsx(t.a,{href:`https://linuxtools-rst.readthedocs.io/zh_CN/latest/tool/crontab.html`,children:`tutorial`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`crontab`}),` `,n.jsx(t.a,{href:`https://crontab.guru`,children:`generator`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">crontab </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">crontab </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">establish</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`m,n`}),`: 分隔多个时间.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`m-n`}),`: 表示时间范围.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/n`}),`: 表示每隔 n 时间.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`天数`}),`与`,n.jsx(t.code,{children:`星期`}),`之间为`,n.jsx(t.code,{children:`逻辑或`}),`关系.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/var/spool/cron/user_name/`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/var/log/con`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/cron.*ly`}),`: 时间表.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/anacrontab`}),`: 异步时间表.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`job`,children:`Job`}),`
`,n.jsx(t.h3,{id:`background`,children:`Background`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`jobs`}),` —— 所有作业`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`atq`}),` —— 延时作业队列`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`at -M (不使用邮件发送运行结果) -f filename deltaTime`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`atrm`}),` 作业号/名`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bg`}),`/`,n.jsx(t.code,{children:`fg`}),` 作业号/名`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`nohup`}),` 脚本 `,n.jsx(t.code,{children:`&`}),` —— 脱离控制台并后台运行脚本
19 ~ -20 （-20 优先级最高）`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`nice -n number`}),` 作业号/名`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`renice number -p PID`})}),`
`]}),`
`,n.jsx(t.h3,{id:`startup`,children:`Startup`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/rc.local`}),` —— 系统开机任务`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/profile/`}),` `,n.jsx(t.code,{children:`/etc/bash.bashrc`}),` —— bash 启动任务/远程登陆任务`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/bash.bashrc`}),` —— SSH 连接任务`]}),`
`]}),`
`,n.jsx(t.h2,{id:`parallel-execution`,children:`Parallel Execution`}),`
`,n.jsx(t.p,{children:`命令间插入符`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`command1;command2`}),` 顺序执行，相当于 C 语言中语句结束符`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`command1 && command2`}),` 命令同时执行(当 1 正确时)或同时不执行(当 1 出错时)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`command1 || command2`}),` 只执行一个命令(正确命令)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`command1 | command2`}),` 前一正确命令的输出结果作为后一命令的输入结果`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ls </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">yes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.log </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.log</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`power-management`,children:`Power Management`}),`
`,n.jsx(t.h3,{id:`upower`,children:n.jsx(t.code,{children:`upower`})}),`
`,n.jsx(t.p,{children:`Enumerate power devices:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">upower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Show detailed device information:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">upower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i /org/freedesktop/UPower/devices/battery_BAT0</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Monitor device changes:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">upower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--monitor</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">upower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--monitor-detail</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`systemd-power-targets`,children:`Systemd Power Targets`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspend      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Suspend to RAM</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hibernate    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Suspend to disk</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">hybrid-sleep </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Both RAM and disk</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">suspend-then-hibernate</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`tlp`,children:n.jsx(t.code,{children:`tlp`})}),`
`,n.jsx(t.p,{children:`Advanced power management for Linux (optimize battery life):`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tlp start        </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Start battery saving</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tlp-stat -s      </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Show battery status</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tlp-stat         </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Show all configuration</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`cpu-power`,children:`CPU Power`}),`
`,n.jsx(t.p,{children:`CPU frequency and voltage scaling:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cpupower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">frequency-info</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cpupower </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">frequency-set -g performance  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># performance / powersave / conservative</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`thermald`,children:n.jsx(t.code,{children:`thermald`})}),`
`,n.jsx(t.p,{children:`Thermal daemon for Intel CPUs:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status thermald.service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`kernel-module`,children:`Kernel Module`}),`
`,n.jsx(t.h3,{id:`blocklist`,children:`Blocklist`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`/etc/modprobe.d/blacklist.conf`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 禁用蜂鸣器内核模块</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">blacklist </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pcspkr</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};