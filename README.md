# Ledgerlens 官网

Ledgerlens 1.1.3 的产品官网，纯静态站点：无需构建、无需 Node、无需后端。页面、样式、脚本、字体、图标和 APK 都在这个目录里，运行时不请求任何第三方字体、统计或广告服务。

## 本地预览

在这个目录打开终端：

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

然后打开 <http://127.0.0.1:8765/index.html>。

建议用本地 HTTP 服务预览，因为 `file://` 下部分浏览器会限制 manifest、剪贴板和下载文件名。部署时把**整个目录的内容**上传到静态主机的站点根目录即可，默认入口是 `index.html`。

## 页面与文件

| 路径 | 说明 |
| --- | --- |
| `index.html` | 官网首页：公告条、导航、首屏、1.1 新功能（语音、图片、账本助手）、六图界面导览、功能细节、隐私说明摘要、更新记录、下载区、页脚 |
| `privacy.html` | 完整隐私说明单页，含目录、可选联网功能数据流向表、消息通知与权限说明、备份建议与反馈入口 |
| `assets/css/styles.css` | 整站样式、响应式规则、深浅色区块、字体声明 |
| `assets/js/main.js` | 移动菜单、滚动显示动效、界面导览切换、SHA-256 一键复制、按需预加载截图 |
| `assets/fonts/` | 自托管的中文与等宽字体子集（WOFF2）及 OFL 许可文本 |
| `assets/images/` | 应用图标、九张界面截图（六张导览画面 + 三张 1.1 新功能画面，每张含两档 WebP）、`og-cover.png` 社媒封面 |
| `assets/downloads/Ledgerlens-1.1.3.apk` | 官网提供的 Android 安装包（与用户提供的 1.1.3 APK 及 GitHub v1.1.3 Release 资产一致） |
| `site.webmanifest`、`robots.txt` | 站点图标清单与搜索引擎抓取说明 |
| `LICENSE.txt` | 应用所声明的 AGPL-3.0-only 许可文本 |

## 内容口径

- **版本**：Ledgerlens `1.1.3`，`versionCode 41`（build 41）；页面发布日期口径为 2027 年 1 月 1 日。
- **应用 ID 与来源**：`com.ledgerlens.app`。它是基于 Sierror0908/Ledger 开发的独立安装包，现在由 [heyeqi516-web/Ledgerlens-App](https://github.com/heyeqi516-web/Ledgerlens-App) 仓库公开维护，遵循 AGPL-3.0-only。从 1.1.2 build 40 升级需先手动安装一次 1.1.3 APK，之后可在应用内「关于 → 检查更新」更新；更新前先导出 JSON 备份。
- **系统与架构**：Android 7.0+（minSdk 24）；APK 只带 `arm64-v8a` 原生库，1.1 起不再支持 `x86_64`。
- **安装包**：文件 `Ledgerlens-1.1.3.apk`，实际大小 `44,389,360` 字节，页面按 42.3 MB 展示。语音识别包按需在应用内下载，约 124 MiB，不计入 APK 大小。
- **SHA-256**：`76D634ADD12752692B1A6C2835A4ED6CBEA1BE35512AE07C1288790B88194684`（首页下载区可一键复制）。
- **1.1.3 更新口径**：应用内自动更新只匿名读取 Ledgerlens 的公开 GitHub Releases，不再需要登录或填写访问令牌；下载后核对文件大小、SHA-256、包名、版本与应用签名，再由 Android 系统确认安装。「设置 → 消息通知」集中管理到期提醒与支付通知，可设提前提醒、自动记账通知与合并方式、免打扰时间，支持测试通知、权限自检和安卓通知岛 / 超级岛效果；5 秒内重复通知可合并，免打扰期间保留到期前追加提醒。旧私有更新入口与蓝奏云镜像按钮已在 1.1.3 移除。
- **截图与数字**：六张导览截图与三张 1.1 新功能截图取自 Ledgerlens 的实际运行界面；画面中的账单金额、账户数字均为应用内示例账本/虚构数据。下载区的预算、钱包、终端卡片是示意界面，不是实际截图。
- **1.1 新功能口径**：语音/图片记账先生成可编辑草稿，确认后才入账；录音在运行内存中处理、不保存不上传；不保存原图，未勾选的条目不会入账；语音/图片默认本机识别，离线提供本机账本助手，在线助手可选并经确认后发送上下文。
- **首次联网选择**：首次打开可选择推荐设置（开启品牌图标、搜图、自动更新、法币报价）；在线助手与币价另选，全部可选且可在设置里更改。隐私页标注更新于 2027 年 1 月 1 日。若以后应用行为变化，请同步修改 `index.html` 与 `privacy.html`，不要只改单页。
- **未使用的营销元素**：没有虚构用户评价、评分、下载量、媒体背书或“已通过某种认证”等说法；没有自动播放的轮播。

## 线上部署

站点已发布到 GitHub Pages：<https://heyeqi516-web.github.io/ledgerlens-site/>（源码仓库 <https://github.com/heyeqi516-web/ledgerlens-site>）。`main` 分支根目录即发布目录，`.nojekyll` 让 GitHub 按静态文件原样提供；推送到 `main` 后会自动重新发布。站点没有购买自定义域名，公网地址是 GitHub Pages 提供的 HTTPS 子路径，所有站内资源和脚本都使用相对路径，因此子路径部署正常。

分享卡片、canonical 和 sitemap 已指向这个线上地址。如果以后绑定自定义域名，请同步替换 `index.html`、`privacy.html` 的 canonical / `og:url` / `og:image` / `twitter:image`，以及 `robots.txt` 和 `sitemap.xml` 中的域名，再在仓库 Settings → Pages 里配置 Custom domain 并强制 HTTPS。

上线后的检查与注意事项：

1. **域名与分享卡片**：当前没有正式域名，页面使用 GitHub Pages 的 HTTPS 地址及对应的绝对分享图地址。
2. **HTTPS 与主机设置**：启用 HTTPS；确认静态主机把 `.woff2` 当作字体、`.webp` 当作图片、`.apk` 当作下载流返回。无需重写规则，所有链接都是静态相对路径。
3. **下载验证**：部署后用 `curl`/浏览器确认 `assets/downloads/Ledgerlens-1.1.3.apk` 可下载且大小、SHA-256 一致。大型 APK 若走 CDN，请设置合理的对象缓存与分片下载支持，不要开启会改写文件的“优化”。
4. **统计与隐私口径**：页面页脚写明“本网站不使用统计、广告或第三方字体请求”。如果上线后加入统计或第三方嵌入，必须同步修改页脚和隐私说明。
5. **平台说明**：当前只有 Android APK，没有 iOS 版本、没有应用商店链接，因此页面没有放 iOS 或应用商店徽章。官网不存储用户账本数据；但正式对外运营前请确认网站主体信息（如 ICP/备案、运营者联系方式）与你的所在地区要求，必要时自行补充页脚。

## 更新版本时

- 替换 `assets/downloads/` 下的 APK，并计算新校验值：`Get-FileHash -Algorithm SHA256 -LiteralPath .\assets\downloads\你的文件.apk`。
- 在 `index.html` 中搜索旧版本号、大小和 SHA-256，更新：`<title>` 与 meta description、公告条、下载按钮、`#apk-sha`、下载票据规格、更新记录、页脚。`privacy.html` 中的适用版本、标题和正文也要一起核对。
- 在 `site.webmanifest` 中核对站点名称与主题色（没有版本字段）。
- 若新增了中文文案或新字符，重新生成字体子集，避免缺字回退到系统字体。在 `D:\Deepseek\ASK` 下执行：

  ```powershell
  $env:PYTHONPATH='D:\Deepseek\ASK\work\browser-deps'
  python 'D:\Deepseek\ASK\work\build_fonts.py'
  ```

  脚本会扫描 `index.html`、`privacy.html`、`main.js`、`styles.css`、`site.webmanifest`，从 `work\fonts-src` 重新子集化四份字体。新增 `@font-face` 或新字体时需同时更新 CSS 与许可文本。
- 社媒封面是 1200×630 PNG，位于 `assets/images/og-cover.png`；改版时请保持同一尺寸并重新检查文字是否被裁切。

## 字体许可

- Noto Serif SC / Noto Sans SC：SIL Open Font License 1.1，许可文本见 `assets/fonts/OFL-NotoCJK.txt`。
- DM Mono：SIL Open Font License 1.1，许可文本见 `assets/fonts/OFL-DMMono.txt`。

应用图标、界面截图与品牌标识来自你提供的 APK，网站仅用于介绍和展示该产品。应用源码的许可见根目录 `LICENSE.txt`（AGPL-3.0-only）；上游项目地址与发布记录已链接在首页页脚与下载区。

## 已完成的质量检查

使用真实 Chrome（Playwright）在 13 个首页宽度（1440 → 320，含 1020/960/901/900 等断点附近）与 8 个隐私页宽度下检查：共 21 个视图无横向滚动溢出；字体全部加载；滚动后九张应用截图与图标均加载成功，依次切换六个导览界面时对应截图均加载成功；导览可鼠标点击、方向键、Home/End 切换；复制按钮写入剪贴板的 SHA-256 与 APK 文件一致；下载得到的 APK 字节数与 SHA-256 均与本地原文件一致；首页与隐私页内部链接及锚点有效；移动菜单可打开、Escape 关闭并把焦点还给按钮；折叠的安装提示（6 条）与旧版本记录（4 条）可展开；隐私页手机宽度的数据表可读。验收结果保存在 `work/qa/v113/report-final.json`。
