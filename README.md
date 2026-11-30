# vnccer.github.io

> **NO DUSTⅡ** — 个人极客知识库、安全研究笔记与导航门户，基于 [Hugo](https://gohugo.io/) + [hugo-book](https://github.com/alex-shpak/hugo-book) 构建，通过 GitHub Actions 自动部署至 GitHub Pages。

## 目录架构

遵循 **最小覆盖原则（Minimal Theme Overlay）**：所有基础主题模板与脚本均直接继承自 `themes/hugo-book` 子模块，根目录仅保留自定义样式、定制短代码与个人内容。

```text
.
├── .github/
│   ├── .copilot-commit-message-instructions.md
│   └── workflows/hugo.yml          # GitHub Pages 自动构建与部署流水线
├── archetypes/
│   └── default.md                  # 新文章默认 YAML Frontmatter 模板
├── assets/
│   ├── _custom.scss                # 极客暗黑霓虹主题变量与组件样式（覆盖主题）
│   └── search.js                   # 增强型 Fuse.js 搜索（支持中文 IME、输入与异步防竞态）
├── content/
│   ├── _index.md                   # 极简居中首页（Landing Page）
│   ├── showcases.md                # Projects 项目展示页
│   ├── navigation/                 # 独立导航门户（右上角悬浮菜单入口）
│   ├── docs/                       # 知识库文档（左侧菜单树）
│   │   ├── cybersecurity/          # 网安（DVWA / Vulnhub / Kali / xnwlaqbc）
│   │   ├── skills/                 # 工具配置与踩坑记录
│   │   └── project/                # 项目归档
│   └── posts/                      # 个人随笔与 Blog
├── data/
│   └── nav.yaml                    # 导航门户数据源（分类 -> 站点卡片列表）
├── i18n/
│   └── zh.yaml                     # 中文界面文案与 Fuse.js 搜索参数
├── layouts/
│   ├── _partials/docs/
│   │   ├── copyright.html          # 页脚版权与浅绿色呼吸灯
│   │   └── inject/
│   │       ├── head.html           # 按需加载 MathJax 数学公式渲染器
│   │       └── body.html           # 全站右上角悬浮「导航门户」极客蓝光下拉组件
│   └── _shortcodes/
│       └── nav.html                # 导航卡片渲染短代码（带缺图自动兜底）
├── static/
│   ├── ak47.png                    # 站点 Favicon
│   ├── flamez.png                  # 站点 Logo & 首页主图
│   └── nav/                        # 导航卡片图标资源
├── themes/
│   └── hugo-book/                  # 主题 Git Submodule（勿直接修改）
├── .gitignore                      # 忽略 public/、resources/、锁文件等构建产物
└── hugo.toml                       # 站点核心配置
```

## 本地开发与写作

**前置要求**：Hugo Extended `>= 0.158.0`（当前 CI 与本地同步版本：`0.170.1`）+ **Dart Sass**（Hugo `>= 0.170` 已移除旧 LibSass，改用 Dart Sass 编译 SCSS）

```powershell
# 克隆仓库（含主题子模块）
git clone --recurse-submodules https://github.com/vnccer/vnccer.github.io.git

# 本地实时预览（含草稿）
hugo server -D --disableFastRender

# 生产环境本地构建校验
hugo --gc --minify --cleanDestinationDir

# 新建一篇笔记（自动套用 archetypes/default.md）
hugo new docs/skills/my-note/index.md
```

## 常用写作规范

1. **Frontmatter 统一使用 YAML**（注意日期字段是 `date` 而非 `data`）：
   ```yaml
   ---
   title: "文章标题"
   date: 2026-11-30
   draft: false
   weight: 10
   ---
   ```
2. **提示框请使用 GitHub Alerts 语法**（勿再用已废弃的 `{{< hint >}}`）：
   ```markdown
   > [!NOTE]
   > 提示内容（支持 NOTE / TIP / IMPORTANT / WARNING / CAUTION）
   ```
3. **跨文档跳转请直接使用 Markdown 相对/根路径链接**（配合 `BookPortableLinks` 自动校验）：
   ```markdown
   [跳转到 Kali SQLmap 章节](/docs/cybersecurity/kali_linux基操/#sqlmap-basic)
   ```
4. **数学公式**：支持行内 `$E=mc^2$` 与块级 `$$...$$`，仅在包含公式的页面自动按需加载 MathJax。
5. **导航门户新增站点**：编辑 `data/nav.yaml` 并将图标放到 `static/nav/`；若无图标可留空 `img: ""`，卡片会自动生成极客风首字母徽标。
