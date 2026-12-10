# 李雪峰 · 个人学术主页

纯静态网页（HTML + CSS + 少量 JS），双击 `index.html` 就能本地预览，不需要安装任何环境。

## 文件结构
```
index.html            ← 所有内容都在这里改
assets/css/style.css  ← 样式（主色在文件开头 :root 中）
assets/js/main.js     ← 菜单、论文筛选、统计数字自动计数
assets/img/avatar.jpg ← 头像（同名替换即可）
files/                ← 以后可放 CV.pdf 等
.nojekyll             ← 告诉 GitHub Pages 不要用 Jekyll 处理
```

## 常见更新
- **加论文**：在 `index.html` 的「代表论文」里复制一个 `<li class="pub">` 放到最上面，改 `data-tags`（first / corr / top / ad / fake / graph）。顶部统计数字会自动更新。
- **加动态**：在「最新动态」的 `<ul class="news">` 最上面加一行。
- **加栏目**：顶部 `<nav>` 加一个链接，`<main>` 里加一个对应 id 的 `<section>`。
- 改完记得更新页脚的「最近更新」日期。

## 发布到 GitHub Pages
见对话说明，或：仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`，目录 `/ (root)`。
