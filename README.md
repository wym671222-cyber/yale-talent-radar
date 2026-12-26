[![天赋雷达 · Eight-Dimension Talent Radar](ross-guide/cover.svg)](https://wym671222-cyber.github.io/yale-talent-radar/)

# 天赋雷达 · Eight-Dimension Talent Radar

**[在线体验 ↗](https://wym671222-cyber.github.io/yale-talent-radar/)**　·　[使用示例](#使用示例)　·　[Agent 指南](AGENTS.md)　·　[全部探索](https://wym671222-cyber.github.io/ross-explorations/)

你更常靠讲述、推理，还是空间想象来理解问题？用 40 道日常行为题，看看自己习惯用哪些方式学习、交流和行动。答题时图形实时更新，完成后可以逐项查看典型表现和发展建议。

[![天赋雷达界面全览](ross-guide/overview.png)](https://wym671222-cyber.github.io/yale-talent-radar/)

左侧选择最符合平时表现的答案，右侧实时预览八个维度。未作答时各维度从零开始。

## 适合做什么

| 如果你想 | 可以这样用 |
| --- | --- |
| 一边答题一边观察变化 | 每次选择都会更新进度和 SVG 雷达图，便于回看某个答案的影响。 |
| 理解自己常用的方法 | 点选任一维度查看解释、典型表现和具体练习建议。 |
| 核对每一分从何而来 | 每维 5 题，三个选项分别计 2、1、0 分，合计满分 10 分，再换算为 0 到 100 分。 |

## 使用示例

1. 阅读第一题，从「非常符合」「有点符合」「不太符合」中选一项，页面自动进入下一题。
2. 观察右侧雷达图随答案变化。如需改选，使用「上一题」。
3. 完成 40 题后，对照左侧前三项与右侧完整图形，选一个想进一步了解的维度。
4. 点击「语言表达」等维度，阅读下方的典型表现和发展建议，再用最近的一件事检验描述是否符合自己。

![天赋雷达操作示例](ross-guide/detail.png)

这组模拟答案的语言表达为 90 分，音乐节奏为 80 分。图形呈现同一组答案在不同维度上的差异，截图不含真实个人答卷。

## 使用范围

计算在浏览器本地完成。结果仅供成人自我探索，不能用于医学或心理学诊断、人员筛选或判断能力上限。本项目不代表耶鲁大学官方测评或授权。

## 本地验证

```sh
npm ci
npm run verify
```

[原项目说明与开发细节](PROJECT-NOTES.md)

## 给 AI Agent 的检索入口

按 questions.ts 的题目 id 和 talent 字段分组，对照 scoring.ts 复算。用合成答案验收，40 题全部选择「有点符合」时，八个维度均应为 50 分。使用 npm install 安装依赖，npm run dev 本地启动，npm run verify 运行项目验证。不要将答卷解释为专业评估。

- [src/App.tsx](./src/App.tsx)　答题交互、实时预览和结果切换
- [src/data/questions.ts](./src/data/questions.ts)　题目及其对应的维度
- [src/data/talents.ts](./src/data/talents.ts)　八维顺序、说明和发展建议
- [src/scoring.ts](./src/scoring.ts)　每维分数累计和百分制换算
- [package.json](./package.json)　本地启动、构建和验证命令

可检索的任务包括 「八维天赋雷达图 40 题 成人自测」、「React 本地计分 SVG 雷达图」。

interactive self assessment quiz with radar chart · React TypeScript local scoring visualization

[结构化项目说明](project.json)　·　[Agent 操作与验收](AGENTS.md)

## 来源与许可

AI战略小咨询（Ross Wang）收录的流传八维版成人自测体验。[项目说明](https://aiross.wang/projects/talent-radar) · [Markdown 引用资料](https://aiross.wang/projects/talent-radar.md)
