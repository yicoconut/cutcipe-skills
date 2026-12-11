# 部署指南

这一版只在本地预览，还没有部署。下面是以后放到 Cloudflare Pages 时的步骤。构建命令是 `npm run build`，输出就是仓库根目录。本地请用 `npm run dev`，那个服务器支持 Range，变速和成片导出才能跳转样片。

## Cloudflare Pages 部署

Cutcipe 剪辑配方是完全静态的网站，可以直接部署到 Cloudflare Pages。

### 方法 1：通过 Cloudflare Dashboard

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** → **Create a project**
3. 连接你的 Git 仓库（GitHub/GitLab）
4. 配置构建设置：
   - **Build command**: `npm run build`
   - **Build output directory**: `/`
   - **Root directory**: `/`
5. 点击 **Save and Deploy**

### 方法 2：通过 Wrangler CLI

```bash
# 安装 Wrangler
npm install -g wrangler

# 登录
wrangler login

# 构建
npm run build

# 部署
wrangler pages deploy . --project-name=cutcipe-library
```

### 环境变量

无需配置环境变量，所有配置都在代码中。

## 其他静态托管平台

### GitHub Pages

1. 在仓库 Settings → Pages 中启用 GitHub Pages
2. 选择 `main` 分支和根目录 `/`
3. 保存后自动部署

或使用 GitHub Actions：

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

### Vercel

```bash
# 安装 Vercel CLI
npm install -g vercel

# 部署
vercel
```

### Netlify

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 部署
netlify deploy --prod
```

在 Netlify Dashboard 中配置：
- **Build command**: `npm run build`
- **Publish directory**: `/`

## 自定义域名

### Cloudflare Pages

1. 在 Cloudflare Pages 项目设置中选择 **Custom domains**
2. 添加你的域名
3. 按照指引配置 DNS 记录

### 其他平台

参考各平台的域名配置文档。

## 性能优化建议

1. **启用 Brotli 压缩**（Cloudflare 自动启用）
2. **配置 Cache Control**
   - HTML: `max-age=0, must-revalidate`
   - JS/CSS: `max-age=31536000, immutable`
   - Images: `max-age=31536000, immutable`

3. **使用 CDN**
   - 字体文件已使用 Google Fonts 和 jsDelivr CDN
   - Cloudflare 自动提供全球 CDN

## 监控和分析

推荐使用：
- **Cloudflare Analytics**（免费）
- **Google Analytics**
- **Plausible**（注重隐私）

## 故障排查

### 动画不显示

- 检查浏览器控制台是否有 JavaScript 错误
- 确认 `catalog.js` 已生成（运行 `npm run build`）
- 检查 `packs/*/pack.js` 文件是否存在

### 字体未加载

- 检查网络请求，确认字体 CDN 可访问
- 中国大陆用户可能需要更换字体源或使用本地字体

### 样式错误

- 清除浏览器缓存
- 检查 `site.css` 是否正确加载
- 确认 CSS 文件路径正确

## 更新站点

```bash
# 1. 修改内容
# 编辑 packs/*/meta.json 或 packs/*/pack.js

# 2. 重新构建
npm run build

# 3. 提交并推送
git add .
git commit -m "Update content"
git push

# 4. 自动部署
# Cloudflare Pages/GitHub Pages 会自动检测推送并重新部署
```

## 备份

建议定期备份：
- 源代码（Git 仓库）
- `screenshots/` 目录
- 自定义配置文件

## 许可证

MIT License - 可自由商用，需保留原始版权声明。
