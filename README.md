# Yao Sun 个人网站（Astro）

网址：https://ya0-sun.github.io  · 框架：[Astro](https://astro.build) · 托管：GitHub Pages（免费）

## 目录：要改的东西都在这里

| 想改什么 | 改哪个文件 |
|---|---|
| 首页那句话（top line）、自我介绍、邮箱、链接、导航 | `src/site.config.ts` |
| 三条研究线的名字和简介 | `src/site.config.ts` 里的 `lines` |
| 项目页 | `src/content/projects/*.md`（一个项目一个文件） |
| 文章（论文讲解、观点） | `src/content/writing/*.md`，模板见 `_template.md` |
| 动态（Log，原来的 News） | `src/content/log/*.md`，模板见 `_template.md` |
| 论文列表 | `src/data/publications.json` |
| 学术服务、session、报告 | `src/data/activities.json` |
| 学生、课程、PhD committee | `src/data/mentoring.json` |
| About 页（简历、经费与奖项、专利） | `src/pages/about.astro` |
| 照片 | 放进 `src/assets/log/` 或 `src/assets/writing/`，在 md 里用 `photo:` 或 `cover:` 引用 |
| 颜色、字体 | `src/styles/global.css` 顶部 |

文件名以 `_` 开头的（模板）不会出现在网站上。

## 草稿（draft）

md 文件里写了 `draft: true` 的条目：
- 本地预览（`npm run dev`）能看到，带黄色 “Draft” 标记；
- **正式网站上不会出现**。确认无误后删掉这一行，再推送，才会上线。

## 每周五更新（约 45 分钟）

1. 把素材（照片 + 三条要点，中文也行）发给 Claude，让它写：网站 Log 条目（或文章）+ LinkedIn 帖子。
2. 把新的 md 文件放进 `src/content/log/`（照片放 `src/assets/log/`）。
3. 推送到 GitHub（网页上直接上传文件也可以），约 2 分钟后网站自动更新。
4. 发 LinkedIn，帖子末尾放网站链接；再把帖子链接填回 md 的 `linkedin:` 字段。

四周轮换：论文讲解 → 活动（带照片）→ 项目或学生 → 观点或阅读笔记。

## 第一次上线（只做一次）

现在的仓库 `ya0-sun/ya0-sun.github.io` 用的是 Jekyll。建议这样换：

1. 旧版本已备份：分支 `jekyll-old`、标签 `archive-jekyll-2026-12-20`（2026-12-20 做的）。
2. 把仓库里的旧文件删掉，换成这个文件夹里的全部内容（`node_modules` 和 `dist` 不用传）。
3. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
4. 推送到 `master` 分支。`.github/workflows/deploy.yml` 会自动构建并发布。


## 本地预览（可选）

需要 Node.js 22：

```bash
npm install
npm run dev        # 打开 http://localhost:4321
npm run build      # 生成 dist/
```

## 设计说明

- 视觉主题是一张测绘地图：首页的等高线是 `scripts/contours.py` 生成的地形（每第五条是加粗的计曲线），圆点标的是 Oberpfaffenhofen。
- 三条研究线用制图的三种符号区分：面（城市三维）、线（街景）、点（灾害事件）。网站里所有项目和论文都带这个符号。
- 斜体衬线字用于标注（日期、坐标、地名），沿用地图上水系注记用斜体的惯例。
- 字体 Newsreader + Public Sans，**从网站自己的服务器加载，不连 Google Fonts**（在德国，嵌入 Google Fonts 有 DSGVO 风险）。

## 2026-12-19 第二版新增

| 新东西 | 在哪 | 怎么改 |
|---|---|---|
| 首页地形（分层设色 + 等高线） | `scripts/contours.py` 生成 `src/components/terrain-*.txt` | 改随机种子或参数后运行 `python3 scripts/contours.py` |
| 研究线配色（建筑砖红、道路琥珀、水系蓝） | `src/styles/global.css` 的 `--brick`、`--amber`、`--water` | |
| 项目卡片上的地图小图 | `src/tiles.ts`，按项目 id 自动生成 | 想换一张就改项目文件名 |
| 世界地图（报告和组织过的城市） | `src/data/places.json` | 加一行：城市、经纬度、年份、做了什么；`label: true` 显示地名 |
| 报告的幻灯片 | PDF 放进 `public/slides/`，在 `src/data/activities.json` 对应报告里写 `"slides": "/slides/文件名.pdf"` | 报告下面会出现 “Slides (PDF)” 链接 |
| 项目草稿 | 项目 md 里也可以写 `draft: true` | 和动态一样，正式网站不显示 |

## 以后怎么更新（2026-12-20 起）

网站源码在 GitHub 仓库 `ya0-sun/ya0-sun.github.io` 的 `master` 分支。只要有新的提交推到 `master`，GitHub Actions 就会自动构建并发布，两分钟左右生效。

**方式一（推荐）：连接 GitHub，让 Claude 直接推。** 在 https://claude.ai/customize/connectors/integration-github 连接一次，只授权这个仓库。以后每周五说一句「更新网站」，Claude 改好、检查完就直接推送。

**方式二：不连接，用更新包。** Claude 把改动打成 `site-update.bundle` 放进「下载」文件夹，你在 PowerShell 里运行：

```powershell
cd $HOME\Downloads\ya0-site
git pull $HOME\Downloads\site-update.bundle master
git push https://github.com/ya0-sun/ya0-sun.github.io.git master
```

**方式三：自己在 GitHub 网页上改。** 适合加一条动态这种小改动：打开仓库里的 `src/content/log/`，点 Add file → Create new file，文件名写成 `2027-01-09-short-title.md`，内容照 `_template.md` 的格式填，最后点 Commit changes。注意：如果用了方式三，下次用方式二之前先告诉 Claude，以免两边对不上。
