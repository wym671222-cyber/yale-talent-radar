import type { TalentId } from "./talents";

export type Question = {
  id: number;
  talent: TalentId;
  text: string;
};

export const QUESTIONS: Question[] = [
  { id: 1, talent: "language", text: "我常能把脑中的想法转换成别人容易理解的话。" },
  { id: 2, talent: "logic", text: "面对新问题时，我会先寻找规律和结构。" },
  { id: 3, talent: "spatial", text: "我能在脑中想象物体的位置、路线或布局变化。" },
  { id: 4, talent: "music", text: "我对旋律、节拍、语气或声音变化比较敏感。" },
  { id: 5, talent: "body", text: "学习新技能时，我更喜欢先动手试一试。" },
  { id: 6, talent: "social", text: "我能较快察觉一个人情绪或态度的变化。" },
  { id: 7, talent: "self", text: "我经常复盘自己的选择、状态和长期目标。" },
  { id: 8, talent: "nature", text: "我容易注意到环境、材料或自然事物中的细微差异。" },
  { id: 9, talent: "language", text: "阅读、写作、讲述或辩论会让我更快理清思路。" },
  { id: 10, talent: "logic", text: "我习惯用证据、步骤和条件来判断一件事是否合理。" },
  { id: 11, talent: "spatial", text: "看图、画草图或搭模型通常比长篇说明更适合我。" },
  { id: 12, talent: "music", text: "我能比较快记住有节奏感的内容，例如歌词、口诀或语音。" },
  { id: 13, talent: "body", text: "我对身体动作、手感、姿态或操作细节很有感觉。" },
  { id: 14, talent: "social", text: "在小组合作中，我常会自然地协调不同人的想法。" },
  { id: 15, talent: "self", text: "我能说清楚自己为什么喜欢或抗拒某些事情。" },
  { id: 16, talent: "nature", text: "我喜欢把事物按特征、类别、来源或变化规律整理起来。" },
  { id: 17, talent: "language", text: "当别人表达含糊时，我会想帮他找到更准确的说法。" },
  { id: 18, talent: "logic", text: "我喜欢拆解复杂任务，并找出最关键的变量。" },
  { id: 19, talent: "spatial", text: "我对版式、形状、比例、颜色位置是否协调比较敏感。" },
  { id: 20, talent: "music", text: "我能从语调或停顿中听出额外的信息。" },
  { id: 21, talent: "body", text: "只靠听讲我容易分心，但实际演练会让我迅速进入状态。" },
  { id: 22, talent: "social", text: "我会根据对方的性格、关系和场景调整沟通方式。" },
  { id: 23, talent: "self", text: "独处、写记录或安静思考能帮助我恢复清晰。" },
  { id: 24, talent: "nature", text: "我喜欢观察真实世界中的变化，比如季节、动植物或城市环境。" },
  { id: 25, talent: "language", text: "我比较容易记住精彩的句子、概念名词或故事结构。" },
  { id: 26, talent: "logic", text: "如果一个结论前后矛盾，我通常会很快注意到。" },
  { id: 27, talent: "spatial", text: "我能较快理解地图、平面图、流程图或视觉化资料。" },
  { id: 28, talent: "music", text: "音乐、声音或节奏会明显影响我的注意力和情绪。" },
  { id: 29, talent: "body", text: "我擅长通过模仿动作、反复练习或亲自操作掌握要领。" },
  { id: 30, talent: "social", text: "我常能发现团队中谁适合承担什么角色。" },
  { id: 31, talent: "self", text: "我会主动给自己设定边界、节奏或成长计划。" },
  { id: 32, talent: "nature", text: "我对食物、气味、质地、植物或空间氛围的差别比较敏锐。" },
  { id: 33, talent: "language", text: "我在需要解释、主持、写作或说服时通常能发挥得更好。" },
  { id: 34, talent: "logic", text: "我享受解谜、推演、策略规划或用模型解释现象。" },
  { id: 35, talent: "spatial", text: "我能想象一个方案被真实做出来后的样子。" },
  { id: 36, talent: "music", text: "重复、押韵、节奏或声音模式能帮助我组织记忆。" },
  { id: 37, talent: "body", text: "运动、表演、实验、手作或现场操作会激发我的专注。" },
  { id: 38, talent: "social", text: "我喜欢理解别人的动机，并寻找让合作更顺畅的方式。" },
  { id: 39, talent: "self", text: "我能从失败或压力中提炼出对自己有用的经验。" },
  { id: 40, talent: "nature", text: "我愿意长期观察一个对象，并记录它的细节变化。" },
];
