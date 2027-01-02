import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Arch Linux`,tags:[`Programming`,`OS`,`Linux`,`Distribution`,`Arch Linux`,`Niri`]};function i(e){return t()?`## Install [#install]

:::caution[BIOS]

Disable BIOS secure boot.

:::

\`\`\`bash
timedatectl set-ntp true
reflector -a 12 -c cn -f 10 —sort score —v —save /etc/pacman.d/mirrorlist
pacman-key —init
pacman -Sy archinstall
archinstall
\`\`\`

1. Mirrors: China + multilib.
2. Disk: \`1GB\` \`fat32\` \`/boot\`, \`16GB\` \`linux-swap\`, \`compress=zstd\` \`btrfs\` with \`@\` sub-volume mount \`/\` and \`@home\` sub-volume mount \`/home\`, enable \`snapper\`.
3. Swap: disable \`zram\`.
4. Bootloader: GRUB.
5. Hostname: \`station\`.
6. Authentication: Root and user.
7. Profile: Niri.
8. Applications: Bluetooth, audio, print, power.
9. Network: Network Manager (\`iwd\`).
10. Timezone: Asia/Shanghai.

:::tip[TTY Guide]

Browse Arch Wiki and official installation guide in TTY:

\`\`\`bash
pacman -S lynx arch-wiki-docs arch-wiki-lite
less /usr/share/aif/docs/official_installation_guide_en
lynx /usr/share/doc/arch-wiki/html/index.html
\`\`\`

:::

## Setup [#setup]

\`\`\`bash
sudo pacman -S firefox
\`\`\`

\`\`\`bash
sudo sed -i '/^#\\[multilib\\]/{N;s/^#//gm}' /etc/pacman.conf
sudo sed -i 's/^#Color/Color/' /etc/pacman.conf
sudo sed -i 's/^#VerbosePkgLists/VerbosePkgLists/' /etc/pacman.conf

cat << EOF | sudo tee -a /etc/pacman.conf
[archlinuxcn]
Server = https://mirrors.tuna.tsinghua.edu.cn/archlinuxcn/\\$arch
Server = https://mirrors.ustc.edu.cn/archlinuxcn/\\$arch
Server = https://mirrors.aliyun.com/archlinuxcn/\\$arch
EOF
\`\`\`

\`\`\`bash
sudo systemctl enable --now NetworkManager.service
sudo pacman -Sy archlinuxcn-keyring
\`\`\`

\`\`\`bash
sudo pacman -S --needed base-devel btrfs-progs os-prober \\
  linux-headers linux-lts linux-lts-headers \\
  git neovim paru clash-verge-rev
\`\`\`

\`\`\`bash
echo "EDITOR=nvim" | sudo tee -a /etc/environment
sudo sed -i 's/^Devel$/#Devel/' /etc/paru.conf
sudo sed -i 's/^#NewsOnUpgrade$/NewsOnUpgrade/' /etc/paru.conf
\`\`\`

:::tip[Polkit]

Use \`polkit-gnome\` to enable \`clash-verge-rev\` tun mode:

\`\`\`bash
sudo pacman -S polkit-gnome
/usr/lib/polkit-gnome/polkit-gnome-authentication-agent-1 & disown
\`\`\`

:::

## Desktop [#desktop]

\`\`\`bash
curl -fsSL https://install.danklinux.com | sh
\`\`\`

\`\`\`bash
paru -S greetd-dms-greeter-git qt6ct-kde
\`\`\`

\`\`\`bash
dms greeter enable
dms greeter sync
\`\`\`

:::tip[Qt]

After Qt updates, rebuild AUR packages:

\`\`\`bash
paru -S --rebuild qt6ct-kde
\`\`\`

:::

## Pacman [#pacman]

\`\`\`bash
sudo pacman -S --needed snapper snap-pac grub-btrfs inotify-tools \\
  pacman-contrib downgrade man-db man-pages man-pages-zh_cn tldr less \\
  noto-fonts noto-fonts-cjk noto-fonts-emoji ttf-liberation \\
  ttf-maplemono-nf-cn-unhinted ttf-jetbrains-mono-nerd ttf-firacode-nerd \\
  ttf-lxgw-wenkai ttf-lxgw-wenkai-mono adobe-source-han-sans-cn-fonts adobe-source-han-serif-cn-fonts wqy-zenhei \\
  fcitx5-im fcitx5-chinese-addons fcitx5-rime rime-ice-pinyin-git rime-wanxiang-gram-zh-hans \\
  zoxide bat eza fd ripgrep fzf television jq fx \\
  procs duf dust gdu bottom nvtop s-tui fastfetch \\
  gping curlie wget ddgr doggo net-tools speedtest-cli rsync rclone \\
  git-delta lazygit tmux zsh starship chezmoi \\
  nodejs npm pnpm python uv rustup go luarocks just \\
  tree-sitter-cli github-cli \\
  bluez bluez-utils pipewire-pulse pipewire-alsa pipewire-jack \\
  fprintd fwupd i2c-tools power-profiles-daemon speech-dispatcher espeak-ng \\
  xdg-desktop-portal xdg-desktop-portal-gnome gnome-keyring libsecret \\
  nautilus-python file-roller gvfs-smb ffmpegthumbnailer \\
  yazi 7zip unzip trash-cli \\
  grim slurp satty wl-clipboard xclip \\
  poppler poppler-glib python-pylatexenc \\
  imagemagick imv chafa kimageformats resvg \\
  ffmpeg mpv qt6-multimedia cava yt-dlp go-musicfox-git \\
  lib32-nvidia-utils lib32-mesa lib32-vulkan-radeon vulkan-headers mesa-utils \\
  papirus-icon-theme firefox firefox-i18n-zh-cn steam
\`\`\`

\`\`\`bash
sudo pacman -Rns polkit-gnome lightdm lightdm-gtk-greeter alacritty fuzzel mako waybar swaybg swayidle swaylock
\`\`\`

### Sync [#sync]

\`\`\`bash
# Search
pacman -Ss <keyword>
# Information
pacman -Si <package-name>
# Needed only
sudo pacman -S --needed <package-list>
\`\`\`

:::danger[Partial Upgrade]

DO NOT use \`pacman -Sy <package-name>\`.
[Partial upgrade](https://wiki.archlinux.org/title/System_maintenance#Partial_upgrades_are_unsupported) are unsupported.

:::

### Query [#query]

\`\`\`bash
# Information
pacman -Qi <package-name>
# Contents
pacman -Ql <package-name> | grep '/usr/bin/'
# Installed
pacman -Qq | wc -l
# Upgradable (\`checkupdates\`)
pacman -Qu
# Orphans
pacman -Qdtq
# Owns
pacman -Qo /usr/lib/bluetooth/bluetoothd # -> bluez
\`\`\`

### Remove [#remove]

\`\`\`bash
# Package
sudo pacman -Rns <package-name>
# Orphans
sudo pacman -Rns $(pacman -Qdtq)
# Cache
sudo pacman -Sc     # 清理未安装包的缓存
sudo pacman -Scc    # 清理全部缓存
sudo paccache -ruk0 # 清理未安装包的缓存
sudo paccache -rk0  # 清理全部缓存
\`\`\`

## AUR [#aur]

\`\`\`bash
paru -S --needed chsrc-bin shellcheck-bin libtexprintf \\
  claude-code cc-switch-bin models-bin \\
  uudeck linuxqq wechat google-chrome-dev \\
  wps-office-cn wps-office-mui-zh-cn wps-office-fonts ttf-wps-fonts \\
  mpv-thumbfast-git mpv-modernz-git
\`\`\`

### Helpers [#helpers]

Rolling updates:

\`\`\`bash
# sudo pacman -Syu
paru
\`\`\`

Clean up packages:

\`\`\`bash
# sudo pacman -Rns $(pacman -Qtdq)
paru -c
\`\`\`

Show diagnostics and statistics:

\`\`\`bash
paru -Qm
paru -Ps
\`\`\`

Install, remove, and browse packages with [\`fzf\`](https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc).

:::danger[Supply Chain Attack]

AUR 唯一[安全](https://discuss.cachyos.org/t/aur-compromised-1500-packages-affected-20260611/31040)
的使用方式是**审查每一个 \`PKGBUILD\`**,
绝大多数更新只会改变 \`pkgver\` 和 \`md5sums\`:

\`\`\`bash
pacman -Qm
comm -12 <(pacman -Qq | sort) \\
  <(curl -s https://cscs.pastes.sh/raw/aurvulnlist20260611.txt | sort)
\`\`\`

:::

### Repository [#repository]

- \`PKGBUILD\` 在 [AUR 仓库](https://aur.archlinux.org) 单独维护
- \`-git\` 包的 \`pkgver()\` 由 \`makepkg\` 自动执行, 格式: \`0.2.0.r1.g783b971\` (\`tag.revision.commit\`)
- \`-git\` 包的**更新频率**由维护者控制, 确保代码可用后才推送 \`pkgver\` 更新

\`\`\`bash
# Target
paru -Syu qt6ct-kde
# Ignore
paru -Syu --ignore qt6ct-kde
# Latest commit
paru -Syu --devel
# Force rebuild
paru -S --rebuild qt6ct-kde
# Manual
git clone https://aur.archlinux.org/qt6ct-kde.git
cd qt6ct-kde && makepkg -si
\`\`\`

:::caution[\`Devel\`]

paru 在 \`/etc/paru.conf\` 默认开启 \`--devel\` 选项:
运行 \`sudo sed -i 's/^Devel$/# Devel/' /etc/paru.conf\` 进行关闭.

:::

## GRUB [#grub]

\`\`\`bash
sudo sed -i "/GRUB_CMDLINE_LINUX=/s/\\"$/ panic=10\\"/" /etc/default/grub
sudo sed -i 's/^#GRUB_DISABLE_OS_PROBER=false/GRUB_DISABLE_OS_PROBER=false/' /etc/default/grub
echo 'GRUB_TOP_LEVEL="/boot/vmlinuz-linux"' | sudo tee -a /etc/default/grub
git clone --depth=1 https://github.com/vinceliuice/grub2-themes \\
  && cd grub2-themes && sudo ./install.sh -b -t tela -s 2k && cd .. && rm -rf grub2-themes
sudo grub-mkconfig -o /boot/grub/grub.cfg
\`\`\`

## Snapshot [#snapshot]

\`\`\`bash
sudo systemctl status grub-btrfsd.service
sudo snapper list-configs
\`\`\`

\`\`\`bash
sudo systemctl enable --now grub-btrfsd.service
reboot
\`\`\`

\`\`\`bash
sudo snapper -c root create-config /
sudo snapper -c root create -d "Initial root snapshot"
sudo snapper -c root set-config \\
  NUMBER_LIMIT=10 \\
  NUMBER_LIMIT_IMPORTANT=5 \\
  TIMELINE_LIMIT_HOURLY=5 \\
  TIMELINE_LIMIT_DAILY=7 \\
  TIMELINE_LIMIT_WEEKLY=0 \\
  TIMELINE_LIMIT_MONTHLY=3 \\
  TIMELINE_LIMIT_YEARLY=3

sudo snapper -c home create-config /home
sudo snapper -c home create -d "Initial home snapshot"
sudo snapper -c home set-config TIMELINE_CREATE=no
\`\`\`

\`\`\`bash
sudo systemctl enable --now snapper-cleanup.timer
sudo grub-mkconfig -o /boot/grub/grub.cfg
\`\`\`

\`\`\`bash
sudo btrfs subvolume list /
sudo btrfs filesystem du -s /.snapshots /home/.snapshots
\`\`\`

## Keyring [#keyring]

\`\`\`bash
echo -e "auth       optional     pam_gnome_keyring.so\\nsession    optional     pam_gnome_keyring.so    auto_start" | sudo tee -a /etc/pam.d/login
echo -e "auth       optional     pam_gnome_keyring.so\\nsession    optional     pam_gnome_keyring.so    auto_start" | sudo tee -a /etc/pam.d/greetd
\`\`\`

## Locale [#locale]

\`\`\`bash
sudo sed -i '/zh_CN\\.UTF-8 UTF-8/s/^#\\s*//' /etc/locale.gen
sudo locale-gen
sudo localectl set-locale LANG=zh_CN.UTF-8
\`\`\`

\`\`\`bash
LC_ALL=C.UTF-8 xdg-user-dirs-update --force
cat ~/.config/user-dirs.dirs
\`\`\`

## Dotfiles [#dotfiles]

\`\`\`bash
chezmoi init sabertaz
chezmoi diff
chezmoi apply -v
\`\`\`

## Zsh [#zsh]

\`\`\`bash
chsh -s $(which zsh)
exec zsh -l
\`\`\`

## Development [#development]

Modern Linux [toolchain](./toolchain.md):

\`\`\`bash
chsrc set node
rustup default stable
tv update-channels
\`\`\`

## Git [#git]

**Complete setup** in git config [guide](../git/config.md#setup).

## GitHub [#github]

**Complete setup** in GPG config [guide](../git/config.md#gpg).

## Claude Code [#claude-code]

**Complete setup** in Claude Code [guide](../../ai/agent/claude-code.md#setup).

## OneDrive [#onedrive]

\`\`\`bash
rclone config
\`\`\`

## Steam [#steam]

Appearance (设置 -> 界面) \`中文\` + \`24小时制\`:

\`\`\`bash
sudo systemctl enable --now uuplugin.service
\`\`\`

## WeChat [#wechat]

Add \`DLAGENTS=("https::/usr/bin/curl -A 'apt' -fLC - --retry 3 --retry-delay 3 -o %o %u")\`
to [\`deepin-wine8-stable.PKGBUILD\`](https://aur.archlinux.org/packages/deepin-wine8-stable#comment-1057371):

\`\`\`bash
paru -S --fm nvim com.qq.weixin.work.deepin
\`\`\`

## WPS [#wps]

修复[中文输入法](https://wiki.archlinuxcn.org/wiki/WPS_Office#Fcitx5_无法输入中文):

\`\`\`bash
sudo sed -i '1a export GTK_IM_MODULE=fcitx\\nexport QT_IM_MODULE=fcitx5\\nexport XMODIFIERS=@im=fcitx' /usr/bin/wps
\`\`\`

## Wallpapers [#wallpapers]

\`\`\`bash
chezmoi cd
bash wallpapers/third-party.sh
exit
\`\`\`

## Settings [#settings]

- 头像.
- 配色: \`应用 Qt 配色\` 与 \`应用 GTK 配色\`.
- 天气.

## Virtualization [#virtualization]

\`\`\`bash
sudo pacman -S qemu-full virt-manager dnsmasq swtpm
sudo usermod -aG libvirt $USER
sudo systemctl enable --now libvirtd.service
\`\`\`

## Microsoft Fonts [#microsoft-fonts]

Delete \`_loopDev\` related lines (\`10\` + \`4\` lines),
add \`7z e -aoa "\${_isoFile}" path-with-prefix\`,
and update \`7z e -aoa "path-without-prefix" \\\`
to all [\`PKGBUILD\`](https://aur.archlinux.org/packages/ttf-ms-win11-auto#comment-1060433):

\`\`\`bash
paru -S --fm nvim ttf-ms-win11-auto ttf-ms-win11-auto-zh_cn ttf-ms-win11-fod-auto-hans
\`\`\`

## References [#references]

- Linux from scratch [guide](https://www.linuxfromscratch.org/lfs/read.html).
- Arch Linux [简明指南](https://github.com/nakanomikuorg/arch-guide).
- \`Shorin\` Arch Linux [guide](https://github.com/SHORiN-KiWATA/Shorin-ArchLinux-Guide).
- [\`Shorin\`](https://github.com/SHORiN-KiWATA/shorin-arch-setup):
  One-click Arch Linux desktop environment configuration.
- AUR package [action](https://manateelazycat.github.io/2026/01/12/publish-aur).
`:null}var a=e=>[{content:`Install`,id:`install`},{content:`Disable BIOS secure boot.`},{content:`Mirrors: China + multilib.`},{content:"Disk: `1GB` `fat32` `/boot`, `16GB` `linux-swap`, `compress=zstd` `btrfs` with `@` sub-volume mount `/` and `@home` sub-volume mount `/home`, enable `snapper`."},{content:"Swap: disable `zram`."},{content:`Bootloader: GRUB.`},{content:"Hostname: `station`."},{content:`Authentication: Root and user.`},{content:`Profile: Niri.`},{content:`Applications: Bluetooth, audio, print, power.`},{content:"Network: Network Manager (`iwd`)."},{content:`Timezone: Asia/Shanghai.`},{content:`Browse Arch Wiki and official installation guide in TTY:`},{content:`Setup`,id:`setup`},{content:"Use `polkit-gnome` to enable `clash-verge-rev` tun mode:"},{content:`Desktop`,id:`desktop`},{content:`After Qt updates, rebuild AUR packages:`},{content:`Pacman`,id:`pacman`},{content:`Sync`,id:`sync`},{content:"DO NOT use `pacman -Sy <package-name>`.\nPartial upgrade are unsupported."},{content:`Query`,id:`query`},{content:`Remove`,id:`remove`},{content:`AUR`,id:`aur`},{content:`Helpers`,id:`helpers`},{content:`Rolling updates:`},{content:`Clean up packages:`},{content:`Show diagnostics and statistics:`},{content:"Install, remove, and browse packages with `fzf`."},{content:"AUR 唯一安全\n的使用方式是**审查每一个 `PKGBUILD`**,\n绝大多数更新只会改变 `pkgver` 和 `md5sums`:"},{content:`Repository`,id:`repository`},{content:"`PKGBUILD` 在 AUR 仓库 单独维护"},{content:"`-git` 包的 `pkgver()` 由 `makepkg` 自动执行, 格式: `0.2.0.r1.g783b971` (`tag.revision.commit`)"},{content:"`-git` 包的**更新频率**由维护者控制, 确保代码可用后才推送 `pkgver` 更新"},{content:"paru 在 `/etc/paru.conf` 默认开启 `--devel` 选项:\n运行 `sudo sed -i 's/^Devel$/# Devel/' /etc/paru.conf` 进行关闭."},{content:`GRUB`,id:`grub`},{content:`Snapshot`,id:`snapshot`},{content:`Keyring`,id:`keyring`},{content:`Locale`,id:`locale`},{content:`Dotfiles`,id:`dotfiles`},{content:`Zsh`,id:`zsh`},{content:`Development`,id:`development`},{content:`Modern Linux toolchain:`},{content:`Git`,id:`git`},{content:`**Complete setup** in git config guide.`},{content:`GitHub`,id:`github`},{content:`**Complete setup** in GPG config guide.`},{content:`Claude Code`,id:`claude-code`},{content:`**Complete setup** in Claude Code guide.`},{content:`OneDrive`,id:`onedrive`},{content:`Steam`,id:`steam`},{content:"Appearance (设置 -> 界面) `中文` + `24小时制`:"},{content:`WeChat`,id:`wechat`},{content:"Add `DLAGENTS=(\"https::/usr/bin/curl -A 'apt' -fLC - --retry 3 --retry-delay 3 -o %o %u\")`\nto `deepin-wine8-stable.PKGBUILD`:"},{content:`WPS`,id:`wps`},{content:`修复中文输入法:`},{content:`Wallpapers`,id:`wallpapers`},{content:`Settings`,id:`settings`},{content:`头像.`},{content:"配色: `应用 Qt 配色` 与 `应用 GTK 配色`."},{content:`天气.`},{content:`Virtualization`,id:`virtualization`},{content:`Microsoft Fonts`,id:`microsoft-fonts`},{content:'Delete `_loopDev` related lines (`10` + `4` lines),\nadd `7z e -aoa "${_isoFile}" path-with-prefix`,\nand update `7z e -aoa "path-without-prefix" \\`\nto all `PKGBUILD`:'},{content:`References`,id:`references`},{content:`Linux from scratch guide.`},{content:`Arch Linux 简明指南.`},{content:"`Shorin` Arch Linux guide."},{content:"`Shorin`:\nOne-click Arch Linux desktop environment configuration."},{content:`AUR package action.`}],o=e=>[{depth:2,url:`#install`,title:n.jsx(n.Fragment,{children:`Install`})},{depth:2,url:`#setup`,title:n.jsx(n.Fragment,{children:`Setup`})},{depth:2,url:`#desktop`,title:n.jsx(n.Fragment,{children:`Desktop`})},{depth:2,url:`#pacman`,title:n.jsx(n.Fragment,{children:`Pacman`})},{depth:3,url:`#sync`,title:n.jsx(n.Fragment,{children:`Sync`})},{depth:3,url:`#query`,title:n.jsx(n.Fragment,{children:`Query`})},{depth:3,url:`#remove`,title:n.jsx(n.Fragment,{children:`Remove`})},{depth:2,url:`#aur`,title:n.jsx(n.Fragment,{children:`AUR`})},{depth:3,url:`#helpers`,title:n.jsx(n.Fragment,{children:`Helpers`})},{depth:3,url:`#repository`,title:n.jsx(n.Fragment,{children:`Repository`})},{depth:2,url:`#grub`,title:n.jsx(n.Fragment,{children:`GRUB`})},{depth:2,url:`#snapshot`,title:n.jsx(n.Fragment,{children:`Snapshot`})},{depth:2,url:`#keyring`,title:n.jsx(n.Fragment,{children:`Keyring`})},{depth:2,url:`#locale`,title:n.jsx(n.Fragment,{children:`Locale`})},{depth:2,url:`#dotfiles`,title:n.jsx(n.Fragment,{children:`Dotfiles`})},{depth:2,url:`#zsh`,title:n.jsx(n.Fragment,{children:`Zsh`})},{depth:2,url:`#development`,title:n.jsx(n.Fragment,{children:`Development`})},{depth:2,url:`#git`,title:n.jsx(n.Fragment,{children:`Git`})},{depth:2,url:`#github`,title:n.jsx(n.Fragment,{children:`GitHub`})},{depth:2,url:`#claude-code`,title:n.jsx(n.Fragment,{children:`Claude Code`})},{depth:2,url:`#onedrive`,title:n.jsx(n.Fragment,{children:`OneDrive`})},{depth:2,url:`#steam`,title:n.jsx(n.Fragment,{children:`Steam`})},{depth:2,url:`#wechat`,title:n.jsx(n.Fragment,{children:`WeChat`})},{depth:2,url:`#wps`,title:n.jsx(n.Fragment,{children:`WPS`})},{depth:2,url:`#wallpapers`,title:n.jsx(n.Fragment,{children:`Wallpapers`})},{depth:2,url:`#settings`,title:n.jsx(n.Fragment,{children:`Settings`})},{depth:2,url:`#virtualization`,title:n.jsx(n.Fragment,{children:`Virtualization`})},{depth:2,url:`#microsoft-fonts`,title:n.jsx(n.Fragment,{children:`Microsoft Fonts`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`install`,children:`Install`}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:`BIOS`}),n.jsx(i,{children:n.jsx(t.p,{children:`Disable BIOS secure boot.`})})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">timedatectl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set-ntp true</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reflector </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c cn -f </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">—sort score —v —save /etc/pacman.d/mirrorlist</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman-key </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">—init</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Sy archinstall</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">archinstall</span></span>`}})})}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsx(t.li,{children:`Mirrors: China + multilib.`}),`
`,n.jsxs(t.li,{children:[`Disk: `,n.jsx(t.code,{children:`1GB`}),` `,n.jsx(t.code,{children:`fat32`}),` `,n.jsx(t.code,{children:`/boot`}),`, `,n.jsx(t.code,{children:`16GB`}),` `,n.jsx(t.code,{children:`linux-swap`}),`, `,n.jsx(t.code,{children:`compress=zstd`}),` `,n.jsx(t.code,{children:`btrfs`}),` with `,n.jsx(t.code,{children:`@`}),` sub-volume mount `,n.jsx(t.code,{children:`/`}),` and `,n.jsx(t.code,{children:`@home`}),` sub-volume mount `,n.jsx(t.code,{children:`/home`}),`, enable `,n.jsx(t.code,{children:`snapper`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Swap: disable `,n.jsx(t.code,{children:`zram`}),`.`]}),`
`,n.jsx(t.li,{children:`Bootloader: GRUB.`}),`
`,n.jsxs(t.li,{children:[`Hostname: `,n.jsx(t.code,{children:`station`}),`.`]}),`
`,n.jsx(t.li,{children:`Authentication: Root and user.`}),`
`,n.jsx(t.li,{children:`Profile: Niri.`}),`
`,n.jsx(t.li,{children:`Applications: Bluetooth, audio, print, power.`}),`
`,n.jsxs(t.li,{children:[`Network: Network Manager (`,n.jsx(t.code,{children:`iwd`}),`).`]}),`
`,n.jsx(t.li,{children:`Timezone: Asia/Shanghai.`}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`TTY Guide`}),n.jsxs(i,{children:[n.jsx(t.p,{children:`Browse Arch Wiki and official installation guide in TTY:`}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S lynx arch-wiki-docs arch-wiki-lite</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">less </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/share/aif/docs/official_installation_guide_en</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">lynx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/share/doc/arch-wiki/html/index.html</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`setup`,children:`Setup`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S firefox</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/^#\\[multilib\\]/{N;s/^#//gm}&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/pacman.conf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^#Color/Color/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/pacman.conf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^#VerbosePkgLists/VerbosePkgLists/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/pacman.conf</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tee -a /etc/pacman.conf</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">[archlinuxcn]</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Server = https://mirrors.tuna.tsinghua.edu.cn/archlinuxcn/\\$arch</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Server = https://mirrors.ustc.edu.cn/archlinuxcn/\\$arch</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Server = https://mirrors.aliyun.com/archlinuxcn/\\$arch</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now NetworkManager.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Sy archlinuxcn-keyring</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S --needed base-devel btrfs-progs os-prober </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  linux-headers linux-lts linux-lts-headers </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  git neovim paru clash-verge-rev</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;EDITOR=nvim&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tee -a /etc/environment</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^Devel$/#Devel/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/paru.conf</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^#NewsOnUpgrade$/NewsOnUpgrade/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/paru.conf</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Polkit`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`Use `,n.jsx(t.code,{children:`polkit-gnome`}),` to enable `,n.jsx(t.code,{children:`clash-verge-rev`}),` tun mode:`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S polkit-gnome</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">/usr/lib/polkit-gnome/polkit-gnome-authentication-agent-1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">disown</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`desktop`,children:`Desktop`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-fsSL https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//install.danklinux.com </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sh</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S greetd-dms-greeter-git qt6ct-kde</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dms </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greeter enable</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">dms </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">greeter sync</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Qt`}),n.jsxs(i,{children:[n.jsx(t.p,{children:`After Qt updates, rebuild AUR packages:`}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S --rebuild qt6ct-kde</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`pacman`,children:`Pacman`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S --needed snapper snap-pac grub-btrfs inotify-tools </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  pacman-contrib downgrade man-db man-pages man-pages-zh_cn tldr less </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  noto-fonts noto-fonts-cjk noto-fonts-emoji ttf-liberation </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  ttf-maplemono-nf-cn-unhinted ttf-jetbrains-mono-nerd ttf-firacode-nerd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  ttf-lxgw-wenkai ttf-lxgw-wenkai-mono adobe-source-han-sans-cn-fonts adobe-source-han-serif-cn-fonts wqy-zenhei </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  fcitx5-im fcitx5-chinese-addons fcitx5-rime rime-ice-pinyin-git rime-wanxiang-gram-zh-hans </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  zoxide bat eza fd ripgrep fzf television jq fx </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  procs duf dust gdu bottom nvtop s-tui fastfetch </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  gping curlie wget ddgr doggo net-tools speedtest-cli rsync rclone </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  git-delta lazygit tmux zsh starship chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  nodejs npm pnpm python uv rustup go luarocks just </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  tree-sitter-cli github-cli </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  bluez bluez-utils pipewire-pulse pipewire-alsa pipewire-jack </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  fprintd fwupd i2c-tools power-profiles-daemon speech-dispatcher espeak-ng </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  xdg-desktop-portal xdg-desktop-portal-gnome gnome-keyring libsecret </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  nautilus-python file-roller gvfs-smb ffmpegthumbnailer </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  yazi </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7zip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">unzip trash-cli </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  grim slurp satty wl-clipboard xclip </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  poppler poppler-glib python-pylatexenc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  imagemagick imv chafa kimageformats resvg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  ffmpeg mpv qt6-multimedia cava yt-dlp go-musicfox-git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  lib32-nvidia-utils lib32-mesa lib32-vulkan-radeon vulkan-headers mesa-utils </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  papirus-icon-theme firefox firefox-i18n-zh-cn steam</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Rns polkit-gnome lightdm lightdm-gtk-greeter alacritty fuzzel mako waybar swaybg swayidle swaylock</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`sync`,children:`Sync`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Search</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Ss </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">keyword</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Information</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Si </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Needed only</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S --needed </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package-list</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsxs(r,{type:`error`,children:[n.jsx(a,{children:`Partial Upgrade`}),n.jsx(i,{children:n.jsxs(t.p,{children:[`DO NOT use `,n.jsx(t.code,{children:`pacman -Sy <package-name>`}),`.
`,n.jsx(t.a,{href:`https://wiki.archlinux.org/title/System_maintenance#Partial_upgrades_are_unsupported`,children:`Partial upgrade`}),` are unsupported.`]})})]}),`
`,n.jsx(t.h3,{id:`query`,children:`Query`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Information</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qi </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Contents</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Ql </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; | </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/usr/bin/&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Installed</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qq </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">wc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-l</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Upgradable (\`checkupdates\`)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qu</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Orphans</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qdtq</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Owns</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qo /usr/lib/bluetooth/bluetoothd </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># -&gt; bluez</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`remove`,children:`Remove`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Package</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Rns </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">package-name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Orphans</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Rns </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qdtq</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Cache</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Sc     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 清理未安装包的缓存</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -Scc    </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 清理全部缓存</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">paccache -ruk0 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 清理未安装包的缓存</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">paccache -rk0  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 清理全部缓存</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`aur`,children:`AUR`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S --needed chsrc-bin shellcheck-bin libtexprintf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  claude-code cc-switch-bin models-bin </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  uudeck linuxqq wechat google-chrome-dev </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  wps-office-cn wps-office-mui-zh-cn wps-office-fonts ttf-wps-fonts </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  mpv-thumbfast-git mpv-modernz-git</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`helpers`,children:`Helpers`}),`
`,n.jsx(t.p,{children:`Rolling updates:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># sudo pacman -Syu</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Clean up packages:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># sudo pacman -Rns $(pacman -Qtdq)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Show diagnostics and statistics:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Ps</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`Install, remove, and browse packages with `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc`,children:n.jsx(t.code,{children:`fzf`})}),`.`]}),`
`,n.jsxs(r,{type:`error`,children:[n.jsx(a,{children:`Supply Chain Attack`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`AUR 唯一`,n.jsx(t.a,{href:`https://discuss.cachyos.org/t/aur-compromised-1500-packages-affected-20260611/31040`,children:`安全`}),`
的使用方式是`,n.jsxs(t.strong,{children:[`审查每一个 `,n.jsx(t.code,{children:`PKGBUILD`})]}),`,
绝大多数更新只会改变 `,n.jsx(t.code,{children:`pkgver`}),` 和 `,n.jsx(t.code,{children:`md5sums`}),`:`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">comm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">12 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Qq </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &lt;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//cscs.pastes.sh/raw/aurvulnlist20260611.txt </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})})]})]}),`
`,n.jsx(t.h3,{id:`repository`,children:`Repository`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PKGBUILD`}),` 在 `,n.jsx(t.a,{href:`https://aur.archlinux.org`,children:`AUR 仓库`}),` 单独维护`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-git`}),` 包的 `,n.jsx(t.code,{children:`pkgver()`}),` 由 `,n.jsx(t.code,{children:`makepkg`}),` 自动执行, 格式: `,n.jsx(t.code,{children:`0.2.0.r1.g783b971`}),` (`,n.jsx(t.code,{children:`tag.revision.commit`}),`)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-git`}),` 包的`,n.jsx(t.strong,{children:`更新频率`}),`由维护者控制, 确保代码可用后才推送 `,n.jsx(t.code,{children:`pkgver`}),` 更新`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Target</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Syu qt6ct-kde</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Ignore</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Syu --ignore qt6ct-kde</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Latest commit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Syu --devel</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Force rebuild</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S --rebuild qt6ct-kde</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Manual</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//aur.archlinux.org/qt6ct-kde.git</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">qt6ct-kde </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">makepkg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-si</span></span>`}})})}),`
`,n.jsxs(r,{type:`warning`,children:[n.jsx(a,{children:n.jsx(t.code,{children:`Devel`})}),n.jsx(i,{children:n.jsxs(t.p,{children:[`paru 在 `,n.jsx(t.code,{children:`/etc/paru.conf`}),` 默认开启 `,n.jsx(t.code,{children:`--devel`}),` 选项:
运行 `,n.jsx(t.code,{children:`sudo sed -i 's/^Devel$/# Devel/' /etc/paru.conf`}),` 进行关闭.`]})})]}),`
`,n.jsx(t.h2,{id:`grub`,children:`GRUB`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/GRUB_CMDLINE_LINUX=/s/</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/ panic=10</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\&quot;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/default/grub</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^#GRUB_DISABLE_OS_PROBER=false/GRUB_DISABLE_OS_PROBER=false/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/default/grub</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;GRUB_TOP_LEVEL=&quot;/boot/vmlinuz-linux&quot;&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tee -a /etc/default/grub</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/vinceliuice/grub2-themes </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  &amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">grub2-themes </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./install.sh -b -t tela -s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2k </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cd </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.. </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rm </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-rf grub2-themes</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">grub-mkconfig -o /boot/grub/grub.cfg</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`snapshot`,children:`Snapshot`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl status grub-btrfsd.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper list-configs</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now grub-btrfsd.service</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">reboot</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c root create-config </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c root create -d </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Initial root snapshot&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c root set-config </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  NUMBER_LIMIT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  NUMBER_LIMIT_IMPORTANT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  TIMELINE_LIMIT_HOURLY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  TIMELINE_LIMIT_DAILY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  TIMELINE_LIMIT_WEEKLY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  TIMELINE_LIMIT_MONTHLY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  TIMELINE_LIMIT_YEARLY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c home create-config /home</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c home create -d </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Initial home snapshot&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">snapper -c home set-config TIMELINE_CREATE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">no</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now snapper-cleanup.timer</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">grub-mkconfig -o /boot/grub/grub.cfg</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">btrfs subvolume list </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">btrfs filesystem du -s /.snapshots /home/.snapshots</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`keyring`,children:`Keyring`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;auth       optional     pam_gnome_keyring.so\\nsession    optional     pam_gnome_keyring.so    auto_start&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tee -a /etc/pam.d/login</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;auth       optional     pam_gnome_keyring.so\\nsession    optional     pam_gnome_keyring.so    auto_start&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">tee -a /etc/pam.d/greetd</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`locale`,children:`Locale`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;/zh_CN\\.UTF-8 UTF-8/s/^#\\s*//&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/etc/locale.gen</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">locale-gen</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">localectl set-locale LANG</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zh_CN.UTF-8</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">LC_ALL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C.UTF-8 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-user-dirs-update </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--force</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.config/user-dirs.dirs</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`dotfiles`,children:`Dotfiles`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init sabertaz</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">diff</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -v</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`zsh`,children:`Zsh`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">which </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zsh</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exec </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zsh -l</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`development`,children:`Development`}),`
`,n.jsxs(t.p,{children:[`Modern Linux `,n.jsx(t.a,{href:`/programming/linux/toolchain`,children:`toolchain`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chsrc </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">set node</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rustup </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default stable</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">tv </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update-channels</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`git`,children:`Git`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Complete setup`}),` in git config `,n.jsx(t.a,{href:`/programming/git/config#setup`,children:`guide`}),`.`]}),`
`,n.jsx(t.h2,{id:`github`,children:`GitHub`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Complete setup`}),` in GPG config `,n.jsx(t.a,{href:`/programming/git/config#gpg`,children:`guide`}),`.`]}),`
`,n.jsx(t.h2,{id:`claude-code`,children:`Claude Code`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.strong,{children:`Complete setup`}),` in Claude Code `,n.jsx(t.a,{href:`/ai/agent/claude-code#setup`,children:`guide`}),`.`]}),`
`,n.jsx(t.h2,{id:`onedrive`,children:`OneDrive`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">rclone </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">config</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`steam`,children:`Steam`}),`
`,n.jsxs(t.p,{children:[`Appearance (设置 -> 界面) `,n.jsx(t.code,{children:`中文`}),` + `,n.jsx(t.code,{children:`24小时制`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now uuplugin.service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`wechat`,children:`WeChat`}),`
`,n.jsxs(t.p,{children:[`Add `,n.jsx(t.code,{children:`DLAGENTS=("https::/usr/bin/curl -A 'apt' -fLC - --retry 3 --retry-delay 3 -o %o %u")`}),`
to `,n.jsx(t.a,{href:`https://aur.archlinux.org/packages/deepin-wine8-stable#comment-1057371`,children:n.jsx(t.code,{children:`deepin-wine8-stable.PKGBUILD`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S --fm nvim com.qq.weixin.work.deepin</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`wps`,children:`WPS`}),`
`,n.jsxs(t.p,{children:[`修复`,n.jsx(t.a,{href:`https://wiki.archlinuxcn.org/wiki/WPS_Office#Fcitx5_%E6%97%A0%E6%B3%95%E8%BE%93%E5%85%A5%E4%B8%AD%E6%96%87`,children:`中文输入法`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sed -i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;1a export GTK_IM_MODULE=fcitx\\nexport QT_IM_MODULE=fcitx5\\nexport XMODIFIERS=@im=fcitx&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/usr/bin/wps</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`wallpapers`,children:`Wallpapers`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bash </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wallpapers/third-party.sh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`settings`,children:`Settings`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`头像.`}),`
`,n.jsxs(t.li,{children:[`配色: `,n.jsx(t.code,{children:`应用 Qt 配色`}),` 与 `,n.jsx(t.code,{children:`应用 GTK 配色`}),`.`]}),`
`,n.jsx(t.li,{children:`天气.`}),`
`]}),`
`,n.jsx(t.h2,{id:`virtualization`,children:`Virtualization`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S qemu-full virt-manager dnsmasq swtpm</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">usermod -aG libvirt $USER</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">systemctl enable --now libvirtd.service</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`microsoft-fonts`,children:`Microsoft Fonts`}),`
`,n.jsxs(t.p,{children:[`Delete `,n.jsx(t.code,{children:`_loopDev`}),` related lines (`,n.jsx(t.code,{children:`10`}),` + `,n.jsx(t.code,{children:`4`}),` lines),
add `,n.jsx(t.code,{children:'7z e -aoa "${_isoFile}" path-with-prefix'}),`,
and update `,n.jsx(t.code,{children:`7z e -aoa "path-without-prefix" \\`}),`
to all `,n.jsx(t.a,{href:`https://aur.archlinux.org/packages/ttf-ms-win11-auto#comment-1060433`,children:n.jsx(t.code,{children:`PKGBUILD`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">paru </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-S --fm nvim ttf-ms-win11-auto ttf-ms-win11-auto-zh_cn ttf-ms-win11-fod-auto-hans</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Linux from scratch `,n.jsx(t.a,{href:`https://www.linuxfromscratch.org/lfs/read.html`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Arch Linux `,n.jsx(t.a,{href:`https://github.com/nakanomikuorg/arch-guide`,children:`简明指南`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Shorin`}),` Arch Linux `,n.jsx(t.a,{href:`https://github.com/SHORiN-KiWATA/Shorin-ArchLinux-Guide`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/SHORiN-KiWATA/shorin-arch-setup`,children:n.jsx(t.code,{children:`Shorin`})}),`:
One-click Arch Linux desktop environment configuration.`]}),`
`,n.jsxs(t.li,{children:[`AUR package `,n.jsx(t.a,{href:`https://manateelazycat.github.io/2026/01/12/publish-aur`,children:`action`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};