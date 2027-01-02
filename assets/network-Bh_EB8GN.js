import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Network`,tags:[`Programming`,`OS`,`Linux`,`Network`]};function i(e){return t()?`## Certificate [#certificate]

[\`Certbot\`](https://github.com/certbot/certbot)
for SSL certificates.

## \`wget\` [#wget]

- 下载全站资料
- -P 表示下载到哪个目录
- -r 表示递归下载
- -np 表示不下载旁站连接.
- -k 表示将下载的网页里的链接修改为本地链接.
- -p 获得所有显示网页所需的元素

\`\`\`bash
wget -r -p -np -k -P ~/tmp/ http://java-er.com
\`\`\`

## \`SSH\` [#ssh]

### Key [#key]

\`\`\`bash
ssh-keygen -t rsa
ssh-add ~/.ssh/id_rsa
\`\`\`

### \`SSHD\` [#sshd]

- config file in \`/etc/ssh/sshd_config\`

\`\`\`bash
sudo systemctl reload sshd.service
\`\`\`

\`\`\`bash
AllowUsers root
AllowUsers sabertaz
\`\`\`

### Config File [#config-file]

\`~/.ssh/config\`:

- Host 别名
  - HostName 主机名(ip) \`ssh user@ip\`
  - Port 可忽略
  - User 登录用户名 \`ssh user@ip\`
  - PreferredAuthentications publicKey
  - IdentityFile 密钥文件完整路径 \`ssh -i file\`

\`\`\`bash
Host github.com
  HostName github.com
  PreferredAuthentications publicKey
  IdentityFile ~/.ssh/id_rsa
Host cs.github.com
  HostName github.com
  PreferredAuthentications publicKey
  IdentityFile ~/.ssh/cs
Host cloud
    HostName xx.org
    User  root
    IdentityFile ~/.ssh/dsl_private_key
Host bwg
    HostName 23.106.150.152
    User root
    Port 29692
\`\`\`

\`\`\`bash
git clone git@github.com:user/repo
git clone git@cs.github.com:user/repo
\`\`\`

\`\`\`bash
ssh -qTfnN -D 1080 bwg
google-chrome socks5 127.0.0.1 1080
\`\`\`

### Key File [#key-file]

Set up [SSH key](https://github.com/appleboy/ssh-action):

\`\`\`bash
# Generate SSH key
ssh-keygen -t ed25519 -a 200 -C "your_email@example.com"

# Add SSH public key to remote host
cat ~/.ssh/id_ed25519.pub | ssh b@B 'cat >> ~/.ssh/authorized_keys'

# Add SSH public key to remote host
ssh-copy-id -i ~/.ssh/id_ed25519.pub user@192.168.x.xxx

# Copy SSH private key to clipboard
xclip < ~/.ssh/id_ed25519
\`\`\`

\`\`\`bash
# Login to remote host
ssh -i sabertaz root@119.29.140.60

# File transfer
sftp -i sabertaz root@119.29.140.60

# Login to database
mysql -h 10.66.135.125 -P 3306 -u root -p
\`\`\`

### Remote Sync File [#remote-sync-file]

\`\`\`bash
rsync -ax -e 'ssh -c blowfish' /root/start_dir root@x.x.x.x:/root/dest_dir
\`\`\`

\`\`\`bash
sshpass -p "$DEPLOY_PASSWORD" \\
  scp -o StrictHostKeyChecking=no \\
      -P $DEPLOY_PORT \\
      -r ./build $DEPLOY_USER@$DEPLOY_ADDR:/var/www/html
\`\`\`

## IP [#ip]

| 用途           | net-tool(被淘汰) | iproute2         |
| :------------- | :--------------- | :--------------- |
| 地址和链路配置 | ifconfig         | ip addr, ip link |
| 路由表         | route            | ip route         |
| 邻居           | arp              | ip neigh         |
| VLAN           | vconfig          | ip link          |
| 隧道           | iptunnel         | ip tunnel        |
| 组播           | ipmaddr          | ip maddr         |
| 统计           | netstat          | ss               |

\`\`\`bash
ip link show
ip address show
ip route show

# add commands to /etc/init.d/local.sh

rm -fr /etc/udev/rules.d/70-persistent-net.rules

# start up network adapter
ip link set eth0 up

# add/delete static ip
ip address add 192.168.1.1/24 dev eth0
ip address del 192.168.1.1/24 dev eth0

# add/delete static route
ip route add 192.168.1.0/24 dev eth0
ip route del 192.168.1.0/24 dev eth0
ip route add default via 192.168.0.196

# watch packets
watch -n 1 "ifconfig eth0"
watch -n 1 "ifconfig eth1"
watch -n 1 "ifconfig eth2"
\`\`\`

## Network Manager [#network-manager]

\`nmcli\` for CLI tool,
\`nmtui\` for terminal user interface:

\`\`\`bash
nmcli dev wifi connect <name> password <password>
\`\`\`

## Wi-Fi [#wi-fi]

\`\`\`bash
lspci -k | grep Network
rfkill list # 查看无线连接是否被禁用 (blocked: yes)
ip link set wlan0 up
rfkill unblock wifi

iwctl # 进入交互式命令行
device list # 列出无线网卡设备名
station wlan0 scan # 扫描网络
station wlan0 get-networks # 列出所有 Wi-Fi 网络
station wlan0 connect wifi-name # 进行连接
exit # 退出交互式命令行
\`\`\`

## Ufw [#ufw]

\`\`\`bash
ufw status
ufw enable
ufw allow ssh
ufw allow http
ufw allow https
\`\`\`

## Iptables [#iptables]

## Fail2ban [#fail2ban]

## Arp [#arp]

\`arp -a\`显示地址解析协议 (IP 地址—网卡地址):

- 网际互联层：IP 协议(网际)、IGMP 协议(互联网组管理)、ICMP 协议(互联网控制报文)
- 传输层：TCP 协议(传输控制)、UDP 协议(用户数据报)

## Netstat [#netstat]

\`netstat -an\`查看本机启用的端口:

- (-a 查看所有连接和监听端口 -n 显示 IP 地址和端口号)
- -t tcp 协议端口
- -u udp 协议端口
- -l 监听状态服务

## Nslookup [#nslookup]

\`nslookup domain_name\` 查看 DNS 解析器: \`/etc/network/interfaces\`.

主机名:

- \`/etc/hostname\`.
- \`/etc/sysconfig/network\`.
- \`/etc/resolv.conf\`.

## Ping [#ping]

\`ping -c ip/domain\`探测网络状况

## Telnet [#telnet]

\`telnet [ip/domain] [端口]\`远程管理与端口探测命令

## Traceroute [#traceroute]

- \`traceroute [-n IP] domain\`路由跟踪命令
- \`traceroute -n -I -T -p\`路由扫描

## Nftables [#nftables]

nftables 命令行工具 (network filter): nft.

## Fping [#fping]

\`fping -a -u -g -f [target]\`批量扫描主机地址

## Hping [#hping]

\`hping -p -S -a\`可伪造 IP 地址

## Mtr [#mtr]

路由扫描

## Nmap [#nmap]

批量主机服务扫描:

- -P ICMP
- -sS TCP SYN
- -sT TCP connect()
- -sU UDP

## Ncat [#ncat]

批量主机服务扫描:

- -w 设置超时时间
- -v 显示命令执行过程
- -z 一个输入输出模式
- -u UDP 协议

## Socat [#socat]

\`\`\`bash
sudo pacman -S socat
# 将本地 8080 端口的流量转发到远程服务器的 80 端口
socat TCP4-LISTEN:8080,fork TCP4:remote-server.com:80
# 读写串口设备
socat - /dev/ttyS0,raw,echo=0,crnl
\`\`\`

## Sar [#sar]

Check network interface throughput:

\`\`\`bash
\`sar -n DEV 1\`
\`\`\`

Check key TCP metrics:

\`\`\`bash
\`sar -n TCP,ETCP 1\`
\`\`\`

## GFW [#gfw]

### Hosts [#hosts]

[GitHub520](https://github.com/521xueweihan/GitHub520):

\`\`\`bash
curl -L https://raw.hellogithub.com/hosts >> /etc/hosts
\`\`\`

### Client [#client]

- [Verge](https://github.com/clash-verge-rev/clash-verge-rev):
  Clash Meta (Mihomo) GUI based on Tauri.
- [Party](https://github.com/mihomo-party-org/clash-party):
  Another Mihomo GUI.
- [ProxyChains](https://github.com/rofl0r/proxychains-ng):
  Proxy any TCP connection.

### Server [#server]

- [DuYao](https://duyaoss.com):
  机场测速.
- [Nexitally](https://github.com/winston779/nexitally):
  奶昔机场.
- [Tag](https://github.com/winston779/tagInternet):
  Tag 机场.
- [Flower](https://github.com/winston779/flowercloud):
  花云机场.
- [Sublink](https://github.com/7Sageer/sublink-worker):
  下一代订阅管理中心.
- [SingBox](https://github.com/233boy/sing-box):
  Sing-box server scripts.

### VPN [#vpn]

- [GFWList](https://github.com/gfwlist/gfwlist):
  GFW list.
- [OpenVPN](https://github.com/OpenVPN/openvpn):
  Open source VPN daemon.
- [DockerVPN](https://github.com/hwdsl2/docker-ipsec-vpn-server):
  Docker image to run an IPsec VPN server.
`:null}var a=e=>[{content:`Certificate`,id:`certificate`},{content:"`Certbot`\nfor SSL certificates."},{content:"`wget`",id:`wget`},{content:`下载全站资料`},{content:`-P 表示下载到哪个目录`},{content:`-r 表示递归下载`},{content:`-np 表示不下载旁站连接.`},{content:`-k 表示将下载的网页里的链接修改为本地链接.`},{content:`-p 获得所有显示网页所需的元素`},{content:"`SSH`",id:`ssh`},{content:`Key`,id:`key`},{content:"`SSHD`",id:`sshd`},{content:"config file in `/etc/ssh/sshd_config`"},{content:`Config File`,id:`config-file`},{content:"`~/.ssh/config`:"},{content:`Host 别名`},{content:"HostName 主机名(ip) `ssh user@ip`"},{content:`Port 可忽略`},{content:"User 登录用户名 `ssh user@ip`"},{content:`PreferredAuthentications publicKey`},{content:"IdentityFile 密钥文件完整路径 `ssh -i file`"},{content:`Key File`,id:`key-file`},{content:`Set up SSH key:`},{content:`Remote Sync File`,id:`remote-sync-file`},{content:`IP`,id:`ip`},{content:`| 用途      | net-tool(被淘汰) | iproute2         |
| ------- | ------------- | ---------------- |
| 地址和链路配置 | ifconfig      | ip addr, ip link |`,table:`table-0`},{content:`| 用途  | net-tool(被淘汰) | iproute2 |
| --- | ------------- | -------- |
| 路由表 | route         | ip route |`,table:`table-0`},{content:`| 用途  | net-tool(被淘汰) | iproute2 |
| --- | ------------- | -------- |
| 邻居  | arp           | ip neigh |`,table:`table-0`},{content:`| 用途   | net-tool(被淘汰) | iproute2 |
| ---- | ------------- | -------- |
| VLAN | vconfig       | ip link  |`,table:`table-0`},{content:`| 用途  | net-tool(被淘汰) | iproute2  |
| --- | ------------- | --------- |
| 隧道  | iptunnel      | ip tunnel |`,table:`table-0`},{content:`| 用途  | net-tool(被淘汰) | iproute2 |
| --- | ------------- | -------- |
| 组播  | ipmaddr       | ip maddr |`,table:`table-0`},{content:`| 用途  | net-tool(被淘汰) | iproute2 |
| --- | ------------- | -------- |
| 统计  | netstat       | ss       |`,table:`table-0`},{content:`Network Manager`,id:`network-manager`},{content:"`nmcli` for CLI tool,\n`nmtui` for terminal user interface:"},{content:`Wi-Fi`,id:`wi-fi`},{content:`Ufw`,id:`ufw`},{content:`Iptables`,id:`iptables`},{content:`Fail2ban`,id:`fail2ban`},{content:`Arp`,id:`arp`},{content:"`arp -a`显示地址解析协议 (IP 地址—网卡地址):"},{content:`网际互联层：IP 协议(网际)、IGMP 协议(互联网组管理)、ICMP 协议(互联网控制报文)`},{content:`传输层：TCP 协议(传输控制)、UDP 协议(用户数据报)`},{content:`Netstat`,id:`netstat`},{content:"`netstat -an`查看本机启用的端口:"},{content:`(-a 查看所有连接和监听端口 -n 显示 IP 地址和端口号)`},{content:`-t tcp 协议端口`},{content:`-u udp 协议端口`},{content:`-l 监听状态服务`},{content:`Nslookup`,id:`nslookup`},{content:"`nslookup domain_name` 查看 DNS 解析器: `/etc/network/interfaces`."},{content:`主机名:`},{content:"`/etc/hostname`."},{content:"`/etc/sysconfig/network`."},{content:"`/etc/resolv.conf`."},{content:`Ping`,id:`ping`},{content:"`ping -c ip/domain`探测网络状况"},{content:`Telnet`,id:`telnet`},{content:"`telnet [ip/domain] [端口]`远程管理与端口探测命令"},{content:`Traceroute`,id:`traceroute`},{content:"`traceroute [-n IP] domain`路由跟踪命令"},{content:"`traceroute -n -I -T -p`路由扫描"},{content:`Nftables`,id:`nftables`},{content:`nftables 命令行工具 (network filter): nft.`},{content:`Fping`,id:`fping`},{content:"`fping -a -u -g -f [target]`批量扫描主机地址"},{content:`Hping`,id:`hping`},{content:"`hping -p -S -a`可伪造 IP 地址"},{content:`Mtr`,id:`mtr`},{content:`路由扫描`},{content:`Nmap`,id:`nmap`},{content:`批量主机服务扫描:`},{content:`-P ICMP`},{content:`-sS TCP SYN`},{content:`-sT TCP connect()`},{content:`-sU UDP`},{content:`Ncat`,id:`ncat`},{content:`批量主机服务扫描:`},{content:`-w 设置超时时间`},{content:`-v 显示命令执行过程`},{content:`-z 一个输入输出模式`},{content:`-u UDP 协议`},{content:`Socat`,id:`socat`},{content:`Sar`,id:`sar`},{content:`Check network interface throughput:`},{content:`Check key TCP metrics:`},{content:`GFW`,id:`gfw`},{content:`Hosts`,id:`hosts`},{content:`GitHub520:`},{content:`Client`,id:`client`},{content:`Verge:
Clash Meta (Mihomo) GUI based on Tauri.`},{content:`Party:
Another Mihomo GUI.`},{content:`ProxyChains:
Proxy any TCP connection.`},{content:`Server`,id:`server`},{content:`DuYao:
机场测速.`},{content:`Nexitally:
奶昔机场.`},{content:`Tag:
Tag 机场.`},{content:`Flower:
花云机场.`},{content:`Sublink:
下一代订阅管理中心.`},{content:`SingBox:
Sing-box server scripts.`},{content:`VPN`,id:`vpn`},{content:`GFWList:
GFW list.`},{content:`OpenVPN:
Open source VPN daemon.`},{content:`DockerVPN:
Docker image to run an IPsec VPN server.`}],o=e=>[{depth:2,url:`#certificate`,title:n.jsx(n.Fragment,{children:`Certificate`})},{depth:2,url:`#wget`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`wget`})})},{depth:2,url:`#ssh`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`SSH`})})},{depth:3,url:`#key`,title:n.jsx(n.Fragment,{children:`Key`})},{depth:3,url:`#sshd`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`SSHD`})})},{depth:3,url:`#config-file`,title:n.jsx(n.Fragment,{children:`Config File`})},{depth:3,url:`#key-file`,title:n.jsx(n.Fragment,{children:`Key File`})},{depth:3,url:`#remote-sync-file`,title:n.jsx(n.Fragment,{children:`Remote Sync File`})},{depth:2,url:`#ip`,title:n.jsx(n.Fragment,{children:`IP`})},{depth:2,url:`#network-manager`,title:n.jsx(n.Fragment,{children:`Network Manager`})},{depth:2,url:`#wi-fi`,title:n.jsx(n.Fragment,{children:`Wi-Fi`})},{depth:2,url:`#ufw`,title:n.jsx(n.Fragment,{children:`Ufw`})},{depth:2,url:`#iptables`,title:n.jsx(n.Fragment,{children:`Iptables`})},{depth:2,url:`#fail2ban`,title:n.jsx(n.Fragment,{children:`Fail2ban`})},{depth:2,url:`#arp`,title:n.jsx(n.Fragment,{children:`Arp`})},{depth:2,url:`#netstat`,title:n.jsx(n.Fragment,{children:`Netstat`})},{depth:2,url:`#nslookup`,title:n.jsx(n.Fragment,{children:`Nslookup`})},{depth:2,url:`#ping`,title:n.jsx(n.Fragment,{children:`Ping`})},{depth:2,url:`#telnet`,title:n.jsx(n.Fragment,{children:`Telnet`})},{depth:2,url:`#traceroute`,title:n.jsx(n.Fragment,{children:`Traceroute`})},{depth:2,url:`#nftables`,title:n.jsx(n.Fragment,{children:`Nftables`})},{depth:2,url:`#fping`,title:n.jsx(n.Fragment,{children:`Fping`})},{depth:2,url:`#hping`,title:n.jsx(n.Fragment,{children:`Hping`})},{depth:2,url:`#mtr`,title:n.jsx(n.Fragment,{children:`Mtr`})},{depth:2,url:`#nmap`,title:n.jsx(n.Fragment,{children:`Nmap`})},{depth:2,url:`#ncat`,title:n.jsx(n.Fragment,{children:`Ncat`})},{depth:2,url:`#socat`,title:n.jsx(n.Fragment,{children:`Socat`})},{depth:2,url:`#sar`,title:n.jsx(n.Fragment,{children:`Sar`})},{depth:2,url:`#gfw`,title:n.jsx(n.Fragment,{children:`GFW`})},{depth:3,url:`#hosts`,title:n.jsx(n.Fragment,{children:`Hosts`})},{depth:3,url:`#client`,title:n.jsx(n.Fragment,{children:`Client`})},{depth:3,url:`#server`,title:n.jsx(n.Fragment,{children:`Server`})},{depth:3,url:`#vpn`,title:n.jsx(n.Fragment,{children:`VPN`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`certificate`,children:`Certificate`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/certbot/certbot`,children:n.jsx(t.code,{children:`Certbot`})}),`
for SSL certificates.`]}),`
`,n.jsx(t.h2,{id:`wget`,children:n.jsx(t.code,{children:`wget`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`下载全站资料`}),`
`,n.jsx(t.li,{children:`-P 表示下载到哪个目录`}),`
`,n.jsx(t.li,{children:`-r 表示递归下载`}),`
`,n.jsx(t.li,{children:`-np 表示不下载旁站连接.`}),`
`,n.jsx(t.li,{children:`-k 表示将下载的网页里的链接修改为本地链接.`}),`
`,n.jsx(t.li,{children:`-p 获得所有显示网页所需的元素`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wget </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r -p -np -k -P ~/tmp/ http</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//java-er.com</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ssh`,children:n.jsx(t.code,{children:`SSH`})}),`
`,n.jsx(t.h3,{id:`key`,children:`Key`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh-keygen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t rsa</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh-add </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/id_rsa</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`sshd`,children:n.jsx(t.code,{children:`SSHD`})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`config file in `,n.jsx(t.code,{children:`/etc/ssh/sshd_config`})]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl reload sshd.service</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AllowUsers </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">AllowUsers </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sabertaz</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`config-file`,children:`Config File`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`~/.ssh/config`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Host 别名`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`HostName 主机名(ip) `,n.jsx(t.code,{children:`ssh user@ip`})]}),`
`,n.jsx(t.li,{children:`Port 可忽略`}),`
`,n.jsxs(t.li,{children:[`User 登录用户名 `,n.jsx(t.code,{children:`ssh user@ip`})]}),`
`,n.jsx(t.li,{children:`PreferredAuthentications publicKey`}),`
`,n.jsxs(t.li,{children:[`IdentityFile 密钥文件完整路径 `,n.jsx(t.code,{children:`ssh -i file`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">github.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  HostName </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">github.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  PreferredAuthentications </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publicKey</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  IdentityFile </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/id_rsa</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cs.github.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  HostName </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">github.com</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  PreferredAuthentications </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">publicKey</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  IdentityFile </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/cs</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cloud</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    HostName </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xx.org</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    User  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    IdentityFile </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/dsl_private_key</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Host </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bwg</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    HostName </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">23.106.150.152</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    User </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">root</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    Port </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">29692</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone git</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">github.com</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user/repo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone git</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cs.github.com</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">user/repo</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-qTfnN -D </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1080 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">bwg</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">google-chrome </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">socks5 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">127.0.0.1 1080</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`key-file`,children:`Key File`}),`
`,n.jsxs(t.p,{children:[`Set up `,n.jsx(t.a,{href:`https://github.com/appleboy/ssh-action`,children:`SSH key`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Generate SSH key</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh-keygen </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t ed25519 -a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">200 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-C </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;your_email@example.com&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Add SSH public key to remote host</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/id_ed25519.pub </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;cat &gt;&gt; ~/.ssh/authorized_keys&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Add SSH public key to remote host</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh-copy-id </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i ~/.ssh/id_ed25519.pub user</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.x.xxx</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Copy SSH private key to clipboard</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xclip </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.ssh/id_ed25519</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Login to remote host</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ssh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i sabertaz root</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">119.29.140.60</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># File transfer</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sftp </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i sabertaz root</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">119.29.140.60</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Login to database</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mysql </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-h </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10.66.135.125 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-P </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3306 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u root -p</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`remote-sync-file`,children:`Remote Sync File`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rsync </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ax -e </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;ssh -c blowfish&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/root/start_dir root</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x.x.x.x</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/root/dest_dir</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sshpass </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$DEPLOY_PASSWORD</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  scp -o StrictHostKeyChecking</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      -P $DEPLOY_PORT </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">      -r ./build $DEPLOY_USER</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$DEPLOY_ADDR</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/var/www/html</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ip`,children:`IP`}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`用途`}),n.jsx(t.th,{style:{textAlign:`left`},children:`net-tool(被淘汰)`}),n.jsx(t.th,{style:{textAlign:`left`},children:`iproute2`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`地址和链路配置`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ifconfig`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip addr, ip link`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`路由表`}),n.jsx(t.td,{style:{textAlign:`left`},children:`route`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip route`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`邻居`}),n.jsx(t.td,{style:{textAlign:`left`},children:`arp`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip neigh`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`VLAN`}),n.jsx(t.td,{style:{textAlign:`left`},children:`vconfig`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip link`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`隧道`}),n.jsx(t.td,{style:{textAlign:`left`},children:`iptunnel`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip tunnel`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`组播`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ipmaddr`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ip maddr`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`统计`}),n.jsx(t.td,{style:{textAlign:`left`},children:`netstat`}),n.jsx(t.td,{style:{textAlign:`left`},children:`ss`})]})]})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link show</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">address show</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">route show</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># add commands to /etc/init.d/local.sh</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-fr /etc/udev/rules.d/70-persistent-net.rules</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># start up network adapter</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link set eth0 up</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># add/delete static ip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">address add </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168.1.1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev eth0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">address del </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168.1.1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev eth0</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># add/delete static route</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">route add </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168.1.0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev eth0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">route del </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168.1.0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">24 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev eth0</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">route add default via </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">192.168.0.196</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># watch packets</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">watch </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ifconfig eth0&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">watch </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ifconfig eth1&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">watch </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;ifconfig eth2&quot;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`network-manager`,children:`Network Manager`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`nmcli`}),` for CLI tool,
`,n.jsx(t.code,{children:`nmtui`}),` for terminal user interface:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">nmcli </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dev wifi connect </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">password</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`wi-fi`,children:`Wi-Fi`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lspci </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Network</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rfkill </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 查看无线连接是否被禁用 (blocked: yes)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">link set wlan0 up</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rfkill </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unblock wifi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">iwctl </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 进入交互式命令行</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">device </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">list </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出无线网卡设备名</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">station </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wlan0 scan </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 扫描网络</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">station </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wlan0 get-networks </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 列出所有 Wi-Fi 网络</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">station </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wlan0 connect wifi-name </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 进行连接</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 退出交互式命令行</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`ufw`,children:`Ufw`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ufw </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ufw </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">enable</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ufw </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">allow ssh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ufw </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">allow http</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ufw </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">allow https</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`iptables`,children:`Iptables`}),`
`,n.jsx(t.h2,{id:`fail2ban`,children:`Fail2ban`}),`
`,n.jsx(t.h2,{id:`arp`,children:`Arp`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`arp -a`}),`显示地址解析协议 (IP 地址—网卡地址):`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`网际互联层：IP 协议(网际)、IGMP 协议(互联网组管理)、ICMP 协议(互联网控制报文)`}),`
`,n.jsx(t.li,{children:`传输层：TCP 协议(传输控制)、UDP 协议(用户数据报)`}),`
`]}),`
`,n.jsx(t.h2,{id:`netstat`,children:`Netstat`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`netstat -an`}),`查看本机启用的端口:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`(-a 查看所有连接和监听端口 -n 显示 IP 地址和端口号)`}),`
`,n.jsx(t.li,{children:`-t tcp 协议端口`}),`
`,n.jsx(t.li,{children:`-u udp 协议端口`}),`
`,n.jsx(t.li,{children:`-l 监听状态服务`}),`
`]}),`
`,n.jsx(t.h2,{id:`nslookup`,children:`Nslookup`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`nslookup domain_name`}),` 查看 DNS 解析器: `,n.jsx(t.code,{children:`/etc/network/interfaces`}),`.`]}),`
`,n.jsx(t.p,{children:`主机名:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/hostname`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/sysconfig/network`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/resolv.conf`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`ping`,children:`Ping`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`ping -c ip/domain`}),`探测网络状况`]}),`
`,n.jsx(t.h2,{id:`telnet`,children:`Telnet`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`telnet [ip/domain] [端口]`}),`远程管理与端口探测命令`]}),`
`,n.jsx(t.h2,{id:`traceroute`,children:`Traceroute`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`traceroute [-n IP] domain`}),`路由跟踪命令`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`traceroute -n -I -T -p`}),`路由扫描`]}),`
`]}),`
`,n.jsx(t.h2,{id:`nftables`,children:`Nftables`}),`
`,n.jsx(t.p,{children:`nftables 命令行工具 (network filter): nft.`}),`
`,n.jsx(t.h2,{id:`fping`,children:`Fping`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`fping -a -u -g -f [target]`}),`批量扫描主机地址`]}),`
`,n.jsx(t.h2,{id:`hping`,children:`Hping`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`hping -p -S -a`}),`可伪造 IP 地址`]}),`
`,n.jsx(t.h2,{id:`mtr`,children:`Mtr`}),`
`,n.jsx(t.p,{children:`路由扫描`}),`
`,n.jsx(t.h2,{id:`nmap`,children:`Nmap`}),`
`,n.jsx(t.p,{children:`批量主机服务扫描:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`-P ICMP`}),`
`,n.jsx(t.li,{children:`-sS TCP SYN`}),`
`,n.jsx(t.li,{children:`-sT TCP connect()`}),`
`,n.jsx(t.li,{children:`-sU UDP`}),`
`]}),`
`,n.jsx(t.h2,{id:`ncat`,children:`Ncat`}),`
`,n.jsx(t.p,{children:`批量主机服务扫描:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`-w 设置超时时间`}),`
`,n.jsx(t.li,{children:`-v 显示命令执行过程`}),`
`,n.jsx(t.li,{children:`-z 一个输入输出模式`}),`
`,n.jsx(t.li,{children:`-u UDP 协议`}),`
`]}),`
`,n.jsx(t.h2,{id:`socat`,children:`Socat`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S socat</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 将本地 8080 端口的流量转发到远程服务器的 80 端口</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">socat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TCP4-LISTEN</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8080</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fork TCP4</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-server.com</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">80</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 读写串口设备</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">socat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/ttyS0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">raw</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">crnl</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`sar`,children:`Sar`}),`
`,n.jsx(t.p,{children:`Check network interface throughput:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`sar -n DEV 1`</span></span>'}})})}),`
`,n.jsx(t.p,{children:`Check key TCP metrics:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">`sar -n TCP,ETCP 1`</span></span>'}})})}),`
`,n.jsx(t.h2,{id:`gfw`,children:`GFW`}),`
`,n.jsx(t.h3,{id:`hosts`,children:`Hosts`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/521xueweihan/GitHub520`,children:`GitHub520`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-L https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//raw.hellogithub.com/hosts </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/hosts</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`client`,children:`Client`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/clash-verge-rev/clash-verge-rev`,children:`Verge`}),`:
Clash Meta (Mihomo) GUI based on Tauri.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/mihomo-party-org/clash-party`,children:`Party`}),`:
Another Mihomo GUI.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/rofl0r/proxychains-ng`,children:`ProxyChains`}),`:
Proxy any TCP connection.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`server`,children:`Server`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://duyaoss.com`,children:`DuYao`}),`:
机场测速.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/winston779/nexitally`,children:`Nexitally`}),`:
奶昔机场.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/winston779/tagInternet`,children:`Tag`}),`:
Tag 机场.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/winston779/flowercloud`,children:`Flower`}),`:
花云机场.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/7Sageer/sublink-worker`,children:`Sublink`}),`:
下一代订阅管理中心.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/233boy/sing-box`,children:`SingBox`}),`:
Sing-box server scripts.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`vpn`,children:`VPN`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/gfwlist/gfwlist`,children:`GFWList`}),`:
GFW list.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/OpenVPN/openvpn`,children:`OpenVPN`}),`:
Open source VPN daemon.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/hwdsl2/docker-ipsec-vpn-server`,children:`DockerVPN`}),`:
Docker image to run an IPsec VPN server.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};