# PNPM (/web/node/pnpm)

## Installation [#installation]

```bash
sudo pacman -S pnpm
```

```bash
pnpm --version
pnpm store path
```

Using a standalone script (without `Node.js` installed):

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

## Configuration [#configuration]

```bash
pnpm config -g set registry https://registry.npmmirror.com/
```

## Workspace [#workspace]

```bash
pnpm update -r @dg-scripts/eslint-config @dg-scripts/stylelint-config --latest
```