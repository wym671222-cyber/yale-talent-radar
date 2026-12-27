# [![天赋雷达 · Eight-Dimension Talent Radar · 开始八维自测](ross-guide/cover.svg)](https://wym671222-cyber.github.io/yale-talent-radar/)

**[开始八维自测 ↗](https://wym671222-cyber.github.io/yale-talent-radar/)** · [个人主页](https://aiross.wang/projects/talent-radar) · [Agent 指南](AGENTS.md)

学一个新工具时，你会先讲给朋友听、在脑中画出步骤，还是直接上手试？这份成人自测把 40 道日常行为题画成一张会随答案变化的雷达图。答完后，挑一项最出乎意料的结果，用最近的一件小事验证它。

[![天赋雷达界面全览](ross-guide/overview.png)](https://wym671222-cyber.github.io/yale-talent-radar/)

第一题问你能否把想法讲得让别人听懂。回想最近一次给同事解释复杂问题的经历，再从左侧三个选项里挑一个最接近平时表现的答案。

## 改一次答案，看雷达图哪条轴会动

1. 先用第一题试算。选「有点符合」，自动进入第二题后，看图上方的「语言表达」变成 10 分。
2. 点「上一题」，改选「非常符合」。同一条轴伸到 20 分，其余七项保持原样。
3. 回去按真实情况作答，完成 40 题。把左侧前三项和右侧整张图放在一起看，找一找有没有并列分数。
4. 点一个想了解的维度，读「典型表现」和「发展建议」。回想一次符合描述的经历，再找一次例外。

[![天赋雷达 · 改一次答案，看雷达图哪条轴会动](ross-guide/detail.png)](https://wym671222-cyber.github.io/yale-talent-radar/)

这份模拟答卷中，语言表达 90 分，音乐节奏 80 分。再看右图，逻辑推理、人际沟通和自我认知都是 70 分，左侧第三名只显示了其中一项。

> 如果语言表达得分高，下次学新工具时，试着不看说明，给同事讲一遍操作流程。在哪一步讲不下去，就从哪一步补练。

## 还能怎样用

| 想解决的问题 | 可以从这里开始 |
| --- | --- |
| 边答边看变化 | 每次选完都能看到进度和对应维度的变化，答题中可以返回改选。 |
| 自己复算分数 | 每个维度有 5 题，三个选项分别计 2、1、0 分。把该维度原始总分乘以 10，就得到图上的分数。 |
| 试一种新的学习方法 | 从发展建议里挑一个小练习，下次学新东西时试一遍，记录哪一步比平时更顺手。 |

### 答了一半，有些维度还是零分，怎么理解？

尚未作答的题暂时按零分计算。等每个维度的 5 道题都答完，再比较各项的相对高低。

## 使用范围

计算在浏览器本地完成。结果仅供成人自我探索，不能用于医学或心理学诊断、人员筛选或判断能力上限。本项目不代表耶鲁大学官方测评或授权。

## 本地运行

安装 Git、Node.js 和 npm 后执行以下命令。打开 Vite 输出的本机地址。运行 `npm run verify` 可另行检查计分规则和构建。

```sh
git clone --depth 1 https://github.com/wym671222-cyber/yale-talent-radar.git
cd yale-talent-radar
npm ci && npm run dev
```

[原项目说明与开发细节](PROJECT-NOTES.md)

## 给 AI Agent 的检索入口

按 questions.ts 的题目 id 和 talent 字段分组，对照 scoring.ts 复算。用合成答案验收，40 题全部选择「有点符合」时，八个维度均应为 50 分。使用 npm install 安装依赖，npm run dev 本地启动，npm run verify 运行项目验证。不要将答卷解释为专业评估。

- [src/App.tsx](./src/App.tsx)　答题交互、实时预览和结果切换
- [src/data/questions.ts](./src/data/questions.ts)　题目及其对应的维度
- [src/data/talents.ts](./src/data/talents.ts)　八维顺序、说明和发展建议
- [src/scoring.ts](./src/scoring.ts)　每维分数累计和百分制换算
- [package.json](./package.json)　本地启动、构建和验证命令

可检索的任务包括「八维天赋雷达图 40 题 成人自测」、「React 本地计分 SVG 雷达图」。

interactive self assessment quiz with radar chart · React TypeScript local scoring visualization

[结构化项目说明](project.json)　·　[Agent 操作与验收](AGENTS.md)

## 来源与许可

AI战略小咨询（Ross Wang）收录的流传八维版成人自测体验。[项目说明](https://aiross.wang/projects/talent-radar) · [Markdown 引用资料](https://aiross.wang/projects/talent-radar.md)

**[打开「天赋雷达」↗](https://wym671222-cyber.github.io/yale-talent-radar/)**　·　[个人主页](https://aiross.wang/projects/talent-radar)　·　[全部探索](https://wym671222-cyber.github.io/ross-explorations/)
