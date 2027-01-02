import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`FFmpeg`,tags:[`Programming`,`Linux`,`Media`,`Video`,`FFmpeg`]};function i(e){return t()?`\`\`\`bash
sudo pacman -S ffmpeg
\`\`\`

[Media conversion](https://web.dev/media-conversion):

\`\`\`bash
# https://www.yanxurui.cc/posts/tool/2017-10-07-use-ffmpeg-to-edit-video
ffmpeg -global_options -input_1_options -i input_1 -input_2_options -i input_2 \\
  -output_1_options output_1 ...
\`\`\`

## Probe [#probe]

\`\`\`bash
ffprobe input.mp4
ffmpeg -hide_banner -i input.mkv
\`\`\`

## Transform [#transform]

- \`MP4\`: \`H264\`Video + \`AAC\`Audio
- \`WebM\`: \`VP8\`Video + \`Vorbis\`Audio
- \`OGG\`: \`Theora\`Video + \`Vorbis\`Audio

\`\`\`bash
# code decoder information
ffmpeg -codecs
\`\`\`

\`\`\`bash
# mkv to mp4
ffmpeg -i input.mkv -codec copy output.mp4
\`\`\`

\`\`\`bash
# compress
ffmpeg -i input.mkv -c copy -c:v libx264 -vf scale=-2:720 output.mkv
\`\`\`

\`\`\`bash
# make mkv with video and subtitle
ffmpeg -i input.avi -i input.srt \\
  -map 0:0 -map 0:1 -map 1:0 -c:v libx264 -c:a aac -c:s srt output.mkv
\`\`\`

\`\`\`bash
# flac to mp3
ffmpeg -i "Michael Jackson - Billie Jean.flac" \\
  -ab 320k "Michael Jackson - Billie Jean.mp3"
ffmpeg -i music_flac.flac \\
  -acodec libmp3lame      \\
  -ar 44100               \\
  -ab 320k                \\
  -ac 2 music_flac_mp3.mp3
# - acodec: Audio Coder Decoder 音频编码解码器
# - libmp3lame: MP3 解码器
# - ar: audio rate 音频采样率, 默认用原音频的采样率
# - ab: audio bit rate 音频比特率, 默认 128K
# - ac: audio channels 音频声道, 默认采用源音频的声道数
\`\`\`

\`\`\`bash
# mp4 to avi
ffmpeg -i video.mp4 \\
  -s 1920x1080      \\
  -pix_fmt yuv420p  \\
  -vcodec libx264   \\
  -preset medium    \\
  -profile:v high   \\
  -level:v 4.1      \\
  -crf 23           \\
  -r 30             \\
  -acodec aac       \\
  -ar 44100         \\
  -ac 2             \\
  -b:a 128k video_avi.avi
# - s: 缩放视频新尺寸 (size)
# - pix_fmt：pixel format, 设置视频颜色空间
# - vcodec: Video Coder Decoder, 视频编码解码器
# - preset: 编码器预设
# - profile:v: 编码器配置, 与压缩比有关. 实时通讯-baseline, 流媒体-main, 超清视频-high
# - level:v: 对编码器设置的具体规范和限制, 权衡压缩比和画质
# - crf: 设置码率控制模式, constant rate factor恒定速率因子模式, 范围 0~51, 数值越小, 画质越高
# - r:设置视频帧率
# - b:a: 音频比特率, 大多数网站限制音频比特率 128k, 129k
\`\`\`

\`\`\`bash
# Scale pictures
ffmpeg -i input.jpg -vf scale=320:240 output_320x240.png
\`\`\`

## Cutting [#cutting]

\`\`\`bash
# audio only
ffmpeg -i cut.mp4 -vn output.mp3
ffmpeg -i video.mp4 -vn -acodec copy video_noVideo.m4a

# video only
ffmpeg -i video.mp4 -vcodec copy -an video_silent.mp4
\`\`\`

\`\`\`bash
# from to cutting
ffmpeg -i music.mp3 -ss 00:00:30 -to 00:02:00 -acodec copy music_cutout.mp3
ffmpeg -i in.mp4 -ss 00:01:00 -to 00:01:10 -c copy out.mp4
ffmpeg -ss 00:01:00 -i in.mp4 -to 00:01:10 -c copy -copyts out.mp4

# 30s duration cutting
ffmpeg -ss 00:02:00.0 -i input.mkv -t 30 -c copy output.mkv
ffmpeg -i input.mkv -ss 00:02:00.0 -t 30 -c copy output.mkv
ffmpeg -ss 00:01:30.0 -i input.mkv -ss 00:00:30.0 -t 30 output.mkv
\`\`\`

## Mixing [#mixing]

\`\`\`bash
# replace audio
ffmpeg -i input.mkv -i input.mp3 -map 0:v -map 1:a -c copy -shortest output.mp4

# merge audio and video
ffmpeg -i video_noVideo.m4a -i video_silent.mp4 -c copy video_merge.mp4

ffmpeg -i "concat:01.mp4|02.mp4|03.mp4" -c copy out.mp4

ffmpeg -i input.mkv -i output.aac \\
  -filter_complex "[0:a][1:a]amerge=inputs=2[a]" -map 0:v -map "[a]" \\
  -c:v copy -c:a aac -ac 2 -shortest output.mp4
\`\`\`

\`\`\`bash
# Merge pictures
ffmpeg -i 1.png -i 2.png -filter_complex "vstack" output.png
\`\`\`

## Screenshot [#screenshot]

\`\`\`bash
# -vf -> -filter:v
ffmpeg -ss 00:30:14.435 -i input.mkv -vframes 1 out.png
ffmpeg -i input.mkv -vf fps=1/60 -strftime 1 out_%Y%m%d%H%M%S.jpg
\`\`\`

## Gif [#gif]

GIF 格式效率较低，通常需要降低帧率和分辨率以控制文件大小:

1. 帧率选择:
   - 10-15 fps: 操作步骤、UI 交互展示
   - 24-30 fps: 流畅动画、游戏画面
2. 分辨率选择:
   - 960px: 网页嵌入、文档配图
   - 1280-1920px: 保持原宽

\`\`\`bash
# 10fps + 960px 宽度 + 调色板优化画质
ffmpeg -i input.mp4 \\
  -vf "fps=10,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" \\
  -loop 0 output.gif

# 15fps + 1280px 宽度
ffmpeg -i input.mp4 \\
  -vf "fps=15,scale=1280:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" \\
  -loop 0 output.gif
\`\`\`

\`\`\`bash
# 基础转换
ffmpeg -i video.mp4 -ss 7.5 -to 8.5 -s 640x320 -r 15 video_gif.gif

# 使用自定义调色板
palette="/tmp/palette.png"
filters="fps=10,scale=-1:144:flags=lanczos"
ffmpeg -ss 30 -t 5 -i input.mp4 -vf "$filters,palettegen" -y $palette
ffmpeg -ss 30 -t 5 -i input.mp4 -i $palette \\
  -filter_complex "$filters [x]; [x][1:v] paletteuse" -y output.gif
\`\`\`

参数说明:

- \`fps=N\`: 设置帧率
- \`scale=W:H\`: 设置分辨率，\`-1\` 表示自动计算保持比例
- \`flags=lanczos\`: 使用 Lanczos 算法进行高质量缩放
- \`palettegen\`: 生成自定义调色板 (从 88842 色中生成 256 色)
- \`paletteuse\`: 应用调色板
- \`-loop 0\`: 无限循环
- \`split[s0][s1]\`: 分流视频流, 一路用于生成调色板, 一路用于应用

## Subtitle [#subtitle]

\`\`\`bash
ffmpeg -i input.mkv -vf subtitles=input.srt output.mp4
ffmpeg -i input.mkv -vf ass=input.ass output.mp4
\`\`\`

## Watermark [#watermark]

\`\`\`bash
ffmpeg -i input.mkv -i input.png \\
  -filter_complex "overlay=W-w-5:5" -c copy -c:v libx264 output.mkv
\`\`\`

## Desktop Recording [#desktop-recording]

\`\`\`bash
# windows
ffmpeg -f gdigrab -i desktop rec.mp4

# linux
sudo ffmpeg -f fbdev -framerate 10 -i /dev/fb0 rec.mp4
\`\`\`

## Live Streaming [#live-streaming]

\`\`\`bash
ffmpeg -re i rec.mp4 按照网站要求编码 -f flv "你的 RTMP 地址/你的直播码"
\`\`\`
`:null}var a=e=>[{content:`Media conversion:`},{content:`Probe`,id:`probe`},{content:`Transform`,id:`transform`},{content:"`MP4`: `H264`Video + `AAC`Audio"},{content:"`WebM`: `VP8`Video + `Vorbis`Audio"},{content:"`OGG`: `Theora`Video + `Vorbis`Audio"},{content:`Cutting`,id:`cutting`},{content:`Mixing`,id:`mixing`},{content:`Screenshot`,id:`screenshot`},{content:`Gif`,id:`gif`},{content:`GIF 格式效率较低，通常需要降低帧率和分辨率以控制文件大小:`},{content:`帧率选择:`},{content:`10-15 fps: 操作步骤、UI 交互展示`},{content:`24-30 fps: 流畅动画、游戏画面`},{content:`分辨率选择:`},{content:`960px: 网页嵌入、文档配图`},{content:`1280-1920px: 保持原宽`},{content:`参数说明:`},{content:"`fps=N`: 设置帧率"},{content:"`scale=W:H`: 设置分辨率，`-1` 表示自动计算保持比例"},{content:"`flags=lanczos`: 使用 Lanczos 算法进行高质量缩放"},{content:"`palettegen`: 生成自定义调色板 (从 88842 色中生成 256 色)"},{content:"`paletteuse`: 应用调色板"},{content:"`-loop 0`: 无限循环"},{content:"`split[s0][s1]`: 分流视频流, 一路用于生成调色板, 一路用于应用"},{content:`Subtitle`,id:`subtitle`},{content:`Watermark`,id:`watermark`},{content:`Desktop Recording`,id:`desktop-recording`},{content:`Live Streaming`,id:`live-streaming`}],o=e=>[{depth:2,url:`#probe`,title:n.jsx(n.Fragment,{children:`Probe`})},{depth:2,url:`#transform`,title:n.jsx(n.Fragment,{children:`Transform`})},{depth:2,url:`#cutting`,title:n.jsx(n.Fragment,{children:`Cutting`})},{depth:2,url:`#mixing`,title:n.jsx(n.Fragment,{children:`Mixing`})},{depth:2,url:`#screenshot`,title:n.jsx(n.Fragment,{children:`Screenshot`})},{depth:2,url:`#gif`,title:n.jsx(n.Fragment,{children:`Gif`})},{depth:2,url:`#subtitle`,title:n.jsx(n.Fragment,{children:`Subtitle`})},{depth:2,url:`#watermark`,title:n.jsx(n.Fragment,{children:`Watermark`})},{depth:2,url:`#desktop-recording`,title:n.jsx(n.Fragment,{children:`Desktop Recording`})},{depth:2,url:`#live-streaming`,title:n.jsx(n.Fragment,{children:`Live Streaming`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pacman -S ffmpeg</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://web.dev/media-conversion`,children:`Media conversion`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># https://www.yanxurui.cc/posts/tool/2017-10-07-use-ffmpeg-to-edit-video</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-global_options -input_1_options -i input_1 -input_2_options -i input_2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -output_1_options output_1 ...</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`probe`,children:`Probe`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffprobe </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.mp4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-hide_banner -i input.mkv</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`transform`,children:`Transform`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`MP4`}),`: `,n.jsx(t.code,{children:`H264`}),`Video + `,n.jsx(t.code,{children:`AAC`}),`Audio`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`WebM`}),`: `,n.jsx(t.code,{children:`VP8`}),`Video + `,n.jsx(t.code,{children:`Vorbis`}),`Audio`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`OGG`}),`: `,n.jsx(t.code,{children:`Theora`}),`Video + `,n.jsx(t.code,{children:`Vorbis`}),`Audio`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># code decoder information</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-codecs</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># mkv to mp4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -codec copy output.mp4</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># compress</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -c copy -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v libx264 -vf scale</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">720 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output.mkv</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># make mkv with video and subtitle</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.avi -i input.srt </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v libx264 -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a aac -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s srt output.mkv</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># flac to mp3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Michael Jackson - Billie Jean.flac&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ab </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">320k </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Michael Jackson - Billie Jean.mp3&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i music_flac.flac </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -acodec libmp3lame      </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">44100               </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ab </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">320k                </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ac </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">music_flac_mp3.mp3</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - acodec: Audio Coder Decoder 音频编码解码器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - libmp3lame: MP3 解码器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - ar: audio rate 音频采样率, 默认用原音频的采样率</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - ab: audio bit rate 音频比特率, 默认 128K</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - ac: audio channels 音频声道, 默认采用源音频的声道数</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># mp4 to avi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i video.mp4 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1920x1080      </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -pix_fmt yuv420p  </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -vcodec libx264   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -preset medium    </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -profile</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v high   </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -level</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4.1      </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -crf </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">23           </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -r </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30             </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -acodec aac       </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ar </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">44100         </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -ac </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2             </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -b</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">128k </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">video_avi.avi</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - s: 缩放视频新尺寸 (size)</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - pix_fmt：pixel format, 设置视频颜色空间</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - vcodec: Video Coder Decoder, 视频编码解码器</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - preset: 编码器预设</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - profile:v: 编码器配置, 与压缩比有关. 实时通讯-baseline, 流媒体-main, 超清视频-high</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - level:v: 对编码器设置的具体规范和限制, 权衡压缩比和画质</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - crf: 设置码率控制模式, constant rate factor恒定速率因子模式, 范围 0~51, 数值越小, 画质越高</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - r:设置视频帧率</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># - b:a: 音频比特率, 大多数网站限制音频比特率 128k, 129k</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Scale pictures</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.jpg -vf scale</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">320</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">240 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output_320x240.png</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`cutting`,children:`Cutting`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># audio only</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i cut.mp4 -vn output.mp3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i video.mp4 -vn -acodec copy video_noVideo.m4a</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># video only</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i video.mp4 -vcodec copy -an video_silent.mp4</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># from to cutting</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i music.mp3 -ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">02</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-acodec copy music_cutout.mp3</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i in.mp4 -ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">01</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">01</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy out.mp4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">01</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i in.mp4 -to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">01</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy -copyts out.mp4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 30s duration cutting</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">02</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00.0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy output.mkv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">02</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00.0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy output.mkv</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">01</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30.0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30.0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output.mkv</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`mixing`,children:`Mixing`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># replace audio</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -i input.mp3 -map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v -map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a -c copy -shortest output.mp4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># merge audio and video</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i video_noVideo.m4a -i video_silent.mp4 -c copy video_merge.mp4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;concat:01.mp4|02.mp4|03.mp4&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy out.mp4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -i output.aac </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -filter_complex </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;[0:a][1:a]amerge=inputs=2[a]&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-map </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v -map </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;[a]&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v copy -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a aac -ac </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-shortest output.mp4</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Merge pictures</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.png -i </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">.png -filter_complex </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;vstack&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output.png</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`screenshot`,children:`Screenshot`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># -vf -&gt; -filter:v</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">00</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">14.435 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -vframes </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">out.png</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -vf fps</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">60 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-strftime </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">out_</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Y</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">m</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">d</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">H</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">M</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">%</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">S.jpg</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`gif`,children:`Gif`}),`
`,n.jsx(t.p,{children:`GIF 格式效率较低，通常需要降低帧率和分辨率以控制文件大小:`}),`
`,n.jsxs(t.ol,{children:[`
`,n.jsxs(t.li,{children:[`帧率选择:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`10-15 fps: 操作步骤、UI 交互展示`}),`
`,n.jsx(t.li,{children:`24-30 fps: 流畅动画、游戏画面`}),`
`]}),`
`]}),`
`,n.jsxs(t.li,{children:[`分辨率选择:`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`960px: 网页嵌入、文档配图`}),`
`,n.jsx(t.li,{children:`1280-1920px: 保持原宽`}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 10fps + 960px 宽度 + 调色板优化画质</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mp4 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -vf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;fps=10,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -loop </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output.gif</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 15fps + 1280px 宽度</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mp4 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -vf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;fps=15,scale=1280:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -loop </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">output.gif</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 基础转换</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i video.mp4 -ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">7.5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-to </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">8.5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-s </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">640x320 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">15 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">video_gif.gif</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 使用自定义调色板</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">palette</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;/tmp/palette.png&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filters</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;fps=10,scale=-1:144:flags=lanczos&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mp4 -vf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$filters</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">,palettegen&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-y $palette</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ss </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">30 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">5 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mp4 -i $palette </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -filter_complex </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$filters</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> [x]; [x][1:v] paletteuse&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-y output.gif</span></span>`}})})}),`
`,n.jsx(t.p,{children:`参数说明:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`fps=N`}),`: 设置帧率`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`scale=W:H`}),`: 设置分辨率，`,n.jsx(t.code,{children:`-1`}),` 表示自动计算保持比例`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`flags=lanczos`}),`: 使用 Lanczos 算法进行高质量缩放`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`palettegen`}),`: 生成自定义调色板 (从 88842 色中生成 256 色)`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`paletteuse`}),`: 应用调色板`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`-loop 0`}),`: 无限循环`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`split[s0][s1]`}),`: 分流视频流, 一路用于生成调色板, 一路用于应用`]}),`
`]}),`
`,n.jsx(t.h2,{id:`subtitle`,children:`Subtitle`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -vf subtitles</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.srt output.mp4</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -vf ass</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">input.ass output.mp4</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`watermark`,children:`Watermark`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i input.mkv -i input.png </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  -filter_complex </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;overlay=W-w-5:5&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c copy -c</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">v libx264 output.mkv</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`desktop-recording`,children:`Desktop Recording`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># windows</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-f gdigrab -i desktop rec.mp4</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># linux</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ffmpeg -f fbdev -framerate </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">10 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i /dev/fb0 rec.mp4</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`live-streaming`,children:`Live Streaming`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ffmpeg </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-re i rec.mp4 按照网站要求编码 -f flv </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;你的 RTMP 地址/你的直播码&quot;</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}var l=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,l as lastModified,a as structuredData,o as toc};