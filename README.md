# 重生之我有一支 RM 队伍

一款像素风的 RM 战队经营游戏。选好队伍起点，把经费分给研发路线，在实验室处理突发事件，再带着这一年的技术积累去打比赛。赛季结束时可以把退役赛车收入车库，留给下一届队员。

## 3.0 赛季

七条路线按研发分逐步成形。在实验室给主力车做方案评审、决定要不要迭代二代，也可以提前封车，把余下工期留给操作手。赛场加入候场复检、四项自检和 BO3 局间战术。赛季结束后，车库、知识库、毕业校友和固定资产都能留给下一届。

## 手机上玩

下载 [手机离线版 RM-Team-V3.html](https://github.com/mqqqishere/rm-team-game/releases/latest/download/RM-Team-V3.html)，保存到手机后从下载目录用浏览器打开。游戏、字体和数据都在这一个文件里，断网也能玩。

继续游戏时，用同一浏览器打开同一份文件。要换设备，可以在首页的「存档管理」导出进度，再到新设备导入。

## 游戏截图

在实验室分配人手和经费。上半屏能看到各组在忙什么，下方的排期表记录每条研发路线的进度。

[![实验室里的队员、群聊和研发排期](docs/screenshots/lab.png)](docs/screenshots/lab.png)

| 区域赛检录时，用研发成果出牌过审 | 赛季结束后，查看喜报、比赛成绩和退役老车 |
| --- | --- |
| [![区域赛检录的审车进度和手牌](docs/screenshots/inspection.png)](docs/screenshots/inspection.png) | [![全国四强的赛季喜报与战车入库界面](docs/screenshots/season-report.png)](docs/screenshots/season-report.png) |

## 在电脑上运行

下载源码并解压，用浏览器打开根目录的 `index.html`。也可以把整个目录放到静态网页服务器上运行。

项目使用原生 HTML、CSS 和 JavaScript。开发工具使用 Node.js 20 或更新版本。

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行赛季机制回归测试 |
| `npm run build` | 把 `data/` 下的 JSON 同步到浏览器使用的 `js/data.js` |
| `npm run build:offline` | 将网页、脚本、数据和字体打包为 `dist/RM-Team-V3.html` |

游戏使用 Fusion Pixel Font，字体及其来源的许可见 [assets/fonts](assets/fonts/)。
