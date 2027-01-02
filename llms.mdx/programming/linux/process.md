# Process (/programming/linux/process)

## `uptime` [#uptime]

Average load information:

```bash
uptime
```

## `ps` [#ps]

Report a snapshot of current processes

```bash
ps aux
ps aux --sort=-%mem

ps -u <username> | grep -v PID | sort -k4 -n -r | head -n 10
ps -u <username> | grep -v PID | awk '{print $1}' | xargs kill -9
```

## `vmstat` [#vmstat]

Outputs a snapshot of system resource usage:

- CPU usage
- Context switch times
- Interrupt times (`/proc/interrupts`)
- Running and exclusive process status
- Memory usage
- Swap space
- Disk I/O usage

```bash
vmstat 1
```

## `mpstat` [#mpstat]

- CPU usage
- Software interrupt times (`/proc/interrupts`)

```bash
mpstat -P ALL 1
```

## `pidstat` [#pidstat]

Process and Thread:

- CPU usage
- Context switch times
- Interrupt times (`/proc/interrupts`)

```bash
pidstat 1
```

## `top` [#top]

`top`/`htop`:

- Display tasks
- Average load
- Process status
- CPU usage

`atop`:

- Memory usage
- Disk I/O usage
- Network usage

## `lscpu` [#lscpu]

Show `/proc/cpuinfo`.

## `jobs` [#jobs]

List active jobs.

## `bg` [#bg]

Place a job in the background.

## `fg` [#fg]

Place a job in the foreground.

## `kill` [#kill]

Send a signal to a process:

```bash
kill -9 <pid>
```

## `killall` [#killall]

Kill processes by name.

## `shutdown` [#shutdown]

Shut down or reboot the system:

```bash
shutdown now
```

## `pstree` [#pstree]

Outputs a process list arranged in a tree-like pattern.

## Load [#load]

Draws a graph showing system load over time:

```bash
xload
tload
```

## `screen` [#screen]

```bash
screen -S screenName
screen -ls
screen -r
```

- `Ctrl+d`: detach window
- `Ctrl+k`: kill window

## `iostat` [#iostat]

```bash
iostat -xz 1
iostat -xmhy 1 4
```

## `iotop` [#iotop]

```bash
iotop -o
```

## `free` [#free]

```bash
free -m
```