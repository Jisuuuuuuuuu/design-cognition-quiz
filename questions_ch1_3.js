// 第 1–3 章全考点仿真题库（不定项选择题 + 填空题）
// 约定：
// - 不定项选择 answer 为 0-based 索引数组，包含 1–4 个正确选项，前端绝不提示正确选项数量
// - 填空题 blanks 为数组，每项含 canonical（标准答案）与 accept（宽容匹配列表）

window.QUESTIONS_PART1 = [
  // ==================== 第一章：设计认知理论与研究方法概述（不定项 6 题） ====================
  {
    id: 'MC01',
    type: 'multi',
    chapter: 1,
    section: '1.1-1.3',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '关于设计认知理论与“什么是好的产品设计”，下列说法符合课程观点的是：',
    options: [
      '唐·诺曼认为，当用户无法遵循产品运行规则而犯错时，通常是产品设计的问题而非用户的问题',
      '苏珊·温申克提出，设计师本质上是行为科学家',
      '设计心理学属于纯基础理论心理学，与工业设计和消费心理学没有交叉',
      '只要产品在美学外形上足够惊艳，即使交互规则需要用户死记硬背说明书，也属于伟大的设计'
    ],
    answer: [0, 1],
    explanation: 'A、B 均直接出自第 1 讲课件原话。C 错误：设计心理学是工业设计与消费心理学的交叉学科，属于应用心理学的一个分支（李彬彬，2001）。D 错误：好设计始于对用户认知思维的理解，应易于理解与操作，而非强迫背说明书。'
  },
  {
    id: 'MC02',
    type: 'multi',
    chapter: 1,
    section: '1.2',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某品牌扫地机器人的手机 App 界面中，工程师为了展示激光雷达的强悍算力，将实时清扫地图渲染得极为精细、逼真。结果用户在使用时，一旦看到机器人撞到桌腿或在原地绕圈，就会产生比普通产品更强烈的失望与愤怒。用“三种模型”理论分析，这一现象说明了：',
    options: [
      'App 中的实时地图、轨迹与进度属于“外部模型（设计的表达）”',
      '外部模型不仅在“展示状态”，同时也在教用户如何理解系统、塑造用户的心理期待',
      '工程师脑中的激光雷达算法与路径规划代码属于“心智模型”',
      '外部模型呈现得越精细逼真越好，绝不会让用户对产品能力产生过高期待或落差'
    ],
    answer: [0, 1],
    explanation: 'A、B 正确：这是第 1 讲经典的扫地机器人案例——外部模型承担着协同“系统模型”与“心智模型”的桥梁作用。C 错误：工程师脑中的真实工作原理与代码属于“系统模型”，而非“心智模型”。D 错误：地图画得过于精细，反而可能让用户误以为机器人具备极强且稳定的空间理解力，导致撞墙时产生强烈失望。'
  },
  {
    id: 'MC03',
    type: 'multi',
    chapter: 1,
    section: '1.2',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】一扇需要向外“推”才能打开的玻璃门，设计师却在门的内侧安装了一个粗大的竖向金属拉手，导致大量访客走到门前都会下意识用力往里“拉”。从设计认知循环的角度看，该设计失败的原因在于：',
    options: [
      '外部模型（拉手形态）传递的线索与真实系统模型（向外推的铰链结构）相冲突',
      '用户基于过往经验形成的“看见把手就拉”的心智模型被错误触发',
      '设计认知是静态模型，用户只要犯错一次就能彻底改变所有门的开门习惯',
      '产品未能通过清晰的外部表达帮助用户校准心智模型'
    ],
    answer: [0, 1, 3],
    explanation: 'A、B、D 正确：拉手作为外部模型诱发了用户“拉”的心智模型，与“推”的系统模型背道而驰。C 错误：课件明确指出，设计认知不是静态模型，而是一个“看见→推测→操作→反馈→修正理解”的持续循环。'
  },
  {
    id: 'MC04',
    type: 'multi',
    chapter: 1,
    section: '1.4',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '关于从“需要（Need）”到“需求（Demand）”的转化，下列说法正确的是：',
    options: [
      '用户头脑中总是先产生明确的购买“需求”，之后才慢慢形成潜伏的“需要”',
      '只要产品能够满足用户的心理需要，无论代价多高都会立刻转化为现实的购买“需求”',
      '当拥有该产品或服务所需付出的代价符合用户的心理期待时，“需要”才会转化为目标明确的“需求”',
      '设计创新只需要凭设计师个人审美直觉，无需洞悉用户的心理和认知加工机制'
    ],
    answer: [2],
    explanation: '只有 C 正确！A 说反了：先有潜伏的“需要”，在体验到合适产品且付出代价符合心理期待时，才转化为目标明确的“需求”。B 忽略了“付出代价符合心理期待”的前提。D 违背“比用户自己更了解用户、洞悉心理认知机制找到创新源泉”的课程观点。'
  },
  {
    id: 'MC05',
    type: 'multi',
    chapter: 1,
    section: '1.5',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '在开展科学的用户体验研究时，为什么不能仅仅依靠“让用户口头填写问卷或自己说出需求”？',
    options: [
      '人们对自身需求的口头表达往往是不完整的，存在自己也说不清的潜在需求',
      '用户对自身需求的口头陈述总是完全客观、准确且前后一致的',
      '人的需求一旦形成便永恒不变，不会随时间和具体情境变化',
      '因此往往需要将大样本定量研究与观察、访谈、实验、生理/脑神经测试等方法结合使用'
    ],
    answer: [0, 3],
    explanation: 'A、D 正确。B 错误：用户的自我陈述常带有偏差、错误甚至前后不一致。C 错误：人的需求会随时间和情境不断变化。'
  },
  {
    id: 'MC06',
    type: 'multi',
    chapter: 1,
    section: '1.5',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '课程中提到理解用户需要从四个基础维度出发，以下哪些属于这四个维度？',
    options: [
      '生理与环境基础（内在物质基础）',
      '认知过程（注意、感觉、知觉、记忆、思维模式）',
      '动机系统（需求、动机、价值体系、情绪）',
      '人格心理学（性格、能力、个体差异、群体）'
    ],
    answer: [0, 1, 2, 3],
    explanation: '全选！第 1 讲明确列出理解用户的四大基础维度：生理与环境基础、认知过程、动机系统、人格心理学。'
  },

  // ==================== 第二章：设计中的感觉与知觉（不定项 14 题） ====================
  {
    id: 'MC07',
    type: 'multi',
    chapter: 2,
    section: '2.1',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '关于“感觉（Sensation）”与“转换（Transduction）”，以下表述正确的是：',
    options: [
      '转换是指感觉接收器将外界物理刺激（光波、声波、化学分子等）转化为大脑能理解的神经语言的过程',
      '我们的感觉印象是对外界物理刺激的完美、原样复刻，而非神经表达',
      '大脑可以直接绕过感觉接收器，原封不动地接收外界物理光线与声波',
      '只要外界存在物理刺激，无论能量多微弱、是否达到绝对阈限，人类都能清晰感知到'
    ],
    answer: [0],
    explanation: '只有 A 正确！B 错误：感觉印象本质上是对外界刺激的“神经表达”，而非客观刺激本身。C 错误：大脑从未直接接收外界刺激。D 错误：低于绝对阈限的刺激无法产生感觉。'
  },
  {
    id: 'MC08',
    type: 'multi',
    chapter: 2,
    section: '2.2',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某经典消费电子品牌每隔一年就会为旗舰产品推出全新配色或微调外观材质，即使核心硬件功能没有颠覆性变化，依然能重新激发消费者的关注。同时，其手机屏幕亮度微调 1% 时用户几乎察觉不到差异，调到 8% 才明显感觉变亮。上述现象分别涉及：',
    options: [
      '感觉适应（Sensory Adaptation）引发的审美疲劳',
      '差别阈限（Difference Threshold）',
      '绝对阈限（Absolute Threshold）',
      '痛觉门控理论（Gate-control Theory）'
    ],
    answer: [0, 1],
    explanation: 'A 正确：长期不变的刺激会让感受器逐渐失去反应能力（感觉适应），在设计中表现为“审美疲劳”，因此需要不断变换花样推陈出新。B 正确：能觉察到的两个刺激物之间的最小物理差异量称为差别阈限（50% 情况下稳定辨别）。C 错误：绝对阈限是指“从无到有”能感知到的最弱刺激，而非两个刺激间的变化量。'
  },
  {
    id: 'MC09',
    type: 'multi',
    chapter: 2,
    section: '2.3',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于多感官通道协作与痛觉门控理论，下列说法正确的是：',
    options: [
      '在嘈杂的聚会环境中仍能敏锐注意到别人轻声喊自己的名字，称为鸡尾酒会效应',
      '嗅觉与味觉均基于化学刺激且紧密协作，很多以为是“尝出来的味道”其实是“闻出来的气味”',
      '痛觉门控理论指出，疼痛感受会被心理状态“自上而下”地阻断或放大，如运动员激战中受伤当时往往不觉得痛',
      '安慰剂效应说明疼痛完全只取决于皮肤伤口大小，与心理预期无关'
    ],
    answer: [0, 1, 2],
    explanation: 'A、B、C 均准确对应第 2 讲多感官与痛觉门控理论。D 恰恰说反了：安慰剂效应正体现了心理状态对痛觉的自上而下调节。'
  },
  {
    id: 'MC10',
    type: 'multi',
    chapter: 2,
    section: '2.4',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于知觉（Perception）与视觉双通路，下列描述正确的是：',
    options: [
      '知觉是对外界世界的完美客观复刻，因此每个人对同一件事物的知觉完全相同',
      'What 通路（“是什么”通路）主要流向颞叶，提取物体的颜色和形状信息',
      'Where 通路（“在哪里”通路）主要流向枕叶，专门负责提取物体的颜色和形状',
      '只有视觉系统存在 What 与 Where 双通路，听觉和触觉不存在类似分工'
    ],
    answer: [1],
    explanation: '只有 B 正确！A 错误：知觉是主观解释（“眼见非脑见”）。C 错误：Where 通路流向“顶叶”且负责确定“空间位置”。D 错误：触觉、听觉等其他感官也存在类似的 What 与 Where 通路并与视觉系统交互。'
  },
  {
    id: 'MC11',
    type: 'multi',
    chapter: 2,
    section: '2.5',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】以下两个日常情景：①深夜房间里突然响起刺耳的火警蜂鸣并伴随红灯狂闪，正在熟睡的你瞬间惊醒；②你在凌乱的书桌上按照脑海中的印象，专门搜寻自己的黑色金属钥匙。这两个情景分别主要体现了：',
    options: [
      '情景①主要体现自下而上加工（Bottom-up Processing）',
      '情景①主要体现自上而下加工（Top-down Processing）',
      '情景②主要体现自上而下加工（Top-down Processing）',
      '情景②主要体现自下而上加工（Bottom-up Processing）'
    ],
    answer: [0, 2],
    explanation: 'A、C 正确：情景①由外部刺激本身的强烈物理特征（巨响、闪光）主导，感官数据向上传送，属于“自下而上加工”；情景②由大脑中已有的目标、经验与心理定势引导搜索，属于“自上而下加工”。'
  },
  {
    id: 'MC12',
    type: 'multi',
    chapter: 2,
    section: '2.6',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于知觉恒常性与视错觉，下列判断正确的是：',
    options: [
      '斜着看半开的门时视网膜成像为梯形，但大脑仍将其知觉为长方形，这是形状恒常性的体现',
      '颜色与亮度恒常性（Gilchrist, 2006）总是准确无误，绝不会因为过度修正而引发视错觉',
      '赫曼网格（白色交叉口出现不存在的灰点）源于感受器细胞间的相互作用，属于自下而上的错觉',
      '鲁宾“花瓶与人脸”双关图源于视网膜感受器细胞间相互抑制，属于自下而上的错觉'
    ],
    answer: [0, 2],
    explanation: 'A、C 正确。B 错误：颜色与亮度恒常性过度修正就会导致经典的“棋盘阴影错觉”。D 错误：鲁宾花瓶与人脸双关图受大脑解释与双半球知觉控制切换影响，属于“自上而下的错觉”。'
  },
  {
    id: 'MC13',
    type: 'multi',
    chapter: 2,
    section: '2.7',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某设计师在做表单页面时，没有画任何边框线，仅通过把“收货人、手机号、地址”三项紧密排列，再留出较大空白后排列“发票类型、抬头”，用户一眼就看出这是两个不同的模块；同时，在测试一段标语“A BIRD IN THE THE HAND”时，绝大多数用户竟没有发现多了一个“THE”。这分别体现了格式塔理论中的：',
    options: [
      '知觉分组（Perceptual grouping）',
      '内容与期望（Context and Expectations）',
      '填空 / 闭合（Filling in the blanks）',
      '色彩实体视觉（Chromostereopsis）'
    ],
    answer: [0, 1],
    explanation: 'A 正确：通过间距远近把相近元素自动归为一组，属于知觉分组。B 正确：受既有语境与期望引导，看到的是“期望看到”的东西而漏看重复的 THE，属于内容与期望。卡尼萨三角才是“填空/闭合”的典型例子。'
  },
  {
    id: 'MC14',
    type: 'multi',
    chapter: 2,
    section: '2.8',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某交通导航软件仅用“纯红色”和“纯绿色”两条等宽细线分别标注“结冰危险路段”与“畅通路段”，没有任何文字或图标辅助。结合色彩生理感知知识，以下分析正确的是：',
    options: [
      '约 9% 的男性存在色盲（最常见为红绿色盲），该设计极易导致这部分用户无法区分危险与安全路段',
      '拥有 3 种正常视锥细胞的人可分辨约 100²（1 万）种颜色，仅 2 种正常视锥细胞的人约分辨 100 种',
      '改良方案应避免仅靠颜色区分，可叠加线条粗细、虚实图案、文字图标或提供色盲友好配色模式',
      '四色视者在日常生活中汇报颜色时，表现得与三色视者截然不同，能轻松口头命名上亿种颜色'
    ],
    answer: [0, 2],
    explanation: 'A、C 正确（出自威斯康星州冬季红绿路况图案例）。B 错误：3 种视锥细胞分辨约 100³（100 万）种，2 种为 100²，1 种为 100。D 错误：课件指出，四色视者因生活在三色视者创造的色彩世界里，汇报颜色时仍像三色视者一样。'
  },
  {
    id: 'MC15',
    type: 'multi',
    chapter: 2,
    section: '2.9-2.10',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某跨国品牌计划推出一款面向欧美用户的理财 App，设计师采用了“大红底配纯蓝字”的警示弹窗，并在首页收益图表中用红色代表“盈利上涨”、绿色代表“亏损下跌”；此外还希望仅靠在手机屏幕角落放置一小块橙色色块来制造焦虑感以促使用户快速下单。该方案存在哪些明显问题？',
    options: [
      '红蓝高饱和搭配会引发强烈的“色彩实体视觉（Chromostereopsis）”，造成凹凸错觉与严重阅读疲劳',
      '忽视了色彩含义的文化差异：在欧美文化中红色常代表赤字亏损、绿色象征美元与金钱，红涨绿跌易引发严重误解',
      '大面积环境色影响情绪对手机用户须具备“沉浸感（充满所处环境）”才有效，屏幕角落的一小块橙色达不到同等情绪效果',
      '颜色对人的初步观察影响微乎其微，不到 10%，因此配色失误无需修改'
    ],
    answer: [0, 1, 2],
    explanation: 'A、B、C 均准确指出了该案例的三大硬伤。D 错误：课件指出，一个人对人、环境或产品的潜意识判断或初步观察，有高达 62% 的评估感受来自颜色。'
  },
  {
    id: 'MC16',
    type: 'multi',
    chapter: 2,
    section: '2.10',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '关于常见色彩的心理与空间情绪特征，下列符合课件表述的是：',
    options: [
      '蓝色波长最长，属于前进色与暖色；红色波长最短，属于后退色与冷色',
      '黄色具有比红色更强烈的警示感，因此交通信号灯用黄色表示最高级别的禁止通行',
      '建筑与空间设计中，橙色令人焦虑不安、促使顾客快走（如快餐店提高翻台率），褐色与蓝色令人平静、延长停留时间（如咖啡馆）',
      '白色绝对安全，无论怎么大面积使用都不会产生虚无凄凉的负面感受'
    ],
    answer: [2],
    explanation: '只有 C 正确！A 说反了：红色波长最长、蓝色波长短属后退色与冷色。B 错误：黄色的警示感弱于红色。D 错误：白色用之不当会显得虚无凄凉。'
  },
  {
    id: 'MC17',
    type: 'multi',
    chapter: 2,
    section: '2.11',
    isExamFocus: true,
    isCase: false,
    isHighlight: true,
    prompt: '【考前重点】关于中央视觉与周边视觉的生理分工及周边视觉三大功能，下列说法正确的是：',
    options: [
      '中央视觉覆盖人眼绝大部分视野，但大脑皮层视觉中枢只有很小一部分在处理中央视觉信息',
      '周边视觉会潜意识决定中央视觉接下来把注意力焦点放在哪里（Casimir, Rhys & Miguel, 2014）',
      '识别具体物体主要靠周边视觉，而对整体场景与环境的快速认知主要靠中央视觉（Adam & Lester, 2009）',
      '恐惧、惊讶等危险情绪表情可经由周边视觉走更快的皮层下通道直达杏仁体，反应更快、视野更广（Bayle 实验）'
    ],
    answer: [1, 3],
    explanation: 'B、D 正确！A 说反了：中央视觉仅覆盖极小区域（约两个大拇指指甲盖大小），但大脑视觉皮层有“一半”都在处理来自它的信息。C 也说反了：识别具体物体靠中央视觉，认知整体场景靠周边视觉。'
  },
  {
    id: 'MC18',
    type: 'multi',
    chapter: 2,
    section: '2.11-2.12',
    isExamFocus: true,
    isCase: true,
    isHighlight: true,
    prompt: '【考前重点 · 设计案例】某新闻门户网站（桌面端大屏网页）为了提高广告点击率，在正文阅读区两侧边缘放置了高频率闪烁的动态 GIF 广告，并塞满了极小字号的密集排行榜；随后团队仅凭“眼动追踪热图显示用户眼神很少停在边缘”就断定边缘广告不会干扰阅读。结合周边视觉理论，以下批评正确的是：',
    options: [
      '桌面端大屏幕的绝大部分可视区域落在周边视觉范围内，外缘应简化细节而非堆砌密集小字',
      '周边视觉会潜意识引导中央视觉的注意轨迹，在周边区域放置闪烁动画会不断把用户视线拉走、严重干扰阅读',
      '不能将眼球追踪研究的结论作为设计决策的唯一依据，因为眼动仪主要测中央视觉注视点，无法直接反映周边视觉已感知到的干扰',
      '波士顿地铁图改版案例表明，周边视觉像低分辨率图像，细节越少反而越能准确把握整体信息'
    ],
    answer: [0, 1, 2, 3],
    explanation: '全选！这正是老师重点一最核心的实践考查：大屏外缘简化、禁止在周边放闪烁动画、波士顿地铁图启示，以及“切勿单凭眼动追踪热图做唯一决策依据”。'
  },
  {
    id: 'MC19',
    type: 'multi',
    chapter: 2,
    section: '2.12',
    isExamFocus: true,
    isCase: true,
    isHighlight: true,
    prompt: '【考前重点 · 设计案例】在对比“笔记本电脑大屏”与“智能手表 / 智能手机小屏”的界面清晰度与细节设计时，以下做法符合课程关于“尺寸与清晰度关系”规律的是：',
    options: [
      '在大屏幕上，外缘大部分处于周边视觉范围，因此外缘图形与信息一定要简化、减少细节内容',
      '在小屏幕上，可视区域更多甚至全部处于中央视觉范围内，因此所使用图像的细节可以相对更多，而不是越少',
      '大屏幕空间大，所以应该把外缘画得越精细复杂越好；小屏幕地方小，所以应该彻底放弃清晰细节',
      '设计网页时只需要确保中央视觉注视区（如导航栏）清晰即可，周边区域是否能传达页面整体用途无关紧要'
    ],
    answer: [0, 1],
    explanation: 'A、B 正确。C 是最常见的考试反直觉陷阱（可视区域处于中央视觉范围内的部分越多，图像细节可相对越多）。D 错误：课件实操原则强调，在用中央视觉注视核心区的同时，必须确保周边内容清晰表现网页的整体用途。'
  },
  {
    id: 'MC20',
    type: 'multi',
    chapter: 2,
    section: '2.11',
    isExamFocus: true,
    isCase: false,
    isHighlight: false,
    prompt: '根据 Bayle 的面部表情实验与神经通路研究，当一个“恐惧”表情出现在人的周边视野时，大脑主要通过哪条路径实现快速反应？',
    options: [
      '绕过常规的枕叶、颞叶与梭形脸部区，经由更快速、自动化的皮层下通道直达杏仁体',
      '完全依赖中央视觉慢慢扫描完五官细节后，再交给梭形脸部区判断',
      '因此相比中性或愉快表情，恐惧表情在周边视野中的识别视野更广、反应速度更快',
      '该机制无法与中央视觉同时运作，启动时中央视觉会暂时失明'
    ],
    answer: [0, 2],
    explanation: 'A、C 正确。B 错误：那是常规面孔识别路径。D 错误：大脑视觉中枢可以同时处理中央视觉和周边视觉信息。'
  },

  // ==================== 第三章：物体识别、阅读理解与阅读行为（不定项 10 题） ====================
  {
    id: 'MC21',
    type: 'multi',
    chapter: 3,
    section: '3.1',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某设计师为一款新家电 App 绘制了一套图标，为了追求前卫艺术感，将“咖啡杯”画成了正顶视图（一个纯圆圈加一小竖杠），且图标包含大量复杂碎线条，导致测试中用户完全认不出这是咖啡机入口。该设计违背了以下哪些物体识别规律？',
    options: [
      '标准视角（Canonical Perspective）：人们从物体各自最典型的标准视角（如咖啡杯略微俯视、稍偏侧面）识别与记忆该物体最快',
      '几何离子理论（Geometric Ion Theory）：人脑用约 24 种基本几何形状比对原型，图标应采用简单几何图形方便快速识别',
      '人们浏览屏幕时往往先从屏幕最顶部角落开始逐像素扫描',
      '大脑每秒仅接收几十次感官输入，因此会逐像素精确计算图形，从不依赖经验原型走捷径'
    ],
    answer: [0, 1],
    explanation: 'A、B 正确（注意：不同物体的标准视角各不相同，如咖啡杯是略微俯视稍偏侧面，而人脸、钟表等则是正视图）。C 错误：人们往往先看屏幕中心位置而非最顶部。D 错误：大脑每秒接收约 4000 万次感官输入，正是因此大脑才会“走捷径”与记忆库原型快速匹配。'
  },
  {
    id: 'MC22',
    type: 'multi',
    chapter: 3,
    section: '3.2',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于大脑识别物体的“弧形偏好”研究（Bar & Maital, 2006；Ed Connor & Neeraja），以下说法准确的是：',
    options: [
      '人们偏爱尖锐棱角的图形，因为圆润的弧形会给人带来潜在的威胁感',
      '这种对弧形的偏好适用于所有物体，包括刀片、蜘蛛等负面意义的物体，只要画圆了大家都会更喜欢',
      '弧形偏好仅适用于“正面或中性意义”的物体（如蛋糕、泰迪熊），对“负面意义”的物体不存在弧形偏好',
      '神经机制表明，观察尖锐棱角图形时大脑视觉皮层的活动比观察圆润弧形时更加活跃'
    ],
    answer: [2],
    explanation: '只有 C 正确！A 说反了（尖锐棱角才带来威胁感，人们偏爱弧形）。B 忽视了边界条件（负面物体无弧形偏好）。D 说反了（观察更圆润、弧度更大的图形时，大脑皮层视觉中枢活动更活跃）。'
  },
  {
    id: 'MC23',
    type: 'multi',
    chapter: 3,
    section: '3.3',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于人类阅读时的眼动规律与全大写英文单词为什么更难读，下列说法正确的是：',
    options: [
      '阅读时人眼的视线像扫描仪一样匀速平稳地滑过每一行文字',
      '每次扫视（Saccade）大约跳越 7–9 个字母，随后停留（Fixation）约 250 毫秒进行识别',
      '后续研究证实，全大写单词难读的真正原因是人们平时读全大写单词读得少（阅读靠识别和预想/猜字母），且习惯将全大写解读为大声强调的语气',
      '密密麻麻的长句和超长段落最符合人眼扫视的加工规律'
    ],
    answer: [1, 2],
    explanation: 'B、C 正确！A 错误：阅读时视线不是平稳滑动，而是急促跳跃的“扫视+停留”。D 错误：短句、短段落和简洁排版才更符合人眼扫视规律。'
  },
  {
    id: 'MC24',
    type: 'multi',
    chapter: 3,
    section: '3.4',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某 SaaS 软件的帮助中心写了一段 300 字的专业操作说明，但没有写任何标题，且堆砌了大量内部研发术语；用户虽然每个汉字都认识，读完却完全不知道该如何操作。后来运营人员只给这段话加上了清晰的小标题“如何 3 步导出本月财务报表”并换成通俗短词，用户瞬间就看懂了。这体现了文本理解中的哪些机制？',
    options: [
      '字都认得不代表理解意思，新信息只有与读者已有的知识结构紧密结合时才能被理解和吸收',
      '加上有意义的“主题/标题”能激活对应的先验知识框架，极大提升理解效率（如同“新洗衣机使用说明”案例）',
      '人们的立场、目的和先验经验决定了对同一文本的关注与记忆重点（如 Anderson & Pichert 买房者与小偷实验）',
      '人们阅读时依赖自上而下加工与格式塔理论进行上下文猜读，已有知识越多越容易猜读'
    ],
    answer: [0, 1, 2, 3],
    explanation: '四个选项全部正确！完整对应第 5 讲文本理解四大要点：知识结构联结、有意义的标题、立场目的效应（买房者 vs 小偷）以及上下文猜读。'
  },
  {
    id: 'MC25',
    type: 'multi',
    chapter: 3,
    section: '3.5',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某在线健身 App 在“新手 8 分钟燃脂操”介绍页上，为了显得“潮酷有个性”，使用了极其花哨、难以辨认的手写艺术字体来排版动作步骤，结果大量新用户看了一眼就放弃跟练，甚至怀疑课程不够专业靠谱。下列认知理论可以解释这一现象的是：',
    options: [
      '阅读难度会迁移到对内容本身的任务难度感知：难读字体让用户觉得这套健身操本身也很难、耗时更长（预估从 8 分钟涨到 15 分钟）',
      '容易阅读的字体与配色更令人感到可信（Reber & Schwarz, 1999），难读字体削弱了信任感',
      '对于日常吸引注意、维持浏览与传递信息的界面，应采用清晰易读字体以减少认知负荷',
      '因为非流畅性一定在所有设计场景下都有好处，所以健身 App 应该坚持使用更难认的字体'
    ],
    answer: [0, 1, 2],
    explanation: 'A、B、C 正确。D 错误：非流畅性（难读字体）仅在“必须完成学习与记忆任务”时（如“外星人吃什么”实验多记住 14%）才通过增加加工深度促进记忆；日常 App 浏览和建立信任必须用易读字体。'
  },
  {
    id: 'MC26',
    type: 'multi',
    chapter: 3,
    section: '3.5',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '关于“非流畅性（难读字体）与记忆”的实验结论，以下表述正确的是：',
    options: [
      '在“外星人吃什么”学习记忆实验中，阅读稍微难读字体的小组比易读字体组多记住了约 14% 的信息',
      '其原因是稍微难读的字体减少了大脑的加工工作量，从而让记忆更轻松',
      '这意味着在设计电商详情页和新闻资讯时，也应该故意把字体弄模糊来让用户记住商品',
      '字体选用需要权衡设计目的：若为“学习与记忆”可适度增加负荷，若为“浏览、传递信息与建立信任”则必须清晰易读'
    ],
    answer: [0, 3],
    explanation: 'A、D 正确。B 说反了：非流畅性之所以有助记忆，恰恰是因为“增加了大脑的加工工作量”，促成更深入的信息加工。C 错误：电商与新闻必须清晰易读以建立信任、降低流失。'
  },
  {
    id: 'MC27',
    type: 'multi',
    chapter: 3,
    section: '3.6',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某环保公益网站做 A/B 测试：A 版本的募捐按钮文案是“立即捐助环保”，B 版本的按钮文案是“成为地球守护人”；同时在双十一大促期间，某电商平台在地铁高峰期人流最匆忙的通道里打出大幅标语“上天猫，就购了”。这两个设计分别利用了哪些阅读与行为机制？',
    options: [
      'B 版本按钮利用了“名词认同效应”（Walton, 2011）：名词比动词更能引发群体认同感与归属感，从而激发更强行动意愿',
      '“就购了（够了）”利用了“同音异义词诱发效应（Priming）”：人阅读时会心里默读，自动激活同音词的联想并悄然影响后续行为',
      '在高峰期人们很忙、认知负荷很高时，抑制同音诱发需要消耗认知精力，因此用户更容易受到同音异义词诱发效应的影响',
      '只有听见别人大声念出来才会产生同音诱发，默看文字不会产生同音诱发'
    ],
    answer: [0, 1, 2],
    explanation: 'A、B、C 均准确命中第 5 讲核心考点。D 错误：人们默读文字时大脑内部就会发声激活同音词，因此纯视觉阅读也会触发同音异义词诱发。'
  },
  {
    id: 'MC28',
    type: 'multi',
    chapter: 3,
    section: '3.7',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】某高校对比两组阅读能力相当的学生，一组阅读 1500 词的纸质精装教材，另一组在 15 英寸电脑屏幕上阅读完全相同的 PDF 文档。结果显示纸质组在深度理解测试中得分更高，且普遍认为纸质书内容显得“更有分量、更重要”。这背后的认知原因包括：',
    options: [
      '纸质书的左右页码与厚薄位置充当天然空间坐标，帮助读者构建内容与物理位置绑定的“认知地图 / 导航地图（Topography）”',
      '纸质书可手握翻阅、轻松定位开头中间与结尾，而电子 PDF 滚动条更难快速定位和前后翻检（Anne Mangen, 2013）',
      '依据“具身认知（Embodied Cognition）”，纸质书的物理厚重感会让人心理上觉得内容更重要',
      '纸质书还提供了触觉、听觉（翻页/合书声）与嗅觉等多感官体验'
    ],
    answer: [0, 1, 2, 3],
    explanation: '全选！四个选项完整覆盖了第 7 讲开头“电子阅读与纸质阅读的认知差异”的全部核心知识点。'
  },
  {
    id: 'MC29',
    type: 'multi',
    chapter: 3,
    section: '3.1',
    isExamFocus: false,
    isCase: true,
    isHighlight: false,
    prompt: '【设计案例】海报上印着两行字：“STOP WAR / PEACE NOW”，设计师通过施加横向色块或纵向色块，可以引导观众分别读出“STOP WAR, PEACE NOW”或“STOP PEACE, WAR NOW”两种截然相反的含义。这个课件经典例子最直接说明了：',
    options: [
      '大脑会主动“找规律”（哪怕没有规律也要创造规律），设计师可利用分组、色块与间隔引导解读',
      '视觉分组对文字语义理解没有任何影响，人只会严格按从左到右逐行阅读',
      '全大写字母会让人完全丧失对英文单词含义的理解能力',
      '色块背景只会干扰阅读，不能用于组织信息结构'
    ],
    answer: [0],
    explanation: '只有 A 正确！该案例是第 5 讲大脑“找规律”与格式塔知觉分组引导信息解读的经典示范。B、C、D 均与事实相反。'
  },
  {
    id: 'MC30',
    type: 'multi',
    chapter: 3,
    section: '3.4',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '在 Anderson & Pichert（1978）的经典阅读实验中，研究人员让两组被试阅读完全同一篇关于一栋房子的描写，但分别要求他们代入“买房者”和“小偷”两种视角。该实验证明了：',
    options: [
      '读者的立场、目的与先验经验会极大影响其对文本信息的筛选、理解与记忆',
      '不同视角下，读者记住的房屋细节（如漏水采光 vs. 贵重物品与门锁）截然不同',
      '只要文字写得足够客观，所有读者记住的信息内容就会完全一致',
      '设计师在撰写产品说明或页面信息架构时，必须先了解目标用户的背景与使用目的'
    ],
    answer: [0, 1, 3],
    explanation: 'A、B、D 正确。C 错误：实验结果恰好推翻了“同一段文字所有人记住一样”的假设。'
  },

  // ==================== 第 1–3 章填空题（16 题） ====================
  {
    id: 'FB01',
    type: 'fill',
    chapter: 1,
    section: '1.2',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '在“三种模型”理论中，产品真实的工作原理（工程师脑中的产品）称为 {0}；用户认为产品如何工作（用户脑中的产品）称为 {1}；设计师通过界面、按钮与反馈传达出来的表达称为 {2}。',
    blanks: [
      { label: '第 1 空', canonical: '系统模型', accept: ['系统模型', 'system model'] },
      { label: '第 2 空', canonical: '心智模型', accept: ['心智模型', '内部模型', 'mental model'] },
      { label: '第 3 空', canonical: '外部模型', accept: ['外部模型', 'external model'] }
    ],
    explanation: '第 1 讲核心模型：系统模型（真实运行规则）— 外部模型（设计的表达）— 心智模型（用户脑中的理解）。设计的最终功能是协同系统模型与心智模型。'
  },
  {
    id: 'FB02',
    type: 'fill',
    chapter: 1,
    section: '1.1',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '本课程主要参考教材《设计心理学》（The Design of Everyday Things）的作者是 {0}；而提出“设计师本质上是行为科学家”的学者是 {1}。',
    blanks: [
      { label: '第 1 空', canonical: '唐·诺曼', accept: ['唐·诺曼', '唐诺曼', '诺曼', 'Donald A. Norman', 'Donald Norman', 'Norman'] },
      { label: '第 2 空', canonical: '苏珊·温申克', accept: ['苏珊·温申克', '苏珊温申克', '温申克', 'Susan M. Weinschenk', 'Susan Weinschenk', 'Weinschenk'] }
    ],
    explanation: '出自第 1 讲概述：唐·诺曼《设计心理学》（2002）；苏珊·温申克指出设计师本质上是行为科学家。'
  },
  {
    id: 'FB03',
    type: 'fill',
    chapter: 1,
    section: '1.5',
    isExamFocus: false,
    isCase: false,
    isHighlight: false,
    prompt: '通过实验研究得出，iPad 网页上最理想的按钮尺寸约为 {0} 像素（约等于成人手指宽度）；常用的系统可用性标准化问卷量表英文简称是 {1}。',
    blanks: [
      { label: '第 1 空', canonical: '48', accept: ['48', '48px', '48像素'] },
      { label: '第 2 空', canonical: 'SUS', accept: ['SUS', '系统可用性量表'] }
    ],
    explanation: '出自第 1 讲科学设计研究方法：实验研究得出 iPad 理想按钮尺寸为 48 像素；问卷调查常用系统可用性量表（SUS）。'
  },
  {
    id: 'FB04',
    type: 'fill',
    chapter: 2,
    section: '2.2',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '身体所能感知到的最弱刺激（产生感觉所需的最小能量）称为 {0}；感觉所能觉察到的两个刺激物之间的最小物理差异量称为 {1}；感受器细胞在持续不变的刺激下逐渐失去反应能力的现象称为 {2}。',
    blanks: [
      { label: '第 1 空', canonical: '绝对阈限', accept: ['绝对阈限', '绝对感觉阈限', '阈限', 'thresholds', 'absolute threshold'] },
      { label: '第 2 空', canonical: '差别阈限', accept: ['差别阈限', '差别感觉阈限', 'difference threshold'] },
      { label: '第 3 空', canonical: '感觉适应', accept: ['感觉适应', 'sensory adaptation'] }
    ],
    explanation: '出自第 2 讲 2.2 节，注意区分绝对阈限（最小能量）与差别阈限（最小差异量），以及引发设计“审美疲劳”的感觉适应。'
  },
  {
    id: 'FB05',
    type: 'fill',
    chapter: 2,
    section: '2.4',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '视觉双通路中，负责提取物体颜色和形状信息并流向大脑 {0} 的称为 What 通路；负责确定物体空间位置并流向大脑 {1} 的称为 Where 通路。',
    blanks: [
      { label: '第 1 空', canonical: '颞叶', accept: ['颞叶', 'temporal lobe'] },
      { label: '第 2 空', canonical: '顶叶', accept: ['顶叶', 'parietal lobe'] }
    ],
    explanation: '出自第 2 讲 2.4 节：What（是什么）→ 颞叶（颜色形状）；Where（在哪里）→ 顶叶（空间位置）。'
  },
  {
    id: 'FB06',
    type: 'fill',
    chapter: 2,
    section: '2.7',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '格式塔理论（Gestalt Theory）指出人们感知的是刺激构成的整体模式，其三大核心表现分别是：填空/闭合、{0} 以及 {1}。',
    blanks: [
      { label: '第 1 空', canonical: '知觉分组', accept: ['知觉分组', '分组', 'perceptual grouping'] },
      { label: '第 2 空', canonical: '内容与期望', accept: ['内容与期望', '语境与期望', '内容期望', 'context and expectations'] }
    ],
    explanation: '出自第 2 讲 2.7 节格式塔三大核心表现：填空/闭合（Filling in the blanks）、知觉分组（Perceptual grouping）、内容与期望（Context and Expectations）。'
  },
  {
    id: 'FB07',
    type: 'fill',
    chapter: 2,
    section: '2.8',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '大多数人有 3 种视锥细胞，理论上可分辨约 {0} 种颜色；由于色觉由 X 染色体决定，男性色盲比例更高，约为 {1}%。',
    blanks: [
      { label: '第 1 空', canonical: '100万', accept: ['100万', '1000000', '100^3', '100³', '一百万'] },
      { label: '第 2 空', canonical: '9', accept: ['9', '9%'] }
    ],
    explanation: '出自第 3 讲 2.8 节：3 种视锥细胞分辨 100³（100 万）种颜色，2 种为 100²，1 种为 100；男性约 9% 为色盲，最常见为红绿色盲。'
  },
  {
    id: 'FB08',
    type: 'fill',
    chapter: 2,
    section: '2.9-2.10',
    isExamFocus: false,
    isCase: true,
    isHighlight: false,
    prompt: '【设计案例】纯红底配纯蓝字的海报让人觉得文字在眼前凹凸晃动、阅读极其吃力，这种视觉现象称为 {0}；研究表明，人们对人、环境或产品的潜意识初步评估中，有 {1}% 的感受来自颜色。',
    blanks: [
      { label: '第 1 空', canonical: '色彩实体视觉', accept: ['色彩实体视觉', 'chromostereopsis', '色立体视觉'] },
      { label: '第 2 空', canonical: '62', accept: ['62', '62%'] }
    ],
    explanation: '出自第 3 讲 2.9–2.10 节：色彩实体视觉（Chromostereopsis）以红蓝搭配最为强烈；初步评估有 62% 来自颜色。'
  },
  {
    id: 'FB09',
    type: 'fill',
    chapter: 2,
    section: '2.11',
    isExamFocus: true,
    isCase: false,
    isHighlight: true,
    prompt: '【考前重点】人眼用于观察高度清晰细节的 {0} 仅覆盖约两个大拇指指甲盖大小的区域，但大脑视觉皮层有 {1}（比例）都在处理来自它的信息。',
    blanks: [
      { label: '第 1 空', canonical: '中央视觉', accept: ['中央视觉', '中心视觉', 'central vision'] },
      { label: '第 2 空', canonical: '一半', accept: ['一半', '50%', '1/2', '二分之一'] }
    ],
    explanation: '出自第 4 讲 2.11 节与考前重点一：中央视觉覆盖极小（约两拇指甲盖），但占用大脑视觉皮层一半的处理资源。'
  },
  {
    id: 'FB10',
    type: 'fill',
    chapter: 2,
    section: '2.11-2.12',
    isExamFocus: true,
    isCase: true,
    isHighlight: true,
    prompt: '【考前重点 · 设计案例】在大屏幕（如笔记本电脑）上，绝大部分可视区域落在 {0} 范围内，因此画面外缘设计应当尽量 {1}；如果希望用户专注看屏幕某处，切忌在周边区域放置动画和 {2} 元素。',
    blanks: [
      { label: '第 1 空', canonical: '周边视觉', accept: ['周边视觉', '边缘视觉', 'peripheral vision'] },
      { label: '第 2 空', canonical: '简化', accept: ['简化', '简单', '减少细节', '精简'] },
      { label: '第 3 空', canonical: '闪烁', accept: ['闪烁', '闪动', '闪烁元素'] }
    ],
    explanation: '出自考前重点一与第 4 讲 2.12 节：大屏外缘多在周边视觉范围内，需简化细节、避免动画与闪烁元素拉走注意。'
  },
  {
    id: 'FB11',
    type: 'fill',
    chapter: 3,
    section: '3.1',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '物体识别的 {0} 认为人脑中存储了约 {1} 种基本几何形状来比对辨识万物；而让世界各地的人画咖啡杯时绝大多数人都画出略微俯视稍偏侧面的角度，这称为 {2}。',
    blanks: [
      { label: '第 1 空', canonical: '几何离子理论', accept: ['几何离子理论', '几何离子', 'geometric ion theory'] },
      { label: '第 2 空', canonical: '24', accept: ['24', '24种'] },
      { label: '第 3 空', canonical: '标准视角', accept: ['标准视角', '规范视角', 'canonical perspective'] }
    ],
    explanation: '出自第 5 讲 3.1 节：几何离子理论（约 24 种基本几何形状）与 Stephen Palmer 的标准视角（Canonical Perspective）。'
  },
  {
    id: 'FB12',
    type: 'fill',
    chapter: 3,
    section: '3.3',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '阅读时眼睛并非平滑滑动，而是由急促跳跃的“扫视（Saccade）”与“停留（Fixation）”组成：每次扫视大约跳越 {0} 个字母，随后停留约 {1} 毫秒进行识别。',
    blanks: [
      { label: '第 1 空', canonical: '7-9', accept: ['7-9', '7–9', '7~9', '7到9', '7至9'] },
      { label: '第 2 空', canonical: '250', accept: ['250', '250ms', '250毫秒'] }
    ],
    explanation: '出自第 5 讲 3.3 节（也是你在 PDF 中手写对比感觉记忆 1/4 秒的重点数字）：扫视 7–9 个字母，停留 250 毫秒（恰好约 1/4 秒）。'
  },
  {
    id: 'FB13',
    type: 'fill',
    chapter: 3,
    section: '3.5',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '在“外星人吃什么”学习实验中，稍微难读的字体通过制造 {0} 状态增加了大脑加工深度，使读者多记住了约 {1}% 的信息；但若设计目标是建立信任与高效浏览，则必须使用清晰易读字体。',
    blanks: [
      { label: '第 1 空', canonical: '非流畅性', accept: ['非流畅性', '不流畅', '不流畅性', 'disfluency'] },
      { label: '第 2 空', canonical: '14', accept: ['14', '14%'] }
    ],
    explanation: '出自第 5 讲 3.5 节：非流畅性（难读字体）在学习任务中促进深加工，使记忆提升约 14%。'
  },
  {
    id: 'FB14',
    type: 'fill',
    chapter: 3,
    section: '3.6',
    isExamFocus: false,
    isCase: true,
    isHighlight: true,
    prompt: '【设计案例】将募捐按钮文案从“现在捐助”改为“成为捐助人”能显著提高参与率，这是因为 {0} 比动词更能引发群体认同感与归属感；而“聚划算”“上天猫，就购了”等谐音文案利用的则是 {1} 效应。',
    blanks: [
      { label: '第 1 空', canonical: '名词', accept: ['名词', '名词认同', '名词认同效应'] },
      { label: '第 2 空', canonical: '同音异义词诱发', accept: ['同音异义词诱发', '同音异义词诱发效应', '同音诱发', '同音异义词', 'priming'] }
    ],
    explanation: '出自第 5 讲 3.6 节：名词比动词更能激发群体认同感与归属感（Walton, 2011）；谐音营销利用同音异义词诱发效应（Priming），且在高认知负荷时更易受影响。'
  },
  {
    id: 'FB15',
    type: 'fill',
    chapter: 3,
    section: '3.7',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '纸质书的厚重感往往让人觉得书中的内容更加重要，这符合 {0}（Embodied Cognition）理论；纸质书的页码与厚薄位置帮助读者在脑中形成内容与物理位置绑定的 {1}（Topography）。',
    blanks: [
      { label: '第 1 空', canonical: '具身认知', accept: ['具身认知', 'embodied cognition'] },
      { label: '第 2 空', canonical: '认知地图', accept: ['认知地图', '导航地图', '印象地图', 'topography'] }
    ],
    explanation: '出自第 7 讲开头 3.7 节：具身认知（物理厚重感→心理重要感）与导航地图/认知地图（Topography，Ferris, 2013）。'
  },
  {
    id: 'FB16',
    type: 'fill',
    chapter: 2,
    section: '2.3',
    isExamFocus: false,
    isCase: false,
    isHighlight: true,
    prompt: '在嘈杂环境中仍能敏锐捕捉到与自己相关声音（如自己的名字）的现象称为 {0}；而解释心理状态能够自上而下阻断或放大疼痛感受的理论称为 {1}。',
    blanks: [
      { label: '第 1 空', canonical: '鸡尾酒会效应', accept: ['鸡尾酒会效应', '鸡尾酒效应', 'cocktail party effect'] },
      { label: '第 2 空', canonical: '门控理论', accept: ['门控理论', '痛觉门控理论', 'gate-control theory', 'gate control theory'] }
    ],
    explanation: '出自第 2 讲 2.3 节：听觉中的鸡尾酒会效应，以及痛觉的门控理论（Gate-control Theory）。'
  }
];
