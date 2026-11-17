# 静态官网（site/）

本仓库 `site/` 目录存放 Chenbont Studio 静态官网（Vite + Tailwind4 + daisyUI5），
通过 GitHub Actions 部署到 GitHub Pages（Source 选 `GitHub Actions`）。

## 本地开发

```bash
cd site
pnpm install --frozen-lockfile
pnpm dev        # 本地预览
pnpm build      # 产物在 site/dist
```

## 发布官网

1. 发新版时，把对应安装包复制到 `site/public/downloads/`（文件名不带空格）：

   ```bash
   cp "apps/desktop/release/Chenbont Studio-X.Y.Z-x86_64.AppImage" \
      "publish/site/public/downloads/Chenbont-Studio-X.Y.Z-x86_64.AppImage"
   cp "apps/desktop/release/Chenbont Studio-X.Y.Z-amd64.deb" \
      "publish/site/public/downloads/Chenbont-Studio-X.Y.Z-amd64.deb"
   ```

   注意：`site/public/downloads/*.deb` 与 `*.AppImage` 已在 `.gitignore` 中忽略，
   安装包本体通过 GitHub Releases 分发，不放进 git。

2. 修改 `site/src/main.ts` 顶部的 `APP_VERSION`（对应 `apps/desktop/package.json` 版本）
   与 `DOWNLOAD_FILES` 文件名，与安装包一致。

3. 提交并推送 `site/` 改动到 `main`。`.github/workflows/pages.yml` 会自动构建并部署到
   `https://chenbont.github.io/chenbont-studio/`。

## 下载链接说明

官网按钮链接由 `site/src/main.ts` 注入为 `/downloads/<file>`，构建时 `public/downloads/`
下的文件会原样复制到 `dist/`，因此下载链接指向本站静态文件。
若 Site 部署到子路径，需调整 `base` 与链接前缀（当前按域名根部署，无需改）。

## 首次启用 GitHub Pages

仓库 `Settings → Pages → Build and deployment → Source`，选择 `GitHub Actions`。
无需额外配置 token；部署使用内置的 `GITHUB_TOKEN`（工作流已有 pages/id-token 权限）。
