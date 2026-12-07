import type { EventDef } from './types'

export const WORKPLACE_EVENTS: EventDef[] = [
  {
    id: 'penguin-badge',
    title: '企鹅替你打了上班卡',
    text: '考勤照片里，你戴着领结，身高四十厘米。饲养员说早上捡到你的工牌时，那位已经刷完了。',
    once: true,
    companies: ['aquarium'],
    choices: [
      {
        label: '把考勤截图拿去找馆长',
        outcomes: [
          { weight: 1, text: '馆长看了半天，问能不能也让它替自己出席商场联席会。你俩笑完，补签了字。', delta: { boss: 4, mood: 7 } },
          { weight: 1, text: '馆长认认真真通知全馆核对照片。傍晚你收到了十六张分不清是谁的企鹅大头照。', delta: { skill: 2, mood: -4 } },
        ],
      },
      {
        label: '给真正出勤的那位做张工牌',
        outcomes: [
          { weight: 1, text: '游客排着队和新员工合影。工牌背面被啄掉一角，你的照片终于不再需要戴领结。', delta: { network: 5, colleague: 5, mood: 4 } },
        ],
      },
      {
        label: '请饲养员当证人',
        outcomes: [
          { weight: 1, text: '饲养员带来录像。画面里你正跟在企鹅后面，边小跑边喊同事把门挡住。双双全勤。', delta: { performance: 4, colleague: 3 } },
        ],
      },
    ],
  },
  {
    id: 'aquarium-audio',
    title: '海底隧道传来取餐通知',
    text: '鲸歌的尾音还没散，水母区忽然响起「三十七号，两份炒饭」。对讲机里，餐厅经理很肯定自己按的是厨房。',
    once: true,
    companies: ['aquarium'],
    minQuarter: 4,
    choices: [
      {
        label: '拿导览麦把炒饭接进讲解',
        outcomes: [
          { weight: 1, text: '你刚讲到捕食，后厨接了句「加个蛋」。孩子们齐刷刷给水母鼓掌。', delta: { mood: 6, network: 4 } },
          { weight: 1, text: '五分钟后大家都知道你午饭点了什么。你只好从头讲一遍水母。', delta: { mood: -3, performance: 2 } },
        ],
      },
      {
        label: '带游客去找声音的源头',
        outcomes: [
          { weight: 1, text: '餐厅临时多摆了一桌。游客离开前还惦记那只始终没吃上炒饭的水母。', delta: { colleague: 5, performance: 4 } },
        ],
      },
    ],
  },
  {
    id: 'moon-invoice',
    title: '财务要求归还月亮',
    text: '杀青清点，清单上少了一个月亮。道具师指着夜戏的最后一帧，说当时天上有，收工时天亮了。',
    once: true,
    companies: ['studio'],
    choices: [
      {
        label: '跟最后一个见过月亮的人走一趟',
        outcomes: [
          { weight: 1, text: '你在服装车里找到了它。替身演员枕着半个月亮睡着了，另外半个在给他挡光。', delta: { skill: 5, colleague: 5 } },
          { weight: 1, text: '你一路追到剪辑室。剪辑师拖了下时间线，让你再看它最后一眼。', delta: { network: 4, mood: -2 } },
        ],
      },
      {
        label: '拿着清单去片场认领失物',
        outcomes: [
          { weight: 1, text: '你领回了三颗月亮、两床云和别组的玉兔。道具师看了眼，先把玉兔送回去。', delta: { performance: 5, network: 3 } },
        ],
      },
      {
        label: '请美术画张寻月启事',
        outcomes: [
          { weight: 1, text: '启事贴出去，隔壁古装组承认借它煮了场月光。归还时附赠两盒没开封的盒饭。', delta: { colleague: 6, mood: 5 } },
        ],
      },
    ],
  },
  {
    id: 'studio-rain',
    title: '今天的雨只够下一条',
    text: '雨车只剩一箱水，导演还想拍两种心情。演员站在干燥的街上，已经湿着一只袖口。',
    once: true,
    companies: ['studio'],
    minQuarter: 4,
    choices: [
      {
        label: '赌演员第一条就对',
        outcomes: [
          { weight: 1, text: '雨落、转身、停机。一条过了。导演舍不得剩下的半箱水，叫大家把脏车开来。', delta: { performance: 7, boss: 4 } },
          { weight: 1, text: '雨落、转身、卖盒饭的骑进镜头。导演盯着回放，说先问问他明天有没有档期。', delta: { mood: -3, network: 4 } },
        ],
      },
      {
        label: '让镜头先跟着那只袖口',
        outcomes: [
          { weight: 1, text: '袖口滴下来的水在特写里像一场暴雨。收工时演员终于能换衣服了。', delta: { skill: 6, colleague: 3 } },
        ],
      },
    ],
  },
  {
    id: 'hr-interview',
    title: '三间会议室在面同一个人',
    text: '第一间说候选人十分靠谱，第二间说他刚到。你在走廊看见第三间开着他的线上会议，头像是一碗面。',
    once: true,
    roles: ['hr'],
    choices: [
      {
        label: '请三个面试官一起吃碗面',
        outcomes: [
          { weight: 1, text: '人坐齐才发现是同名同姓。三个人给自己起了备注：宽面、细面、不要葱。', delta: { network: 6, mood: 3 } },
          { weight: 1, text: '面来了，真正的候选人也来了。他看了一圈，问这是群面还是午餐福利。', delta: { boss: -2, colleague: 4 } },
        ],
      },
      {
        label: '先请每个人讲讲上一份工作',
        outcomes: [
          { weight: 1, text: '三个会议邀请转发了同一条链接。你关掉两台音箱，候选人的第一句话终于没有回声了。', delta: { skill: 5, performance: 4 } },
        ],
      },
    ],
  },
  {
    id: 'hr-exit',
    title: '离职访谈的主角是台咖啡机',
    text: '行政要换设备。群里有人给旧咖啡机做了离职问卷，四十个人匿名代答了最后一题。',
    once: true,
    roles: ['hr'],
    minQuarter: 8,
    choices: [
      {
        label: '挑三条最像咖啡机的话念出来',
        outcomes: [
          { weight: 1, text: '「希望同事不要在我工作时拍我。」会议室安静了一秒，所有人把手从机器上收了回来。', delta: { colleague: 7, mood: 4 } },
        ],
      },
      {
        label: '给它办一场真正的交接',
        outcomes: [
          { weight: 1, text: '新设备的使用说明因此成了本季度唯一一份全员读完的文档。', delta: { skill: 4, performance: 6 } },
          { weight: 1, text: '交接群里有人问老员工能不能返聘。维修师傅报了价，财务当场退出群聊。', delta: { network: 5, mood: 2 } },
        ],
      },
    ],
  },
  {
    id: 'finance-goose',
    title: '报销单上的接待对象是一只鹅',
    text: '业务说场地的鹅追了客户两条街。为了让双方坐下来，临时买了两把青菜。发票是真的。',
    once: true,
    roles: ['finance'],
    choices: [
      {
        label: '请业务补一份接待纪要',
        outcomes: [
          { weight: 1, text: '纪要写得很工整。客户签了字，鹅在另一栏踩了个带泥的脚印。主管居然看懂了。', delta: { skill: 6, boss: 3 } },
          { weight: 1, text: '纪要附件是四十分钟的追逐录像。你拖到最后，发现客户回头又买了把菜。', delta: { mood: -3, colleague: 4 } },
        ],
      },
      {
        label: '打电话问客户那天怎么回事',
        outcomes: [
          { weight: 1, text: '客户笑到说不出话，又订了一次场地。这回合同上特地写了鹅要另行安置。', delta: { network: 5, performance: 4 } },
        ],
      },
    ],
  },
  {
    id: 'finance-cent',
    title: '盘点多出一分钱',
    text: '三个人重新按了一遍计算器，办公室里还是多出一分钱。总监说今天要让它找到家。',
    once: true,
    roles: ['finance'],
    minQuarter: 8,
    choices: [
      {
        label: '把半年小票铺成时间线',
        outcomes: [
          { weight: 1, text: '第三排最后一张用了四舍五入。你把小票钉回去，同事问能不能等他先拍张破案照。', delta: { skill: 7, health: -2 } },
        ],
      },
      {
        label: '请每个部门认领一下',
        outcomes: [
          { weight: 1, text: '六个部门都认领了。你顺着重复流水又找到一笔忘了退的押金。', delta: { performance: 7, boss: 3 } },
          { weight: 1, text: '午休前你收到了六枚硬币。现在要找七分钱的家了。', delta: { mood: -3, network: 5 } },
        ],
      },
    ],
  },
  {
    id: 'pr-cat',
    title: '官号发了一串猫踩出来的字',
    text: '发出半分钟，评论区已经在逐字解读新品发布时间。猫还坐在回车键上。',
    once: true,
    roles: ['pr'],
    choices: [
      {
        label: '请当事猫出镜说明',
        outcomes: [
          { weight: 1, text: '镜头对准猫，它打了个哈欠。评论区认真宣布，本次发布会信息量刚刚好。', delta: { network: 6, mood: 5 } },
          { weight: 1, text: '猫跳走了。镜头只拍到你趴在桌底喊它全名，那段视频比原帖传得还快。', delta: { network: 7, boss: -3 } },
        ],
      },
      {
        label: '转发原帖，附上键盘现场照片',
        outcomes: [
          { weight: 1, text: '照片里能看见一个清楚的爪印。第二天保洁阿姨送来一个防尘罩，说先管住发言人。', delta: { performance: 5, colleague: 3 } },
        ],
      },
    ],
  },
  {
    id: 'pr-mic',
    title: '主持人念出了提词器更新提示',
    text: '台上刚说完「稍后重启」，台下的记者全举起了手。后台两台电脑正在同时倒计时。',
    once: true,
    roles: ['pr'],
    minQuarter: 8,
    choices: [
      {
        label: '接过话筒问现场最想重启什么',
        outcomes: [
          { weight: 1, text: '第一排说想重启周一。主持人接住了，台下的笑声正好盖过电脑的开机声。', delta: { performance: 6, network: 4 } },
          { weight: 1, text: '有人喊工资系统。台下鼓掌，后台的财务慢慢转过头看你。', delta: { mood: 4, boss: -3 } },
        ],
      },
      {
        label: '举起纸质提纲站到第一排',
        outcomes: [
          { weight: 1, text: '主持人认出了你的字。节目播完，你成了唯一一个手臂比主持人还酸的人。', delta: { health: -3, colleague: 6, skill: 4 } },
        ],
      },
    ],
  },
  {
    id: 'chair-election',
    title: '空着的椅子当选了会议主持',
    text: '匿名投票里，「窗边那把椅子」以压倒性优势胜出。下一项议程是控制发言时间，所有人都看向它。',
    once: true,
    minQuarter: 1,
    choices: [
      {
        label: '让想发言的人坐到椅子上',
        outcomes: [
          { weight: 1, text: '离开座位得绕半张桌子。大家突然学会用一句话把事说完。', delta: { performance: 5, colleague: 5 } },
          { weight: 1, text: '椅子有轮子。销售滑到投影前开始路演，你从没见过这么流畅的转场。', delta: { network: 5, mood: 4 } },
        ],
      },
      {
        label: '替椅子宣布散会',
        outcomes: [
          { weight: 1, text: '走廊里，原本不肯表态的两个人站着把事情定了。椅子留在屋里，保住了全票好评。', delta: { mood: 7, boss: -2 } },
        ],
      },
    ],
  },
  {
    id: 'printer-confession',
    title: '打印机开始吐匿名情书',
    text: '第一页写着「很高兴这八年有你」。纸盒还剩一整包，所有人都记起自己有急事要打印。',
    once: true,
    minQuarter: 3,
    choices: [
      {
        label: '守住出纸口，等失主来认',
        outcomes: [
          { weight: 1, text: '行政跑来抱走那叠纸。原来是写给老楼的告别信，最后一行感谢一楼那家煎饼摊。', delta: { colleague: 6, mood: 4 } },
        ],
      },
      {
        label: '给打印机回一封',
        outcomes: [
          { weight: 1, text: '你把纸放上扫描台。隔壁部门收到了回复，下午真有人提着一束花来找型号相同的那台机器。', delta: { network: 6, mood: 5 } },
          { weight: 1, text: '机器提示双面卡纸。你和维修师傅一起把这段感情拆成了零件。', delta: { skill: 5, health: -2 } },
        ],
      },
    ],
  },
]
