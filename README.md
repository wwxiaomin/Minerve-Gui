# Minerve Gui 个人主页

一个不依赖框架或第三方资源的静态作品集网站，可部署到 GitHub Pages。

## 本地预览

直接用浏览器打开 `index.html` 即可预览。

## 修改内容

- 个人介绍、最近动态、项目、文章、经历、教育、技能和联系方式：编辑 `index.html` 中对应的文字。
- 颜色、字号、间距、移动端样式：编辑 `styles.css`。
- 标签切换、地址栏 `?tab=` 状态、作品卡片展开：编辑 `script.js`。

未提供的个人资料都保留为「待填写」占位，没有加入虚构经历或联系方式。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `minerve-gui-portfolio`。
2. 将本目录中的 `index.html`、`styles.css`、`script.js` 和 `README.md` 上传到仓库根目录。
3. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择 `main` 分支和 `/(root)` 目录，保存后等待部署完成。
5. 在 Pages 设置里打开生成的网站地址。

GitHub Pages 在免费账户下要求仓库公开；发布的网站会公开访问。自定义域名可以在 Pages 设置中配置，之后再把域名 DNS 记录指向 GitHub Pages。绑定 `Minerve-Gui.cn` 前，请先确认该域名实名审核和备案/托管要求均已处理。
