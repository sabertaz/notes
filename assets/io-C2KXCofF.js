import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`I/O`,tags:[`Programming`,`OS`,`Linux`,`I/O`,`Swap`,`File`,`Zip`]};function i(e){return t()?`## File [#file]

### Cat [#cat]

concatenate files

### Sort [#sort]

sort lines of text

### Uniq [#uniq]

report or omit repeated lines

### Wc [#wc]

print newline, word, and byte counts for each file

### Head and Tail [#head-and-tail]

output the first/last part of a file

\`\`\`bash
head -n 5 filename
tail -f filename
\`\`\`

### Tee [#tee]

read from standard input and write to standard output and files

\`\`\`bash
[me@linuxBox ~]$ ls /usr/bin | tee ls.txt | grep zip
bunzip2
bzip2
....
\`\`\`

### Nl [#nl]

number lines

### Fold [#fold]

wrap each line to a specified length

### Fmt [#fmt]

a simple text formatter

### Pr [#pr]

prepare text for printing

### Printf [#printf]

format and print data

## Compression [#compression]

### Zip [#zip]

- \`zip -r(目录) 压缩文件 源文件/源目录\`.
- \`unzip 源文件 -d 指定路径\`.

\`\`\`bash
zip -r archive_name.zip folder_to_compress
unzip archive_name.zip

zipinfo archive_name.zip
unzip -l archive_name.zip
\`\`\`

### Gz [#gz]

- \`gzip 源文件\`.
- \`gzip –c 源文件 > 压缩文件\`.
- \`gzip -r 源目录 将源目录下所有子文件分别单独压缩\`.
- \`gzip –d(解压缩) 文件\`.
- \`gunzip 压缩文件\`.

### Bz2 [#bz2]

不可压缩目录:

- \`bzip2 –k(保留源文件) 源文件\`.
- \`bzip2 –d(解压缩) –k(保留压缩文件) 压缩文件\`.
- \`bunzip2 –k(保留压缩文件) 压缩文件\`.

### Tar [#tar]

\`.tar.gz\`/\`.tar.bz2\`:

\`tar [可选参数] 压缩文件(可指定压缩路径) [-c 解压缩路径]源文件/源目录\`:

- \`-z\`: 将 \`.tar\` 压缩为 \`.tar.gz\`.
- \`-j\`: 将 \`.tar\` 压缩为 \`.tar.bz2\`.
- \`-c\`: 打包 \`-x\` 解打包.
- \`-t\`: 查看压缩文件.
- \`-v\`: 显示过程.
- \`-f\`: 指定压缩文件名.
- \`-C\`: 指定解压缩路径.
- \`-zcvf\`/\`-zxvf\`/\`-ztcf\`.
- \`-jcvf\`/\`-jxvf\`/\`-jtvf\`.

\`\`\`bash
tar -xzf archive.tar.gz
\`\`\`

### 7z [#7z]

- \`a\`: add.
- \`x\`: extract.
- \`-r\`: recursive.
- \`-o\`: specific path.
- \`-t\`: type.

\`\`\`bash
7z x manager.7z -r -o /home/xx
7z a -t7z -r manager.7z /home/manager/*
\`\`\`

### UnAr [#unar]

Decompress files of any format:

\`\`\`bash
unar archive_name.zip
unar archive_name.7z
unar archive_name.rar
unar archive_name.ISO
unar archive_name.tar.gz
\`\`\`

### LsAr [#lsar]

Peek files in a compress file of any format:

\`\`\`bash
lsar -l archive_name.zip
lsar -l archive_name.7z
lsar -l archive_name.ISO
lsar -l archive_name.rar
lsar -l archive_name.tar.gz
\`\`\`

## Zero Copy [#zero-copy]

- \`read\` + \`write\`: 4 context switch, 4 data copy (2 DMA, 2 CPU).
- \`mmap\` + \`write\`: 4 context switch, 3 data copy (2 DMA, 1 CPU).
- \`sendfile\`: 2 context switch, 3 data copy (2 DMA, 1 CPU).
- scatter and gather \`sendfile\`: 2 context switch, 2 data copy (1 DMA, 1 SG-DMA).
- 传输大文件 (无法命中内核 PageCache) 使用 \`异步 I/O\` + \`直接 I/O\`,
  传输小文件使用 Zero Copy.

\`\`\`nginx
location /video/ {
    sendfile on;
    aio on;
    directio 1024m;
}
\`\`\`

## Swap [#swap]

\`\`\`bash
dd if=/dev/zero of=/swapfile bs=1G count=4
mkswap /swapfile
swapon /swapfile
\`\`\`

## Mount [#mount]

主分区 (primary) 与延伸分区 (extended) 延伸分区可以继续划分成逻辑分区 (logical).

\`\`\`bash
mount [-t 文件系统][-o 特殊选项] 设备文件名 挂载点(挂载目录/media /misc /mnt)
\`\`\`

- 无参数: 显示当前挂载设备.
- \`-a\`: 依据 \`/etc/fstab\` 文件配置, 自动挂载.

\`\`\`bash
umount 设备文件名/挂载点
\`\`\`

\`\`\`bash
fdisk –l
\`\`\`

## Repair [#repair]

\`\`\`bash
sudo debugfs /dev/sda9
> debugfs: lsdel
\`\`\`

## Partition [#partition]

\`\`\`bash
lsblk -pf
fdisk -l /dev/nvme1n1
cfdisk /dev/nvme1n1 # 1GB for \`EFI System\`, rest for \`Linux filesystem\`.

mkfs.fat -F 32 /dev/nvme1n1p1
mkfs.btrfs /dev/nvme1n1p2
mount -t btrfs -o compress=zstd /dev/nvme1n1p2 /mnt
btrfs subvolume create /mnt/@
btrfs subvolume create /mnt/@home
btrfs subvolume create /mnt/@swap

umount /mnt
mount -t btrfs -o subvol=/@,compress=zstd /dev/nvme1n1p2 /mnt
mount --mkdir -t btrfs -o subvol=/@home,compress=zstd /dev/nvme1n1p2 /mnt/home
mount --mkdir -t btrfs -o subvol=/@swap,compress=zstd /dev/nvme1n1p2 /mnt/swap
mount --mkdir /dev/nvme1n1p1 /mnt/boot

pacman -Sy archlinux-keyring
pacstrap -K /mnt base base-devel linux linux-firmware btrfs-progs
pacstrap /mnt networkmanager vim neovim amd-ucode os-prober

btrfs filesystem mkswapfile --size 32g --uuid clear /mnt/swap/swapfile
swapon /mnt/swap/swapfile
genfstab -U /mnt > /mnt/etc/fstab
arch-chroot /mnt
passwd
pacman -S grub efibootmgr
grub-install --target=x86_64-efi --efi-directory=/boot --boot-directory=/boot --removable
# grub-install --target=x86_64-efi --efi-directory=/efi --boot-directory=/efi --removable
# ln -s /efi/grub /boot/grub
grub-mkconfig -o /boot/grub/grub.cfg
\`\`\`

### Fdisk [#fdisk]

分区表类型 MBR

n p e l 新 主 逻辑 扩展 分区 w 激活

### Parted [#parted]

分区表类型 MBR/GPT

- mklabel 选择分区表类型
- print 打印分区信息
- mkpart 新建分区
- rm 删除分区
- unit 选择单位
- quit 结束分区

### Du [#du]

\`\`\`bash
du -sh /home/user
\`\`\`

## Loop [#loop]

挂载 ISO 镜像或创建虚拟磁盘:

\`\`\`bash
losetup -a
sudo udisksctl loop-delete -b /dev/loop1
rm -rf ~/.cache/paru/clone/ttf-ms-win11-*
\`\`\`

## Host System Information [#host-system-information]

\`\`\`bash
#!/bin/bash

# Simple print cpu topology

# numactl --hardware
# ls /sys/devices/system/node/node0
# lscpu

function get_nr_processor()
{
    grep '^processor' /proc/cpuinfo | wc -l
}

function get_nr_socket()
{
    grep 'physical id' /proc/cpuinfo | awk -F: '{
            print $2 | "sort -un"}' | wc -l
}

function get_nr_siblings()
{
    grep 'siblings' /proc/cpuinfo | awk -F: '{
            print $2 | "sort -un"}'
}

function get_nr_cores_of_socket()
{
    grep 'cpu cores' /proc/cpuinfo | awk -F: '{
            print $2 | "sort -un"}'
}

echo '===== CPU Topology Table ====='
echo

echo '+--------------+---------+-----------+'
echo '| Processor ID | Core ID | Socket ID |'
echo '+--------------+---------+-----------+'

while read line; do
    if [ -z "$line" ]; then
        printf '| %-12s | %-7s | %-9s |\\n' $p_id $c_id $s_id
        echo '+--------------+---------+-----------+'
        continue
    fi

    if echo "$line" | grep -q "^processor"; then
        p_id=\`echo "$line" | awk -F: '{print $2}' | tr -d ' '\`
    fi

    if echo "$line" | grep -q "^core id"; then
        c_id=\`echo "$line" | awk -F: '{print $2}' | tr -d ' '\`
    fi

    if echo "$line" | grep -q "^physical id"; then
        s_id=\`echo "$line" | awk -F: '{print $2}' | tr -d ' '\`
    fi
done < /proc/cpuinfo

echo

awk -F: '{
    if ($1 ~ /processor/) {
        gsub(/ /,"",$2);
        p_id=$2;
    } else if ($1 ~ /physical id/){
        gsub(/ /,"",$2);
        s_id=$2;
        arr[s_id]=arr[s_id] " " p_id
    }
}

END{
    for (i in arr)
        printf "Socket %s:%s\\n", i, arr[i];
}' /proc/cpuinfo

echo
echo '===== CPU Info Summary ====='
echo

nr_processor=\`get_nr_processor\`
echo "Logical processors: $nr_processor"

nr_socket=\`get_nr_socket\`
echo "Physical socket: $nr_socket"

nr_siblings=\`get_nr_siblings\`
echo "Siblings in one socket: $nr_siblings"

nr_cores=\`get_nr_cores_of_socket\`
echo "Cores in one socket: $nr_cores"

let nr_cores*=nr_socket
echo "Cores in total: $nr_cores"

if [ "$nr_cores" = "$nr_processor" ]; then
    echo "Hyper-Threading: off"
else
    echo "Hyper-Threading: on"
fi

echo
echo '===== END ====='
\`\`\`

## Screen Monitor [#screen-monitor]

### Xrandr [#xrandr]

\`\`\`bash
xrandr -s 1920x1800 # set resolution
\`\`\`

### Monitor Info [#monitor-info]

\`\`\`bash
sudo apt-get install read-edid
sudo get-edid | parse-edid
\`\`\`

## Touch Pad Synoptics [#touch-pad-synoptics]

\`\`\`bash
synclient TouchpadOff=0
\`\`\`

## Audio Server [#audio-server]

[\`Pipewire\`](https://gitlab.freedesktop.org/pipewire/pipewire):

\`\`\`bash
pactl info | grep "Server Name"
systemctl --user status pipewire.service

wpctl status
wpctl set-volume @DEFAULT_AUDIO_SINK@ 5%+ # 音量增加  5%
wpctl set-volume @DEFAULT_AUDIO_SINK@ 0.5 # 音量设为 50%

pw-top
pw-cli ls Node
pw-cli info <ID>
pw-play <filename>
pw-record <filename>
\`\`\`

## Bluetooth [#bluetooth]

\`\`\`bash
sudo pacman -S bluez bluez-utils
sudo systemctl enable --now bluetooth.service
\`\`\`

\`\`\`bash
bluetoothctl
> help
> power on
> agent on
> default-agent
> scan on
> pair [MAC]
> trust [MAC]
> connect [MAC]
> devices
> exit
\`\`\`
`:null}var a=e=>[{content:`File`,id:`file`},{content:`Cat`,id:`cat`},{content:`concatenate files`},{content:`Sort`,id:`sort`},{content:`sort lines of text`},{content:`Uniq`,id:`uniq`},{content:`report or omit repeated lines`},{content:`Wc`,id:`wc`},{content:`print newline, word, and byte counts for each file`},{content:`Head and Tail`,id:`head-and-tail`},{content:`output the first/last part of a file`},{content:`Tee`,id:`tee`},{content:`read from standard input and write to standard output and files`},{content:`Nl`,id:`nl`},{content:`number lines`},{content:`Fold`,id:`fold`},{content:`wrap each line to a specified length`},{content:`Fmt`,id:`fmt`},{content:`a simple text formatter`},{content:`Pr`,id:`pr`},{content:`prepare text for printing`},{content:`Printf`,id:`printf`},{content:`format and print data`},{content:`Compression`,id:`compression`},{content:`Zip`,id:`zip`},{content:"`zip -r(目录) 压缩文件 源文件/源目录`."},{content:"`unzip 源文件 -d 指定路径`."},{content:`Gz`,id:`gz`},{content:"`gzip 源文件`."},{content:"`gzip –c 源文件 > 压缩文件`."},{content:"`gzip -r 源目录 将源目录下所有子文件分别单独压缩`."},{content:"`gzip –d(解压缩) 文件`."},{content:"`gunzip 压缩文件`."},{content:`Bz2`,id:`bz2`},{content:`不可压缩目录:`},{content:"`bzip2 –k(保留源文件) 源文件`."},{content:"`bzip2 –d(解压缩) –k(保留压缩文件) 压缩文件`."},{content:"`bunzip2 –k(保留压缩文件) 压缩文件`."},{content:`Tar`,id:`tar`},{content:"`.tar.gz`/`.tar.bz2`:"},{content:"`tar [可选参数] 压缩文件(可指定压缩路径) [-c 解压缩路径]源文件/源目录`:"},{content:"`-z`: 将 `.tar` 压缩为 `.tar.gz`."},{content:"`-j`: 将 `.tar` 压缩为 `.tar.bz2`."},{content:"`-c`: 打包 `-x` 解打包."},{content:"`-t`: 查看压缩文件."},{content:"`-v`: 显示过程."},{content:"`-f`: 指定压缩文件名."},{content:"`-C`: 指定解压缩路径."},{content:"`-zcvf`/`-zxvf`/`-ztcf`."},{content:"`-jcvf`/`-jxvf`/`-jtvf`."},{content:`7z`,id:`7z`},{content:"`a`: add."},{content:"`x`: extract."},{content:"`-r`: recursive."},{content:"`-o`: specific path."},{content:"`-t`: type."},{content:`UnAr`,id:`unar`},{content:`Decompress files of any format:`},{content:`LsAr`,id:`lsar`},{content:`Peek files in a compress file of any format:`},{content:`Zero Copy`,id:`zero-copy`},{content:"`read` + `write`: 4 context switch, 4 data copy (2 DMA, 2 CPU)."},{content:"`mmap` + `write`: 4 context switch, 3 data copy (2 DMA, 1 CPU)."},{content:"`sendfile`: 2 context switch, 3 data copy (2 DMA, 1 CPU)."},{content:"scatter and gather `sendfile`: 2 context switch, 2 data copy (1 DMA, 1 SG-DMA)."},{content:"传输大文件 (无法命中内核 PageCache) 使用 `异步 I/O` + `直接 I/O`,\n传输小文件使用 Zero Copy."},{content:`Swap`,id:`swap`},{content:`Mount`,id:`mount`},{content:`主分区 (primary) 与延伸分区 (extended) 延伸分区可以继续划分成逻辑分区 (logical).`},{content:`无参数: 显示当前挂载设备.`},{content:"`-a`: 依据 `/etc/fstab` 文件配置, 自动挂载."},{content:`Repair`,id:`repair`},{content:`Partition`,id:`partition`},{content:`Fdisk`,id:`fdisk`},{content:`分区表类型 MBR`},{content:`n p e l 新 主 逻辑 扩展 分区 w 激活`},{content:`Parted`,id:`parted`},{content:`分区表类型 MBR/GPT`},{content:`mklabel 选择分区表类型`},{content:`print 打印分区信息`},{content:`mkpart 新建分区`},{content:`rm 删除分区`},{content:`unit 选择单位`},{content:`quit 结束分区`},{content:`Du`,id:`du`},{content:`Loop`,id:`loop`},{content:`挂载 ISO 镜像或创建虚拟磁盘:`},{content:`Host System Information`,id:`host-system-information`},{content:`Screen Monitor`,id:`screen-monitor`},{content:`Xrandr`,id:`xrandr`},{content:`Monitor Info`,id:`monitor-info`},{content:`Touch Pad Synoptics`,id:`touch-pad-synoptics`},{content:`Audio Server`,id:`audio-server`},{content:"`Pipewire`:"},{content:`Bluetooth`,id:`bluetooth`}],o=e=>[{depth:2,url:`#file`,title:n.jsx(n.Fragment,{children:`File`})},{depth:3,url:`#cat`,title:n.jsx(n.Fragment,{children:`Cat`})},{depth:3,url:`#sort`,title:n.jsx(n.Fragment,{children:`Sort`})},{depth:3,url:`#uniq`,title:n.jsx(n.Fragment,{children:`Uniq`})},{depth:3,url:`#wc`,title:n.jsx(n.Fragment,{children:`Wc`})},{depth:3,url:`#head-and-tail`,title:n.jsx(n.Fragment,{children:`Head and Tail`})},{depth:3,url:`#tee`,title:n.jsx(n.Fragment,{children:`Tee`})},{depth:3,url:`#nl`,title:n.jsx(n.Fragment,{children:`Nl`})},{depth:3,url:`#fold`,title:n.jsx(n.Fragment,{children:`Fold`})},{depth:3,url:`#fmt`,title:n.jsx(n.Fragment,{children:`Fmt`})},{depth:3,url:`#pr`,title:n.jsx(n.Fragment,{children:`Pr`})},{depth:3,url:`#printf`,title:n.jsx(n.Fragment,{children:`Printf`})},{depth:2,url:`#compression`,title:n.jsx(n.Fragment,{children:`Compression`})},{depth:3,url:`#zip`,title:n.jsx(n.Fragment,{children:`Zip`})},{depth:3,url:`#gz`,title:n.jsx(n.Fragment,{children:`Gz`})},{depth:3,url:`#bz2`,title:n.jsx(n.Fragment,{children:`Bz2`})},{depth:3,url:`#tar`,title:n.jsx(n.Fragment,{children:`Tar`})},{depth:3,url:`#7z`,title:n.jsx(n.Fragment,{children:`7z`})},{depth:3,url:`#unar`,title:n.jsx(n.Fragment,{children:`UnAr`})},{depth:3,url:`#lsar`,title:n.jsx(n.Fragment,{children:`LsAr`})},{depth:2,url:`#zero-copy`,title:n.jsx(n.Fragment,{children:`Zero Copy`})},{depth:2,url:`#swap`,title:n.jsx(n.Fragment,{children:`Swap`})},{depth:2,url:`#mount`,title:n.jsx(n.Fragment,{children:`Mount`})},{depth:2,url:`#repair`,title:n.jsx(n.Fragment,{children:`Repair`})},{depth:2,url:`#partition`,title:n.jsx(n.Fragment,{children:`Partition`})},{depth:3,url:`#fdisk`,title:n.jsx(n.Fragment,{children:`Fdisk`})},{depth:3,url:`#parted`,title:n.jsx(n.Fragment,{children:`Parted`})},{depth:3,url:`#du`,title:n.jsx(n.Fragment,{children:`Du`})},{depth:2,url:`#loop`,title:n.jsx(n.Fragment,{children:`Loop`})},{depth:2,url:`#host-system-information`,title:n.jsx(n.Fragment,{children:`Host System Information`})},{depth:2,url:`#screen-monitor`,title:n.jsx(n.Fragment,{children:`Screen Monitor`})},{depth:3,url:`#xrandr`,title:n.jsx(n.Fragment,{children:`Xrandr`})},{depth:3,url:`#monitor-info`,title:n.jsx(n.Fragment,{children:`Monitor Info`})},{depth:2,url:`#touch-pad-synoptics`,title:n.jsx(n.Fragment,{children:`Touch Pad Synoptics`})},{depth:2,url:`#audio-server`,title:n.jsx(n.Fragment,{children:`Audio Server`})},{depth:2,url:`#bluetooth`,title:n.jsx(n.Fragment,{children:`Bluetooth`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`file`,children:`File`}),`
`,n.jsx(t.h3,{id:`cat`,children:`Cat`}),`
`,n.jsx(t.p,{children:`concatenate files`}),`
`,n.jsx(t.h3,{id:`sort`,children:`Sort`}),`
`,n.jsx(t.p,{children:`sort lines of text`}),`
`,n.jsx(t.h3,{id:`uniq`,children:`Uniq`}),`
`,n.jsx(t.p,{children:`report or omit repeated lines`}),`
`,n.jsx(t.h3,{id:`wc`,children:`Wc`}),`
`,n.jsx(t.p,{children:`print newline, word, and byte counts for each file`}),`
`,n.jsx(t.h3,{id:`head-and-tail`,children:`Head and Tail`}),`
`,n.jsx(t.p,{children:`output the first/last part of a file`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">head </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tail </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-f filename</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`tee`,children:`Tee`}),`
`,n.jsx(t.p,{children:`read from standard input and write to standard output and files`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">me</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">linuxBox </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">~</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ ls /usr/bin </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tee </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls.txt </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bunzip2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bzip2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">....</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`nl`,children:`Nl`}),`
`,n.jsx(t.p,{children:`number lines`}),`
`,n.jsx(t.h3,{id:`fold`,children:`Fold`}),`
`,n.jsx(t.p,{children:`wrap each line to a specified length`}),`
`,n.jsx(t.h3,{id:`fmt`,children:`Fmt`}),`
`,n.jsx(t.p,{children:`a simple text formatter`}),`
`,n.jsx(t.h3,{id:`pr`,children:`Pr`}),`
`,n.jsx(t.p,{children:`prepare text for printing`}),`
`,n.jsx(t.h3,{id:`printf`,children:`Printf`}),`
`,n.jsx(t.p,{children:`format and print data`}),`
`,n.jsx(t.h2,{id:`compression`,children:`Compression`}),`
`,n.jsx(t.h3,{id:`zip`,children:`Zip`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`zip -r(目录) 压缩文件 源文件/源目录`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`unzip 源文件 -d 指定路径`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r archive_name.zip folder_to_compress</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unzip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.zip</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zipinfo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unzip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.zip</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`gz`,children:`Gz`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gzip 源文件`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gzip –c 源文件 > 压缩文件`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gzip -r 源目录 将源目录下所有子文件分别单独压缩`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gzip –d(解压缩) 文件`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`gunzip 压缩文件`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`bz2`,children:`Bz2`}),`
`,n.jsx(t.p,{children:`不可压缩目录:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bzip2 –k(保留源文件) 源文件`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bzip2 –d(解压缩) –k(保留压缩文件) 压缩文件`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`bunzip2 –k(保留压缩文件) 压缩文件`}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`tar`,children:`Tar`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`.tar.gz`}),`/`,n.jsx(t.code,{children:`.tar.bz2`}),`:`]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`tar [可选参数] 压缩文件(可指定压缩路径) [-c 解压缩路径]源文件/源目录`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-z`}),`: 将 `,n.jsx(t.code,{children:`.tar`}),` 压缩为 `,n.jsx(t.code,{children:`.tar.gz`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-j`}),`: 将 `,n.jsx(t.code,{children:`.tar`}),` 压缩为 `,n.jsx(t.code,{children:`.tar.bz2`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-c`}),`: 打包 `,n.jsx(t.code,{children:`-x`}),` 解打包.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-t`}),`: 查看压缩文件.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-v`}),`: 显示过程.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-f`}),`: 指定压缩文件名.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-C`}),`: 指定解压缩路径.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-zcvf`}),`/`,n.jsx(t.code,{children:`-zxvf`}),`/`,n.jsx(t.code,{children:`-ztcf`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-jcvf`}),`/`,n.jsx(t.code,{children:`-jxvf`}),`/`,n.jsx(t.code,{children:`-jtvf`}),`.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-xzf archive.tar.gz</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`7z`,children:`7z`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`a`}),`: add.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`x`}),`: extract.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-r`}),`: recursive.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-o`}),`: specific path.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-t`}),`: type.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7z </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x manager.7z -r -o /home/xx</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7z </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a -t7z -r manager.7z /home/manager/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`unar`,children:`UnAr`}),`
`,n.jsx(t.p,{children:`Decompress files of any format:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.7z</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.rar</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.ISO</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">unar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">archive_name.tar.gz</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`lsar`,children:`LsAr`}),`
`,n.jsx(t.p,{children:`Peek files in a compress file of any format:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.7z</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.ISO</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.rar</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsar </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l archive_name.tar.gz</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`zero-copy`,children:`Zero Copy`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`read`}),` + `,n.jsx(t.code,{children:`write`}),`: 4 context switch, 4 data copy (2 DMA, 2 CPU).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`mmap`}),` + `,n.jsx(t.code,{children:`write`}),`: 4 context switch, 3 data copy (2 DMA, 1 CPU).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`sendfile`}),`: 2 context switch, 3 data copy (2 DMA, 1 CPU).`]}),`
`,n.jsxs(t.li,{children:[`scatter and gather `,n.jsx(t.code,{children:`sendfile`}),`: 2 context switch, 2 data copy (1 DMA, 1 SG-DMA).`]}),`
`,n.jsxs(t.li,{children:[`传输大文件 (无法命中内核 PageCache) 使用 `,n.jsx(t.code,{children:`异步 I/O`}),` + `,n.jsx(t.code,{children:`直接 I/O`}),`,
传输小文件使用 Zero Copy.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">location </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/video/ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    sendfile </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    aio </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">on</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    directio </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1024m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`swap`,children:`Swap`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">if</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/zero of</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/swapfile bs</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1G </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkswap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/swapfile</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">swapon </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/swapfile</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`mount`,children:`Mount`}),`
`,n.jsx(t.p,{children:`主分区 (primary) 与延伸分区 (extended) 延伸分区可以继续划分成逻辑分区 (logical).`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t 文件系统</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">][</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-o 特殊选项</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">设备文件名 挂载点</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">挂载目录/media /misc /mnt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`无参数: 显示当前挂载设备.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-a`}),`: 依据 `,n.jsx(t.code,{children:`/etc/fstab`}),` 文件配置, 自动挂载.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">umount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">设备文件名/挂载点</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fdisk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">–l</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`repair`,children:`Repair`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">debugfs /dev/sda9</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">debugfs</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lsdel</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`partition`,children:`Partition`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lsblk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-pf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fdisk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l /dev/nvme1n1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cfdisk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/nvme1n1 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 1GB for \`EFI System\`, rest for \`Linux filesystem\`.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkfs.fat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">32 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/nvme1n1p1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkfs.btrfs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/dev/nvme1n1p2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t btrfs -o compress</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zstd /dev/nvme1n1p2 /mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">btrfs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">subvolume create /mnt/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">btrfs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">subvolume create /mnt/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">btrfs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">subvolume create /mnt/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">swap</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">umount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t btrfs -o subvol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/@,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compress</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zstd /dev/nvme1n1p2 /mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--mkdir -t btrfs -o subvol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">home</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compress</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zstd /dev/nvme1n1p2 /mnt/home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--mkdir -t btrfs -o subvol</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">swap</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">compress</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zstd /dev/nvme1n1p2 /mnt/swap</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mount </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--mkdir /dev/nvme1n1p1 /mnt/boot</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Sy archlinux-keyring</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacstrap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-K /mnt base base-devel linux linux-firmware btrfs-progs</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacstrap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt networkmanager vim neovim amd-ucode os-prober</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">btrfs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filesystem mkswapfile --size </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">32g </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--uuid clear /mnt/swap/swapfile</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">swapon </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt/swap/swapfile</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">genfstab </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-U /mnt </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt/etc/fstab</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">arch-chroot </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/mnt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">passwd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S grub efibootmgr</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grub-install </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--target</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x86_64-efi --efi-directory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/boot --boot-directory</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/boot --removable</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># grub-install --target=x86_64-efi --efi-directory=/efi --boot-directory=/efi --removable</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ln -s /efi/grub /boot/grub</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grub-mkconfig </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-o /boot/grub/grub.cfg</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`fdisk`,children:`Fdisk`}),`
`,n.jsx(t.p,{children:`分区表类型 MBR`}),`
`,n.jsx(t.p,{children:`n p e l 新 主 逻辑 扩展 分区 w 激活`}),`
`,n.jsx(t.h3,{id:`parted`,children:`Parted`}),`
`,n.jsx(t.p,{children:`分区表类型 MBR/GPT`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`mklabel 选择分区表类型`}),`
`,n.jsx(t.li,{children:`print 打印分区信息`}),`
`,n.jsx(t.li,{children:`mkpart 新建分区`}),`
`,n.jsx(t.li,{children:`rm 删除分区`}),`
`,n.jsx(t.li,{children:`unit 选择单位`}),`
`,n.jsx(t.li,{children:`quit 结束分区`}),`
`]}),`
`,n.jsx(t.h3,{id:`du`,children:`Du`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh /home/user</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`loop`,children:`Loop`}),`
`,n.jsx(t.p,{children:`挂载 ISO 镜像或创建虚拟磁盘:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">losetup </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">udisksctl loop-delete -b /dev/loop1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-rf ~/.cache/paru/clone/ttf-ms-win11-</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`host-system-information`,children:`Host System Information`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Simple print cpu topology</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># numactl --hardware</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ls /sys/devices/system/node/node0</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># lscpu</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_nr_processor</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;^processor&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_nr_socket</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;physical id&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            print $2 | &quot;sort -un&quot;}&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_nr_siblings</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;siblings&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            print $2 | &quot;sort -un&quot;}&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">function </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">get_nr_cores_of_socket</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;cpu cores&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            print $2 | &quot;sort -un&quot;}&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;===== CPU Topology Table =====&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;+--------------+---------+-----------+&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;| Processor ID | Core ID | Socket ID |&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;+--------------+---------+-----------+&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">line</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-z </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$line</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;| %-12s | %-7s | %-9s |\\n&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$p_id $c_id $s_id</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;+--------------+---------+-----------+&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        continue</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$line</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;^processor&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        p_id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`echo &quot;$line&quot; | awk -F: &#x27;{print $2}&#x27; | tr -d &#x27; &#x27;\`</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$line</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;^core id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        c_id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`echo &quot;$line&quot; | awk -F: &#x27;{print $2}&#x27; | tr -d &#x27; &#x27;\`</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$line</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-q </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;^physical id&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        s_id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`echo &quot;$line&quot; | awk -F: &#x27;{print $2}&#x27; | tr -d &#x27; &#x27;\`</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    if ($1 ~ /processor/) {</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        gsub(/ /,&quot;&quot;,$2);</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        p_id=$2;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    } else if ($1 ~ /physical id/){</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        gsub(/ /,&quot;&quot;,$2);</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        s_id=$2;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        arr[s_id]=arr[s_id] &quot; &quot; p_id</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    }</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">END{</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    for (i in arr)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        printf &quot;Socket %s:%s\\n&quot;, i, arr[i];</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">}&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/proc/cpuinfo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;===== CPU Info Summary =====&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_processor</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`get_nr_processor\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Logical processors: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_processor</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_socket</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`get_nr_socket\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Physical socket: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_socket</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_siblings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`get_nr_siblings\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Siblings in one socket: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_siblings</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_cores</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\`get_nr_cores_of_socket\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Cores in one socket: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_cores</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">let </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_cores</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">nr_socket</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Cores in total: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_cores</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_cores</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$nr_processor</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hyper-Threading: off&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hyper-Threading: on&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;===== END =====&#x27;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`screen-monitor`,children:`Screen Monitor`}),`
`,n.jsx(t.h3,{id:`xrandr`,children:`Xrandr`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xrandr </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1920x1800 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># set resolution</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`monitor-info`,children:`Monitor Info`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt-get install read-edid</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">get-edid </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">parse-edid</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`touch-pad-synoptics`,children:`Touch Pad Synoptics`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">synclient </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">TouchpadOff</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`audio-server`,children:`Audio Server`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://gitlab.freedesktop.org/pipewire/pipewire`,children:n.jsx(t.code,{children:`Pipewire`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pactl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Server Name&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--user status pipewire.service</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wpctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">status</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wpctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set-volume </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DEFAULT_AUDIO_SINK</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%+ </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 音量增加  5%</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wpctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set-volume </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DEFAULT_AUDIO_SINK</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0.5 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 音量设为 50%</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pw-top</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pw-cli </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ls Node</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pw-cli </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">info </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ID</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pw-play </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pw-record </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`bluetooth`,children:`Bluetooth`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S bluez bluez-utils</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now bluetooth.service</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bluetoothctl</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">help</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">power </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">agent </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">default-agent</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">scan </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">on</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pair </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MAC</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">trust </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MAC</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">connect </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">MAC</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">devices</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};