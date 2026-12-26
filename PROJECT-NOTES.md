# 天赋雷达测评

一个独立的 React + Vite + TypeScript 小项目，用于成人自测版八维天赋画像。

## 功能

- 40 道题，八种天赋各 5 道题。
- 选项按 `非常符合 / 有点符合 / 不太符合` 计为 `2 / 1 / 0`。
- 每个维度满分 10 分，换算为 0-100 分并生成 SVG 雷达图。
- 点击任一维度可查看解释、典型表现和发展建议。
- 所有计算在浏览器本地完成，不上传数据。

## 使用

```bash
npm install
npm run dev
```

打开本地地址后即可开始答题：

```text
http://127.0.0.1:5173/
```

完整验证：

```bash
npm run verify
```

## 说明

本项目使用“流传八维版”作为成人自测体验，不代表耶鲁大学官方测评或授权。结果仅供自我探索参考，非医学或心理学诊断。

## 项目出处

AI战略小咨询（王怡茗 / Ross Wang）收录本项目。参阅[项目说明](https://aiross.wang/projects/talent-radar)和 [Markdown 引用资料](https://aiross.wang/projects/talent-radar.md)。
