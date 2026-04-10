// NBTI 测试题目 - 20 题（萤火突击定制版）
// 维度：T(战术：L 谨慎 / R 突击 / A 平衡)
//      R(资源：H 收集 / D 极简 / B 平衡)
//      S(社交：S 独狼 / P 组队 / B 平衡)
//      K(风险：C 保守 / B 冒险 / A 平衡)
// 每题 3 个选项，融入巴夫工厂、秋山、渔浦小镇等地图元素

const questions = [
  // ====== 战术维度 (T) - 5 题 ======
  {
    id: 1,
    text: "落地进图后，你第一件事做什么？",
    options: [
      { text: "找个掩体架枪观察，摸清周围动向再动", dimension: "T", value: "L" },
      { text: "直接冲最近的资源楼抢装备", dimension: "T", value: "R" },
      { text: "先捡基础装备防身，再根据情况推进", dimension: "T", value: "A" }
    ]
  },
  {
    id: 2,
    text: "在巴夫工厂听到附近有交火声，你的本能反应是？",
    options: [
      { text: "绕路避开，等他们打完再去舔包", dimension: "T", value: "L" },
      { text: "悄悄摸过去，看看能不能收残血", dimension: "T", value: "R" },
      { text: "找好退路再靠近，随时准备跑路或接战", dimension: "T", value: "A" }
    ]
  },
  {
    id: 3,
    text: "遭遇敌方小队，你倾向于？",
    options: [
      { text: "卡掩体防守反击，等对面露出破绽", dimension: "T", value: "L" },
      { text: "拉出去主动对枪，先手优势不能丢", dimension: "T", value: "R" },
      { text: "先确认人数位置，制定方案再动手", dimension: "T", value: "A" }
    ]
  },
  {
    id: 4,
    text: "打秋山 BOSS 房的时候，你的打法是？",
    options: [
      { text: "等队友拉仇恨，我绕后偷输出", dimension: "T", value: "L" },
      { text: "冲最前面当主坦，抢 BOSS 一血", dimension: "T", value: "R" },
      { text: "和队友同步推进，互相掩护拉扯", dimension: "T", value: "A" }
    ]
  },
  {
    id: 5,
    text: "用一句话形容你的战斗风格？",
    options: [
      { text: "老六伏地魔，不见兔子不撒鹰", dimension: "T", value: "L" },
      { text: "正面刚枪王，见面就是干", dimension: "T", value: "R" },
      { text: "战术灵活派，见招拆招", dimension: "T", value: "A" }
    ]
  },

  // ====== 资源维度 (R) - 5 题 ======
  {
    id: 6,
    text: "背包快满了，你会优先扔掉什么？",
    options: [
      { text: "什么都不想扔，能塞就塞，实在不行再忍痛割爱", dimension: "R", value: "H" },
      { text: "只留高价值物品和必需品，其余果断丢弃", dimension: "R", value: "D" },
      { text: "看当前需求，打 BOSS 留子弹，跑图留药", dimension: "R", value: "B" }
    ]
  },
  {
    id: 7,
    text: "看到空投信号，你的想法是？",
    options: [
      { text: "必须去！里面肯定有金装，拼了也要拿", dimension: "R", value: "H" },
      { text: "风险太大不划算，不如去搜普通房", dimension: "R", value: "D" },
      { text: "评估距离和敌人情况，安全就去", dimension: "R", value: "B" }
    ]
  },
  {
    id: 8,
    text: "撤离后你的仓库整理方式是？",
    options: [
      { text: "所有装备分类收藏，连白装都舍不得分解", dimension: "R", value: "H" },
      { text: "直接全卖换钱，只留最好的那几件", dimension: "R", value: "D" },
      { text: "常用装备留下，多余的卖掉变现", dimension: "R", value: "B" }
    ]
  },
  {
    id: 9,
    text: "舔包时你的习惯是？",
    options: [
      { text: "从上到下挨个看，绷带都要捡走", dimension: "R", value: "H" },
      { text: "快速扫一眼值钱货，拿了就走不墨迹", dimension: "R", value: "D" },
      { text: "按需索取，缺什么补什么", dimension: "R", value: "B" }
    ]
  },
  {
    id: 10,
    text: "你对游戏货币（陨金/镭钻/新镑）的态度是？",
    options: [
      { text: "能攒就攒，看着数字涨才有安全感", dimension: "R", value: "H" },
      { text: "该花就花，好装备买了才能赚更多", dimension: "R", value: "D" },
      { text: "合理规划，大额消费前会纠结一下", dimension: "R", value: "B" }
    ]
  },

  // ====== 社交维度 (S) - 5 题 ======
  {
    id: 11,
    text: "队友倒地在危险位置，你第一时间？",
    options: [
      { text: "不管多危险都得拉，不能丢下兄弟", dimension: "S", value: "P" },
      { text: "太危险就算了，保命要紧下次再来", dimension: "S", value: "S" },
      { text: "先压制敌人创造机会，再上去救人", dimension: "S", value: "B" }
    ]
  },
  {
    id: 12,
    text: "你更享受哪种游戏状态？",
    options: [
      { text: "固定队伍开黑，配合默契才好玩", dimension: "S", value: "P" },
      { text: "单排自由自在，没人拖累我节奏", dimension: "S", value: "S" },
      { text: "都能接受，看当天心情决定", dimension: "S", value: "B" }
    ]
  },
  {
    id: 13,
    text: "遇到强敌小队挡路，你的选择是？",
    options: [
      { text: "呼叫队友一起上，人多不怕打不过", dimension: "S", value: "P" },
      { text: "自己想办法绕过去或解决，不麻烦别人", dimension: "S", value: "S" },
      { text: "和队友商量后统一行动，不擅自行动", dimension: "S", value: "B" }
    ]
  },
  {
    id: 14,
    text: "团队里谁说了算？",
    options: [
      { text: "听指挥的，队长指哪我打哪", dimension: "S", value: "P" },
      { text: "我自己判断，按自己的理解来", dimension: "S", value: "S" },
      { text: "大家讨论后做决定，少数服从多数", dimension: "S", value: "B" }
    ]
  },
  {
    id: 15,
    text: "你心目中的理想队友是？",
    options: [
      { text: "能互相兜底，倒了第一时间来救的义气人", dimension: "S", value: "P" },
      { text: "各管各的不添乱，技术好就行", dimension: "S", value: "S" },
      { text: "有默契、懂配合，一个眼神就知道怎么打", dimension: "S", value: "B" }
    ]
  },

  // ====== 风险维度 (K) - 5 题 ======
  {
    id: 16,
    text: "撤离点发现有人在蹲守，你怎么办？",
    options: [
      { text: "换个撤离点或者等他们走了再撤", dimension: "K", value: "C" },
      { text: "正面强冲，谁拦我杀谁", dimension: "K", value: "B" },
      { text: "投掷物开路，制造混乱后趁机撤离", dimension: "K", value: "A" }
    ]
  },
  {
    id: 17,
    text: "满背包高价值物资但血量很低，你选择？",
    options: [
      { text: "立刻找撤离点走人，活着带出物资最重要", dimension: "K", value: "C" },
      { text: "继续搜刮，富贵险中求", dimension: "K", value: "B" },
      { text: "看地图情况，安全区继续搜，危险区赶紧撤", dimension: "K", value: "A" }
    ]
  },
  {
    id: 18,
    text: "你这局的核心目标是？",
    options: [
      { text: "安全撤离，带出物资就是赢", dimension: "K", value: "C" },
      { text: "多杀人多爽，撤离只是顺便的事", dimension: "K", value: "B" },
      { text: "享受过程，打得爽比什么都重要", dimension: "K", value: "A" }
    ]
  },
  {
    id: 19,
    text: "整局白给什么都没带出来，你心态？",
    options: [
      { text: "很难受，下次一定要稳一点", dimension: "K", value: "C" },
      { text: "没事，下一把干回来", dimension: "K", value: "B" },
      { text: "复盘分析哪里出了问题，下次改进", dimension: "K", value: "A" }
    ]
  },
  {
    id: 20,
    text: "最后总结一下，你在战场上是什么角色？",
    options: [
      { text: "稳健型选手，苟住才是硬道理", dimension: "K", value: "C" },
      { text: "狂战士型，不冒险还有什么意思", dimension: "K", value: "B" },
      { text: "全能适应型，什么局面都能应对", dimension: "K", value: "A" }
    ]
  }
];
