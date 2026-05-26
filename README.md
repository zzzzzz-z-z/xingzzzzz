# 星辰志 · 星座运势网站

一个基于纯静态 HTML/CSS/JS 的星座网站，无需后端，可直接部署到 GitHub Pages。

## 功能

- 🌌 **十二星座介绍**：性格、爱情、事业、健康、著名人物全解读
- 📅 **每日星座日报**：基于日期哈希算法生成，每天固定、可验证
- 🔬 **算法透明**：日报采用 LCG 伪随机算法，网页内附交互验证工具
- 📱 **响应式设计**：适配手机、平板、电脑

## 文件结构

```
xingz/
├── index.html      # 首页
├── zodiac.html     # 星座详情页
├── daily.html      # 每日日报页
├── style.css       # 全局样式（宇宙暗色主题）
├── app.js          # 核心逻辑（星座数据 + 日报算法 + 星空动效）
├── .nojekyll       # GitHub Pages 必须文件
└── README.md       # 本文件
```

## 日报算法说明

日报内容由**线性同余生成器（LCG）** 基于当日日期生成：

```
种子 = (YYYYMMDD 整数) × 13 + 星座编号(0~11)
Xₙ₊₁ = (1664525 × Xₙ + 1013904223) mod 2³²
```

参数来源：Press et al., *Numerical Recipes in C*, 3rd ed.

**同一天同一星座，任何人打开都看到相同内容**，可在浏览器控制台验证：

```js
APP.generateDailyFortune(0, new Date())  // 白羊座今日运势
```

## 本地预览

直接用浏览器打开 `index.html` 即可，无需任何构建工具。

```bash
# 可选：用 VSCode 的 Live Server 插件热重载预览
# 右键 index.html → Open with Live Server
```

## 部署到 GitHub Pages（完整流程）

### 第一步：在 GitHub 创建仓库

1. 打开 [github.com](https://github.com) → 右上角 `+` → `New repository`
2. Repository name 填写：`xingz`（或你喜欢的名字）
3. 选择 **Public**
4. **不要**勾选 Initialize with README（我们本地已有文件）
5. 点击 `Create repository`

### 第二步：本地初始化 Git 并推送

在 `E:\网站开发\xingz` 目录打开终端（PowerShell 或 VSCode 终端），执行：

```powershell
cd E:\网站开发\xingz

# 初始化 git
git init

# 添加所有文件
git add .

# 第一次提交
git commit -m "init: 星辰志星座网站"

# 连接到你的 GitHub 仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/xingz.git

# 推送
git branch -M main
git push -u origin main
```

### 第三步：开启 GitHub Pages

1. 打开你的仓库页面 → `Settings`（顶部标签）
2. 左侧菜单找到 `Pages`
3. Source 选择：`Deploy from a branch`
4. Branch 选择：`main`，文件夹选 `/ (root)`
5. 点击 `Save`
6. 等待约 1~3 分钟，页面会显示你的网址：`https://YOUR_USERNAME.github.io/xingz`

### 后续更新

```powershell
git add .
git commit -m "update: 描述你的修改"
git push
```

推送后 GitHub Pages 会自动重新部署，约 1 分钟生效。

## 技术栈

- 纯 HTML5 / CSS3 / Vanilla JS（无框架依赖）
- Canvas API（星空粒子动效）
- 线性同余生成器（LCG）伪随机算法
- CSS Grid / Flexbox 响应式布局
- Google Fonts（Noto Serif SC + Inter）

## 免责声明

运势内容仅供参考娱乐，由算法生成，不构成任何建议。
占星学作为文化传统有其价值，但主流科学不认可其预测能力。
