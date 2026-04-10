// NBTI 16 种人格类型定义（萤火突击定制版）
// 融入巴夫工厂、秋山、渔浦小镇、海蒂商店、宠物系统等游戏元素

const personalityTypes = {
  // ====== 第 1 象限：谨慎系 (T=L) ======

  "LHSC": {
    name: "避难所屯屯鼠",
    code: "LHSC",
    avatar: "shihuangzhe.png",
    desc: "你的仓库就是一座小型军火基地。从 6 级甲到绷带，从满改配件到白色子弹，能塞的全塞能藏的全藏。落地巴夫工厂第一件事永远是找角落架枪，听到任何风吹草动直接原地卧倒。队友喊你支援？抱歉信号不好，实际上你正在角落里安静地舔包。你的撤离成功率全服前列——毕竟你根本不跟人打。海蒂商店的宠物扩容箱你攒了一堆，就等哪天安全了再升级。",
    traits: { tactical: "老六伏地", resource: "囤积狂魔", social: "独行侠", risk: "极度保守" },
    tip: "偶尔站起来打一枪吧，鼠标垫都要磨穿了"
  },
  "LHSP": {
    name: "渔浦小镇奶妈",
    code: "LHSP",
    avatar: "shale.png",
    desc: "队伍里的快乐源泉兼全能保姆。你从来不争不抢，但每次队友倒地你都是第一个冲上去拉的。背包里永远装着多余的急救箱、额外的子弹、还有各种「万一用得上」的东西。虽然你经常因为装备太多跑得慢而被吐槽，但没有一个队伍舍得换掉你这个行走的百宝箱。你的宠物好感度永远满级，因为每次出战都带着它巡回物资。",
    traits: { tactical: "谨慎支援", resource: "囤积达人", social: "团队保姆", risk: "稳健保守" },
    tip: "下次也试试当主输出，别总在后面奶人了"
  },
  "LHSB": {
    name: "秋山跑刀仔",
    code: "LHSB",
    avatar: "paodaozai.png",
    desc: "跑刀届的天花板选手。一局不开一枪安全带出三把枪还能顺手摸走所有医疗箱，这种操作对你来说就是基操。队友在前面对枪你在后面默默捡垃圾，最后撤离时你带出来的物资是全队加起来最多的。你不是不能打，是没必要打——活着带出才是硬道理。你的新镑存款全服前三，因为从来不买装备全靠捡。",
    traits: { tactical: "潜伏苟分", resource: "搜刮专家", social: "独来独往", risk: "冒险投机" },
    tip: "有时候该出手时就出手，好东西是抢出来的"
  },
  "LHPB": {
    name: "战场补给 MOM",
    code: "LHPB",
    avatar: "shale.png",
    desc: "队伍中让人最有安全感的那个存在。你不太在意自己的 KDA，也不执着抢什么高级物资，心里只有一件事：我的队友有没有弹药？我的队友有没有药品？你就像一条沉默的补给线，稳定运转从不掉链子。全队公认的真理：跟着 MOM 走，永远不会缺子弹。你的镭钻都用来升级宠物了，因为巡回能力能帮队友找回丢失的装备。",
    traits: { tactical: "保守后援", resource: "物资管家", social: "团队支柱", risk: "适度冒险" },
    tip: "你也该享受一下正面交火的快感"
  },

  "LDSC": {
    name: "巴夫伏地魔",
    code: "LDSC",
    avatar: "fudimo.png",
    desc: "你是一台精密到令人发指的作战机器。背包严格控制在五件以内：主武器、副武器、两个弹匣、一组药，多一颗子弹都不带。你擅长从暗处观察，用最少的资源干掉最多的敌人。对方往往到死都不知道你就在他旁边蹲着——直到他倒下看到你的 ID。你的机匣配件永远是最高级的，因为这是成为老六的核心装备。",
    traits: { tactical: "精准伏击", resource: "极简主义", social: "绝对孤独", risk: "计算风险" },
    tip: "多带点药不会死的，真的"
  },
  "LDSP": {
    name: "萤火特遣精英",
    code: "LDSP",
    avatar: "yinghuochong.png",
    desc: "团队中的王牌特工，行动力拉满的那个人。你从不带多余的东西，但每次出击都能精准完成任务目标。话不多，但每次开口说的都是关键信息。队友们有个共识：如果连你都搞不定的事情，那这局基本没希望了。典型的「不说但都做到了」型选手。你的 4 倍镜红点瞄具切换速度全服最快，因为这是中近距离作战的标配。",
    traits: { tactical: "精确打击", resource: "轻装上阵", social: "团队尖刀", risk: "可控冒险" },
    tip: "你已经很强了，偶尔也带带萌新队友吧"
  },
  "LDSB": {
    name: "封锁区幽灵",
    code: "LDSB",
    avatar: "zhanchang-youling.png",
    desc: "战场上最让人捉摸不透的存在。你带着最轻的装备，打着最险的仗。别人觉得不可能的撤离路线你敢走，别人不敢碰的 BOSS 区你敢摸进去。十局里有八局可能白给，但剩下那两局的极限操作足够你吹上一整年。你是那种让对手完全猜不到下一步会干什么的人。你的宠物巡回等级最高，因为总能在封锁区找回丢失的物资。",
    traits: { tactical: "隐秘突袭", resource: "极限精简", social: "孤胆英雄", risk: "极限博弈" },
    tip: "稳一点……就一点点，胜率会翻倍的"
  },
  "LDPB": {
    name: "战术精算师",
    code: "LDPB",
    avatar: "zhanshu-jingsuanshi.png",
    desc: "团队里那个「我知道这很疯狂但信我没错」的人。你擅长用最少的资源打出最大的效果，每次都能在看似绝境的情况下找到最优解。队友一边佩服你的操作一边担心你的决策——但事实证明，你赢的次数确实比输的多得多。你的大脑就是一个实时运转的战术计算器。你的握把和枪托搭配永远是最佳组合，后坐力控制得滴水不漏。",
    traits: { tactical: "以少胜多", resource: "精明取舍", social: "团队奇兵", risk: "高风险高回报" },
    tip: "你的直觉很准，但偶尔听听理智的声音也不错"
  },

  // ====== 第 2 象限：突击系 (T=R) ======

  "RHSC": {
    name: "工厂拾荒王",
    code: "RHSC",
    avatar: "menggong-zhiwang.png",
    desc: "你是战场上的永动机，哪里打得最热闹你就在哪里冒头。尸体还没凉透你就已经弯腰开始搜刮了，背包永远塞得满满当当连敌人掉的手雷都不放过。虽然你经常因为太贪而被补掉，但你整局累计带出的物资量稳居全服前三。你管这不叫贪，叫效率至上。你的仓库里堆满了从各种舔包中收集的配件，总有一天能用上。",
    traits: { tactical: "莽撞冲锋", resource: "贪婪收集", social: "独狼拾荒", risk: "表面保守实则送死" },
    tip: "舔包之前先看看周围好吗……"
  },
  "RHSP": {
    name: "前线 DAD",
    code: "RHSP",
    avatar: "qianxian-dad.png",
    desc: "队伍里永远冲在最前面的那个人，同时也是照顾队友最周到的那个老父亲。一边刚枪对线一边给队友扔药丢弹匣是你的标准操作。你背包里什么都有——因为什么都捡。队友依赖你，敌人怕你，你就是团队的定海神针兼全自动移动补给站。你的急救包和骨折夹板永远备足，因为你知道队友什么时候会倒下。",
    traits: { tactical: "勇猛突击", resource: "全能收集", social: "团队守护", risk: "理性冒险" },
    tip: "自己也要留点药啊，别全给别人了"
  },
  "RHSB": {
    name: "秋山掠夺者",
    code: "RHSB",
    avatar: "alpha-lueduozhe.png",
    desc: "你的字典里根本没有「撤退」这两个字。看到人就冲，看到空投就追，看到物资就捡，根本不管对面有多少人也不管自己还剩多少血。主打一个「我命由我不由天」。最离谱的是你还真经常活着出来，而且每次都带着满满一包战利品。队友说你是疯子，你觉得这是夸奖。你的赏金币收入全服最高，因为击杀数永远领先。",
    traits: { tactical: "无脑冲锋", resource: "暴力搜集", social: "独行疯子", risk: "生死看淡" },
    tip: "兄弟，活着才有后续啊……"
  },
  "RHPB": {
    name: "特遣指挥官",
    code: "RHPB",
    avatar: "zhihuiguan.png",
    desc: "天生的领袖气质，永远的先锋姿态。你带头冲锋、带头收集、带头分配物资，一切尽在掌控之中。队友跟着你打有安全感，敌人见到你就头疼。你可能不是单挑最强的那一位，但你绝对是最能带领团队走向胜利的那个人。「跟我上」是你说过最多的一句话。你的镭钻储备充足，因为总能带领团队完成高难度任务。",
    traits: { tactical: "指挥冲锋", resource: "统筹分配", social: "团队核心", risk: "果敢决断" },
    tip: "相信队友的能力，不用什么都自己扛"
  },
  "RDSC": {
    name: "白给跑刀人",
    code: "RDSC",
    avatar: "baigeizhe.png",
    desc: "你出门的标准配置是一把满改枪和一个必胜的决心。背包只放最值钱的货色，其他一律不要。你的战术方针是极速速通——进图、搜高价值目标、撤出，全程不超过十分钟。美中不足的是大约六成的概率你在第八分钟就被打包送回了出发点的复活区。但你不在乎，因为下一把还是这么玩。你的红点瞄具开镜速度最快，因为这是速战速决的关键。",
    traits: { tactical: "极速突进", resource: "极致精简", social: "孤独跑刀", risk: "赌徒心态" },
    tip: "多带个急救包吧，求你了"
  },
  "RDSP": {
    name: "狙击杀手",
    code: "RDSP",
    avatar: "killer.png",
    desc: "团队里的外科手术刀。你只带必需品，但每一件都是精品配置。你能在混乱的战场环境中瞬间锁定敌方关键人物并完成快速收割。队友无条件信任你的判断，因为你比谁都清楚什么时候该冲什么时候该收手。三个词概括你的风格：简洁、高效、致命。你的狙击枪配件永远是最顶级的，因为这是你成为杀手锏的资本。",
    traits: { tactical: "精准强攻", resource: "精选配置", social: "团队杀手锏", risk: "计算后的疯狂" },
    tip: "你已经很全面了，保持就好"
  },
  "RDSB": {
    name: "亡命狂徒",
    code: "RDSB",
    avatar: "lueduozhe.png",
    desc: "你玩这个游戏就是为了追求生死一线的极致刺激感。最低血量开局、最高风险决策、最大化收益预期。别的玩家看到满编小队第一时间绕道走，你反手掏出一颗雷直接冲脸。白给了从来不慌不躁，因为下一把你还是照旧这么玩。朋友们都说你这是在玩命，你却说这才是游戏的正确打开方式。你的陨金都用来买最好的装备了，因为不冒险还有什么意思。",
    traits: { tactical: "自杀式突击", resource: "光脚不怕穿鞋", social: "孤胆狂人", risk: "没有底线" },
    tip: "……我没有什么建议了，你开心就好"
  },
  "RDPB": {
    name: "老六 666",
    code: "RDPB",
    avatar: "old-six.png",
    desc: "每当队伍陷入僵局陷入苦战的时候，所有人都在等着你发话。你总能用最少的资源打出超出预期的效果，在最危险的时刻制造出翻盘的转机。你不是传统意义上的模范队员——但你绝对是每一个团队在关键时刻最渴望拥有的那个人。局面越烂你越兴奋，因为你就是那个敢于并且能够打破一切的老六。你的机匣和握把搭配让后坐力近乎为零，这是你成为老六的核心资本。",
    traits: { tactical: "非常规突击", resource: "精明博弈", social: "破局核心", risk: "战略性冒险" },
    tip: "你的直觉救过很多次场，继续信它"
  }
};

// 计算人格类型（精简版：四维二值 → 16 种）
function calculateType(answers) {
  const dimensions = {
    T: { L: 0, R: 0, A: 0 },
    R: { H: 0, D: 0, B: 0 },
    S: { S: 0, P: 0, B: 0 },
    K: { C: 0, B: 0, A: 0 }
  };

  answers.forEach(answer => {
    const q = questions.find(q => q.id === answer.questionId);
    if (!q) return;
    const option = q.options.find(o => o.text === answer.selected);
    if (option) {
      dimensions[option.dimension][option.value]++;
    }
  });

  // 将三维映射为二维（去掉中间值）
  const tType = dimensions.T.L >= dimensions.T.R ? 'L' : 'R';
  const rType = dimensions.R.H >= dimensions.R.D ? 'H' : 'D';
  const sType = dimensions.S.S >= dimensions.S.P ? 'S' : 'P';
  const kType = dimensions.K.C >= dimensions.K.B ? 'C' : 'B';

  const typeCode = `${tType}${rType}${sType}${kType}`;

  // 计算各维度得分和匹配度
  const tTotal = dimensions.T.L + dimensions.T.R + dimensions.T.A || 1;
  const rTotal = dimensions.R.H + dimensions.R.D + dimensions.R.B || 1;
  const sTotal = dimensions.S.S + dimensions.S.P + dimensions.S.B || 1;
  const kTotal = dimensions.K.C + dimensions.K.B + dimensions.K.A || 1;

  const scores = {
    tactical: getTacticalLabel(tType),
    tacticalScore: Math.round((dimensions.T[tType] / tTotal) * 100),
    resource: getResourceLabel(rType),
    resourceScore: Math.round((dimensions.R[rType] / rTotal) * 100),
    social: getSocialLabel(sType),
    socialScore: Math.round((dimensions.S[sType] / sTotal) * 100),
    risk: getRiskLabel(kType),
    riskScore: Math.round((dimensions.K[kType] / kTotal) * 100)
  };

  // 匹配度：基于各维度主导程度
  const avgDominance = (
    dimensions.T[tType] / tTotal +
    dimensions.R[rType] / rTotal +
    dimensions.S[sType] / sTotal +
    dimensions.K[kType] / kTotal
  ) / 4;
  const matchPercent = Math.max(72, Math.min(99, Math.round(70 + avgDominance * 30)));

  const typeData = personalityTypes[typeCode];

  return {
    typeCode,
    name: typeData ? typeData.name : '未知战术家',
    avatar: typeData ? typeData.avatar : null,
    desc: typeData ? typeData.desc : '你是战场上的神秘存在，难以被定义。也许你就是下一个传奇。',
    traits: typeData ? typeData.traits : { tactical: '未知', resource: '未知', social: '未知', risk: '未知' },
    tip: typeData ? typeData.tip : '继续保持你的风格',
    matchPercent,
    scores
  };
}

// 辅助函数：维度标签
function getTacticalLabel(type) {
  return { 'L': '谨慎潜伏', 'R': '突击冲锋' }[type] || '灵活';
}
function getResourceLabel(type) {
  return { 'H': '囤积收集', 'D': '极简精明' }[type] || '平衡';
}
function getSocialLabel(type) {
  return { 'S': '独狼行事', 'P': '团队协作' }[type] || '中立';
}
function getRiskLabel(type) {
  return { 'C': '保守稳健', 'B': '冒险激进' }[type] || '中性';
}
