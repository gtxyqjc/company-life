import { jobArc, type ArcBeat } from './job-arc'

const ops: ArcBeat[] = [
  {
    title: '窗口搬了，箭头还指着旧地方',
    text: '综合运营第一天，办事窗口换到了楼的另一头。走廊里五支旧箭头仍指着原来的楼梯。处长说新牌子还没到，先别动。',
    choices: [
      {
        label: '在每个旧箭头旁贴一张手写的「窗口已搬，请往对面」',
        detail: '没人批准新牌子，但排队的人能看懂',
        text: '上午的队不再绕圈。处长看见纸条，说先留着，等正式牌子来了再撕。',
        delta: { colleague: 3, performance: 3, mood: 2, boss: 1 },
      },
      {
        label: '站在第一个箭头处，亲自把人引到新窗口',
        detail: '纸条先不贴，你得在走廊站一上午',
        text: '你引了二十一个人。其中一位大爷记下了路线，下午自己带了邻居来。',
        delta: { network: 4, health: -2, mood: 3, performance: 2 },
      },
    ],
  },
  {
    title: '大爷绕了三圈来问你',
    text: '一位大爷拿着旧通知，第三圈停在你面前。他说箭头没有错，是楼错了。新窗口的同事让他回去取号，取号机还在旧位置。',
    choices: [
      {
        label: '陪他取号，再一起走到新窗口办完',
        detail: '这一件办得完，你的下午会少一截',
        text: '事情办完了。大爷把旧通知翻过来，让你把新路线写在背面。',
        delta: { network: 4, mood: 3, skill: 2, health: -1 },
      },
      {
        label: '把取号机的电源和队伍说明一起搬到新窗口门口',
        detail: '要和窗口同事商量，以后的人不用再跑旧楼',
        text: '取号机挪了。窗口同事说你提前打招呼了，所以没有吵架。',
        delta: { colleague: 4, performance: 4, boss: 2 },
      },
    ],
  },
  {
    title: '处长说先别改箭头',
    text: '手写纸条被保洁收走了。处长重申：没有新牌子，不许再贴。上午的队伍又开始按旧箭头走。',
    choices: [
      {
        label: '请处长到走廊看一圈队伍，再决定贴不贴',
        detail: '你不偷偷贴，决定要他亲眼看见',
        text: '处长跟着队伍走完，说纸条可以贴，但落款要写办公室，不能只写你的名字。',
        delta: { boss: 3, performance: 3, skill: 2, mood: 1 },
      },
      {
        label: '改成口头引导，每小时换一个人在箭头处值班',
        detail: '墙上保持原样，人不能再独自站一天',
        text: '四个人各站一小时。队伍没再绕圈，处长没有找到新的纸条可撕。',
        delta: { colleague: 4, mood: 2, health: 1, performance: 2 },
      },
    ],
  },
  {
    title: '队已经排到楼梯',
    text: '新窗口处理得慢，队伍从走廊排到楼梯。安全员说楼梯不能站人。处长在会上，电话不接。',
    choices: [
      {
        label: '从队伍末尾开始，请后到的人先到大厅等候并留号码',
        detail: '楼梯会空出来，大厅要有人叫号',
        text: '楼梯空了。你在大厅叫号，窗口同事说这比让人挤在楼梯上强。',
        delta: { performance: 4, colleague: 3, skill: 2, mood: 1 },
      },
      {
        label: '暂时关闭取号，先把楼梯上的人办完再重新开始',
        detail: '后来的人要等下一轮，现场先安全',
        text: '取号停了四十分钟。安全员离开前说，下午如果再排到楼梯，他就上报。',
        delta: { boss: 1, performance: 2, mood: -1, colleague: 2 },
      },
    ],
  },
  {
    title: '手绘路线没有公章',
    text: '你画了张从大门到新窗口的图。窗口同事想贴，行政说没有公章的纸不能上墙。章在处长抽屉里，人在外面开会。',
    choices: [
      {
        label: '先把图放在窗口玻璃内侧，不贴到走廊墙上',
        detail: '不算上墙公告，办事的人伸手就能看见',
        text: '玻璃内侧的图被很多人拍照。行政看了说这个位置可以，等章回来再决定走廊。',
        delta: { skill: 2, colleague: 4, mood: 3, performance: 2 },
      },
      {
        label: '请行政一起去会场找处长，只补一个章',
        detail: '图能变成正式的，你得打断一下会议间隙',
        text: '处长在茶歇盖了章。行政把图塑封，贴在了第一个旧箭头旁边。',
        delta: { boss: 3, performance: 4, network: 2 },
      },
    ],
  },
  {
    title: '新牌子指的不是你画的那条路',
    text: '正式指示牌到了，箭头指向货运电梯。你的手绘图走的是大厅。窗口同事问今天听哪一张。',
    choices: [
      {
        label: '先按你走通过的大厅路线，并报告牌子指向了货运电梯',
        detail: '今天的人不会走错，牌子的问题有书面记录',
        text: '你写了情况说明。下午牌子被拆下去改，大厅路线临时保留。',
        delta: { skill: 3, performance: 4, boss: 2, colleague: 3 },
      },
      {
        label: '按新牌子走一遍，确认货运电梯能不能到窗口',
        detail: '你不先否定牌子，但得自己走完',
        text: '货运电梯到不了办事层。你把走到死路的照片交给行政，新牌子暂停使用。',
        delta: { skill: 4, performance: 3, mood: 1, network: 2 },
      },
    ],
  },
]

const finance: ArcBeat[] = [
  {
    title: '这笔预算月底就作废',
    text: '预算会计看到一笔会议费，月底不用就收回。业务想拿去修打印机，发票科目对不上。处长说钱不能浪费。',
    choices: [
      {
        label: '告诉业务：只能报会议相关的票，修打印机请换科目',
        detail: '这笔钱可能花不完，科目不会被你硬扭',
        text: '业务改去找培训费。会议费后来用在了一次真实的跨处室会上，发票科目对得上。',
        delta: { skill: 4, boss: 2, performance: 3, colleague: 1 },
      },
      {
        label: '帮业务查还有没有未报销的会议，能合法用掉这笔',
        detail: '钱有机会花在对的地方，你要翻旧单',
        text: '你找出一场已经开过、票还没报的会。业务补上了材料，打印机的事另走维修流程。',
        delta: { skill: 3, colleague: 4, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '审计问你打算怎么解释',
    text: '审计提前打招呼：月底突击花掉的会议费会抽查。处长希望这笔看起来正常。你还没决定它落在哪张发票上。',
    choices: [
      {
        label: '把还没发生的支出全部停掉，只留已经开会的票',
        detail: '预算可能剩一点，审计没什么可挑',
        text: '剩了几百块。审计抽到这科时，每张票都能对上会议通知。',
        delta: { skill: 4, performance: 4, boss: 2, mood: 2 },
      },
      {
        label: '列一份可能发生的会，请处长挑选并先出通知',
        detail: '会如果真开，票才有通知可附',
        text: '处长选了一场必须开的协调会。通知先发了，发票后到，顺序是对的。',
        delta: { boss: 3, performance: 3, skill: 2, colleague: 2 },
      },
    ],
  },
  {
    title: '供应商的票再晚一天就跨月',
    text: '唯一一张还没到的会议发票，供应商说明天才能开。明天就是下月。业务催你先垫一张说明。',
    choices: [
      {
        label: '不垫，请供应商今天给出不能开票的书面原因',
        detail: '这个月会少一张，原因有纸可查',
        text: '书面原因进了档案。这笔预算收回了小部分，没有用说明冒充发票。',
        delta: { skill: 3, boss: 2, performance: 2, mood: 1 },
      },
      {
        label: '请供应商先传发票影像，纸质明天补，影像今天入账前核对',
        detail: '赶得上这个月，纸质必须和影像一致',
        text: '影像和后来的纸质一致。你在备注里写了补交日期，审计没有把这张挑出来。',
        delta: { skill: 3, performance: 4, colleague: 2 },
      },
    ],
  },
  {
    title: '处长让你看着办',
    text: '处长在电话里说「看着办」，没说办成哪样。业务理解成可以改科目，行政理解成可以先修打印机。两边都来问你。',
    choices: [
      {
        label: '把两种理解写下来，请处长勾选一种再执行',
        detail: '事情会停一下，口头的「看着办」会变成选项',
        text: '处长勾了「不改科目」。业务收回了打印机的票，没有人再引用那句电话。',
        delta: { skill: 4, boss: 3, performance: 3, mood: 1 },
      },
      {
        label: '两个都不办，回复必须有书面意见你才动账',
        detail: '你不替处长做选择，今天可能什么都不花',
        text: '书面意见下午到了，和你猜的一样：会议费只报会议。你按纸执行。',
        delta: { boss: 2, skill: 2, performance: 2, mood: 2 },
      },
    ],
  },
  {
    title: '最后一张票差了八块',
    text: '月底最后一张会议发票比申请少八块。系统不让差额入账。业务说抹掉，供应商说不能重开。',
    choices: [
      {
        label: '按发票金额入账，八块从申请里减掉并写明原因',
        detail: '账是平的，申请数和实报数会不一样',
        text: '差额写进了说明。处长签了字。这八块没有被抹成零。',
        delta: { skill: 4, performance: 4, boss: 2 },
      },
      {
        label: '请业务补一张八块的合法票据，科目仍是会议',
        detail: '总额能对上，多一张小票要解释',
        text: '业务补了茶水。两张票加起来等于申请。你把它们订在一起。',
        delta: { colleague: 3, skill: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '这笔钱终于对上了科目',
    text: '月结表上，会议费没有红字。处长想把过程从汇报里删掉，只留「执行良好」。审计还可能来看过程。',
    choices: [
      {
        label: '汇报只写结果，过程材料单独装订备查',
        detail: '会上简洁，审计来了有东西可翻',
        text: '汇报通过了。审计后来只抽了装订册，没有在会上临时问八块钱。',
        delta: { skill: 3, performance: 4, boss: 3, mood: 2 },
      },
      {
        label: '在汇报里保留一行：未改科目，差额已说明',
        detail: '过程公开，处长可能觉得你多嘴',
        text: '那一行没有引起提问。会后处长说留着也好，省得以后说你们乱花。',
        delta: { boss: 2, skill: 2, performance: 3, colleague: 2 },
      },
    ],
  },
]

const hr: ArcBeat[] = [
  {
    title: '表上有人，工位空了半年',
    text: '人事专员核对编制，名字叫老周的人在册，工位上的名牌却落了灰。处室说他在借调，借调文件柜里没有。',
    choices: [
      {
        label: '先标成「在册但未见在岗」，请处室五天内补文件',
        detail: '表不会假装他在上班，处室有期限',
        text: '五天期限写进了核对表。处室开始翻旧邮件，没有再只说「人在外面」。',
        delta: { skill: 3, performance: 3, boss: 2 },
      },
      {
        label: '去空工位和食堂打听，先确认还有没有人见过他',
        detail: '文件先不编，你得找到一个见过他的人',
        text: '食堂师傅说上个月还见过他打饭。你把这句话记下来，当作找文件之前的线索。',
        delta: { network: 3, mood: 2, skill: 2, colleague: 2 },
      },
    ],
  },
  {
    title: '借调文件找不到',
    text: '处室翻出一份没有公章的说明，日期是去年。上面说老周去兄弟单位帮忙。兄弟单位的人事说没这个人。',
    choices: [
      {
        label: '把无章说明和对方的否认一起附进核对表',
        detail: '矛盾公开，不会被你收成一个好看的结论',
        text: '处长看见两份相反的材料，让两边限期对质。你不再被要求先写「借调中」。',
        delta: { skill: 4, boss: 3, performance: 3 },
      },
      {
        label: '请老周本人来电话，问他现在工资关系在哪',
        detail: '本人一句话比两份材料都直',
        text: '老周说工资还在你这儿，人在兄弟单位吃饭。他答应这周回来补手续。',
        delta: { network: 4, mood: 2, skill: 2, performance: 2 },
      },
    ],
  },
  {
    title: '上面要这周核对完',
    text: '上级通知周五前交「在岗人数」。老周的手续还差一份章。处室希望你先把他算进在岗，下周再改。',
    choices: [
      {
        label: '在岗人数不含老周，备注写「手续未齐，不计入」',
        detail: '数字可能被问，但不会先报错',
        text: '上级问了备注。你说明了缺章。对方允许下周一前补，这周不把人算进去。',
        delta: { skill: 3, performance: 4, boss: 2, mood: 1 },
      },
      {
        label: '请处室负责人签字承担「先计入」的更正责任',
        detail: '如果你报进去，名字不能只是你的',
        text: '处室负责人没签字。人数最终按未计入上报，他改口说等章到了再算。',
        delta: { boss: 2, skill: 2, colleague: 1, performance: 3 },
      },
    ],
  },
  {
    title: '食堂里遇见了表上那个人',
    text: '老周端着盘子坐在你对面，他说以为自己早就调走了，工牌也丢了。你的表上他还在本单位发工资。',
    choices: [
      {
        label: '请他饭后到人事窗，把工资关系和去向当面说清楚',
        detail: '线索变成手续，他得愿意跟着你走一趟',
        text: '他来了。记录写明：人在兄弟单位，工资关系尚未划转。下一步不再靠食堂传闻。',
        delta: { skill: 3, network: 3, performance: 4, mood: 2 },
      },
      {
        label: '先别办手续，约兄弟单位人事一起听他讲',
        detail: '你不单方面记录，两边都在场',
        text: '三方坐下后，兄弟单位承认人在帮忙，但没有接收编制。会议纪要把这句话固定住了。',
        delta: { network: 4, boss: 2, skill: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '两个处室都把他算进了人数',
    text: '兄弟单位交上来的表里也有老周。你的表如果再算一次，他就变成两个人。上级周五汇总。',
    choices: [
      {
        label: '两边都先剔除，附上「关系未划转、人在帮忙」的联合说明',
        detail: '总数少一个，不会变成两个',
        text: '汇总没有重复。上级让你们下月前办完划转，在那之前谁也不许再计数。',
        delta: { skill: 4, performance: 4, boss: 3 },
      },
      {
        label: '只从你这边剔除，通知对方你已不计数',
        detail: '你这边干净，对方改不改要看他们',
        text: '对方把人也删了。周五的汇总里，老周暂时是零，备注指向同一份说明。',
        delta: { colleague: 2, performance: 3, network: 2, mood: 1 },
      },
    ],
  },
  {
    title: '交表那天他还差一个章',
    text: '老周正式来办划转，接收章在兄弟单位一把手那里，人出差了。上级的最终表下午就要。',
    choices: [
      {
        label: '交表时仍不计数，并把缺的那个章写成唯一未完事项',
        detail: '人数是对的，未完事项只有一行',
        text: '最终表通过了。出差的人回来后补了章，下月他才第一次作为一个人出现。',
        delta: { skill: 3, performance: 4, boss: 3, mood: 2 },
      },
      {
        label: '请老周写下「章补之前关系仍在原单位」，你附进表格',
        detail: '人数仍不重复，本人有一句话在档',
        text: '他写了。上级没有把这句当成已经划转。章回来后，这句话被划掉，换成了日期。',
        delta: { network: 3, skill: 2, performance: 3, colleague: 2 },
      },
    ],
  },
]

const pr: ArcBeat[] = [
  {
    title: '一篇稿，两个口径',
    text: '宣传干事接到市里的约稿。处长要突出本单位成绩，记者要一个群众办事的具体麻烦。截稿是明天中午。',
    choices: [
      {
        label: '写成办事的一件麻烦和后来怎么解决，成绩放在解决里',
        detail: '两边都有，不会变成空泛的表扬稿',
        text: '记者说这版能用。处长把解决的那段画了钩，没有删掉前面的麻烦。',
        delta: { skill: 4, performance: 3, boss: 2, network: 2 },
      },
      {
        label: '先写两版，让处长和记者各看各的，再决定交哪版',
        detail: '你多写一版，冲突会摊在桌上',
        text: '两版放在一起后，处长同意用记者那版的开头。你不用再猜谁的口径更大。',
        delta: { boss: 3, skill: 3, mood: 1, performance: 2 },
      },
    ],
  },
  {
    title: '处长只看纸，不看屏幕',
    text: '你把两版发到邮箱。处长说没看见，要纸。记者在楼下等取稿。打印室排队，纸还没出来。',
    choices: [
      {
        label: '先把记者那版印出来送处长，邮箱里的另一版标明未送',
        detail: '处长先看能交的一版，不会两版混在桌上',
        text: '处长在纸上改了两个词。你按纸交稿，并在邮箱回复：以纸质签字版为准。',
        delta: { skill: 3, performance: 4, boss: 2 },
      },
      {
        label: '请记者上楼，和处长一起看同一张纸',
        detail: '不用来回传，两个人得同时有空',
        text: '记者上楼看完，当场删了一句过于绝对的话。处长签了字，稿不用再跑一趟。',
        delta: { network: 4, boss: 3, mood: 2, performance: 3 },
      },
    ],
  },
  {
    title: '记者把旧版发出去了',
    text: '网站上的稿是你第一版，没有处长后来改的两个词，也还留着那句绝对的话。处长已经看见了。',
    choices: [
      {
        label: '马上联系编辑换成签字版，并给处长看替换记录',
        detail: '网上会有一次更新，你能证明换过',
        text: '编辑换了稿。处长看了替换时间，说下次没有签字不准给记者。',
        delta: { boss: 2, skill: 3, performance: 3, mood: -1 },
      },
      {
        label: '请记者发更正，不悄悄覆盖，让读者看见改了什么',
        detail: '更正更显眼，但不会像没发生过',
        text: '更正短短三行。处长觉得难看，还是批了，因为绝对的那句话必须收回。',
        delta: { skill: 3, network: 3, boss: 1, performance: 2 },
      },
    ],
  },
  {
    title: '宣传栏只能再砍一半',
    text: '同一篇稿要贴宣传栏，字数必须减半。处长希望成绩都留着，记者希望麻烦的那句别丢。栏位下午要贴。',
    choices: [
      {
        label: '留下麻烦和解决各一句，成绩只留一个数字',
        detail: '栏上看着短，两方的核心都在',
        text: '海报贴出去了。路过的人停下来看那个数字，也看见了前面那件麻烦。',
        delta: { skill: 3, performance: 3, network: 2, mood: 2 },
      },
      {
        label: '栏上只放标题和二维码，全文用签字版链接',
        detail: '栏面几乎没有口径之争，得有人愿意扫',
        text: '二维码指向签字版。行政说这是宣传栏今年第一次没有因为句子被返工。',
        delta: { colleague: 3, performance: 3, boss: 2, skill: 2 },
      },
    ],
  },
  {
    title: '照片里有一块不该出现的牌',
    text: '配图里背景挂着另一家单位的牌匾。记者说光线好就用了。处长说要么换图，要么别发。稿已经在排版。',
    choices: [
      {
        label: '换一张只有本单位窗口的照片，即使没那么好看',
        detail: '图会普通，牌匾不会上错',
        text: '新图换上了。处长说这张能发。记者没有再坚持那张光线好的。',
        delta: { boss: 3, performance: 3, skill: 2, mood: 1 },
      },
      {
        label: '裁掉牌匾，请记者确认裁完还能不能用',
        detail: '构图会变，主体还是原来的人',
        text: '裁完后只剩窗口和办事的人。记者说能用。处长在样报上签了字。',
        delta: { skill: 3, network: 2, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '见报当天，处长问标题是谁定的',
    text: '报纸标题不是你交的那句，是编辑后加的，比正文激烈。处长把报纸拍在桌上，问这是不是你同意的。',
    choices: [
      {
        label: '拿出签字稿，说明标题是编辑所加，你没有同意过',
        detail: '责任分得开，处长仍可能要你去交涉',
        text: '签字稿对得上。处长让你去要求更正标题，正文不用动。',
        delta: { skill: 3, boss: 2, performance: 3, mood: -1 },
      },
      {
        label: '先向处长道歉沟通不及时，再去跟编辑要标题修改',
        detail: '你认下通知晚了，不认标题是你写的',
        text: '编辑同意在网站标题上改回你的原句，报纸来不及换。处长说网站改了就能交差。',
        delta: { boss: 2, network: 3, performance: 2, mood: 1 },
      },
    ],
  },
]

const dev: ArcBeat[] = [
  {
    title: '老系统只给你半小时停机',
    text: '信息化开发要把办事系统迁到新库。处室说白天不能停，只给下班后的半小时。导出测试已经证明至少要两小时。',
    choices: [
      {
        label: '书面说明半小时不够，请改到周末整段停机',
        detail: '这周不迁，时间表得重新批',
        text: '处室同意周六上午停两小时。窗口贴出了停办通知，没有再坚持半小时。',
        delta: { skill: 3, boss: 2, performance: 3, colleague: 2 },
      },
      {
        label: '先只迁当天不办的查询，写入仍留在旧库',
        detail: '半小时可能够这一小段，系统会暂时分成两半',
        text: '查询迁走了。窗口白天仍用旧库办理，你在说明里写了两边数据还要合并。',
        delta: { skill: 4, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '半小时导出到一半被叫停',
    text: '周六的两小时被临时改回半小时，因为上午有临时接待。导出进度条停在一半。处室让你先开机，剩下的以后再说。',
    choices: [
      {
        label: '停止这次导出，把旧库恢复到停机前，不留半套数据',
        detail: '今天等于没迁，但不会有两套对不上的数',
        text: '系统回到停机前。你在记录里写：进度一半的数据已放弃，下次必须整段时间。',
        delta: { skill: 4, performance: 2, boss: 2, mood: -1 },
      },
      {
        label: '把已导出的一半标成只读，请处室确认能否先给查询用',
        detail: '有一点进展，办理仍不能靠这半套',
        text: '处室同意只读查询用新库，办理仍走旧库。你把这条写在了窗口能看见的地方。',
        delta: { colleague: 3, skill: 3, performance: 3 },
      },
    ],
  },
  {
    title: '白天有人在用迁了一半的库',
    text: '窗口为了快，把一笔办理写进了你标成只读的新库。旧库里没有这笔。下午对账时两本账少了一条。',
    choices: [
      {
        label: '立刻禁掉新库的写入，把那笔补回旧库并留下操作人',
        detail: '账能合上，窗口今天会被你拦住',
        text: '写入关掉了。那笔补回旧库。窗口主任签了字，承认是图快。',
        delta: { skill: 4, performance: 4, colleague: -1, boss: 2 },
      },
      {
        label: '先不追责，把两库差异列成表，请窗口逐笔认领',
        detail: '人好说话，每笔差异都要有人认',
        text: '表上只有这一笔。窗口认了。你顺便加了一条：新库在合并前不能办理。',
        delta: { colleague: 4, skill: 2, mood: 2, performance: 2 },
      },
    ],
  },
  {
    title: '上午又有人往旧库补录了',
    text: '你准备晚上合并时，发现旧库多了上午的三条。窗口说群众都到了，不能等你的新库。合并窗口只剩今晚。',
    choices: [
      {
        label: '把这三条单独列出来，合并时以旧库这三条为准',
        detail: '不会丢上午的业务，规则要写清楚',
        text: '三条并进去了。第二天窗口对得上。你把「白天以旧库为准」写进了临时办法。',
        delta: { skill: 4, performance: 4, colleague: 3 },
      },
      {
        label: '请窗口暂停补录一小时，你先把差异合完再开放',
        detail: '群众要等，合并不会边办边乱',
        text: '一小时后系统重新开放。窗口说能接受，只要你把等待原因写在门口。',
        delta: { colleague: 3, performance: 3, mood: 1, boss: 2 },
      },
    ],
  },
  {
    title: '处长要你保证明天开门就能办',
    text: '处长说明天接待日不能停。你知道查询可以，有三项办理还在旧库，今晚不一定搬得完。',
    choices: [
      {
        label: '只保证查询和已迁完的办理，未迁的三项继续走旧库',
        detail: '不是全部都能在新库办，但明天开门是真的',
        text: '接待日没有停。三项旧业务的窗口另开了一个口，没有人被系统退回。',
        delta: { boss: 3, performance: 4, skill: 3, colleague: 2 },
      },
      {
        label: '申请接待日只办咨询，未迁完的三项暂停一天',
        detail: '明天能开门，但这三项当天不办',
        text: '处长同意咨询照常，三项暂停。名单贴在门口，没有人办到一半才被系统退回。',
        delta: { boss: 2, skill: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '没迁完的三项贴在窗口',
    text: '你写了一张纸：这三项仍在旧系统办理，其他请走新系统。窗口主任想把它收起来，说不好看。',
    choices: [
      {
        label: '坚持贴在窗口，直到三项迁移完成再撕',
        detail: '纸不好看，办事的人不会走错系统',
        text: '纸贴到了迁移完成那天。撕掉之前，没有再出现写错库的业务。',
        delta: { skill: 3, performance: 4, colleague: 2, mood: 2 },
      },
      {
        label: '改成窗口内部备忘，对外只口头说明',
        detail: '墙面干净，全靠窗口记得住',
        text: '第一天就有人走错。你当天下午还是把纸贴了回去，主任没有再拦。',
        delta: { mood: -1, skill: 2, performance: 2, colleague: 1 },
      },
    ],
  },
]

export const SOE_ARCS = [
  ...jobArc('soe', 'ops', ops),
  ...jobArc('soe', 'finance', finance),
  ...jobArc('soe', 'hr', hr),
  ...jobArc('soe', 'pr', pr),
  ...jobArc('soe', 'dev', dev),
]
