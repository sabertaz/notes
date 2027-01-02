import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Shell Scripts`,tags:[`Programming`,`OS`,`Linux`,`Shell`,`Bash`,`Zsh`]};function i(e){return t()?`## Warnings [#warnings]

- \`=\` 左右无空格.
- \`()\` \`[]\` 内部最好有空格.
- 数值运算用 \`(())\` 或 \`$(())\`.

## 文件重定向 [#文件重定向]

- \`> 文件设备名\`: 覆盖标准输出重定向.
- \`>> 文件设备名\`: 追加标准输出重定向.
- \`2>文件设备名\`: 覆盖错误输出重定向.
- \`2>>文件设备名\`: 追加错误输出重定向.
- \`>/>> 文件 2>&1 &>/&>>文件\`: 覆盖/追加正确输出与错误输出同时重定向.
- \`< 文件设备名\`/\`<< 文件设备名\`: 覆盖/追加标准输入重定向.

### Here Document [#here-document]

\`\`\`bash
command << END
...
END

command << EOF
...
EOF
\`\`\`

\`\`\`bash
#!/bin/bash
gnuplot -persist <<EOF
set data style linespoints
show timestamp
set title "$1"
set xlabel "time (seconds)"
set ylabel "Segments (cwnd, ssthresh)"
plot "$1" using 1:7 title "snd_cwnd", \\\\
     "$1" using 1:($8>=2147483647 ? 0 : $8) title "snd_ssthresh"
EOF
\`\`\`

## Variables [#variables]

- \`=\` : 左右两端不可有空格.
- \`' '\`: 完全标准字符串.
- \`" "\`: 格式化字符串.
- 调用变量值：\`$变量名\`.
- \`set\`/\`unset\`: 设置/取消变量.

### Builtin [#builtin]

- \`$*\`/\`$@\`: \`argv[1], ..., argv[n]\`
- \`$0/$1/../$n\`: \`argv[0], ..., argv[n]\`
- \`$#\`: argc
- \`$?\`: exit code of last command

\`\`\`bash
if [ "$?" -ne "0" ];then
    echo "sorry, command execution failed!"
fi
\`\`\`

每次 \`shift\` 命令执行的时候,
变量 \`$2\` 的值会移动到变量 \`$1\` 中,
变量 \`$3\` 的值会移动到变量 \`$2\` 中.
变量 \`$#\` 的值也会相应的减 1.

\`\`\`bash
#!/bin/bash
# posit-param2: script to display all arguments
count=1
while [[ $# -gt 0 ]]; do
    echo "Argument $count = $1"
    count=$((count + 1))
    shift
done
\`\`\`

\`\`\`bash
usage () {
    echo "$PROGNAME: usage: $PROGNAME [-f file | -i]"
    return
}
# process command line options
interactive=
filename=
while [[ -n $1 ]]; do
    case $1 in
    -f | --file)            shift
                            filename=$1
                            ;;
    -i | --interactive)     interactive=1
                            ;;
    -h | --help)            usage
                            exit
                            ;;
    *)                      usage >&2
                            exit 1
                            ;;
    esac
    shift
done
\`\`\`

### Environment [#environment]

- \`/etc/profile.d/*.sh\`
- \`/etc/profile\`
- \`/etc/bash.bashrc\`
- \`/etc/issue\`: shell 登录信息
- \`~/.bash_profile\`
- \`~/.bashrc\`
- \`~/.config/environment.d/\`: 管理用户环境变量
- \`PS1\` 环境变量: shell 头行打印信息
- \`PATH\` 环境变量

\`\`\`bash
export PATH="$HOME/.local/bin:$PATH"
\`\`\`

\`\`\`bash
systemctl --user show-environment
env
printenv
\`\`\`

## Expansions [#expansions]

- \`$(())\` or \`$[]\`: arithmetic expansion

一般地, 将数值运算用 \`(())\` \`[[]]\` 或 \`$(())\` 括起, 可以确保变量不会被识别为 string

\`\`\`bash
read x
read y

echo $((x + y))
echo $((a < b ? a : b))

if ((a > b))
then
    echo "a > b"
fi

if [[ a -gt b ]]
then
    echo "a > b"
fi

if [ "$a" -gt "$b" ]
then
    echo "a > b"
fi
\`\`\`

- \`[[ xxx ]]\`: condition
- \`(( xxx ))\`: arithmetic condition

| operator              | function                                          |
| :-------------------- | :------------------------------------------------ |
| ! EXPRESSION          | The EXPRESSION is false                           |
| -n STRING             | The length of STRING is greater than zero         |
| -z STRING             | The length of STRING is zero (ie it is empty)     |
| STRING1 == STRING2    | STRING1 is equal to STRING2                       |
| STRING1 != STRING2    | STRING1 is not equal to STRING2                   |
| STRING1 > STRING2     | STRING1 sorts after STRING2                       |
| STRING1 < STRING2     | STRING1 sorts before STRING2                      |
| INTEGER1 -eq INTEGER2 | INTEGER1 is numerically equal to INTEGER2         |
| INTEGER1 -gt INTEGER2 | INTEGER1 is numerically greater than INTEGER2     |
| INTEGER1 -lt INTEGER2 | INTEGER1 is numerically less than INTEGER2        |
| -d FILE               | FILE exists and is a directory                    |
| -e FILE               | FILE exists                                       |
| -r FILE               | FILE exists and the read permission is granted    |
| -s FILE               | FILE exists and it's size is greater than zero    |
| -w FILE               | FILE exists and the write permission is granted   |
| -x FILE               | FILE exists and the execute permission is granted |
| \`AND -a &&\`           |                                                   |
| \`OR -o \\|\\|\`          |                                                   |
| \`NOT ! !\`             |                                                   |

- {}: group regexp

\`\`\`bash
echo a{A{1,2},B{3,4}}b
aA1b aA2b aB3b aB4b
\`\`\`

- \`\${}\`: string expansion
  - \`\${parameter:-word}\`: 若 parameter 没有设置（例如，不存在）或者为空，展开结果是 word 的值。
    若 parameter 不为空，则展开结果是 parameter 的值
  - \`\${parameter:+word}\`: 若 parameter 没有设置或为空，展开结果为空。
    若 parameter 不为空， 展开结果是 word 的值会替换掉 parameter 的值
  - \`\${parameter:=word}\`: 若 parameter 没有设置或为空，展开结果是 word 的值。
    另外，word 的值会赋值给 parameter。
    若 parameter 不为空，展开结果是 parameter 的值
  - \`\${parameter:?word}\`: 若 parameter 没有设置或为空，这种展开导致脚本带有错误退出，
    并且 word 的内容会发送到标准错误。
    若 parameter 不为空， 展开结果是 parameter 的值
  - \`\${!prefix*}\` \`\${!prefix@}\`: 这种展开会返回以 prefix 开头的已有变量名
  - \`\${#parameter}\`: 展开成由 parameter 所包含的字符串的长度
  - \`\${parameter:offset}\` \`\${parameter:offset:length}\`: 提取一部分字符
  - \`\${parameter,,}\` 把 parameter 的值全部展开成小写字母
  - \`\${parameter,}\` 仅仅把 parameter 的第一个字符展开成小写字母
  - \`\${parameter^^}\` 把 parameter 的值全部转换成大写字母
  - \`\${parameter^}\` 仅仅把 parameter 的第一个字符转换成大写字母
  - \`\${parameter#pattern}\` \`\${parameter##pattern}\`,
    \`\${parameter%pattern}\` \`\${parameter%%pattern}\`: 从 parameter 所包含的字符串中清除开头/末尾一部分文本
  - \`\${parameter/pattern/string}\`, \`\${parameter//pattern/string}\`,
    \`\${parameter/#pattern/string}\`, \`\${parameter/%pattern/string}\`: replace

\`\`\`bash
foo=file.txt.zip
echo \${foo#*.}
txt.zip
echo \${foo##*.}
zip

foo=file.txt.zip
echo \${foo%.*}
file.txt
echo \${foo%%.*}
file
\`\`\`

\`\`\`bash
foo=JPG.JPG
echo \${foo/JPG/jpg}
jpg.JPG
echo \${foo//JPG/jpg}
jpg.jpg
echo \${foo/#JPG/jpg}
jpg.JPG
echo \${foo/%JPG/jpg}
JPG.jpg
\`\`\`

- \`$()\`: command result.
- \`""\`: allow expansions string.
- \`''\`: disallow expansions string.

## Flow Control [#flow-control]

### If [#if]

\`\`\`bash
if [[ 条件判断式 ]] ; then
    程序
fi
if [[ 条件判断式 ]]
    then
        程序
    else
        程序
fi

if [[ 条件判断式1 ]]
    then
        程序1
elif [[ 条件判断式2 ]]
    then
        程序2
else
        程序n
fi
\`\`\`

\`\`\`bash
#!/usr/bin/bash

i=1;
for flag in "$@"
do
  if [[ $flag == "-o" ]]
  then
    open=1;
  fi
done

exclude="--exclude-dir=node_modules --exclude-dir=build  --exclude-dir=.yarn --exclude-dir=.cache --exclude-dir=.next --exclude-dir=coverage --exclude-dir=public --exclude-dir=.git --exclude-dir=dist --exclude=package-lock.json --exclude=yarn.lock --exclude=CHANGELOG.md"

if [[ -n $open ]]
then
  grep -r $1 $exclude | awk -F : '{print $1}' | xargs code;
else
  grep -r $1 $exclude;
fi
\`\`\`

### Case [#case]

\`\`\`bash
case $变量名 in
    “值1”)
            程序
            ;;
    “值2”)
            程序
            ;;
    *)
            程序
;;
esac
\`\`\`

| case pattern   | function                              |
| :------------- | :------------------------------------ |
| \`a)\`           | word equals "a"                       |
| \`[[:alpha:]])\` | word is a single alphabetic character |
| \`???)\`         | word is exactly three characters long |
| \`*.txt)\`       | word ends with the characters “.txt”  |
| \`*)\`           | any value of word                     |

\`\`\`bash
#!/bin/bash
# case-menu: a menu driven system information program
clear
echo "
Please Select:
1. Display System Information
2. Display Disk Space
3. Display Home Space Utilization
0. Quit
"
read -p "Enter selection [0-3] > "
case $REPLY in
    0)  echo "Program terminated."
        exit
        ;;
    1)  echo "Hostname: $HOSTNAME"
        uptime
        ;;
    2)  df -h
        ;;
    3)  if [[ $(id -u) -eq 0 ]]; then
            echo "Home Space Utilization (All Users)"
            du -sh /home/*
        else
            echo "Home Space Utilization ($USER)"
            du -sh $HOME
        fi
        ;;
    *)  echo "Invalid entry" >&2
        exit 1
        ;;
esac
\`\`\`

or case pattern

\`\`\`bash
#!/bin/bash
# case-menu: a menu driven system information program
clear
echo "
Please Select:
A. Display System Information
B. Display Disk Space
C. Display Home Space Utilization
Q. Quit
"
read -p "Enter selection [A, B, C or Q] > "
case $REPLY in
q|Q) echo "Program terminated."
     exit
     ;;
a|A) echo "Hostname: $HOSTNAME"
     uptime
     ;;
b|B) df -h
     ;;
c|C) if [[ $(id -u) -eq 0 ]]; then
         echo "Home Space Utilization (All Users)"
         du -sh /home/*
     else
         echo "Home Space Utilization ($USER)"
         du -sh $HOME
     fi
     ;;
*)   echo "Invalid entry" >&2
     exit 1
     ;;
esac
\`\`\`

fall through case pattern (\`;;&\`)

\`\`\`bash
#!/bin/bash
# case4-2: test a character
read -n 1 -p "Type a character > "
echo
case $REPLY in
    [[:upper:]])    echo "'$REPLY' is upper case." ;;&
    [[:lower:]])    echo "'$REPLY' is lower case." ;;&
    [[:alpha:]])    echo "'$REPLY' is alphabetic." ;;&
    [[:digit:]])    echo "'$REPLY' is a digit." ;;&
    [[:graph:]])    echo "'$REPLY' is a visible character." ;;&
    [[:punct:]])    echo "'$REPLY' is a punctuation symbol." ;;&
    [[:space:]])    echo "'$REPLY' is a whitespace character." ;;&
    [[:xdigit:]])   echo "'$REPLY' is a hexadecimal digit." ;;&
esac
\`\`\`

### For [#for]

\`\`\`bash
for 变量 in 值1 值2 值3 …… 值n
    do
        程序
    done

$(seq 1 50)  # 1 2 ... 50
{1..50}     # 1 2 ... 50
{0..10..2}  # 0 2 4 6 8 10

for (( 初始值;循环控制条件;变量变化 )); do
    程序
done
\`\`\`

### While and Until [#while-and-until]

\`\`\`bash
while [[ 条件判断式 ]]
    do
        程序
    done

until [[ 条件判断式 ]]
    do
        程序
    done
\`\`\`

\`\`\`bash
(( expression1 ))
while (( expression2 )); do
    commands
    (( expression3 ))
done
\`\`\`

\`\`\`bash
#!/bin/bash
# while-menu: a menu driven system information program
DELAY=3 # Number of seconds to display results
while [[ $REPLY != 0 ]]; do
    clear
    cat <<- _EOF_
        Please Select:
        1. Display System Information
        2. Display Disk Space
        3. Display Home Space Utilization
        0. Quit
    _EOF_
    read -p "Enter selection [0-3] > "
    if [[ $REPLY =~ ^[0-3]$ ]]; then
        if [[ $REPLY == 1 ]]; then
            echo "Hostname: $HOSTNAME"
            uptime
            sleep $DELAY
        fi
        if [[ $REPLY == 2 ]]; then
            df -h
            sleep $DELAY
        fi
        if [[ $REPLY == 3 ]]; then
            if [[ $(id -u) -eq 0 ]]; then
                echo "Home Space Utilization (All Users)"
                du -sh /home/*
            else
                echo "Home Space Utilization ($USER)"
                du -sh $HOME
            fi
            sleep $DELAY
        fi
    else
        echo "Invalid entry."
        sleep $DELAY
    fi
done
echo "Program terminated."
\`\`\`

\`\`\`bash
#!/bin/bash
# while-read: read lines from a file
while read dist version release; do
    printf "Dist: %s\\tVersion: %s\\tReleased: %s\\n" \\
        $dist \\
        $version \\
        $release
done < dist.txt
\`\`\`

### Do While [#do-while]

\`\`\`bash
while : ; do
    actions
    [[ current_time <= $cutoff ]] || break
done
\`\`\`

## Array [#array]

- [Array Reference](http://billie66.github.io/TLCL/book/chap36.html)

## Function [#function]

- 函数局部变量 \`local 变量名\`.
- 函数参数 : \`$\`/\`+\`/\`#\`/\`?\`/\`@\`/\`n\`.
- 引用函数库文件: \`source sh 文件名\`/\`. sh 文件名\`, 可修改 \`~/.bashrc\` 文件.

## I/O [#io]

\`\`\`bash
#!/bin/bash
# read-validate: validate input
invalid_input () {
    echo "Invalid input '$REPLY'" >&2
    exit 1
}
read -p "Enter a single item > "
# input is empty (invalid)
[[ -z $REPLY ]] && invalid_input
# input is multiple items (invalid)
(( $(echo $REPLY | wc -w) > 1 )) && invalid_input
# is input a valid filename?
if [[ $REPLY =~ ^[-[:alnum:]\\._]+$ ]]; then
    echo "'$REPLY' is a valid filename."
    if [[ -e $REPLY ]]; then
        echo "And file '$REPLY' exists."
    else
        echo "However, file '$REPLY' does not exist."
    fi
    # is input a floating point number?
    if [[ $REPLY =~ ^-?[[:digit:]]*\\.[[:digit:]]+$ ]]; then
        echo "'$REPLY' is a floating point number."
    else
        echo "'$REPLY' is not a floating point number."
    fi
    # is input an integer?
    if [[ $REPLY =~ ^-?[[:digit:]]+$ ]]; then
        echo "'$REPLY' is an integer."
    else
        echo "'$REPLY' is not an integer."
    fi
else
    echo "The string '$REPLY' is not a valid filename."
fi
\`\`\`

\`\`\`bash
#!/bin/bash
# read-menu: a menu driven system information program
clear
echo "
Please Select:

    1. Display System Information
    2. Display Disk Space
    3. Display Home Space Utilization
    0. Quit
"
read -p "Enter selection [0-3] > "

if [[ $REPLY =~ ^[0-3]$ ]]; then
    if [[ $REPLY == 0 ]]; then
        echo "Program terminated."
        exit
    fi
    if [[ $REPLY == 1 ]]; then
        echo "Hostname: $HOSTNAME"
        uptime
        exit
    fi
    if [[ $REPLY == 2 ]]; then
        df -h
        exit
    fi
    if [[ $REPLY == 3 ]]; then
        if [[ $(id -u) -eq 0 ]]; then
            echo "Home Space Utilization (All Users)"
            du -sh /home/*
        else
            echo "Home Space Utilization ($USER)"
            du -sh $HOME
        fi
        exit
    fi
else
    echo "Invalid entry." >&2
    exit 1
fi
\`\`\`

\`\`\`bash
# interactive mode
if [[ -n $interactive ]]; then
    while true; do
        read -p "Enter name of output file: " filename
        if [[ -e $filename ]]; then
            read -p "'$filename' exists. Overwrite? [y/n/q] > "
            case $REPLY in
            Y|y)    break
                    ;;
            Q|q)    echo "Program terminated."
                    exit
                    ;;
            *)      continue
                    ;;
            esac
        elif [[ -z $filename ]]; then
            continue
        else
            break
        fi
    done
fi
\`\`\`

## Signal [#signal]

- \`man 7 signal\`: 传递信号给进程.
- \`CTRL + C\`: SIGINT.
- \`CTRL + Z\`: SIGSTP.
- \`kill/killall\`: SIGINT.
- \`trap SIG*\`/\`trap EXIT\`: 捕捉信号(后 + 忽略信号/默认处理信号/自定义处理信号).
- \`trap – SIG*\`/\`trap - EXIT\`: 移除信号.

## Debugging [#debugging]

\`-x\` option:

\`\`\`bash
#!/bin/bash -x
# trouble: script to demonstrate common errors
number=1
if [ $number = 1 ]; then
    echo "Number is equal to 1."
else
    echo "Number is not equal to 1."
fi
\`\`\`

\`\`\`bash
#!/bin/bash
# trouble: script to demonstrate common errors
number=1
echo "number=$number" # DEBUG
set -x # Turn on tracing
if [ $number = 1 ]; then
    echo "Number is equal to 1."
else
    echo "Number is not equal to 1."
fi
set +x # Turn off tracing
\`\`\`

## Interaction [#interaction]

### Root Validation [#root-validation]

\`\`\`bash
if (( $EUID != 0 )); then
    echo "Please run as root!"
    exit
fi
\`\`\`

\`\`\`bash
# run as root directly
sudo chown root <filename>
sudo chmod +s <filename>
\`\`\`

### Help Option [#help-option]

\`\`\`bash
#!/bin/sh
if [[ \${#@} -ne 0 ]] && [[ "\${@#"--help"}" = "" ]]; then
  printf -- '...help...\\n';
  exit 0;
fi;
\`\`\`

### Silent Option [#silent-option]

\`\`\`bash
#!/bin/sh
if [[ \${#@} -ne 0 ]] && [[ "\${@#"--silent"}" = "" ]]; then
  stty -echo;
fi;
# ...
# before point of intended output:
stty +echo && printf -- 'intended output\\n';
# silence it again till end of script
stty -echo;
# ...
stty +echo;
exit 0;
\`\`\`

### Command Validation [#command-validation]

\`\`\`bash
#!/bin/sh
_=$(command -v docker);
if [[ "$?" != "0" ]]; then
  printf -- 'You don\\'t seem to have Docker installed.\\n';
  printf -- 'Get it: https://www.docker.com/community-edition\\n';
  printf -- 'Exiting with code 127...\\n';
  exit 127;
fi;
\`\`\`

### Get Absolute Path [#get-absolute-path]

\`\`\`bash
#!/bin/sh
CUR_DIR="$(dirname $0);"
printf -- 'moving application to /opt/app.jar';
mv "\${CUR_DIR}/application.jar" /opt/app.jar;
\`\`\`

### Error Handle [#error-handle]

\`\`\`bash
#!/bin/sh
error_handle() {
  stty echo;
}

if [[ \${#@} -ne 0 ]] && [[ "\${@#"--silent"}" = "" ]]; then
  stty -echo;
  trap error_handle INT;
  trap error_handle TERM;
  trap error_handle KILL;
  trap error_handle EXIT;
fi;
# ...
\`\`\`

### Loading Progress [#loading-progress]

\`\`\`bash
#!/bin/sh
printf -- 'Performing asynchronous action..';
./trigger-action;
DONE=0;
while [ $DONE -eq 0 ]; do
  ./async-checker;
  if [ "$?" = "0" ]; then DONE=1; fi;
  printf -- '.';
  sleep 1;
done;
printf -- ' DONE!\\n';
\`\`\`

## Zsh [#zsh]

### \`Zinit\` [#zinit]

Blazing fast \`Zinit\` configuration [\`~/.zshrc\`](https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc):

- Turbo mode support.
- Lazy load modern CLI [tools](./toolchain.md).
- Lightweight [Oh My Zsh](https://github.com/ohmyzsh/ohmyzsh) integration with [\`zinit snippet\`](https://github.com/zdharma-continuum/zinit).

### Oh My Zsh [#oh-my-zsh]

\`\`\`bash
sudo apt install zsh
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
\`\`\`

\`\`\`bash
git clone https://github.com/Aloxaf/fzf-tab \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/fzf-tab
git clone https://github.com/zsh-users/zsh-completions \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-completions
git clone https://github.com/zsh-users/zsh-autosuggestions \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-autosuggestions
git clone https://github.com/zsh-users/zsh-syntax-highlighting \${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-syntax-highlighting
\`\`\`

\`\`\`bash
case $- in
  *i*) ;;
    *) return;;
esac

export ZSH="$HOME/.oh-my-zsh"
ZSH_THEME="dragon"
plugins=(git vi-mode last-working-dir fzf-tab zsh-autosuggestions zsh-syntax-highlighting)

fpath+=\${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-completions/src
autoload -U compinit && compinit

source $ZSH/oh-my-zsh.sh

bindkey "^O" autosuggest-accept
\`\`\`

### Starship [#starship]

Set up [Starship](https://github.com/starship/starship)
\`Matugen\` config [\`~/.config/matugen/config.toml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/matugen/config.toml)
and template [\`~/.config/matugen/templates/starship.toml\`](https://github.com/sabertaz/dotfiles/blob/main/dot_config/matugen/templates/starship.toml):

\`\`\`bash
starship preset gruvbox-rainbow -o ~/.config/starship.toml
echo 'eval "$(starship init zsh)"' >> ~/.zshrc
source ~/.zshrc
\`\`\`

### \`Powerlevel10k\` [#powerlevel10k]

[\`Powerlevel10k\`](https://github.com/romkatv/powerlevel10k) theme:

\`\`\`bash
git clone --depth=1 https://github.com/romkatv/powerlevel10k "\${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k"
sed -i 's/^ZSH_THEME=.*/ZSH_THEME="powerlevel10k\\/powerlevel10k"/' ~/.zshrc
\`\`\`

:::tip[Windows]

Install Zsh on [Windows](https://gist.github.com/fworks/af4c896c9de47d827d4caa6fd7154b6b):

\`\`\`bash
# 1. Download Zsh and extract into "C:\\Program Files\\Git":
curl -O https://mirror.msys2.org/msys/x86_64/zsh-5.9-3-x86_64.pkg.tar.zst

# 2. Open Git Bash and configure Zsh:
zsh

# 3. Install \`oh-my-zsh\`:
git clone https://github.com/ohmyzsh/ohmyzsh
bash ohmyzsh/tools/install.sh

# 4. Edit \`~/.bashrc\` launch Zsh:
if [ -t 1 ]; then
exec zsh
fi
\`\`\`

:::

### Key Bindings [#key-bindings]

\`\`\`bash
bindkey | bat
\`\`\`

#### Move [#move]

- \`Ctrl + A\`: begin line.
- \`Ctrl + E\`: end line.
- \`Ctrl + B\`: backward char.
- \`Ctrl + F\`: forward char.
- \`Alt + B\`: backward word.
- \`Alt + F\`: forward word.

#### Edit [#edit]

- \`Ctrl + H\`: backspace char.
- \`Ctrl + W\`: backspace word.
- \`Ctrl + D\`: delete char, kill pane.
- \`Alt + D\`: kill word.
- \`Ctrl + K\`: kill line.
- \`Ctrl + U\`: kill whole line.
- \`Ctrl + Y\`: yank.
- \`Ctrl + _\`: undo.

#### Search [#search]

- \`Ctrl + P\`: previous command.
- \`Ctrl + N\`: next command.
- \`Ctrl + R\`: search history.
- \`<C-T>\`: search file.
- \`<C-O>\`: autosuggestion accept.
- \`<C-G>\`/\`<C-XE>\`: edit command line.

## Best Practices [#best-practices]

- [Google Shell Style Guide](https://google.github.io/styleguide/shellguide.html)
- 指定默认解释器\`cat /etc/shells\`
- 设置\`bash strict mode\`
- 条件判断使用\`[[ ]]\`
- 使用变量时用双引号把变量包起来 \`cp -r "$src_dir" "$dest_dir"\`
- 使用\`$()\`获取表达式的值
- 使用\`\${arr[@]}\`进行列表循环

\`\`\`bash
#!/usr/bin/env bash

# 设置命令回显
set -x

# \`errexit\`
set -e
# \`nounset\`
set -u
# \`pipefail\`
set -o pipefail
\`\`\`
`:null}var a=e=>[{content:`Warnings`,id:`warnings`},{content:"`=` 左右无空格."},{content:"`()` `[]` 内部最好有空格."},{content:"数值运算用 `(())` 或 `$(())`."},{content:`文件重定向`,id:`文件重定向`},{content:"`> 文件设备名`: 覆盖标准输出重定向."},{content:"`>> 文件设备名`: 追加标准输出重定向."},{content:"`2>文件设备名`: 覆盖错误输出重定向."},{content:"`2>>文件设备名`: 追加错误输出重定向."},{content:"`>/>> 文件 2>&1 &>/&>>文件`: 覆盖/追加正确输出与错误输出同时重定向."},{content:"`< 文件设备名`/`<< 文件设备名`: 覆盖/追加标准输入重定向."},{content:`Here Document`,id:`here-document`},{content:`Variables`,id:`variables`},{content:"`=` : 左右两端不可有空格."},{content:"`' '`: 完全标准字符串."},{content:'`" "`: 格式化字符串.'},{content:"调用变量值：`$变量名`."},{content:"`set`/`unset`: 设置/取消变量."},{content:`Builtin`,id:`builtin`},{content:"`$*`/`$@`: `argv[1], ..., argv[n]`"},{content:"`$0/$1/../$n`: `argv[0], ..., argv[n]`"},{content:"`$#`: argc"},{content:"`$?`: exit code of last command"},{content:"每次 `shift` 命令执行的时候,\n变量 `$2` 的值会移动到变量 `$1` 中,\n变量 `$3` 的值会移动到变量 `$2` 中.\n变量 `$#` 的值也会相应的减 1."},{content:`Environment`,id:`environment`},{content:"`/etc/profile.d/*.sh`"},{content:"`/etc/profile`"},{content:"`/etc/bash.bashrc`"},{content:"`/etc/issue`: shell 登录信息"},{content:"`~/.bash_profile`"},{content:"`~/.bashrc`"},{content:"`~/.config/environment.d/`: 管理用户环境变量"},{content:"`PS1` 环境变量: shell 头行打印信息"},{content:"`PATH` 环境变量"},{content:`Expansions`,id:`expansions`},{content:"`$(())` or `$[]`: arithmetic expansion"},{content:"一般地, 将数值运算用 `(())` `[[]]` 或 `$(())` 括起, 可以确保变量不会被识别为 string"},{content:"`[[ xxx ]]`: condition"},{content:"`(( xxx ))`: arithmetic condition"},{content:`| operator     | function                |
| ------------ | ----------------------- |
| ! EXPRESSION | The EXPRESSION is false |`,table:`table-0`},{content:`| operator  | function                                  |
| --------- | ----------------------------------------- |
| -n STRING | The length of STRING is greater than zero |`,table:`table-0`},{content:`| operator  | function                                      |
| --------- | --------------------------------------------- |
| -z STRING | The length of STRING is zero (ie it is empty) |`,table:`table-0`},{content:`| operator           | function                    |
| ------------------ | --------------------------- |
| STRING1 == STRING2 | STRING1 is equal to STRING2 |`,table:`table-0`},{content:`| operator           | function                        |
| ------------------ | ------------------------------- |
| STRING1 != STRING2 | STRING1 is not equal to STRING2 |`,table:`table-0`},{content:`| operator          | function                    |
| ----------------- | --------------------------- |
| STRING1 > STRING2 | STRING1 sorts after STRING2 |`,table:`table-0`},{content:`| operator          | function                     |
| ----------------- | ---------------------------- |
| STRING1 < STRING2 | STRING1 sorts before STRING2 |`,table:`table-0`},{content:`| operator              | function                                  |
| --------------------- | ----------------------------------------- |
| INTEGER1 -eq INTEGER2 | INTEGER1 is numerically equal to INTEGER2 |`,table:`table-0`},{content:`| operator              | function                                      |
| --------------------- | --------------------------------------------- |
| INTEGER1 -gt INTEGER2 | INTEGER1 is numerically greater than INTEGER2 |`,table:`table-0`},{content:`| operator              | function                                   |
| --------------------- | ------------------------------------------ |
| INTEGER1 -lt INTEGER2 | INTEGER1 is numerically less than INTEGER2 |`,table:`table-0`},{content:`| operator | function                       |
| -------- | ------------------------------ |
| -d FILE  | FILE exists and is a directory |`,table:`table-0`},{content:`| operator | function    |
| -------- | ----------- |
| -e FILE  | FILE exists |`,table:`table-0`},{content:`| operator | function                                       |
| -------- | ---------------------------------------------- |
| -r FILE  | FILE exists and the read permission is granted |`,table:`table-0`},{content:`| operator | function                                       |
| -------- | ---------------------------------------------- |
| -s FILE  | FILE exists and it's size is greater than zero |`,table:`table-0`},{content:`| operator | function                                        |
| -------- | ----------------------------------------------- |
| -w FILE  | FILE exists and the write permission is granted |`,table:`table-0`},{content:`| operator | function                                          |
| -------- | ------------------------------------------------- |
| -x FILE  | FILE exists and the execute permission is granted |`,table:`table-0`},{content:`| operator    | function |
| ----------- | -------- |
| \`AND -a &&\` |          |`,table:`table-0`},{content:`| operator     | function |
| ------------ | -------- |
| \`OR -o \\|\\|\` |          |`,table:`table-0`},{content:`| operator  | function |
| --------- | -------- |
| \`NOT ! !\` |          |`,table:`table-0`},{content:`{}: group regexp`},{content:"`${}`: string expansion"},{content:"`${parameter:-word}`: 若 parameter 没有设置（例如，不存在）或者为空，展开结果是 word 的值。\n若 parameter 不为空，则展开结果是 parameter 的值"},{content:"`${parameter:+word}`: 若 parameter 没有设置或为空，展开结果为空。\n若 parameter 不为空， 展开结果是 word 的值会替换掉 parameter 的值"},{content:"`${parameter:=word}`: 若 parameter 没有设置或为空，展开结果是 word 的值。\n另外，word 的值会赋值给 parameter。\n若 parameter 不为空，展开结果是 parameter 的值"},{content:"`${parameter:?word}`: 若 parameter 没有设置或为空，这种展开导致脚本带有错误退出，\n并且 word 的内容会发送到标准错误。\n若 parameter 不为空， 展开结果是 parameter 的值"},{content:"`${!prefix*}` `${!prefix@}`: 这种展开会返回以 prefix 开头的已有变量名"},{content:"`${#parameter}`: 展开成由 parameter 所包含的字符串的长度"},{content:"`${parameter:offset}` `${parameter:offset:length}`: 提取一部分字符"},{content:"`${parameter,,}` 把 parameter 的值全部展开成小写字母"},{content:"`${parameter,}` 仅仅把 parameter 的第一个字符展开成小写字母"},{content:"`${parameter^^}` 把 parameter 的值全部转换成大写字母"},{content:"`${parameter^}` 仅仅把 parameter 的第一个字符转换成大写字母"},{content:"`${parameter#pattern}` `${parameter##pattern}`,\n`${parameter%pattern}` `${parameter%%pattern}`: 从 parameter 所包含的字符串中清除开头/末尾一部分文本"},{content:"`${parameter/pattern/string}`, `${parameter//pattern/string}`,\n`${parameter/#pattern/string}`, `${parameter/%pattern/string}`: replace"},{content:"`$()`: command result."},{content:'`""`: allow expansions string.'},{content:"`''`: disallow expansions string."},{content:`Flow Control`,id:`flow-control`},{content:`If`,id:`if`},{content:`Case`,id:`case`},{content:`| case pattern | function        |
| ------------ | --------------- |
| \`a)\`         | word equals "a" |`,table:`table-1`},{content:`| case pattern   | function                              |
| -------------- | ------------------------------------- |
| \`[[:alpha:]])\` | word is a single alphabetic character |`,table:`table-1`},{content:`| case pattern | function                              |
| ------------ | ------------------------------------- |
| \`???)\`       | word is exactly three characters long |`,table:`table-1`},{content:`| case pattern | function                             |
| ------------ | ------------------------------------ |
| \`*.txt)\`     | word ends with the characters “.txt” |`,table:`table-1`},{content:`| case pattern | function          |
| ------------ | ----------------- |
| \`*)\`         | any value of word |`,table:`table-1`},{content:`or case pattern`},{content:"fall through case pattern (`;;&`)"},{content:`For`,id:`for`},{content:`While and Until`,id:`while-and-until`},{content:`Do While`,id:`do-while`},{content:`Array`,id:`array`},{content:`Array Reference`},{content:`Function`,id:`function`},{content:"函数局部变量 `local 变量名`."},{content:"函数参数 : `$`/`+`/`#`/`?`/`@`/`n`."},{content:"引用函数库文件: `source sh 文件名`/`. sh 文件名`, 可修改 `~/.bashrc` 文件."},{content:`I/O`,id:`io`},{content:`Signal`,id:`signal`},{content:"`man 7 signal`: 传递信号给进程."},{content:"`CTRL + C`: SIGINT."},{content:"`CTRL + Z`: SIGSTP."},{content:"`kill/killall`: SIGINT."},{content:"`trap SIG*`/`trap EXIT`: 捕捉信号(后 + 忽略信号/默认处理信号/自定义处理信号)."},{content:"`trap – SIG*`/`trap - EXIT`: 移除信号."},{content:`Debugging`,id:`debugging`},{content:"`-x` option:"},{content:`Interaction`,id:`interaction`},{content:`Root Validation`,id:`root-validation`},{content:`Help Option`,id:`help-option`},{content:`Silent Option`,id:`silent-option`},{content:`Command Validation`,id:`command-validation`},{content:`Get Absolute Path`,id:`get-absolute-path`},{content:`Error Handle`,id:`error-handle`},{content:`Loading Progress`,id:`loading-progress`},{content:`Zsh`,id:`zsh`},{content:"`Zinit`",id:`zinit`},{content:"Blazing fast `Zinit` configuration `~/.zshrc`:"},{content:`Turbo mode support.`},{content:`Lazy load modern CLI tools.`},{content:"Lightweight Oh My Zsh integration with `zinit snippet`."},{content:`Oh My Zsh`,id:`oh-my-zsh`},{content:`Starship`,id:`starship`},{content:"Set up Starship\n`Matugen` config `~/.config/matugen/config.toml`\nand template `~/.config/matugen/templates/starship.toml`:"},{content:"`Powerlevel10k`",id:`powerlevel10k`},{content:"`Powerlevel10k` theme:"},{content:`Install Zsh on Windows:`},{content:`Key Bindings`,id:`key-bindings`},{content:`Move`,id:`move`},{content:"`Ctrl + A`: begin line."},{content:"`Ctrl + E`: end line."},{content:"`Ctrl + B`: backward char."},{content:"`Ctrl + F`: forward char."},{content:"`Alt + B`: backward word."},{content:"`Alt + F`: forward word."},{content:`Edit`,id:`edit`},{content:"`Ctrl + H`: backspace char."},{content:"`Ctrl + W`: backspace word."},{content:"`Ctrl + D`: delete char, kill pane."},{content:"`Alt + D`: kill word."},{content:"`Ctrl + K`: kill line."},{content:"`Ctrl + U`: kill whole line."},{content:"`Ctrl + Y`: yank."},{content:"`Ctrl + _`: undo."},{content:`Search`,id:`search`},{content:"`Ctrl + P`: previous command."},{content:"`Ctrl + N`: next command."},{content:"`Ctrl + R`: search history."},{content:"`<C-T>`: search file."},{content:"`<C-O>`: autosuggestion accept."},{content:"`<C-G>`/`<C-XE>`: edit command line."},{content:`Best Practices`,id:`best-practices`},{content:`Google Shell Style Guide`},{content:"指定默认解释器`cat /etc/shells`"},{content:"设置`bash strict mode`"},{content:"条件判断使用`[[ ]]`"},{content:'使用变量时用双引号把变量包起来 `cp -r "$src_dir" "$dest_dir"`'},{content:"使用`$()`获取表达式的值"},{content:"使用`${arr[@]}`进行列表循环"}],o=e=>[{depth:2,url:`#warnings`,title:n.jsx(n.Fragment,{children:`Warnings`})},{depth:2,url:`#文件重定向`,title:n.jsx(n.Fragment,{children:`文件重定向`})},{depth:3,url:`#here-document`,title:n.jsx(n.Fragment,{children:`Here Document`})},{depth:2,url:`#variables`,title:n.jsx(n.Fragment,{children:`Variables`})},{depth:3,url:`#builtin`,title:n.jsx(n.Fragment,{children:`Builtin`})},{depth:3,url:`#environment`,title:n.jsx(n.Fragment,{children:`Environment`})},{depth:2,url:`#expansions`,title:n.jsx(n.Fragment,{children:`Expansions`})},{depth:2,url:`#flow-control`,title:n.jsx(n.Fragment,{children:`Flow Control`})},{depth:3,url:`#if`,title:n.jsx(n.Fragment,{children:`If`})},{depth:3,url:`#case`,title:n.jsx(n.Fragment,{children:`Case`})},{depth:3,url:`#for`,title:n.jsx(n.Fragment,{children:`For`})},{depth:3,url:`#while-and-until`,title:n.jsx(n.Fragment,{children:`While and Until`})},{depth:3,url:`#do-while`,title:n.jsx(n.Fragment,{children:`Do While`})},{depth:2,url:`#array`,title:n.jsx(n.Fragment,{children:`Array`})},{depth:2,url:`#function`,title:n.jsx(n.Fragment,{children:`Function`})},{depth:2,url:`#io`,title:n.jsx(n.Fragment,{children:`I/O`})},{depth:2,url:`#signal`,title:n.jsx(n.Fragment,{children:`Signal`})},{depth:2,url:`#debugging`,title:n.jsx(n.Fragment,{children:`Debugging`})},{depth:2,url:`#interaction`,title:n.jsx(n.Fragment,{children:`Interaction`})},{depth:3,url:`#root-validation`,title:n.jsx(n.Fragment,{children:`Root Validation`})},{depth:3,url:`#help-option`,title:n.jsx(n.Fragment,{children:`Help Option`})},{depth:3,url:`#silent-option`,title:n.jsx(n.Fragment,{children:`Silent Option`})},{depth:3,url:`#command-validation`,title:n.jsx(n.Fragment,{children:`Command Validation`})},{depth:3,url:`#get-absolute-path`,title:n.jsx(n.Fragment,{children:`Get Absolute Path`})},{depth:3,url:`#error-handle`,title:n.jsx(n.Fragment,{children:`Error Handle`})},{depth:3,url:`#loading-progress`,title:n.jsx(n.Fragment,{children:`Loading Progress`})},{depth:2,url:`#zsh`,title:n.jsx(n.Fragment,{children:`Zsh`})},{depth:3,url:`#zinit`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`Zinit`})})},{depth:3,url:`#oh-my-zsh`,title:n.jsx(n.Fragment,{children:`Oh My Zsh`})},{depth:3,url:`#starship`,title:n.jsx(n.Fragment,{children:`Starship`})},{depth:3,url:`#powerlevel10k`,title:n.jsx(n.Fragment,{children:n.jsx(`code`,{children:`Powerlevel10k`})})},{depth:3,url:`#key-bindings`,title:n.jsx(n.Fragment,{children:`Key Bindings`})},{depth:4,url:`#move`,title:n.jsx(n.Fragment,{children:`Move`})},{depth:4,url:`#edit`,title:n.jsx(n.Fragment,{children:`Edit`})},{depth:4,url:`#search`,title:n.jsx(n.Fragment,{children:`Search`})},{depth:2,url:`#best-practices`,title:n.jsx(n.Fragment,{children:`Best Practices`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`warnings`,children:`Warnings`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`=`}),` 左右无空格.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`()`}),` `,n.jsx(t.code,{children:`[]`}),` 内部最好有空格.`]}),`
`,n.jsxs(t.li,{children:[`数值运算用 `,n.jsx(t.code,{children:`(())`}),` 或 `,n.jsx(t.code,{children:`$(())`}),`.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`文件重定向`,children:`文件重定向`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`> 文件设备名`}),`: 覆盖标准输出重定向.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`>> 文件设备名`}),`: 追加标准输出重定向.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`2>文件设备名`}),`: 覆盖错误输出重定向.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`2>>文件设备名`}),`: 追加错误输出重定向.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`>/>> 文件 2>&1 &>/&>>文件`}),`: 覆盖/追加正确输出与错误输出同时重定向.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`< 文件设备名`}),`/`,n.jsx(t.code,{children:`<< 文件设备名`}),`: 覆盖/追加标准输入重定向.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`here-document`,children:`Here Document`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">command </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">END</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">...</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">END</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">command </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt; </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">...</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">gnuplot </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-persist </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">set data style linespoints</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">show timestamp</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">set title &quot;$1&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">set xlabel &quot;time (seconds)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">set ylabel &quot;Segments (cwnd, ssthresh)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">plot &quot;$1&quot; using 1:7 title &quot;snd_cwnd&quot;, \\\\</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">     &quot;$1&quot; using 1:($8&gt;=2147483647 ? 0 : $8) title &quot;snd_ssthresh&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">EOF</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`variables`,children:`Variables`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`=`}),` : 左右两端不可有空格.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`' '`}),`: 完全标准字符串.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`" "`}),`: 格式化字符串.`]}),`
`,n.jsxs(t.li,{children:[`调用变量值：`,n.jsx(t.code,{children:`$变量名`}),`.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`set`}),`/`,n.jsx(t.code,{children:`unset`}),`: 设置/取消变量.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`builtin`,children:`Builtin`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$*`}),`/`,n.jsx(t.code,{children:`$@`}),`: `,n.jsx(t.code,{children:`argv[1], ..., argv[n]`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$0/$1/../$n`}),`: `,n.jsx(t.code,{children:`argv[0], ..., argv[n]`})]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$#`}),`: argc`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$?`}),`: exit code of last command`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$?</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ne </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;sorry, command execution failed!&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`每次 `,n.jsx(t.code,{children:`shift`}),` 命令执行的时候,
变量 `,n.jsx(t.code,{children:`$2`}),` 的值会移动到变量 `,n.jsx(t.code,{children:`$1`}),` 中,
变量 `,n.jsx(t.code,{children:`$3`}),` 的值会移动到变量 `,n.jsx(t.code,{children:`$2`}),` 中.
变量 `,n.jsx(t.code,{children:`$#`}),` 的值也会相应的减 1.`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># posit-param2: script to display all arguments</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$# -gt </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Argument </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$count</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> = </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$1</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    count</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">count </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    shift</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">usage </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$PROGNAME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">: usage: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$PROGNAME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"> [-f file | -i]&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    return</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># process command line options</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interactive</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n $1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$1 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    -f </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--file</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)            </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">shift</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">                            filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                            ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    -i </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--interactive</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)     </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">interactive</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                            ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    -h </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--help</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)            </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">usage</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                            exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                            ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)                      </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">usage </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                            exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                            ;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    esac</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    shift</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`environment`,children:`Environment`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`/etc/profile.d/*.sh`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`/etc/profile`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`/etc/bash.bashrc`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`/etc/issue`}),`: shell 登录信息`]}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`~/.bash_profile`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`~/.bashrc`})}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`~/.config/environment.d/`}),`: 管理用户环境变量`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PS1`}),` 环境变量: shell 头行打印信息`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`PATH`}),` 环境变量`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">PATH</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$HOME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/.local/bin:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$PATH</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">systemctl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">--user show-environment</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">env</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printenv</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`expansions`,children:`Expansions`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$(())`}),` or `,n.jsx(t.code,{children:`$[]`}),`: arithmetic expansion`]}),`
`]}),`
`,n.jsxs(t.p,{children:[`一般地, 将数值运算用 `,n.jsx(t.code,{children:`(())`}),` `,n.jsx(t.code,{children:`[[]]`}),` 或 `,n.jsx(t.code,{children:`$(())`}),` 括起, 可以确保变量不会被识别为 string`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">? </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">((</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;a &gt; b&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a -gt b </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;a &gt; b&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$a</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-gt </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$b</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;a &gt; b&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`[[ xxx ]]`}),`: condition`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`(( xxx ))`}),`: arithmetic condition`]}),`
`]}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`operator`}),n.jsx(t.th,{style:{textAlign:`left`},children:`function`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`! EXPRESSION`}),n.jsx(t.td,{style:{textAlign:`left`},children:`The EXPRESSION is false`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-n STRING`}),n.jsx(t.td,{style:{textAlign:`left`},children:`The length of STRING is greater than zero`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-z STRING`}),n.jsx(t.td,{style:{textAlign:`left`},children:`The length of STRING is zero (ie it is empty)`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 == STRING2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 is equal to STRING2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 != STRING2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 is not equal to STRING2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 > STRING2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 sorts after STRING2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 < STRING2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`STRING1 sorts before STRING2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 -eq INTEGER2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 is numerically equal to INTEGER2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 -gt INTEGER2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 is numerically greater than INTEGER2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 -lt INTEGER2`}),n.jsx(t.td,{style:{textAlign:`left`},children:`INTEGER1 is numerically less than INTEGER2`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-d FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists and is a directory`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-e FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-r FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists and the read permission is granted`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-s FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists and it's size is greater than zero`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-w FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists and the write permission is granted`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:`-x FILE`}),n.jsx(t.td,{style:{textAlign:`left`},children:`FILE exists and the execute permission is granted`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`AND -a &&`})}),n.jsx(t.td,{style:{textAlign:`left`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`OR -o ||`})}),n.jsx(t.td,{style:{textAlign:`left`}})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`NOT ! !`})}),n.jsx(t.td,{style:{textAlign:`left`}})]})]})]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`{}: group regexp`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">,</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">4</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">aA1b </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">aA2b aB3b aB4b</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${}"}),`: string expansion`,`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter:-word}"}),`: 若 parameter 没有设置（例如，不存在）或者为空，展开结果是 word 的值。
若 parameter 不为空，则展开结果是 parameter 的值`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter:+word}"}),`: 若 parameter 没有设置或为空，展开结果为空。
若 parameter 不为空， 展开结果是 word 的值会替换掉 parameter 的值`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter:=word}"}),`: 若 parameter 没有设置或为空，展开结果是 word 的值。
另外，word 的值会赋值给 parameter。
若 parameter 不为空，展开结果是 parameter 的值`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter:?word}"}),`: 若 parameter 没有设置或为空，这种展开导致脚本带有错误退出，
并且 word 的内容会发送到标准错误。
若 parameter 不为空， 展开结果是 parameter 的值`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${!prefix*}"}),` `,n.jsx(t.code,{children:"${!prefix@}"}),`: 这种展开会返回以 prefix 开头的已有变量名`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${#parameter}"}),`: 展开成由 parameter 所包含的字符串的长度`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter:offset}"}),` `,n.jsx(t.code,{children:"${parameter:offset:length}"}),`: 提取一部分字符`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter,,}"}),` 把 parameter 的值全部展开成小写字母`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter,}"}),` 仅仅把 parameter 的第一个字符展开成小写字母`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter^^}"}),` 把 parameter 的值全部转换成大写字母`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter^}"}),` 仅仅把 parameter 的第一个字符转换成大写字母`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter#pattern}"}),` `,n.jsx(t.code,{children:"${parameter##pattern}"}),`,
`,n.jsx(t.code,{children:"${parameter%pattern}"}),` `,n.jsx(t.code,{children:"${parameter%%pattern}"}),`: 从 parameter 所包含的字符串中清除开头/末尾一部分文本`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:"${parameter/pattern/string}"}),`, `,n.jsx(t.code,{children:"${parameter//pattern/string}"}),`,
`,n.jsx(t.code,{children:"${parameter/#pattern/string}"}),`, `,n.jsx(t.code,{children:"${parameter/%pattern/string}"}),`: replace`]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file.txt.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo#*.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">txt.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo##*.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zip</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">file.txt.zip</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo%.*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">file.txt</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo%%.*</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">file</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">JPG.JPG</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo/JPG/jpg</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jpg.JPG</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo//JPG/jpg</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jpg.jpg</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo/#JPG/jpg</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">jpg.JPG</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">foo/%JPG/jpg</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">JPG.jpg</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`$()`}),`: command result.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`""`}),`: allow expansions string.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`''`}),`: disallow expansions string.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`flow-control`,children:`Flow Control`}),`
`,n.jsx(t.h3,{id:`if`,children:`If`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">elif </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序2</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序n</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/usr/bin/bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">flag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$@</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$flag </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;-o&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  then</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    open</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">exclude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;--exclude-dir=node_modules --exclude-dir=build  --exclude-dir=.yarn --exclude-dir=.cache --exclude-dir=.next --exclude-dir=coverage --exclude-dir=public --exclude-dir=.git --exclude-dir=dist --exclude=package-lock.json --exclude=yarn.lock --exclude=CHANGELOG.md&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n $open </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r $1 $exclude </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">awk </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-F </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;{print $1}&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">xargs </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">code</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  grep </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-r $1 $exclude</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`case`,children:`Case`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$变量名 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    “值1”</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    “值2”</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">esac</span></span>`}})})}),`
`,n.jsxs(t.table,{children:[n.jsx(t.thead,{children:n.jsxs(t.tr,{children:[n.jsx(t.th,{style:{textAlign:`left`},children:`case pattern`}),n.jsx(t.th,{style:{textAlign:`left`},children:`function`})]})}),n.jsxs(t.tbody,{children:[n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`a)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`word equals "a"`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`[[:alpha:]])`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`word is a single alphabetic character`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`???)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`word is exactly three characters long`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`*.txt)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`word ends with the characters “.txt”`})]}),n.jsxs(t.tr,{children:[n.jsx(t.td,{style:{textAlign:`left`},children:n.jsx(t.code,{children:`*)`})}),n.jsx(t.td,{style:{textAlign:`left`},children:`any value of word`})]})]})]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># case-menu: a menu driven system information program</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clear</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Please Select:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">1. Display System Information</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">2. Display Disk Space</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">3. Display Home Space Utilization</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">0. Quit</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Enter selection [0-3] &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Program terminated.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ;;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    1</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hostname: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$HOSTNAME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        uptime</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ;;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">df </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-h</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ;;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-eq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (All Users)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh /home/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$USER</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh $HOME</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Invalid entry&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        ;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">esac</span></span>`}})})}),`
`,n.jsx(t.p,{children:`or case pattern`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># case-menu: a menu driven system information program</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clear</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Please Select:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">A. Display System Information</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">B. Display Disk Space</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">C. Display Home Space Utilization</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Q. Quit</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Enter selection [A, B, C or Q] &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">q</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Q</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Program terminated.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">     exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">a</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hostname: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$HOSTNAME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">     uptime</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">b</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">df </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-h</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">c</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">C</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-eq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">         echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (All Users)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">         du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh /home/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">         echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$USER</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">         du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh $HOME</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)   </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Invalid entry&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">     exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">     ;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">esac</span></span>`}})})}),`
`,n.jsxs(t.p,{children:[`fall through case pattern (`,n.jsx(t.code,{children:`;;&`}),`)`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># case4-2: test a character</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Type a character &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">upper</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is upper case.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">lower</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is lower case.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">alpha</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is alphabetic.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">digit</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a digit.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">graph</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a visible character.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">punct</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a punctuation symbol.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">space</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a whitespace character.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">xdigit</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]])   </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a hexadecimal digit.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;&amp;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">esac</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`for`,children:`For`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">变量 </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">值1 值2 值3 …… 值n</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">seq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 50</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 1 2 ... 50</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">..50</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}     </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 1 2 ... 50</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">{</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">..10..2</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}  </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 0 2 4 6 8 10</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">for </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">初始值</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">循环控制条件</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">变量变化 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`while-and-until`,children:`While and Until`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">until </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">条件判断式 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        程序</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">expression1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">expression2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    commands</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    (( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">expression3 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># while-menu: a menu driven system information program</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DELAY</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Number of seconds to display results</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    clear</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    cat </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;&lt;- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">_EOF_</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        Please Select:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        1. Display System Information</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        2. Display Disk Space</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        3. Display Home Space Utilization</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        0. Quit</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    _EOF_</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    read -p &quot;Enter selection [0-3] &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    if [[ $REPLY =~ ^[0-3]$ ]]; then</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        if [[ $REPLY == 1 ]]; then</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            echo &quot;Hostname: $HOSTNAME&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            uptime</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            sleep $DELAY</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        fi</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        if [[ $REPLY == 2 ]]; then</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            df -h</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            sleep $DELAY</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        fi</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        if [[ $REPLY == 3 ]]; then</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            if [[ $(id -u) -eq 0 ]]; then</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">                echo &quot;Home Space Utilization (All Users)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">                du -sh /home/*</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            else</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">                echo &quot;Home Space Utilization ($USER)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">                du -sh $HOME</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            fi</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">            sleep $DELAY</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        fi</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    else</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        echo &quot;Invalid entry.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">        sleep $DELAY</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    fi</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">done</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">echo &quot;Program terminated.&quot;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># while-read: read lines from a file</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dist version release</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    printf </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Dist: %s\\tVersion: %s\\tReleased: %s\\n&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        $dist </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        $version </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\\</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">        $release</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dist.txt</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`do-while`,children:`Do While`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    actions</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    [[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">current_time </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$cutoff </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|| </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">break</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`array`,children:`Array`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`http://billie66.github.io/TLCL/book/chap36.html`,children:`Array Reference`})}),`
`]}),`
`,n.jsx(t.h2,{id:`function`,children:`Function`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`函数局部变量 `,n.jsx(t.code,{children:`local 变量名`}),`.`]}),`
`,n.jsxs(t.li,{children:[`函数参数 : `,n.jsx(t.code,{children:`$`}),`/`,n.jsx(t.code,{children:`+`}),`/`,n.jsx(t.code,{children:`#`}),`/`,n.jsx(t.code,{children:`?`}),`/`,n.jsx(t.code,{children:`@`}),`/`,n.jsx(t.code,{children:`n`}),`.`]}),`
`,n.jsxs(t.li,{children:[`引用函数库文件: `,n.jsx(t.code,{children:`source sh 文件名`}),`/`,n.jsx(t.code,{children:`. sh 文件名`}),`, 可修改 `,n.jsx(t.code,{children:`~/.bashrc`}),` 文件.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`io`,children:`I/O`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># read-validate: validate input</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">invalid_input </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Invalid input &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Enter a single item &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># input is empty (invalid)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-z $REPLY </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">invalid_input</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># input is multiple items (invalid)</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">wc -w</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">invalid_input</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># is input a valid filename?</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=~ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">alnum</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a valid filename.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e $REPLY </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;And file &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; exists.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;However, file &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; does not exist.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # is input a floating point number?</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=~ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^-?</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">digit</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">digit</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is a floating point number.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is not a floating point number.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">    # is input an integer?</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=~ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^-?</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">digit</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is an integer.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is not an integer.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;The string &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; is not a valid filename.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># read-menu: a menu driven system information program</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">clear</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Please Select:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    1. Display System Information</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    2. Display Disk Space</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    3. Display Home Space Utilization</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">    0. Quit</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Enter selection [0-3] &gt; &quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=~ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">^</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Program terminated.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Hostname: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$HOSTNAME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        uptime</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        df </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-h</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">== </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">3 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">id </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-eq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (All Users)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh /home/</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Home Space Utilization (</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$USER</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">)&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            du </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-sh $HOME</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        fi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Invalid entry.&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&amp;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">2</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># interactive mode</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-n $interactive </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    while </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">true</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">        read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Enter name of output file: &quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e $filename </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">            read </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-p </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$filename</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; exists. Overwrite? [y/n/q] &gt; &quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$REPLY </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            Y</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">y</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)    </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">break</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                    ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            Q</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">|</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">q</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)    </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Program terminated.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">                    exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                    ;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">            *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)      </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">continue</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">                    ;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            esac</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        elif </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-z $filename </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            continue</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        else</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">            break</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">        fi</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    done</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`signal`,children:`Signal`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`man 7 signal`}),`: 传递信号给进程.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`CTRL + C`}),`: SIGINT.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`CTRL + Z`}),`: SIGSTP.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`kill/killall`}),`: SIGINT.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`trap SIG*`}),`/`,n.jsx(t.code,{children:`trap EXIT`}),`: 捕捉信号(后 + 忽略信号/默认处理信号/自定义处理信号).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`trap – SIG*`}),`/`,n.jsx(t.code,{children:`trap - EXIT`}),`: 移除信号.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`debugging`,children:`Debugging`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`-x`}),` option:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash -x</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># trouble: script to demonstrate common errors</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Number is equal to 1.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Number is not equal to 1.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/bash</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># trouble: script to demonstrate common errors</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">number</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;number=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># DEBUG</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-x </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Turn on tracing</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$number </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Number is equal to 1.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">else</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Number is not equal to 1.&quot;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">x </span><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># Turn off tracing</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`interaction`,children:`Interaction`}),`
`,n.jsx(t.h3,{id:`root-validation`,children:`Root Validation`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(( </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$EUID </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Please run as root!&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    exit</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># run as root directly</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chown root </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">chmod </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">s </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&lt;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">filename</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`help-option`,children:`Help Option`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ne </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@#&quot;--help&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;...help...\\n&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`silent-option`,children:`Silent Option`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ne </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@#&quot;--silent&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ...</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># before point of intended output:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">echo </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;intended output\\n&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># silence it again till end of script</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ...</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exit </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`command-validation`,children:`Command Validation`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">_</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">command </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-v docker</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$?</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">!= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;You don\\&#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">t seem to have Docker installed.\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  printf -- &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Get it</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//www.docker.com/community-edition\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  printf -- &#x27;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Exiting with code </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">127</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">  exit 127;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">fi;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`get-absolute-path`,children:`Get Absolute Path`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CUR_DIR</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">dirname $0</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;moving application to /opt/app.jar&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">mv </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">CUR_DIR</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/application.jar&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/opt/app.jar</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`error-handle`,children:`Error Handle`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">error_handle</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() {</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">#@</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">} </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-ne </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">@#&quot;--silent&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  stty </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-echo</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  trap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error_handle INT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  trap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error_handle TERM</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  trap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error_handle KILL</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  trap </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">error_handle EXIT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># ...</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`loading-progress`,children:`Loading Progress`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/bin/sh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;Performing asynchronous action..&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">./trigger-action</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DONE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">while </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$DONE -eq </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">do</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  ./async-checker</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$?</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;0&quot; </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">DONE</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;.&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  sleep </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">done</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">printf </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-- </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27; DONE!\\n&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`zsh`,children:`Zsh`}),`
`,n.jsx(t.h3,{id:`zinit`,children:n.jsx(t.code,{children:`Zinit`})}),`
`,n.jsxs(t.p,{children:[`Blazing fast `,n.jsx(t.code,{children:`Zinit`}),` configuration `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_zshrc`,children:n.jsx(t.code,{children:`~/.zshrc`})}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Turbo mode support.`}),`
`,n.jsxs(t.li,{children:[`Lazy load modern CLI `,n.jsx(t.a,{href:`/programming/linux/toolchain`,children:`tools`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Lightweight `,n.jsx(t.a,{href:`https://github.com/ohmyzsh/ohmyzsh`,children:`Oh My Zsh`}),` integration with `,n.jsx(t.a,{href:`https://github.com/zdharma-continuum/zinit`,children:n.jsx(t.code,{children:`zinit snippet`})}),`.`]}),`
`]}),`
`,n.jsx(t.h3,{id:`oh-my-zsh`,children:`Oh My Zsh`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sudo </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">apt install zsh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sh </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-c </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">)</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:'<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/Aloxaf/fzf-tab </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-~/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/plugins/fzf-tab</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/zsh-users/zsh-completions </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-~/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/plugins/zsh-completions</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/zsh-users/zsh-autosuggestions </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-~/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/plugins/zsh-autosuggestions</span></span>\n<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/zsh-users/zsh-syntax-highlighting </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-~/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/plugins/zsh-syntax-highlighting</span></span>'}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">case </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$- </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">in</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  *</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">i</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">*</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    *</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">return</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">;;</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">esac</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">export </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$HOME</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/.oh-my-zsh&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_THEME</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;dragon&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">plugins</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">git vi-mode last-working-dir fzf-tab zsh-autosuggestions zsh-syntax-highlighting</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">fpath</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">+</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-~/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">/plugins/zsh-completions/src</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">autoload </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-U compinit </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&amp;&amp; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">compinit</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">source </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">$ZSH/oh-my-zsh.sh</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bindkey </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;^O&quot; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">autosuggest-accept</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`starship`,children:`Starship`}),`
`,n.jsxs(t.p,{children:[`Set up `,n.jsx(t.a,{href:`https://github.com/starship/starship`,children:`Starship`}),`
`,n.jsx(t.code,{children:`Matugen`}),` config `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/matugen/config.toml`,children:n.jsx(t.code,{children:`~/.config/matugen/config.toml`})}),`
and template `,n.jsx(t.a,{href:`https://github.com/sabertaz/dotfiles/blob/main/dot_config/matugen/templates/starship.toml`,children:n.jsx(t.code,{children:`~/.config/matugen/templates/starship.toml`})}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">starship </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">preset gruvbox-rainbow -o ~/.config/starship.toml</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">echo </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;eval &quot;$(starship init zsh)&quot;&#x27; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">&gt;&gt; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">source </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`powerlevel10k`,children:n.jsx(t.code,{children:`Powerlevel10k`})}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/romkatv/powerlevel10k`,children:n.jsx(t.code,{children:`Powerlevel10k`})}),` theme:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone --depth</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/romkatv/powerlevel10k </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">\${</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">/themes/powerlevel10k&quot;</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">sed </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-i </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;s/^ZSH_THEME=.*/ZSH_THEME=&quot;powerlevel10k\\/powerlevel10k&quot;/&#x27; </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">~/.zshrc</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Windows`}),n.jsxs(i,{children:[n.jsxs(t.p,{children:[`Install Zsh on `,n.jsx(t.a,{href:`https://gist.github.com/fworks/af4c896c9de47d827d4caa6fd7154b6b`,children:`Windows`}),`:`]}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 1. Download Zsh and extract into &quot;C:\\Program Files\\Git&quot;:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">curl </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-O https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//mirror.msys2.org/msys/x86_64/zsh-5.9-3-x86_64.pkg.tar.zst</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 2. Open Git Bash and configure Zsh:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">zsh</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 3. Install \`oh-my-zsh\`:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">git </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">clone https</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">:</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">//github.com/ohmyzsh/ohmyzsh</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bash </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ohmyzsh/tools/install.sh</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 4. Edit \`~/.bashrc\` launch Zsh:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">if </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[ </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-t </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">1 </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">; </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">then</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exec </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">zsh</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">fi</span></span>`}})})})]})]}),`
`,n.jsx(t.h3,{id:`key-bindings`,children:`Key Bindings`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bindkey </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bat</span></span>`}})})}),`
`,n.jsx(t.h4,{id:`move`,children:`Move`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + A`}),`: begin line.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + E`}),`: end line.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + B`}),`: backward char.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + F`}),`: forward char.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt + B`}),`: backward word.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt + F`}),`: forward word.`]}),`
`]}),`
`,n.jsx(t.h4,{id:`edit`,children:`Edit`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + H`}),`: backspace char.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + W`}),`: backspace word.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + D`}),`: delete char, kill pane.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Alt + D`}),`: kill word.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + K`}),`: kill line.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + U`}),`: kill whole line.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + Y`}),`: yank.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + _`}),`: undo.`]}),`
`]}),`
`,n.jsx(t.h4,{id:`search`,children:`Search`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + P`}),`: previous command.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + N`}),`: next command.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`Ctrl + R`}),`: search history.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-T>`}),`: search file.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-O>`}),`: autosuggestion accept.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.code,{children:`<C-G>`}),`/`,n.jsx(t.code,{children:`<C-XE>`}),`: edit command line.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.a,{href:`https://google.github.io/styleguide/shellguide.html`,children:`Google Shell Style Guide`})}),`
`,n.jsxs(t.li,{children:[`指定默认解释器`,n.jsx(t.code,{children:`cat /etc/shells`})]}),`
`,n.jsxs(t.li,{children:[`设置`,n.jsx(t.code,{children:`bash strict mode`})]}),`
`,n.jsxs(t.li,{children:[`条件判断使用`,n.jsx(t.code,{children:`[[ ]]`})]}),`
`,n.jsxs(t.li,{children:[`使用变量时用双引号把变量包起来 `,n.jsx(t.code,{children:`cp -r "$src_dir" "$dest_dir"`})]}),`
`,n.jsxs(t.li,{children:[`使用`,n.jsx(t.code,{children:`$()`}),`获取表达式的值`]}),`
`,n.jsxs(t.li,{children:[`使用`,n.jsx(t.code,{children:"${arr[@]}"}),`进行列表循环`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">#!/usr/bin/env bash</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># 设置命令回显</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-x</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># \`errexit\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-e</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># \`nounset\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-u</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d"># \`pipefail\`</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">set </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">-o pipefail</span></span>`}})})})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};