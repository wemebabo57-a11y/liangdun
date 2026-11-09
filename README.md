# liangdun

量盾安全软件官网（https://liangdun.top），纯静态站，无构建步骤，直接部署 7 个 HTML 页面即可。

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页：产品介绍、下载入口、6.1 Pro / 6.2 / 6.4 更新公告 |
| `download.html` | 下载中心：安全中心 6.4、浏览器、手机版、历史版本，附 SHA-256 |
| `changelog.html` | 更新日志：版本演进时间线 |
| `about.html` | 关于量盾 |
| `join.html` | 加入我们 |
| `tools.html` | 量盾工具站 |
| `404.html` | 404 页 |

另有 `robots.txt` 与 `sitemap.xml`（SEO）。样式与图标依赖 Tailwind Play CDN 与 Lucide CDN；页面底部脚本对 Lucide 加载失败与旧浏览器做了容错，内容不会因此一直不可见。
