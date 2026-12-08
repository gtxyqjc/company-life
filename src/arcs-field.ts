import { jobArc, type ArcBeat } from './job-arc'

const aquariumOps: ArcBeat[] = [
  {
    title: '检票口和企鹅馆的人撞在一起',
    text: '周末场馆运营最挤的地方不是海底隧道，是检票口出来的人流直直冲向企鹅馆。馆长说不能关馆，让你在开馆前把方向理顺。',
    choices: [
      {
        label: '把企鹅馆入口改到侧面，检票口只留去隧道的路',
        detail: '要挪指示牌，开馆前必须试走一遍',
        text: '你带着两名同事走了一遍。开馆后企鹅馆门口不再和检票队伍对撞。',
        delta: { performance: 4, colleague: 3, skill: 2, mood: 2 },
      },
      {
        label: '先不改路线，在交叉口安排两个人只负责分流',
        detail: '牌子不动，人得从开门站到高峰过去',
        text: '高峰过去后没有发生对撞。馆长说人管用，但下周还是要把路改掉。',
        delta: { colleague: 4, health: -2, performance: 2, mood: 1 },
      },
    ],
  },
  {
    title: '一个班级在企鹅馆走散了',
    text: '老师只找到二十个孩子，名册上有二十六个。广播坏了。馆长问你现在是全馆找，还是先把馆门临时只出不进。',
    choices: [
      {
        label: '先只出不进，让老师在门口点名，你带人按展区找',
        detail: '新游客要等，走散的孩子不会越找越多',
        text: '六个孩子在纪念品店。点名对齐后你才重新放人进来。',
        delta: { performance: 4, colleague: 3, mood: 2, skill: 2 },
      },
      {
        label: '不关入口，请每个展区员工清点穿同色帽子的孩子',
        detail: '游客还能进，找人靠帽子颜色',
        text: '同色帽子集中在两处。老师在第二处把名册点完，没有再丢一个。',
        delta: { network: 3, colleague: 4, mood: 2, performance: 3 },
      },
    ],
  },
  {
    title: '广播坏了，你只能喊',
    text: '维修说零件要明天。现在海底隧道里有一批游客听不清闭馆提示。馆长不让你用个人喇叭，说不像话。',
    choices: [
      {
        label: '请各展区员工站到路口，用同一句话口头通知闭馆时间',
        detail: '没有广播，每个路口的话必须一样',
        text: '同一句话传了一圈。闭馆时隧道里没有剩下不知情的人。',
        delta: { colleague: 4, performance: 3, mood: 2, skill: 2 },
      },
      {
        label: '用手写闭馆时间贴在每个路口，你负责隧道这一段',
        detail: '不用喊，纸必须贴在游客抬头能看见的地方',
        text: '纸条贴好了。有家长按纸条的时间提前离开，隧道没有再积压。',
        delta: { skill: 2, performance: 3, colleague: 2, mood: 2 },
      },
    ],
  },
  {
    title: '馆长问你要不要限流',
    text: '连续两个周末，企鹅馆都超过了饲养员给的人数。馆长说限流会影响门票，不限流饲养员要写情况说明。',
    choices: [
      {
        label: '按饲养员的人数上限限流，票务同步停止该时段加售',
        detail: '门票会少卖一些，企鹅馆不再超员',
        text: '加售停了。饲养员说这周末第一次没有把说明书写到超员。',
        delta: { colleague: 4, performance: 4, boss: 2, mood: 2 },
      },
      {
        label: '不限总票，把企鹅馆改成每二十分钟放一批',
        detail: '票还能卖，游客要在外面等批次',
        text: '批次跑顺了。外面有人抱怨等，但馆内人数没有超过饲养员画的线。',
        delta: { skill: 3, performance: 3, network: 2, mood: 1 },
      },
    ],
  },
  {
    title: '闭馆后隧道里还有一支旅行团',
    text: '旅行团领队说票是含讲解的，讲解还没结束。保安说闭馆时间已过。讲解员看着你，等你决定听谁的。',
    choices: [
      {
        label: '让讲解在十分钟内收尾，超时就改到出口外讲完',
        detail: '隧道会清空，讲解不至于被你直接掐掉',
        text: '十分钟后队伍到了出口。剩下的内容在广场讲完，领队没有再要求返回隧道。',
        delta: { network: 3, performance: 3, colleague: 3, mood: 2 },
      },
      {
        label: '按票面结束讲解，请领队明天免费补讲，今晚必须离馆',
        detail: '今晚规则统一，明天你要兑现补讲',
        text: '队伍离开了。你把补讲写进明天的排班，领队签了接收。',
        delta: { skill: 2, boss: 2, performance: 3, network: 2 },
      },
    ],
  },
  {
    title: '企鹅馆入口被你改了方向',
    text: '新的一周排班表上，你把企鹅馆入口固定到侧面。检票口的同事说侧面路标还是旧的，今天周末又要开始。',
    choices: [
      {
        label: '开馆前把旧路标换成侧面入口，并自己走一遍给同事看',
        detail: '路标和排班一致，你得早到',
        text: '同事按新路走通了。周末没有再出现检票口和企鹅馆对撞。',
        delta: { colleague: 4, performance: 4, skill: 2, mood: 3 },
      },
      {
        label: '排班先改回旧入口，等路标到了再换方向',
        detail: '这周不冒险，新方向先写在备注里',
        text: '这周走旧路，分流的人还在。路标周三到了，你才把排班改到侧面。',
        delta: { boss: 2, colleague: 2, performance: 2, mood: 1 },
      },
    ],
  },
]

const aquariumDesign: ArcBeat[] = [
  {
    title: '新展墙上的字在水下反光',
    text: '展陈设计的新展墙后天开幕。你站在参观位置，标题反光，一句都读不成。馆长喜欢这个发光标题，施工单位说改字要另加钱。',
    choices: [
      {
        label: '先做一块不发光的样板，请馆长站到参观位上看',
        detail: '决定不在办公室做，他得看见反光',
        text: '馆长站到位置上，自己说发光标题看不清。他同意主标题改成不反光的。',
        delta: { boss: 3, skill: 4, performance: 3, mood: 2 },
      },
      {
        label: '不改标题材料，调整射灯角度，让反光离开阅读高度',
        detail: '字还是原来的，灯必须今天试出来',
        text: '灯角度压低后，标题能读了。你在灯位上做了记号，免得开幕前被调回去。',
        delta: { skill: 4, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '馆长还是想要发光的字',
    text: '样板看完的第二天，馆长又发来一张别的馆的发光墙。他说那个好看。开幕倒计时只剩一天。',
    choices: [
      {
        label: '发光只留在标题背后的装饰，正文保持能读的哑光',
        detail: '好看和可读分开，施工要赶在今晚',
        text: '装饰还在发光，正文不反光。开幕时孩子能把第一句读出来。',
        delta: { skill: 4, performance: 4, boss: 2, colleague: 2 },
      },
      {
        label: '把发光墙的照片和你的反光视频放在一起回复他',
        detail: '你不辩论审美，只给他看读不读得清',
        text: '馆长回了「正文别发光」。装饰灯保留。你不用再猜他要的是哪一种亮。',
        delta: { boss: 3, skill: 2, mood: 2, performance: 2 },
      },
    ],
  },
  {
    title: '你拿着样板到了展池边',
    text: '施工队长说池边太潮，不适合改。你手里的哑光样板需要在真实水位前看一眼，否则开幕只能赌。',
    choices: [
      {
        label: '请饲养员安排一个不开幕的间隙，你进去看五分钟',
        detail: '要等动物不受打扰的空档，五分钟必须看完',
        text: '五分钟够了。哑光在水位前可读。施工答应只换正文那一行。',
        delta: { colleague: 3, skill: 4, performance: 3, mood: 2 },
      },
      {
        label: '不进池，用同样的灯在地面搭一段临时水位来看',
        detail: '动物不用被打扰，模拟和真水位可能还有差',
        text: '模拟看清了。你仍在备注里写：开幕前再抽一分钟看真水位。',
        delta: { skill: 3, performance: 2, mood: 1, colleague: 2 },
      },
    ],
  },
  {
    title: '改字要加钱',
    text: '施工单位报价把一行正文换成哑光要加一笔。馆长说预算没有了。开幕海报已经印了发光标题的效果图。',
    choices: [
      {
        label: '只换游客会读的那一行，装饰发光维持原合同不加钱',
        detail: '加价缩到最小，海报和现场会有一点差别',
        text: '报价降到一行。馆长批了。海报没改，现场正文能读，你在门口加了一句「以现场说明为准」。',
        delta: { skill: 3, boss: 3, performance: 4, mood: 1 },
      },
      {
        label: '不改材料，用可移动的哑光板盖住反光正文',
        detail: '不加施工费，板子不能挡动物和通道',
        text: '板子盖住了读不完的那行。开幕没加钱，拆展时你把板子收进了仓库。',
        delta: { skill: 2, performance: 3, colleague: 2, mood: 2 },
      },
    ],
  },
  {
    title: '第一个孩子问这行字是什么',
    text: '开幕当天，一个孩子指着仍有点反光的第二句问你。家长在等你回答。馆长就在三步外。',
    choices: [
      {
        label: '把那一句用口语讲给他听，并记下这句还是看不清',
        detail: '孩子得到答案，问题也被你留了下来',
        text: '孩子听懂了。你把「第二句仍反光」写进开幕记录，馆长看见后让施工下周处理。',
        delta: { network: 3, skill: 2, mood: 3, performance: 3 },
      },
      {
        label: '请家长换一个不反光的角度，你示范站位',
        detail: '字暂时不改，站位得能重复告诉别人',
        text: '那个角度能读。你把站位画成简单标记贴在地上，后面的家长会自己站过去。',
        delta: { skill: 3, colleague: 2, performance: 3, mood: 2 },
      },
    ],
  },
  {
    title: '你留下了站在哪能看清的说明',
    text: '开幕结束，馆长问说明还要不要留。保洁说地上的标记容易被拖掉。参观高峰是明天。',
    choices: [
      {
        label: '把站位说明改成栏杆上的小牌，地上标记撤掉',
        detail: '不会被拖把拖掉，小牌不能挡路',
        text: '小牌固定在栏杆上。第二天家长按牌子站，第二句终于有人自己读完。',
        delta: { skill: 3, performance: 4, colleague: 3, mood: 2 },
      },
      {
        label: '说明只留给讲解员，游客不再看牌子',
        detail: '墙面更干净，没讲解的时段游客仍可能读不清',
        text: '讲解员记住了站位。没讲解的中午仍有人问，你下午还是加了一块小牌。',
        delta: { colleague: 2, mood: 1, performance: 2, skill: 1 },
      },
    ],
  },
]

const aquariumPr: ArcBeat[] = [
  {
    title: '投诉信上了本地新闻',
    text: '海洋科普宣传看到本地新闻：小朋友说对石斑鱼说了三次生日快乐，鱼没理他。馆长问你要不要马上发声明。',
    choices: [
      {
        label: '先跟饲养员确认鱼当天在不在该休息，再决定声明写什么',
        detail: '声明会晚一小时，不会把鱼写成故意不理人',
        text: '饲养员说那天是禁食观察日，鱼在休息。你按这个事实写了说明。',
        delta: { skill: 3, colleague: 4, performance: 3, boss: 2 },
      },
      {
        label: '先发一句「我们会认真回信」，具体原因等核实',
        detail: '态度先在，原因不提前编',
        text: '短句发出去了。新闻评论没有继续骂。核实后的原因你放在了第二条。',
        delta: { network: 3, performance: 2, mood: 1, boss: 2 },
      },
    ],
  },
  {
    title: '记者下午要来拍鱼',
    text: '记者想拍「冷漠的石斑鱼」。饲养员说下午是休息，不能为镜头投喂。馆长希望画面好看。',
    choices: [
      {
        label: '请记者拍休息说明和投喂时间表，不安排表演',
        detail: '画面可能不好看，鱼不会被叫醒',
        text: '记者拍了时间表。稿子后来写的是「鱼也有不营业的时候」，没有表演镜头。',
        delta: { colleague: 4, skill: 3, performance: 3, network: 2 },
      },
      {
        label: '把拍摄改到明天的正常投喂，今天只接受采访',
        detail: '今天没有鱼的镜头，明天的投喂是本来就要做的',
        text: '记者同意了。今天的采访只谈休息制度，明天的投喂没有多加一次。',
        delta: { boss: 2, colleague: 3, mood: 2, performance: 3 },
      },
    ],
  },
  {
    title: '你让记者看真实投喂',
    text: '第二天投喂很短，鱼吃完就走。记者说这镜头太普通，希望再来一次靠近玻璃的游动。饲养员摇头。',
    choices: [
      {
        label: '拒绝加演，把刚拍到的正常投喂交给记者',
        detail: '镜头普通，但是真的',
        text: '记者用了这段。稿件没有「冷漠」，改成了「按时吃饭的鱼」。',
        delta: { colleague: 4, performance: 4, skill: 2, mood: 2 },
      },
      {
        label: '请记者改拍孩子读说明牌，鱼只作背景',
        detail: '鱼不被要求表演，故事转到说明牌',
        text: '孩子读出了休息时间。这段比鱼的特写更长，记者说够用了。',
        delta: { network: 3, skill: 2, performance: 3, mood: 3 },
      },
    ],
  },
  {
    title: '标题还是写了冷漠',
    text: '稿子正文改了，标题仍是「冷漠的鱼」。馆长很生气，让你要求撤稿。编辑说标题是他们的权利。',
    choices: [
      {
        label: '要求改标题，正文不动，并给出你建议的标题',
        detail: '你不要求撤稿，标题不能再是冷漠',
        text: '编辑换成了「鱼也要休息」。馆长说这标题能接受。',
        delta: { network: 4, boss: 3, performance: 4, skill: 2 },
      },
      {
        label: '不争标题，在官号转发正文里关于休息的那一段',
        detail: '标题还在，你把正确的段落推到读者面前',
        text: '转发的那段被很多人看到。标题还在，但评论开始讨论休息时间，不再只骂鱼。',
        delta: { skill: 2, network: 3, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '小朋友寄来第二封信',
    text: '同一个孩子写：如果鱼在休息，我可以改问它醒着的时候吃什么。信封里还有一张画。馆长问你要不要公开回信。',
    choices: [
      {
        label: '用饲养日志里的事实回信，并征得家长同意再公开',
        detail: '回信是真的，公开要家长点头',
        text: '家长同意了。公开信只写了醒着时的食物，没有把孩子的名字写全。',
        delta: { network: 4, skill: 3, mood: 3, performance: 3 },
      },
      {
        label: '只私下回信，不发官号',
        detail: '孩子能收到，这件事不再变大',
        text: '回信寄出了。馆长说这样也行。官号没有再消费这封信。',
        delta: { mood: 3, colleague: 2, network: 2, performance: 2 },
      },
    ],
  },
  {
    title: '两封信进了下一期讲解',
    text: '讲解员问你能不能把两封信和饲养日志放进周末讲解。有人担心又引出「鱼不理人」。',
    choices: [
      {
        label: '放进讲解，顺序是投诉、休息事实、第二封改问的信',
        detail: '故事完整，第一句不会停在冷漠',
        text: '周末讲解按这个顺序讲完。有孩子当场改问「它醒着吃什么」，没有人再喊不理人。',
        delta: { colleague: 4, performance: 4, network: 3, mood: 3 },
      },
      {
        label: '讲解只用饲养日志，两封信放在展柜里自己看',
        detail: '口头不讲投诉，想看信的人可以自己读',
        text: '展柜前有人读完两封信。讲解员说这样比在话筒里重讲一遍稳妥。',
        delta: { skill: 2, colleague: 3, mood: 2, performance: 3 },
      },
    ],
  },
]

const aquariumFinance: ArcBeat[] = [
  {
    title: '团购券和窗口票差了一个班',
    text: '票务会计对账，旅行社的团购券是二十三人，窗口补票却像多了一个班。老师说人数没错。馆长要你今天给结论。',
    choices: [
      {
        label: '先别改任何一张票，把三种人数并列写给馆长',
        detail: '结论先不硬做，三套数字都看得见',
        text: '馆长看见并列的数，让你去问老师哪三个孩子是临时加的。',
        delta: { skill: 3, boss: 2, performance: 2, mood: 1 },
      },
      {
        label: '请老师按名册圈出持券、补票和没票的人',
        detail: '数字回到具体的孩子，不是三个总数打架',
        text: '名册圈完了。差的不是一个班，是三张当天补的儿童票没进团购券。',
        delta: { skill: 4, performance: 4, network: 2 },
      },
    ],
  },
  {
    title: '三个孩子是当天加的',
    text: '老师确认有三个孩子早上才决定来。窗口收了现金，券的名单没改。旅行社不认这三个人。',
    choices: [
      {
        label: '把这三张做窗口票，不改团购券人数',
        detail: '账能分开，旅行社不会被多算人头',
        text: '三张窗口票进了另一栏。团购仍是二十三人。老师说这样和她交的钱一致。',
        delta: { skill: 4, performance: 4, colleague: 2, mood: 2 },
      },
      {
        label: '请旅行社补三张券，窗口现金改成代收',
        detail: '人数并进一团，手续要旅行社肯补',
        text: '旅行社补了券。窗口现金标成代收，没有算成第二次门票。',
        delta: { network: 3, skill: 2, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '核销记录里有重复',
    text: '券码核销出现同一张券两次。一次在门口，一次在系统补录。如果都算，人数又多出一个。',
    choices: [
      {
        label: '保留门口那次，把补录标成重复并写明原因',
        detail: '人数不虚增，系统里能看见为什么删',
        text: '重复被标出来了。人数回到名册。馆长说这行原因比一个平掉的数字有用。',
        delta: { skill: 4, performance: 4, boss: 2 },
      },
      {
        label: '先锁定这张券，请门口和补录的人各自确认是不是同一人',
        detail: '先不删，确认之前数字不动',
        text: '两个人确认是同一个孩子。你才把补录标成重复。',
        delta: { colleague: 3, skill: 3, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '馆长要你闭馆前给个数',
    text: '闭馆前半小时，馆长要一个能上报的人数。重复券刚确认，导游的票你还没看。不上报今天就空着。',
    choices: [
      {
        label: '上报已确认的学生人数，导游和未确认项单独注明',
        detail: '有一个数能交，没看完的不会混进去',
        text: '馆长用了这个数。导游票第二天单列，没有回头改学生人数。',
        delta: { boss: 3, skill: 3, performance: 4, mood: 1 },
      },
      {
        label: '请馆长把上报推迟到你看完导游票，你今晚留下',
        detail: '数字一次给全，你得加班对完',
        text: '导游票是两张免费票，不算学生。你当晚把完整数交给馆长。',
        delta: { skill: 3, performance: 3, health: -2, boss: 2 },
      },
    ],
  },
  {
    title: '旅行社承认多算了导游',
    text: '旅行社说两张导游票误算进了学生团购。如果退，学生人数不用动，结算金额要改。老师不关心这截。',
    choices: [
      {
        label: '学生人数不改，结算减去两张导游票并让旅行社签字',
        detail: '人数和钱分开，签字后才能退',
        text: '旅行社签了。学生人数保持名册，结算单少了两张票。',
        delta: { skill: 4, performance: 4, network: 2, boss: 2 },
      },
      {
        label: '先不退钱，把两张票改成免费讲解名额，写进同一份说明',
        detail: '金额先不动，名目不能再叫学生票',
        text: '说明改成了免费名额。老师的人数没变，财务不再把导游算成儿童。',
        delta: { colleague: 2, skill: 2, performance: 3, mood: 2 },
      },
    ],
  },
  {
    title: '多出来的是一张儿童票',
    text: '月底复盘，所有班级都对上了，只剩一张来源不明的儿童票。窗口回忆可能是走散那天补的，老师的名册里没有这个名字。',
    choices: [
      {
        label: '单列为「当天补票、无法对应名册」，不塞进任何一个班',
        detail: '班额是干净的，这张票不会消失',
        text: '单列之后，班级全部对上。馆长说这张票就留在异常里，别再平均分给老师。',
        delta: { skill: 4, performance: 4, boss: 3, mood: 2 },
      },
      {
        label: '请当天窗口的人再认一次，认不出再单列',
        detail: '你再给一次机会，不先定性',
        text: '窗口记得有个临时跟着进来的弟弟，没有名字。你按没有名册单列，备注写了这个回忆。',
        delta: { colleague: 3, skill: 2, performance: 3, network: 2 },
      },
    ],
  },
]

const aquariumSales: ArcBeat[] = [
  {
    title: '旅行社想包场，企鹅不能加班',
    text: '团游销售接到一个团建单：晚上包场，要看企鹅。馆长说企鹅晚上不营业，饲养员也不会加班。旅行社说别家可以。',
    choices: [
      {
        label: '回绝夜间企鹅，改报白天的馆内路线和会议室',
        detail: '这单可能丢，动物的时间不被你卖掉',
        text: '你按白天回了方案。旅行社没立刻走，说先看白天路线够不够用。',
        delta: { boss: 3, skill: 2, performance: 2, mood: 1 },
      },
      {
        label: '问饲养员有没有任何晚上能看、又不打扰企鹅的内容',
        detail: '你不答应企鹅，但先问还有什么是真的能做',
        text: '饲养员说晚上只能看已闭馆的展板讲解。你把这个限度写进了回复。',
        delta: { colleague: 4, skill: 2, network: 2, performance: 2 },
      },
    ],
  },
  {
    title: '方案里没有夜间动物',
    text: '你的方案写着白天企鹅、海底隧道和会议室。旅行社销售回：领导只对晚上有兴趣，白天他们自己能来。',
    choices: [
      {
        label: '维持没有夜间动物，并写明这是馆长和饲养员的共同限制',
        detail: '单子可能停，限制不是你个人口味',
        text: '对方把方案转给了领导。领导回：白天也可以，只要企鹅那段讲清楚。',
        delta: { boss: 3, performance: 3, network: 3, skill: 2 },
      },
      {
        label: '提议晚上只租会议室，动物行程全部放在第二天白天',
        detail: '晚上还有生意，企鹅仍不上班',
        text: '旅行社接受了两天。晚上的合同里没有出现任何动物名字。',
        delta: { performance: 4, network: 3, colleague: 2, mood: 2 },
      },
    ],
  },
  {
    title: '对方说别家海洋馆可以',
    text: '旅行社发来别家的夜间动物菜单，价格更低。馆长说不要跟，丢了就丢了。你还想知道他们到底要团建还是要动物表演。',
    choices: [
      {
        label: '问他们夜间菜单里哪些是必须的，其余不跟价',
        detail: '你不比低价，只弄清必须项',
        text: '必须的只有「晚上有地方聚」。动物是加分。你因此没有去跟那份菜单。',
        delta: { skill: 3, network: 3, performance: 3, boss: 2 },
      },
      {
        label: '把单子让给别家，只留白天散客合作',
        detail: '团建单放弃，关系留在白天票',
        text: '旅行社改去别家做晚上。他们仍把白天学生团留在你这里。',
        delta: { mood: 2, network: 2, performance: 1, boss: 2 },
      },
    ],
  },
  {
    title: '你带他们白天走了一趟',
    text: '旅行社负责人和领导来踩点。企鹅在正常时间出现了二十分钟。领导说如果合同写晚上也能看到这个，就签。',
    choices: [
      {
        label: '当场说晚上看不到，合同只能写今天这个时间段',
        detail: '踩点的好印象不能被你写成夜间承诺',
        text: '领导改口按今天的时间签。合同草稿里的「夜间」被你划掉了。',
        delta: { skill: 3, performance: 4, boss: 3, network: 2 },
      },
      {
        label: '请饲养员过来重复一遍夜间不开放，你不单独解释',
        detail: '专业限制由饲养员说，你负责写进行程',
        text: '饲养员说完，领导不再问晚上。你把行程表改成和今天踩点相同的钟点。',
        delta: { colleague: 4, boss: 2, performance: 3, mood: 2 },
      },
    ],
  },
  {
    title: '合同又写上了夜间',
    text: '法务转来的旅行社合同，行程表晚间多了「动物互动」。馆长还没签。对方催你今天回传。',
    choices: [
      {
        label: '删掉动物互动再回传，并在删除处请对方确认',
        detail: '合同会慢一点，夜间动物不会签进去',
        text: '对方确认删除。馆长这才签字。',
        delta: { skill: 3, boss: 4, performance: 4, mood: 2 },
      },
      {
        label: '整份先不回，约对方把晚间改成会议室后再看',
        detail: '你不在错误文本上改一半',
        text: '新版本晚间只剩会议室。动物两个字不在了，你才送去给馆长。',
        delta: { boss: 3, skill: 2, performance: 3, network: 2 },
      },
    ],
  },
  {
    title: '签约时你把夜间那行划掉',
    text: '签字桌上的打印件又出现了夜间动物，说是旧模板。对方销售拿着笔等你。馆长已经坐在旁边。',
    choices: [
      {
        label: '当面划掉夜间那行，双方在划痕旁签字，再整份签署',
        detail: '旧模板留不下，划掉的地方有两个人的名字',
        text: '划痕旁有两个签名。归档的扫描件能看见夜间动物被划掉，而不是被忽略。',
        delta: { skill: 4, boss: 4, performance: 4, mood: 2 },
      },
      {
        label: '停止用这叠纸，请他们按邮件最终版重打再签',
        detail: '今天可能签不完，纸会和邮件一致',
        text: '重打花了二十分钟。新纸和邮件一致，馆长签了，没有再划任何一行。',
        delta: { boss: 3, network: 2, performance: 3, mood: 1 },
      },
    ],
  },
]

const studioDesign: ArcBeat[] = [
  {
    title: '月亮道具不见了，夜戏今晚要拍',
    text: '影视美术清点时，主场景的月亮不在道具车上。导演说没有月亮就改室内。制片人让你在开拍前找到，或者给出替代。',
    choices: [
      {
        label: '先去服装车和隔壁组问，半小时内给导演一个有或没有的答复',
        detail: '你去找，不让全组空等一整晚',
        text: '半小时没找到。你按时回复没有月亮，导演开始听替代方案，而不是继续干等。',
        delta: { skill: 3, performance: 3, boss: 2, mood: 1 },
      },
      {
        label: '同时准备一块灯板当临时月亮，找道具和替代一起进行',
        detail: '就算找不到，夜戏也有东西可拍',
        text: '灯板先立住了。导演看了一眼说能用。找月亮的事改成拍完再继续。',
        delta: { skill: 4, performance: 4, colleague: 2 },
      },
    ],
  },
  {
    title: '服装车和隔壁组都说没拿',
    text: '服装师说见过月亮靠在车门。隔壁古装组说他们的月亮是纸糊的，不是你们这只。时间还在走。',
    choices: [
      {
        label: '请两个组的人一起到车门看，确认说的是不是同一只',
        detail: '可能白跑，但不会继续找错对象',
        text: '车门没有月亮。古装组的纸月亮还在他们车上。你把目标收回到自己组的道具清单。',
        delta: { colleague: 3, skill: 3, performance: 2, mood: 1 },
      },
      {
        label: '按清单查最后一次使用的场次，去那个场景的角落找',
        detail: '不广撒网，只找它最后出现的地方',
        text: '最后场次的休息区有一块布。掀开不是月亮，但你排除了半个片场。',
        delta: { skill: 3, performance: 2, health: -1, mood: 1 },
      },
    ],
  },
  {
    title: '导演说没有月亮就改室内',
    text: '开拍时间到了。室内景的灯没架。导演说再等十分钟，否则全组改计划。制片人看着你。',
    choices: [
      {
        label: '用灯板顶这场，室内景留到月亮找到之后',
        detail: '今晚能拍，画面不是原来的月亮',
        text: '灯板拍完了。导演说能用，但字幕不要写满月。你在场记上注了临时光源。',
        delta: { performance: 4, skill: 3, boss: 2, colleague: 2 },
      },
      {
        label: '同意改室内，月亮的事明天白天找，不占用全组今晚',
        detail: '夜戏计划变了，全组不用在原地耗',
        text: '室内戏改了调度后开拍。你负责明天找月亮，今晚不再让别人等你。',
        delta: { colleague: 4, mood: 2, performance: 2, boss: 1 },
      },
    ],
  },
  {
    title: '灯板顶过了一场',
    text: '样片回来，灯板被看成远光，不像月亮。导演还能接受，摄影要求下一场必须换。月亮仍没找到。',
    choices: [
      {
        label: '下一场改成不拍月亮，只拍人在夜里的反应',
        detail: '道具压力降下来，摄影不用再等一个圆',
        text: '这场没有圆月。摄影说能接。你继续找道具，不再挡拍摄。',
        delta: { colleague: 4, performance: 3, skill: 2, mood: 2 },
      },
      {
        label: '再给摄影两块不同亮度的板，让他选一块能用的',
        detail: '还是替代，但选择权交给摄影',
        text: '摄影选了较暗的一块。他在镜头单上写了「非月亮，勿当满月用」。',
        delta: { colleague: 3, skill: 3, performance: 3 },
      },
    ],
  },
  {
    title: '月亮在替身的休息椅上',
    text: '替身演员起床，身下垫着的就是那只月亮。他说昨晚用来挡灯，不知道是主场景道具。导演已经拍完了不用月亮的那场。',
    choices: [
      {
        label: '把月亮收回清单，已拍的场次不返工，只更正道具记录',
        detail: '不推翻已拍的戏，账要改回来',
        text: '记录改了。导演说已拍的不重来。月亮回到道具车，挡灯的事写进了备注。',
        delta: { skill: 3, performance: 4, colleague: 3, mood: 2 },
      },
      {
        label: '问导演要不要用真月亮补一个空镜，不改演员已经拍的戏',
        detail: '可能多一个镜头，演员不用再来',
        text: '导演要了一个空镜。月亮挂了十分钟。演员没有被叫回来。',
        delta: { boss: 3, performance: 3, colleague: 2, skill: 2 },
      },
    ],
  },
  {
    title: '杀青时月亮要决定归哪一组',
    text: '清点清单上，古装组也登记了「月亮一件」。两边都说是自己的。制片人让你在杀青前写清归属。',
    choices: [
      {
        label: '按购买单和最后使用场次，写明这只归主场景，纸月亮归古装组',
        detail: '两只月亮分开，不会合成一件',
        text: '购买单对上了主场景这只。古装组拿走他们的纸月亮。清点不再少一件。',
        delta: { skill: 4, performance: 4, colleague: 3, boss: 2 },
      },
      {
        label: '两只都摆出来让两组负责人当场认领',
        detail: '你不代判，认领要他们自己说',
        text: '负责人各自认了自己的那只。你把认领人写在清单上，杀青表终于平了。',
        delta: { colleague: 4, network: 2, performance: 3, mood: 2 },
      },
    ],
  },
]

const studioOps: ArcBeat[] = [
  {
    title: '雨只够拍一条',
    text: '制片统筹看到雨车只剩一箱水。导演通告上写着两种情绪的雨戏。演员已经化完妆，问先拍哪条。',
    choices: [
      {
        label: '请导演选定一条情绪，另一条改成不淋雨的近景',
        detail: '水只用一次，第二种情绪要改拍法',
        text: '导演选了争执那场。另一场改成屋檐下。水够用，通告没有全盘推翻。',
        delta: { boss: 3, performance: 4, skill: 2, colleague: 2 },
      },
      {
        label: '先去确认有没有邻组能借的水，再回答导演',
        detail: '计划先不动，你得在开拍前问到结果',
        text: '邻组没有多余的水。你回到现场，仍请导演只留一条雨。',
        delta: { skill: 2, network: 2, performance: 2, mood: 1 },
      },
    ],
  },
  {
    title: '演员的一只袖口已经湿了',
    text: '试雨时袖口湿了。服装说再湿就要换，而备用衣服在另一辆车上。导演还想看全身被淋的效果。',
    choices: [
      {
        label: '先拍袖口特写，全身淋雨等备用衣服到了再说',
        detail: '这场还能拍，服装不会只有一件湿衣服',
        text: '特写拍完了。备用衣服赶到后，全身的雨只淋了选定的那一条。',
        delta: { colleague: 4, performance: 3, skill: 2, mood: 2 },
      },
      {
        label: '停试雨，让演员换衣服，湿掉的这件留给出镜的那条',
        detail: '现在不拍，唯一的湿衣服被你保住',
        text: '演员换上干衣服等。真开拍时，湿袖口是设计过的，不是试玩浪费的。',
        delta: { colleague: 3, boss: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '道具说没有备用水',
    text: '你问到道具，备用水箱是空的。邻组的雨车在拍，他们的水也不外借。导演已经在等你的一句「有」或「没有」。',
    choices: [
      {
        label: '回复没有备用水，请导演按一条雨戏收工',
        detail: '指望落空，全组能按真实水量收',
        text: '导演按一条收了。收工时间比通告早，没有人再等一箱不存在的水。',
        delta: { boss: 2, performance: 3, colleague: 3, mood: 2 },
      },
      {
        label: '把空水箱和邻组不能借的回复写成短信发群里',
        detail: '不只口头说没有，现场每个人看见原因',
        text: '群里没有再有人问能不能再来一条。道具把空箱拍照留档。',
        delta: { skill: 2, colleague: 3, performance: 2, network: 2 },
      },
    ],
  },
  {
    title: '第一条过了，导演还想要大雨',
    text: '争执那场一条过了，水箱见底。导演情绪上来，说再给十分钟大雨。演员看着你，服装也看着你。',
    choices: [
      {
        label: '拒绝再淋，把剩下的水留给万一要补的一个镜头',
        detail: '大雨没有了，补镜头还有一点余量',
        text: '导演骂了一句还是收了。后来补了一个滴水镜头，剩下的水正好够。',
        delta: { skill: 3, performance: 3, colleague: 3, boss: 1 },
      },
      {
        label: '请导演在监视器里看已有的雨是否够用，再决定叫停',
        detail: '决定回到画面，不在现场情绪上加码',
        text: '监视器里的雨已经够。导演自己喊了停。水箱没有被倒空。',
        delta: { boss: 3, performance: 4, mood: 2, colleague: 2 },
      },
    ],
  },
  {
    title: '邻组来借你们剩下的雨',
    text: '邻组制片来借半箱水，说他们只淋一个镜头。你们的补镜头还没拍。导演不在，制片人让你决定。',
    choices: [
      {
        label: '不借，说明补镜头还没拍，拍完再看有没有剩',
        detail: '邻组要等，你们的戏不会先断水',
        text: '邻组等了四十分钟。你们补完，剩下的水给了他们一个短镜头。',
        delta: { colleague: 2, performance: 3, network: 3, skill: 2 },
      },
      {
        label: '借出固定的一小桶，其余锁上，双方写清数量',
        detail: '能帮一点，补镜头的水不会被整箱借走',
        text: '小桶借出去了。锁上的水够你们补镜头。数量单上有两边的签名。',
        delta: { network: 3, skill: 2, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '明天的通告被你改成晴天戏',
    text: '雨车明天才能加水。导演还想在通告上留一场雨。演员的衣服只剩一套干的。制片人等你交明天的通告。',
    choices: [
      {
        label: '明天改晴天戏，雨戏写到加水之后的那天',
        detail: '通告变了，不会再有人空等雨',
        text: '通告改了。演员看到晴天戏，把那套干衣服留到了真正的雨戏日。',
        delta: { colleague: 4, performance: 4, boss: 2, mood: 2 },
      },
      {
        label: '明天上午晴天，下午只排雨戏待定，加水到了再确认',
        detail: '留了弹性，全组要接受可能改点',
        text: '水下午才到。你按待定改成傍晚一场短雨。没有人从早上空等到下午。',
        delta: { skill: 3, performance: 3, colleague: 2, mood: 1 },
      },
    ],
  },
]

const studioPr: ArcBeat[] = [
  {
    title: '预告片提前出现在网上',
    text: '电影宣发的监测弹出未发布的预告。片子还在剪，片方要求你中午前给出对外口径。导演还没看过这版预告。',
    choices: [
      {
        label: '口径先写「非最终版，正式预告时间另行通知」',
        detail: '中午前有一句能说的，不把泄露版说成正片',
        text: '口径发出去了。媒体转载时大多带上了「非最终版」。导演后来认可了这句。',
        delta: { skill: 3, performance: 4, boss: 2, mood: 1 },
      },
      {
        label: '先不对外，中午前只给片方一份泄露范围和来源说明',
        detail: '外面先沉默，里面得知道漏了多少',
        text: '说明写了时长和缺的字幕。片方决定先用你那句「非最终版」，没有提前承认内容。',
        delta: { skill: 4, boss: 2, performance: 3 },
      },
    ],
  },
  {
    title: '营销号在问结局',
    text: '泄露的预告里有一个不该出现的结尾镜头。营销号私信你：给个准信就帮你压热度。制片人说不许交易。',
    choices: [
      {
        label: '不回复结局，只发已有的官方口径',
        detail: '热度可能还在，你没有用结局做交换',
        text: '你没有私聊细节。营销号后来用的仍是公开口径，没有新的结尾截图。',
        delta: { boss: 3, skill: 2, performance: 3, mood: 1 },
      },
      {
        label: '把私信截图交给片方法务，由他们决定是否交涉',
        detail: '你不单线联系，证据交给该管的人',
        text: '法务接手了。你继续只发口径。私信没有再变成你的个人谈判。',
        delta: { network: 2, boss: 3, skill: 2, performance: 3 },
      },
    ],
  },
  {
    title: '你建议承认泄露并提前发正式版',
    text: '正式预告本定下周。剪辑说今晚能出一版没有那个结尾的。制片人问你要不要提前，把泄露版盖过去。',
    choices: [
      {
        label: '提前发没有结尾镜头的正式版，并说明以这版为准',
        detail: '泄露版会被盖住，今晚的片子必须真的没有那个镜头',
        text: '正式版发出了。后续转载大多换了新链接。结尾镜头没有再扩散。',
        delta: { performance: 4, skill: 3, boss: 3, network: 2 },
      },
      {
        label: '不提前，继续说非最终版，等原定日期',
        detail: '计划不改，泄露版会再传几天',
        text: '你坚持了原日期。制片人同意。期间口径没有变过，正式版按周发出。',
        delta: { boss: 2, mood: 1, performance: 2, skill: 2 },
      },
    ],
  },
  {
    title: '导演不同意剪掉那个镜头',
    text: '导演看了你建议的正式版，说结尾镜头是他要的，不能为了泄露就剪。片方站在你这边。发布会是明天。',
    choices: [
      {
        label: '请导演和片方一起选：保留镜头就改发布口径，不保留就用现在这版',
        detail: '你不替他们选，两个后果都写清楚',
        text: '他们选了保留镜头，口径改成「预告含导演确认的版本」。你按这个说，不再说成剪辑失误。',
        delta: { skill: 3, boss: 2, network: 3, performance: 3 },
      },
      {
        label: '按片方要求发没有该镜头的版本，导演意见书面留档',
        detail: '发布按片方，导演的反对不会被你吞掉',
        text: '版本发出了。导演的书面意见进了档案。发布会上你没有假装这是全体一致。',
        delta: { boss: 2, skill: 2, performance: 3, mood: -1 },
      },
    ],
  },
  {
    title: '记者先问泄露',
    text: '发布会第一个问题就是泄露的预告算不算真结局。导演、制片人都在，主持人看着宣发的你。',
    choices: [
      {
        label: '按已定口径回答，并请导演只补充他确认过的那句',
        detail: '答案不会长出新的剧情，导演只重复确认过的话',
        text: '你答完口径。导演只说了「以今天播放的版本为准」。没有新的结尾被说出来。',
        delta: { skill: 3, performance: 4, boss: 3, network: 2 },
      },
      {
        label: '把问题交给制片人，你负责拦住后续追问的时间',
        detail: '你不替创作回答，追问不会无限延长',
        text: '制片人重复了口径。你示意主持人进入下一条。追问停在了播放版本上。',
        delta: { colleague: 3, performance: 3, boss: 2, mood: 1 },
      },
    ],
  },
  {
    title: '复盘要你交出当时所有口径',
    text: '片方复盘要泄露当天的每句对外回复，包括你没发出的草稿。草稿里有一句「可能是剪辑失误」，你后来删了。',
    choices: [
      {
        label: '连未发出的草稿一起交，并注明删除原因是导演不认为是失误',
        detail: '过程完整，会上会看见你改过口',
        text: '复盘接受了删除原因。结论写成：对外只使用导演和片方共同确认的句子。',
        delta: { skill: 3, boss: 3, performance: 4, mood: 1 },
      },
      {
        label: '只交已发出的口径，草稿在会上口头说明',
        detail: '书面更短，口头要和记录一致',
        text: '你口头说明了删句原因。片方仍调取了文档历史，历史和你说的一致。',
        delta: { skill: 2, performance: 2, mood: -1, network: 1 },
      },
    ],
  },
]

const studioFinance: ArcBeat[] = [
  {
    title: '一笔盒饭钱没人认',
    text: '剧组会计在杀青对账时发现一笔盒饭，签收单没有部门。场务说像夜戏加的，导演说不知道。制片人让你在付款前找到认领人。',
    choices: [
      {
        label: '先不付，按日期把签收单拿去问当晚在场的部门',
        detail: '钱先停着，认领会落到具体的人',
        text: '夜戏场务认了加餐。导演仍说不知道数量。你把认领人写成场务，而不是导演。',
        delta: { skill: 3, performance: 3, colleague: 2, boss: 1 },
      },
      {
        label: '请餐饮供应商提供当晚送达照片，再决定问谁',
        detail: '有照片再问人，避免先入为主',
        text: '照片里是夜戏现场。场务看到照片后认了。这笔有了部门和签收。',
        delta: { skill: 4, performance: 3, network: 2 },
      },
    ],
  },
  {
    title: '发票抬头开错了公司',
    text: '认领解决了，发票却开成了另一家关联公司。制片人说先入账，财务制度说抬头不对不能付。',
    choices: [
      {
        label: '退回重开，付款日期改到新发票到了之后',
        detail: '供应商要等，抬头会是对的',
        text: '新发票抬头正确。付款按新制度走，没有用错误抬头先挂账。',
        delta: { skill: 4, performance: 3, boss: 2, mood: 1 },
      },
      {
        label: '请制片人书面批准临时入账，并写明重开前不能付款',
        detail: '账上看得见，钱仍不会付错抬头',
        text: '书面批准只允许记账。重开的发票到了你才付款，和批准写的一致。',
        delta: { boss: 2, skill: 3, performance: 3 },
      },
    ],
  },
  {
    title: '签收单对不上每一顿',
    text: '你把杀青前的盒饭签收单按顿排开。有一顿人数比通告多出十人。场务说可能是邻组过来吃的。',
    choices: [
      {
        label: '把多出的十人单独画出来，请邻组确认吃了没有',
        detail: '总单先不改，多出来的部分要有人认',
        text: '邻组确认拿走过十份。你把这十份从本组成账单里拆了出去。',
        delta: { skill: 4, colleague: 2, performance: 4, network: 2 },
      },
      {
        label: '请当晚签字的人重新点数，点不清就不付这一顿',
        detail: '付款条件是能点清，不是大概',
        text: '重新点数后，多出的十份没有本组成员的名字。你据此暂停这一顿的全额付款。',
        delta: { skill: 3, performance: 3, boss: 2, mood: -1 },
      },
    ],
  },
  {
    title: '邻组承认吃了，但不想分账',
    text: '邻组制片说十份是帮忙，不该另算。你们的制片人说帮忙也要有数。供应商只认一张总发票。',
    choices: [
      {
        label: '总发票仍付给供应商，内部按十份和其余拆成两笔分账',
        detail: '供应商收一笔，两组之间把数算清',
        text: '供应商收到全款。邻组把十份的钱转来。你的成账单上终于是本组实际吃的数量。',
        delta: { skill: 4, performance: 4, network: 3, boss: 2 },
      },
      {
        label: '请两边制片人签字确认十份算帮忙、不转账，但备注必须留下',
        detail: '可以不分钱，不能没有记录',
        text: '两边签了帮忙。备注留着。审计如果问，这十份不会像凭空多出来的。',
        delta: { colleague: 3, skill: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '付款前你要把两笔拆开',
    text: '出纳说系统只能付一张发票的全额。你需要在付款申请上让人看见本组金额和邻组金额。今天是供应商的账期。',
    choices: [
      {
        label: '申请付全额，附件里写明邻组应转回的十份，转回前备注挂着',
        detail: '供应商按时拿到钱，内部欠款看得见',
        text: '全额付了。邻组第二天转回。备注核销，和申请写的一样。',
        delta: { skill: 3, performance: 4, boss: 2, colleague: 2 },
      },
      {
        label: '等邻组先把十份打到公司账上，你再向供应商付全额',
        detail: '公司不垫这十份，供应商要多等',
        text: '邻组当天打来了。你随后付全额。供应商抱怨晚了几小时，但金额是对的。',
        delta: { network: 2, skill: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '杀青表上的盒饭终于平了',
    text: '制片人想在杀青汇报里只写总金额。你知道总金额里有过抬头重开、十份分账和一笔曾无人认领。',
    choices: [
      {
        label: '汇报写总金额，明细作为附件，不在会上展开每一顿',
        detail: '会短，附件里仍有拆分',
        text: '汇报通过了。附件被财务收走。没有人在会上临时问那十份是谁吃的。',
        delta: { performance: 4, boss: 3, skill: 2, mood: 2 },
      },
      {
        label: '口头只补充一句：其中十份已由邻组结算',
        detail: '总金额不会被理解成全是本组吃的',
        text: '制片人接受了这一句。邻组在场，没有反对。明细仍在附件里。',
        delta: { network: 3, performance: 3, colleague: 2, boss: 2 },
      },
    ],
  },
]

const studioHr: ArcBeat[] = [
  {
    title: '明天要三十个群演，一半人在别的组',
    text: '剧组招募的名单有三十人。你逐个打电话，发现十五个人明天也被隔壁组约了。导演的通告不能空。',
    choices: [
      {
        label: '请每个人选择一组，选了隔壁的就从你的三十人里划掉',
        detail: '人数会不够，但不会有人被约在两个现场',
        text: '十五人里九个留在你这。你马上按缺口去补，而不是等明天早上发现人不到。',
        delta: { skill: 3, performance: 3, colleague: 2, mood: 1 },
      },
      {
        label: '和隔壁组对一下时间，能错开的才允许两边都留',
        detail: '有的人能两头跑，不能错开的必须选',
        text: '错开的只有四个。其余的你让他们选边。名单不再有同一小时出现在两地的人。',
        delta: { network: 3, skill: 3, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '夜里有人说能来，但没有尺寸',
    text: '补位的六个人答应明天到，服装要今晚的尺寸。其中两个已经睡了，不回消息。服装说没尺寸就不要人。',
    choices: [
      {
        label: '没有尺寸的两个先不进名单，另找能马上回尺寸的人',
        detail: '名单少两个确定的，服装不会现场猜',
        text: '你补上两个回了尺寸的人。服装连夜准备。明天不会有人因为衣服站在一边干等。',
        delta: { colleague: 4, performance: 3, skill: 2, mood: 1 },
      },
      {
        label: '先按常见尺寸备两套可调的，人到了再改',
        detail: '人可以留，服装要接受可能修改',
        text: '服装答应备可调的。你在名单上注明「尺寸待定」，没有把它写成已经量过。',
        delta: { colleague: 3, skill: 2, performance: 2, network: 1 },
      },
    ],
  },
  {
    title: '早上现场少了六个人',
    text: '通告时间到了，到场二十四人。副导演说再等十分钟就开拍。你还在给缺的六个人打电话。',
    choices: [
      {
        label: '十分钟后按二十四人改场面，缺的人不再等',
        detail: '戏能开，你得马上告诉副导演实际人数',
        text: '副导演按二十四人改了站位。迟到的两人到了也只作为替补，没有推翻场面。',
        delta: { performance: 4, colleague: 3, boss: 2, skill: 2 },
      },
      {
        label: '只再等已经读了消息的两个人，其余四个从名单划掉',
        detail: '不是无限等，也不是一个都不等',
        text: '两人在八分钟内到了。另外四个你标成未到，副导演没有再点他们的名字。',
        delta: { skill: 3, performance: 3, mood: 1, colleague: 2 },
      },
    ],
  },
  {
    title: '副导演想拉工作人员进镜头',
    text: '场面仍觉得稀。副导演指着场务和伙房的人说先顶上。这些人没有群演协议，也没有进过名单。',
    choices: [
      {
        label: '拒绝临时拉人，场面只使用签了协议的到场群演',
        detail: '人少一点，不会有人被临时算进镜头',
        text: '副导演改了调度。场务继续干活，没有被算成群演。',
        delta: { colleague: 4, skill: 2, performance: 3, boss: 1 },
      },
      {
        label: '若本人同意并补签当日协议，才可以进这一条镜头',
        detail: '能补人，但必须当场签字',
        text: '两个场务同意并签了。其余人继续原工作。镜头名单和协议数一致。',
        delta: { skill: 3, colleague: 3, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '收工名单和早上的名单对不上',
    text: '收工时服装要收回三十套，早上实际发放二十四套，另外临时签协议的是两套。副导演报的人数却是三十。',
    choices: [
      {
        label: '按发放数和协议数收衣服，副导演的三十人只作口头参考',
        detail: '衣服数以单子为准，不会按口号去追六套',
        text: '二十六套收齐了。差的四套本来就没发出。你把对照表交给了制片。',
        delta: { skill: 4, performance: 4, colleague: 2, boss: 2 },
      },
      {
        label: '请副导演在对照表上改成实际人数再签字',
        detail: '口头的三十要被改掉，他得签字',
        text: '副导演改成了二十六，并签了字。收工表不再写三十。',
        delta: { boss: 2, skill: 3, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '明天的名单你只写确定能到的人',
    text: '新的一天还要二十个群演。昨天的名单被人拿去直接复制。上面仍有没来的名字。制片人问你交哪一版。',
    choices: [
      {
        label: '交新名单，只保留昨天到场并确认明天能来的人，缺口另补',
        detail: '不复制昨天的失败，人数可能暂时不够',
        text: '新名单十八个已确认，两个补位写了尺寸和协议。早上的人和纸上的名字对上了。',
        delta: { skill: 4, performance: 4, colleague: 3, mood: 2 },
      },
      {
        label: '在旧名单上划掉未到的人再交，不重新誊写',
        detail: '省时间，划掉的名字必须还看得见',
        text: '划掉的名字还在。制片人看懂了谁被取消。新补的两个人写在下面，没有混进旧序号。',
        delta: { skill: 2, performance: 3, boss: 2, mood: 1 },
      },
    ],
  },
]

export const FIELD_ARCS = [
  ...jobArc('aquarium', 'ops', aquariumOps),
  ...jobArc('aquarium', 'design', aquariumDesign),
  ...jobArc('aquarium', 'pr', aquariumPr),
  ...jobArc('aquarium', 'finance', aquariumFinance),
  ...jobArc('aquarium', 'sales', aquariumSales),
  ...jobArc('studio', 'design', studioDesign),
  ...jobArc('studio', 'ops', studioOps),
  ...jobArc('studio', 'pr', studioPr),
  ...jobArc('studio', 'finance', studioFinance),
  ...jobArc('studio', 'hr', studioHr),
]
