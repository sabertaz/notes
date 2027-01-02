import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Desktop`,tags:[`Programming`,`OS`,`Linux`,`Distribution`,`Desktop Environment`,`Compositor`,`X11`,`Wayland`,`GNOME`,`KDE`,`GTK`,`QT`]};function i(e){return t()?`## Dotfiles [#dotfiles]

\`\`\`bash
sudo pacman -S chezmoi
\`\`\`

Set up new machine with single command:

\`\`\`bash
chezmoi init --apply -v sabertaz
\`\`\`

Set up new machine from remote dotfiles:

\`\`\`bash
chezmoi init sabertaz
chezmoi diff
chezmoi apply -v
chezmoi update -v
\`\`\`

Sync local dotfiles to remote repository:

\`\`\`bash
chezmoi add ~/.zshrc
chezmoi cd
git add .
git commit
git push
exit
\`\`\`

[Edit](https://www.chezmoi.io/user-guide/frequently-asked-questions/usage/#how-do-i-edit-my-dotfiles-with-chezmoi)
dotfiles:

\`\`\`bash
# Edit dotfile
chezmoi edit ~/.zshrc
# Apply to local machine
chezmoi diff
chezmoi apply -v
# Push to remote repository
chezmoi cd
git add .
git commit
git push
exit
\`\`\`

## Locale [#locale]

- Config \`fcitx5\` key [\`~/.config/fcitx5/config\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_config),
  profile [\`~/.config/fcitx5/profile\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_profile),
  and UI [\`~/.config/fcitx5/conf/classicui.conf\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_conf/private_classicui.conf).
- Config rime recipe [\`~/.local/share/fcitx5/rime/default.custom.yaml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_local/share/private_fcitx5/rime/default.custom.yaml)
  and grammar [\`~/.local/share/fcitx5/rime/rime_ice.custom.yaml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_local/share/private_fcitx5/rime/rime_ice.custom.yaml).

:::tip[Lunar]

[iDvel/rime-ice#1532](https://github.com/iDvel/rime-ice/issues/1532):

\`\`\`bash
mkdir -p ~/.local/share/fcitx5/rime/lua
ln -s /usr/share/rime-data/lua/lunar.db ~/.local/share/fcitx5/rime/lua/lunar.db
\`\`\`

:::

## Fonts [#fonts]

[\`fontconfig\`](https://wiki.archlinuxcn.org/wiki/%E5%AD%97%E4%BD%93%E9%85%8D%E7%BD%AE/%E4%B8%AD%E6%96%87):

\`\`\`bash
mkdir -p ~/.local/share/fonts/
cp -fr code-fonts ~/.local/share/fonts/
fc-cache -fv
fc-list
fc-list : family | sort | uniq
fc-list :lang=zh | sort | uniq
fc-match sans-serif
fc-match "serif:lang=zh"
fc-match "monospace:lang=zh-cn"
fc-cat ~/.config/fontconfig/fonts.conf
\`\`\`

## Compositor [#compositor]

\`\`\`bash
echo $WAYLAND_DISPLAY
glxgears
glxinfo | grep "direct rendering" # Yes: 3D 硬件加速正常
\`\`\`

## Niri [#niri]

- Config environment [\`~/.config/environment.d/90-dms.conf\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/environment.d/90-dms.conf).
- Config niri [\`~/.config/niri/config.kdl\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/modify_config.kdl).
- Config keys [\`~/.config/niri/dms/binds.kdl\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/dms/binds.kdl).

### Hotkeys [#hotkeys]

[\`~/.config/niri/dms/binds.kdl\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/dms/binds.kdl):

- \`Super\`+\`Shift\`+\`/\` for important hotkeys
- Launcher: \`Super\`+\`d\`
- Terminal: \`Super\`+\`t\`
- Window:
  - Switch: \`Alt\`+\`Tab\`
  - Navigation: \`Super\`+\`h\`/\`j\`/\`k\`/\`l\`
  - Move: \`Super\`+\`Ctrl\`+\`h\`/\`j\`/\`k\`/\`l\`
- Monitor:
  - Navigation: \`Super\`+\`Shift\`+\`h\`/\`j\`/\`k\`/\`l\`
  - Move: \`Super\`+\`Shift\`+\`Ctrl\`+\`h\`/\`j\`/\`k\`/\`l\`
- Workspace:
  - Navigation: \`Super\`+\`u\`/\`i\`
  - Move: \`Super\`+\`Ctrl\`+\`u\`/\`i\` (column), \`Super\`+\`Shift\`+\`u\`/\`i\` (workspace)
- Vertical:
  - Left: \`Super\`+\`[\`
  - Right: \`Super\`+\`]\`
  - Tab (stack): \`Super\`+\`w\`, \`Super\`+\`j\`/\`k\`
  - Consume: \`Super\`+\`,\`
  - Expel: \`Super\`+\`.\`
- Floating:
  - Toggle: \`Super\`+\`v\`
  - Switch: \`Super\`+\`Shift\`+\`v\`
  - Move: \`Super\`+\`Ctrl\`+\`h\`/\`j\`/\`k\`/\`l\`, \`Super\` + click
- Size:
  - Maximize: \`Super\`+\`f\`, \`Super\`+\`Shift\`+\`f\`
  - Preset: \`Super\`+\`r\`, \`Super\`+\`Shift\`+\`r\`, \`Super\`+\`Ctrl\`+\`r\`
  - Manual: \`Super\`+\`-\`/\`+\`, \`Super\`+\`Shift\`+\`-\`/\`+\`
- Close: \`Super\`+\`q\`
- Lock: \`Super\`+\`Alt\`+\`l\`

### Outputs [#outputs]

\`\`\`bash
niri msg outputs
\`\`\`

\`\`\`kdl
output "HDMI-A-1" {
    mode "1920x1080@60.000"
    scale 1
    position x=0 y=0
}

output "eDP-1" {
    mode "2880x1800@90.007"
    scale 1.75
    position x=1920 y=0
}
\`\`\`

### Window Rules [#window-rules]

\`\`\`bash
niri msg windows
\`\`\`

\`\`\`kdl
window-rule {
    match app-id="^firefox$"
    open-maximized true
}
\`\`\`

### \`DMS\` [#dms]

Config \`DMS\`
settings [\`~/.config/DankMaterialShell/settings.json\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/DankMaterialShell/modify_settings.json)
and session [\`~/.local/state/DankMaterialShell/session.json\`](https://github.com/sabertaz/dotfiles/blob/main/dot_local/state/DankMaterialShell/modify_session.json).

## \`GlazeWM\` [#glazewm]

Replace \`zebar\` with \`yasb\`:

\`\`\`yaml
gaps:
  inner_gap: 6px
  outer_gap:
    top: 6px
    right: 6px
    bottom: 6px
    left: 6px

window_rules:
  - commands: [ignore]
    match:
      - window_process: {equals: yasb}

keybindings:
  - commands: [toggle-fullscreen --maximized]
    bindings: [alt+f]
  - commands: [toggle-fullscreen]
    bindings: [alt+shift+f]

  - commands: [shell-exec firefox]
    bindings: [alt+shift+b, ctrl+alt+b]
  - commands: [shell-exec cmd /c start steam://run/294100]
    bindings: [alt+shift+g, ctrl+alt+g]
  - commands: [shell-exec cloudmusic.exe]
    bindings: [alt+shift+m, ctrl+alt+m]
  - commands: [shell-exec wt]
    bindings: [alt+shift+t, ctrl+alt+t, alt+enter]
\`\`\`

\`yasb\` config:

\`\`\`yaml
bars:
  primary-bar:
    padding:
      top: 6
      left: 6
      bottom: 0
      right: 6
    widgets:
      right:
        - media
        - cava

widgets:
  clock:
    type: yasb.clock.ClockWidget
    options:
      label: '{%m-%d %H:%M}<span>{alarm}</span>'
      calendar:
        show_holidays: true
  glazewm_workspaces:
    type: glazewm.workspaces.GlazewmWorkspacesWidget
    options:
      monitor_exclusive: true
  cava:
    type: yasb.cava.CavaWidget
    options:
      gradient: 1
      foreground: '#89b4fa'
      gradient_color_1: '#74c7ec'
      gradient_color_2: '#89b4fa'
      gradient_color_3: '#cba6f7'
      bars_number: 16
      bar_type: bars_mirrored
      sleep_timer: 1
      hide_empty: true
\`\`\`

## GNOME [#gnome]

### GTK [#gtk]

GTK/GNOME themes located in \`/usr/share/themes/\` or \`~/.themes/\`:

\`\`\`bash
# Vimix Cursors Installation
git clone https://github.com/vinceliuice/Vimix-cursors
sudo ./Vimix-cursors/install.sh

# WhiteSur GNOME theme Installation
git clone https://github.com/vinceliuice/WhiteSur-gtk-theme
sudo ./WhiteSur-gtk-theme/install.sh -t all -i ubuntu
# Tweak for Firefox
sudo ./WhiteSur-gtk-theme/tweaks.sh -f
# Tweak for Snap Apps
sudo ./WhiteSur-gtk-theme/tweaks.sh -s
# Tweak for GDM
sudo ./WhiteSur-gtk-theme/tweaks.sh -g -i ubuntu
# Tweak Help Docs
sudo ./WhiteSur-gtk-theme/tweaks.sh -h
\`\`\`

Repair for not detected HDMI problem:

\`\`\`bash
sudo dpkg-reconfigure gdm3
sudo apt install --reinstall gdm3 lightdm ubuntu-desktop
\`\`\`

### Shell [#shell]

GNOME shell extension:

- Install GNOME shell extension for browser.
- Install local binding app: \`sudo apt install chrome-gnome-shell\`.
- Visit \`extensions.gnome.org\` to install extensions.

## KDE [#kde]

[Set up](https://arch.icekylin.online/guide/rookie/desktop-env-and-app.html):

\`\`\`bash
sudo pacman -S plasma-meta plasma-workspace xdg-desktop-portal konsole dolphin
sudo pacman -S sof-firmware alsa-firmware alsa-ucm-conf # 声音固件
sudo pacman -S ntfs-3g # NTFS 硬盘
sudo pacman -S adobe-source-han-serif-cn-fonts wqy-zenhei # 中文字体
sudo pacman -S noto-fonts noto-fonts-cjk noto-fonts-emoji # 谷歌字体及表情
sudo pacman -S firefox chromium # 浏览器
sudo pacman -S ark # 压缩软件
sudo pacman -S packagekit-qt6 packagekit appstream-qt appstream # Discover 依赖
sudo pacman -S gwenview # 图片查看器
\`\`\`

## Flatpak [#flatpak]

\`\`\`bash
flatpak remote-add --if-not-exists flathub https://flathub.org
\`\`\`

## Applications [#applications]

Desktop shortcut located in \`/usr/share/applications\`.

## MIME [#mime]

Set [default MIME apps](https://specifications.freedesktop.org/mime-apps/latest/default.html)
[\`~/.config/mimeapps.list\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/mimeapps.list):

\`\`\`bash
xdg-mime default nvim.desktop application/javascript
xdg-mime default imv-dir.desktop image/png
xdg-mime default mpv.desktop video/mp4
xdg-mime default org.gnome.Nautilus.desktop inode/directory
xdg-mime default wine.desktop application/vnd.microsoft.portable-executable
\`\`\`

Query MIME types:

\`\`\`bash
xdg-mime query default text/plain
xdg-mime query filetype ~/workspace/notes/src/components/notes-marquee.tsx
\`\`\`

## Icons [#icons]

\`\`\`bash
pkgstats show breeze-icons $(pacman -Ss icon-theme | awk 'NR%2==1' | awk -F '[/ ]' '$0 !~ /-git$/ {print $2}' | head -19)
\`\`\`

## Music Player [#music-player]

- [\`Musicfox\`](https://github.com/go-musicfox/go-musicfox)
- [\`SPlayer\`](https://github.com/imsyy/SPlayer)
- [\`MoeKoe\`](https://github.com/MoeKoeMusic/MoeKoeMusic)

## Video Player [#video-player]

- [\`Kazumi\`](https://github.com/Predidit/Kazumi)
- [\`Animeko\`](https://github.com/open-ani/animeko)
- [\`Kiko\`](https://github.com/KikoPlayProject/KikoPlay)
- [\`Celluloid\`](https://github.com/celluloid-player/celluloid)

## Library [#library]

- [Dank](https://github.com/AvengeMedia/DankMaterialShell):
  Desktop shell for Wayland compositors.
- [\`Noctalia\`](https://github.com/noctalia-dev/noctalia-shell):
  Sleek and minimal desktop shell for Wayland.
- [\`Caelestia\`](https://github.com/caelestia-dots/shell):
  Desktop shell for Hyprland.
- [Illogical Impulse](https://github.com/end-4/dots-hyprland):
  Usability-first dotfiles for Hyprland.
- [\`HyDE\`](https://github.com/HyDE-Project/HyDE):
  Hyprland desktop environment.

## References [#references]

- Linux distribution [chooser](https://distrochooser.de).
- Linux desktop [ecosystem](https://blog.grtsinry43.com/moments/2025/01/13/2025-linux-usage).
- Wayland [protocol](https://wayland.app/protocols).
- XDG: cross-desktop [group](https://www.freedesktop.org/wiki).
`:null}var a=e=>[{content:`Dotfiles`,id:`dotfiles`},{content:`Set up new machine with single command:`},{content:`Set up new machine from remote dotfiles:`},{content:`Sync local dotfiles to remote repository:`},{content:`Edit
dotfiles:`},{content:`Locale`,id:`locale`},{content:"Config `fcitx5` key `~/.config/fcitx5/config`,\nprofile `~/.config/fcitx5/profile`,\nand UI `~/.config/fcitx5/conf/classicui.conf`."},{content:"Config rime recipe `~/.local/share/fcitx5/rime/default.custom.yaml`\nand grammar `~/.local/share/fcitx5/rime/rime_ice.custom.yaml`."},{content:`iDvel/rime-ice#1532:`},{content:`Fonts`,id:`fonts`},{content:"`fontconfig`:"},{content:`Compositor`,id:`compositor`},{content:`Niri`,id:`niri`},{content:"Config environment `~/.config/environment.d/90-dms.conf`."},{content:"Config niri `~/.config/niri/config.kdl`."},{content:"Config keys `~/.config/niri/dms/binds.kdl`."},{content:`Hotkeys`,id:`hotkeys`},{content:"`~/.config/niri/dms/binds.kdl`:"},{content:"`Super`+`Shift`+`/` for important hotkeys"},{content:"Launcher: `Super`+`d`"},{content:"Terminal: `Super`+`t`"},{content:`Window:`},{content:"Switch: `Alt`+`Tab`"},{content:"Navigation: `Super`+`h`/`j`/`k`/`l`"},{content:"Move: `Super`+`Ctrl`+`h`/`j`/`k`/`l`"},{content:`Monitor:`},{content:"Navigation: `Super`+`Shift`+`h`/`j`/`k`/`l`"},{content:"Move: `Super`+`Shift`+`Ctrl`+`h`/`j`/`k`/`l`"},{content:`Workspace:`},{content:"Navigation: `Super`+`u`/`i`"},{content:"Move: `Super`+`Ctrl`+`u`/`i` (column), `Super`+`Shift`+`u`/`i` (workspace)"},{content:`Vertical:`},{content:"Left: `Super`+`[`"},{content:"Right: `Super`+`]`"},{content:"Tab (stack): `Super`+`w`, `Super`+`j`/`k`"},{content:"Consume: `Super`+`,`"},{content:"Expel: `Super`+`.`"},{content:`Floating:`},{content:"Toggle: `Super`+`v`"},{content:"Switch: `Super`+`Shift`+`v`"},{content:"Move: `Super`+`Ctrl`+`h`/`j`/`k`/`l`, `Super` + click"},{content:`Size:`},{content:"Maximize: `Super`+`f`, `Super`+`Shift`+`f`"},{content:"Preset: `Super`+`r`, `Super`+`Shift`+`r`, `Super`+`Ctrl`+`r`"},{content:"Manual: `Super`+`-`/`+`, `Super`+`Shift`+`-`/`+`"},{content:"Close: `Super`+`q`"},{content:"Lock: `Super`+`Alt`+`l`"},{content:`Outputs`,id:`outputs`},{content:`Window Rules`,id:`window-rules`},{content:"`DMS`",id:`dms`},{content:"Config `DMS`\nsettings `~/.config/DankMaterialShell/settings.json`\nand session `~/.local/state/DankMaterialShell/session.json`."},{content:"`GlazeWM`",id:`glazewm`},{content:"Replace `zebar` with `yasb`:"},{content:"`yasb` config:"},{content:`GNOME`,id:`gnome`},{content:`GTK`,id:`gtk`},{content:"GTK/GNOME themes located in `/usr/share/themes/` or `~/.themes/`:"},{content:`Repair for not detected HDMI problem:`},{content:`Shell`,id:`shell`},{content:`GNOME shell extension:`},{content:`Install GNOME shell extension for browser.`},{content:"Install local binding app: `sudo apt install chrome-gnome-shell`."},{content:"Visit `extensions.gnome.org` to install extensions."},{content:`KDE`,id:`kde`},{content:`Set up:`},{content:`Flatpak`,id:`flatpak`},{content:`Applications`,id:`applications`},{content:"Desktop shortcut located in `/usr/share/applications`."},{content:`MIME`,id:`mime`},{content:"Set default MIME apps\n`~/.config/mimeapps.list`:"},{content:`Query MIME types:`},{content:`Icons`,id:`icons`},{content:`Music Player`,id:`music-player`},{content:"`Musicfox`"},{content:"`SPlayer`"},{content:"`MoeKoe`"},{content:`Video Player`,id:`video-player`},{content:"`Kazumi`"},{content:"`Animeko`"},{content:"`Kiko`"},{content:"`Celluloid`"},{content:`Library`,id:`library`},{content:`Dank:
Desktop shell for Wayland compositors.`},{content:"`Noctalia`:\nSleek and minimal desktop shell for Wayland."},{content:"`Caelestia`:\nDesktop shell for Hyprland."},{content:`Illogical Impulse:
Usability-first dotfiles for Hyprland.`},{content:"`HyDE`:\nHyprland desktop environment."},{content:`References`,id:`references`},{content:`Linux distribution chooser.`},{content:`Linux desktop ecosystem.`},{content:`Wayland protocol.`},{content:`XDG: cross-desktop group.`}],o=e=>[{depth:2,url:`#dotfiles`,title:n.jsx(n.Fragment,{children:`Dotfiles`})},{depth:2,url:`#locale`,title:n.jsx(n.Fragment,{children:`Locale`})},{depth:2,url:`#fonts`,title:n.jsx(n.Fragment,{children:`Fonts`})},{depth:2,url:`#compositor`,title:n.jsx(n.Fragment,{children:`Compositor`})},{depth:2,url:`#niri`,title:n.jsx(n.Fragment,{children:`Niri`})},{depth:3,url:`#hotkeys`,title:n.jsx(n.Fragment,{children:`Hotkeys`})},{depth:3,url:`#outputs`,title:n.jsx(n.Fragment,{children:`Outputs`})},{depth:3,url:`#window-rules`,title:n.jsx(n.Fragment,{children:`Window Rules`})},{depth:3,url:`#dms`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`DMS`})})},{depth:2,url:`#glazewm`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`GlazeWM`})})},{depth:2,url:`#gnome`,title:n.jsx(n.Fragment,{children:`GNOME`})},{depth:3,url:`#gtk`,title:n.jsx(n.Fragment,{children:`GTK`})},{depth:3,url:`#shell`,title:n.jsx(n.Fragment,{children:`Shell`})},{depth:2,url:`#kde`,title:n.jsx(n.Fragment,{children:`KDE`})},{depth:2,url:`#flatpak`,title:n.jsx(n.Fragment,{children:`Flatpak`})},{depth:2,url:`#applications`,title:n.jsx(n.Fragment,{children:`Applications`})},{depth:2,url:`#mime`,title:n.jsx(n.Fragment,{children:`MIME`})},{depth:2,url:`#icons`,title:n.jsx(n.Fragment,{children:`Icons`})},{depth:2,url:`#music-player`,title:n.jsx(n.Fragment,{children:`Music Player`})},{depth:2,url:`#video-player`,title:n.jsx(n.Fragment,{children:`Video Player`})},{depth:2,url:`#library`,title:n.jsx(n.Fragment,{children:`Library`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`dotfiles`,children:`Dotfiles`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S chezmoi</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Set up new machine with single command:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init --apply -v sabertaz</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Set up new machine from remote dotfiles:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">init sabertaz</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">diff</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -v</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">update -v</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Sync local dotfiles to remote repository:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add ~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://www.chezmoi.io/user-guide/frequently-asked-questions/usage/#how-do-i-edit-my-dotfiles-with-chezmoi`,children:`Edit`}),`
dotfiles:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Edit dotfile</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">edit ~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Apply to local machine</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">diff</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apply -v</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Push to remote repository</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">chezmoi </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">cd</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">add </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">commit</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">push</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`locale`,children:`Locale`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Config `,n.jsx(t.code,{children:`fcitx5`}),` key `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_config`,children:n.jsx(t.code,{children:`~/.config/fcitx5/config`})}),`,
profile `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_profile`,children:n.jsx(t.code,{children:`~/.config/fcitx5/profile`})}),`,
and UI `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/private_fcitx5/private_conf/private_classicui.conf`,children:n.jsx(t.code,{children:`~/.config/fcitx5/conf/classicui.conf`})}),`.`]}),`
`,n.jsxs(t.li,{children:[`Config rime recipe `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_local/share/private_fcitx5/rime/default.custom.yaml`,children:n.jsx(t.code,{children:`~/.local/share/fcitx5/rime/default.custom.yaml`})}),`
and grammar `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_local/share/private_fcitx5/rime/rime_ice.custom.yaml`,children:n.jsx(t.code,{children:`~/.local/share/fcitx5/rime/rime_ice.custom.yaml`})}),`.`]}),`
`]}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Lunar`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/iDvel/rime-ice/issues/1532`,children:`iDvel/rime-ice#1532`}),`:`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p ~/.local/share/fcitx5/rime/lua</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ln </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s /usr/share/rime-data/lua/lunar.db ~/.local/share/fcitx5/rime/lua/lunar.db</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`fonts`,children:`Fonts`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://wiki.archlinuxcn.org/wiki/%E5%AD%97%E4%BD%93%E9%85%8D%E7%BD%AE/%E4%B8%AD%E6%96%87`,children:n.jsx(t.code,{children:`fontconfig`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mkdir </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p ~/.local/share/fonts/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">cp </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-fr code-fonts ~/.local/share/fonts/</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-cache </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-fv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-list</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-list </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">family </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uniq</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-list </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lang</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zh </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sort </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">uniq</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-match </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">sans-serif</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-match </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;serif:lang=zh&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-match </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;monospace:lang=zh-cn&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">fc-cat </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.config/fontconfig/fonts.conf</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`compositor`,children:`Compositor`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$WAYLAND_DISPLAY</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">glxgears</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">glxinfo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">grep </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;direct rendering&quot; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Yes: 3D 硬件加速正常</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`niri`,children:`Niri`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Config environment `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/environment.d/90-dms.conf`,children:n.jsx(t.code,{children:`~/.config/environment.d/90-dms.conf`})}),`.`]}),`
`,n.jsxs(t.li,{children:[`Config niri `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/modify_config.kdl`,children:n.jsx(t.code,{children:`~/.config/niri/config.kdl`})}),`.`]}),`
`,n.jsxs(t.li,{children:[`Config keys `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/dms/binds.kdl`,children:n.jsx(t.code,{children:`~/.config/niri/dms/binds.kdl`})}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`hotkeys`,children:`Hotkeys`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/niri/dms/binds.kdl`,children:n.jsx(t.code,{children:`~/.config/niri/dms/binds.kdl`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`/`}),` for important hotkeys`]}),`
`,n.jsxs(t.li,{children:[`Launcher: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`d`})]}),`
`,n.jsxs(t.li,{children:[`Terminal: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`t`})]}),`
`,n.jsxs(t.li,{children:[`Window:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Switch: `,n.jsx(t.code,{children:`Alt`}),`+`,n.jsx(t.code,{children:`Tab`})]}),`
`,n.jsxs(t.li,{children:[`Navigation: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`h`}),`/`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`}),`/`,n.jsx(t.code,{children:`l`})]}),`
`,n.jsxs(t.li,{children:[`Move: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Ctrl`}),`+`,n.jsx(t.code,{children:`h`}),`/`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`}),`/`,n.jsx(t.code,{children:`l`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Monitor:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Navigation: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`h`}),`/`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`}),`/`,n.jsx(t.code,{children:`l`})]}),`
`,n.jsxs(t.li,{children:[`Move: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`Ctrl`}),`+`,n.jsx(t.code,{children:`h`}),`/`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`}),`/`,n.jsx(t.code,{children:`l`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Workspace:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Navigation: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`u`}),`/`,n.jsx(t.code,{children:`i`})]}),`
`,n.jsxs(t.li,{children:[`Move: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Ctrl`}),`+`,n.jsx(t.code,{children:`u`}),`/`,n.jsx(t.code,{children:`i`}),` (column), `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`u`}),`/`,n.jsx(t.code,{children:`i`}),` (workspace)`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Vertical:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Left: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`[`})]}),`
`,n.jsxs(t.li,{children:[`Right: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`]`})]}),`
`,n.jsxs(t.li,{children:[`Tab (stack): `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`w`}),`, `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`})]}),`
`,n.jsxs(t.li,{children:[`Consume: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`,`})]}),`
`,n.jsxs(t.li,{children:[`Expel: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`.`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Floating:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Toggle: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`v`})]}),`
`,n.jsxs(t.li,{children:[`Switch: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`v`})]}),`
`,n.jsxs(t.li,{children:[`Move: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Ctrl`}),`+`,n.jsx(t.code,{children:`h`}),`/`,n.jsx(t.code,{children:`j`}),`/`,n.jsx(t.code,{children:`k`}),`/`,n.jsx(t.code,{children:`l`}),`, `,n.jsx(t.code,{children:`Super`}),` + click`]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Size:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Maximize: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`f`}),`, `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`f`})]}),`
`,n.jsxs(t.li,{children:[`Preset: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`r`}),`, `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`r`}),`, `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Ctrl`}),`+`,n.jsx(t.code,{children:`r`})]}),`
`,n.jsxs(t.li,{children:[`Manual: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`-`}),`/`,n.jsx(t.code,{children:`+`}),`, `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Shift`}),`+`,n.jsx(t.code,{children:`-`}),`/`,n.jsx(t.code,{children:`+`})]}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`Close: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`q`})]}),`
`,n.jsxs(t.li,{children:[`Lock: `,n.jsx(t.code,{children:`Super`}),`+`,n.jsx(t.code,{children:`Alt`}),`+`,n.jsx(t.code,{children:`l`})]}),`
`]}),`
`,n.jsx(t.h3,{id:`outputs`,children:`Outputs`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">niri </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg outputs</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">output </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;HDMI-A-1&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    mode </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;1920x1080@60.000&quot;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    scale </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    position </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">output </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;eDP-1&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    mode </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;2880x1800@90.007&quot;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    scale </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1.75</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    position </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">x</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1920 </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`window-rules`,children:`Window Rules`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">niri </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">msg windows</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">window-rule </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    match </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">app-id</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;^firefox$&quot;</span></span>
<span class="line"><span style="--shiki-dark:#85e89d;--shiki-light:#22863a">    open-maximized </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`dms`,children:n.jsx(t.code,{children:`DMS`})}),`
`,n.jsxs(t.p,{children:[`Config `,n.jsx(t.code,{children:`DMS`}),`
settings `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/DankMaterialShell/modify_settings.json`,children:n.jsx(t.code,{children:`~/.config/DankMaterialShell/settings.json`})}),`
and session `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_local/state/DankMaterialShell/modify_session.json`,children:n.jsx(t.code,{children:`~/.local/state/DankMaterialShell/session.json`})}),`.`]}),`
`,n.jsx(t.h2,{id:`glazewm`,children:n.jsx(t.code,{children:`GlazeWM`})}),`
`,n.jsxs(t.p,{children:[`Replace `,n.jsx(t.code,{children:`zebar`}),` with `,n.jsx(t.code,{children:`yasb`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">gaps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  inner_gap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  outer_gap</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6px</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">window_rules</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ignore</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    match</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">      - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">window_process</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">equals</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yasb</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">keybindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">toggle-fullscreen --maximized</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">toggle-fullscreen</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+shift+f</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">shell-exec firefox</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+shift+b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ctrl+alt+b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">shell-exec cmd /c start steam://run/294100</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+shift+g</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ctrl+alt+g</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">shell-exec cloudmusic.exe</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+shift+m</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ctrl+alt+m</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  - </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">commands</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">shell-exec wt</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    bindings</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+shift+t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">ctrl+alt+t</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">alt+enter</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`yasb`}),` config:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">bars</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  primary-bar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    padding</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      top</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      left</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      bottom</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">6</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    widgets</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      right</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">media</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        - </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">cava</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">widgets</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  clock</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yasb.clock.ClockWidget</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      label</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{%m-%d %H:%M}&lt;span&gt;{alarm}&lt;/span&gt;&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      calendar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">        show_holidays</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  glazewm_workspaces</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">glazewm.workspaces.GlazewmWorkspacesWidget</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      monitor_exclusive</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  cava</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yasb.cava.CavaWidget</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    options</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      gradient</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      foreground</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#89b4fa&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      gradient_color_1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#74c7ec&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      gradient_color_2</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#89b4fa&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      gradient_color_3</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;#cba6f7&#x27;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      bars_number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">16</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      bar_type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">bars_mirrored</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      sleep_timer</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">      hide_empty</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">true</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`gnome`,children:`GNOME`}),`
`,n.jsx(t.h3,{id:`gtk`,children:`GTK`}),`
`,n.jsxs(t.p,{children:[`GTK/GNOME themes located in `,n.jsx(t.code,{children:`/usr/share/themes/`}),` or `,n.jsx(t.code,{children:`~/.themes/`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Vimix Cursors Installation</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/vinceliuice/Vimix-cursors</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./Vimix-cursors/install.sh</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># WhiteSur GNOME theme Installation</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/vinceliuice/WhiteSur-gtk-theme</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./WhiteSur-gtk-theme/install.sh -t all -i ubuntu</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Tweak for Firefox</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./WhiteSur-gtk-theme/tweaks.sh -f</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Tweak for Snap Apps</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./WhiteSur-gtk-theme/tweaks.sh -s</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Tweak for GDM</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./WhiteSur-gtk-theme/tweaks.sh -g -i ubuntu</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Tweak Help Docs</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">./WhiteSur-gtk-theme/tweaks.sh -h</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Repair for not detected HDMI problem:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dpkg-reconfigure gdm3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt install --reinstall gdm3 lightdm ubuntu-desktop</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`shell`,children:`Shell`}),`
`,n.jsx(t.p,{children:`GNOME shell extension:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Install GNOME shell extension for browser.`}),`
`,n.jsxs(t.li,{children:[`Install local binding app: `,n.jsx(t.code,{children:`sudo apt install chrome-gnome-shell`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Visit `,n.jsx(t.code,{children:`extensions.gnome.org`}),` to install extensions.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`kde`,children:`KDE`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://arch.icekylin.online/guide/rookie/desktop-env-and-app.html`,children:`Set up`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S plasma-meta plasma-workspace xdg-desktop-portal konsole dolphin</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S sof-firmware alsa-firmware alsa-ucm-conf </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 声音固件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S ntfs-3g </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># NTFS 硬盘</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S adobe-source-han-serif-cn-fonts wqy-zenhei </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 中文字体</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S noto-fonts noto-fonts-cjk noto-fonts-emoji </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 谷歌字体及表情</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S firefox chromium </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 浏览器</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S ark </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 压缩软件</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S packagekit-qt6 packagekit appstream-qt appstream </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Discover 依赖</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S gwenview </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 图片查看器</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`flatpak`,children:`Flatpak`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">flatpak </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">remote-add --if-not-exists flathub https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//flathub.org</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`applications`,children:`Applications`}),`
`,n.jsxs(t.p,{children:[`Desktop shortcut located in `,n.jsx(t.code,{children:`/usr/share/applications`}),`.`]}),`
`,n.jsx(t.h2,{id:`mime`,children:`MIME`}),`
`,n.jsxs(t.p,{children:[`Set `,n.jsx(t.a,{href:`https://specifications.freedesktop.org/mime-apps/latest/default.html`,children:`default MIME apps`}),`
`,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/mimeapps.list`,children:n.jsx(t.code,{children:`~/.config/mimeapps.list`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default nvim.desktop application/javascript</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default imv-dir.desktop image/png</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default mpv.desktop video/mp4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default org.gnome.Nautilus.desktop inode/directory</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">default wine.desktop application/vnd.microsoft.portable-executable</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Query MIME types:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">query default text/plain</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xdg-mime </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">query filetype ~/workspace/notes/src/components/notes-marquee.tsx</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`icons`,children:`Icons`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pkgstats </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">show breeze-icons </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">pacman </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-Ss icon-theme </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;NR%2==1&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;[/ ]&#x27; &#x27;$0 !~ /-git$/ {print $2}&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">head </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">19</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`music-player`,children:`Music Player`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/go-musicfox/go-musicfox`,children:n.jsx(t.code,{children:`Musicfox`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/imsyy/SPlayer`,children:n.jsx(t.code,{children:`SPlayer`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/MoeKoeMusic/MoeKoeMusic`,children:n.jsx(t.code,{children:`MoeKoe`})})}),`
`]}),`
`,n.jsx(t.h2,{id:`video-player`,children:`Video Player`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/Predidit/Kazumi`,children:n.jsx(t.code,{children:`Kazumi`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/open-ani/animeko`,children:n.jsx(t.code,{children:`Animeko`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/KikoPlayProject/KikoPlay`,children:n.jsx(t.code,{children:`Kiko`})})}),`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://github.com/celluloid-player/celluloid`,children:n.jsx(t.code,{children:`Celluloid`})})}),`
`]}),`
`,n.jsx(t.h2,{id:`library`,children:`Library`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/AvengeMedia/DankMaterialShell`,children:`Dank`}),`:
Desktop shell for Wayland compositors.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/noctalia-dev/noctalia-shell`,children:n.jsx(t.code,{children:`Noctalia`})}),`:
Sleek and minimal desktop shell for Wayland.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/caelestia-dots/shell`,children:n.jsx(t.code,{children:`Caelestia`})}),`:
Desktop shell for Hyprland.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/end-4/dots-hyprland`,children:`Illogical Impulse`}),`:
Usability-first dotfiles for Hyprland.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://github.com/HyDE-Project/HyDE`,children:n.jsx(t.code,{children:`HyDE`})}),`:
Hyprland desktop environment.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Linux distribution `,n.jsx(t.a,{href:`https://distrochooser.de`,children:`chooser`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Linux desktop `,n.jsx(t.a,{href:`https://blog.grtsinry43.com/moments/2025/01/13/2025-linux-usage`,children:`ecosystem`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Wayland `,n.jsx(t.a,{href:`https://wayland.app/protocols`,children:`protocol`}),`.`]}),`
`,n.jsxs(t.li,{children:[`XDG: cross-desktop `,n.jsx(t.a,{href:`https://www.freedesktop.org/wiki`,children:`group`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};