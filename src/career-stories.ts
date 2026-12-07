import type { Ending, EventDef } from './types'

export const FIRST_DAYS: EventDef[] = [
  {
    id: 'seat-auction', title: '你的工位正被公开竞拍',
    text: '午休换座的群投票还没关，靠窗的位置已经被加价到两罐茶叶。你刚到岗，手里只有一张空白便签。',
    once: true,
    choices: [
      {
        label: '把便签贴到最吵的打印机旁',
        outcomes: [{ weight: 1, text: '你一上午就记住了所有来取纸的人，午饭时已经有三桌给你留了座。', delta: { network: 4, mood: 2 } }],
      },
      {
        label: '提议抽签，自己最后一个抽',
        outcomes: [{ weight: 1, text: '最后一张是靠窗。大家盯着你手里的签，你把纸盒翻过来给他们看了三次。', delta: { colleague: 4, performance: 3 } }],
      },
    ],
  },
  {
    id: 'visitor-mixup', title: '前台把你当成了来检查的人',
    text: '带你入职的人堵在路上。会议室里已经摆好茶水，部门负责人问你想先看哪一块。',
    once: true,
    choices: [
      {
        label: '亮出入职短信，请大家带你走一遍',
        outcomes: [{ weight: 1, text: '茶水没撤，你收获了一次规格极高的新员工培训。', delta: { network: 4, mood: 2 } }],
      },
      {
        label: '请大家各说一件最想让新人知道的事',
        outcomes: [{ weight: 1, text: '有人讲流程，有人讲冰箱哪层结霜。等误会解开时，纸上已经满满当当。', delta: { colleague: 4, performance: 3 } }],
      },
    ],
  },
  {
    id: 'silent-lunch', title: '你的第一场会议在食堂拼桌',
    text: '四个人各端一盘菜，刚坐下就开始讨论怎么救下午的活动。没人记得先问你是谁。',
    once: true,
    choices: [
      {
        label: '拿餐巾纸把四个人的分工画出来',
        outcomes: [{ weight: 1, text: '下午活动真按那张纸跑完了。你领工牌时，照片背面还沾着一点醋。', delta: { network: 4, mood: 2 } }],
      },
      {
        label: '端着盘子去取餐口问现场的人',
        outcomes: [{ weight: 1, text: '阿姨说场地下午停电。你带回来的这句话，比桌上所有方案加起来都管用。', delta: { colleague: 4, performance: 3 } }],
      },
    ],
  },
]

export const COMPANY_STORIES: EventDef[] = [
  {
    id: 'lost-button', title: '回收站里有一颗按钮',
    text: '旧版首页今天下线。设计问那颗用了八年的蓝按钮存哪儿，群里七个人同时回了「随便」。',
    once: true,
    companies: ['bigtech'],
    choices: [
      {
        label: '把按钮和七个人的回复一起存档',
        outcomes: [{ weight: 1, text: '你给它建了个展签。第二天，前台送来公司第一只坏鼠标，问你这儿是不是收老物件。', delta: { skill: 5, colleague: 2 }, flag: { sideProject: true } }],
      },
      {
        label: '把新旧页面并排贴给客服',
        outcomes: [
          { weight: 3, text: '客服照着图给用户回了电话。那颗按钮的最后一班岗，有人在认真送它。', delta: { boss: 2, performance: 4 } },
          { weight: 2, text: '一位客服认出了自己的聊天记录。她在截图背面补上当时没来得及发出的那句谢谢。', delta: { mood: 3, network: 2 } },
        ],
      },
    ],
  },
  {
    id: 'box-office', title: '董事会只有桌子没有腿',
    text: '路演还有半小时，样品箱到了，桌腿没到。创始人让大家先坐，没人知道坐哪儿。',
    once: true,
    companies: ['startup'],
    choices: [
      {
        label: '带客人边走边看样品',
        outcomes: [
          { weight: 3, text: '一群人走到楼下才谈完。咖啡摊老板借出两把凳子，换来一张全员签字的欠条。', delta: { network: 5, mood: 2 } },
          { weight: 2, text: '咖啡摊主听完演示，问能不能拿样品箱垫高磨豆机。这成了今天唯一一次真实用户测试。', delta: { mood: 3, network: 2 } },
        ],
      },
      {
        label: '把样品箱拼成一张能折走的桌子',
        outcomes: [{ weight: 1, text: '投资人没先问产品，先问桌子怎么收。你把折法画在纸箱背面，留了自己的电话。', delta: { skill: 4, network: 4 }, flag: { sideProject: true } }],
      },
    ],
  },
  {
    id: 'last-timezone', title: '同一场欢迎会开始了三次',
    text: '悉尼刚散会，柏林刚进来，纽约同事昨晚已经录过一句欢迎。会议邀请说你要全程在线。',
    once: true,
    companies: ['foreign'],
    choices: [
      {
        label: '让各地接力录一段办公室窗外的声音',
        outcomes: [{ weight: 1, text: '早高峰、鸽子、扫雪车拼成了一条音轨。布宜诺斯艾利斯的同事问下次能不能也留十秒。', delta: { network: 6, mood: 2 }, flag: { sideProject: true } }],
      },
      {
        label: '把问题汇成一页，给每组留下回答的位置',
        outcomes: [
          { weight: 3, text: '醒来时文档上多了三种颜色的批注，最后一条是「终于可以去睡了」。', delta: { performance: 4, colleague: 3 } },
          { weight: 2, text: '有个同事开着语音输入睡着了。文档最后多了半页风扇声，但他的那票意见总算没缺席。', delta: { mood: 3, network: 2 } },
        ],
      },
    ],
  },
  {
    id: 'stamp-map', title: '盖章窗口搬走了，箭头还在',
    text: '走廊里有五支箭头。顺着走一圈，会很有礼貌地回到起点。门口一位大爷已经绕了第三圈。',
    once: true,
    companies: ['soe'],
    choices: [
      {
        label: '把窗口的人请到门口解释一次',
        outcomes: [
          { weight: 3, text: '同事拿来了椅子和取号本。那天第一个坐下的，是那位终于找到窗口的大爷。', delta: { colleague: 5, mood: 2 } },
          { weight: 2, text: '管理员翻出旧钥匙，发现通往窗口的捷径一直锁着。大爷成了十年来第一个抄近路的人。', delta: { mood: 3, network: 2 } },
        ],
      },
      {
        label: '陪他走到办妥为止，再画一份实走路线',
        outcomes: [{ weight: 1, text: '你在转弯处标上了热水器和那盆歪脖子树。第二天，窗口玻璃上多了一张你的手绘图。', delta: { skill: 3, network: 5 }, flag: { sideProject: true } }],
      },
    ],
  },
  {
    id: 'badge-choir', title: '三张门禁卡各认半扇门',
    text: '进楼要甲方卡，进组要乙方卡，去厕所要物业卡。你刷完一轮，电梯已经坐着你的午饭上去了。',
    once: true,
    companies: ['outsource'],
    choices: [
      {
        label: '录下三种提示音，剪成给新人的路线歌',
        outcomes: [{ weight: 1, text: '新人跟着节拍一路到了工位。物业师傅发来第四个音，说那是食堂打烊前的最后一声。', delta: { network: 5, skill: 3 }, flag: { sideProject: true } }],
      },
      {
        label: '约三个管理员一起实地走一遍',
        outcomes: [
          { weight: 3, text: '他们走到第二道门就互相借卡。隔天你桌上多了一张能刷整层的临时通行证。', delta: { performance: 4, boss: 3 } },
          { weight: 2, text: '三个管理员互换了座位体验进楼。十分钟后他们都站在门外，物业终于翻开了维修工单。', delta: { mood: 3, network: 2 } },
        ],
      },
    ],
  },
  {
    id: 'fish-mail', title: '游客给石斑鱼写了封投诉信',
    text: '投诉理由是「我说了三次生日快乐，它都没理我」。信封里还夹着小朋友自己画的回邮信封。',
    once: true,
    companies: ['aquarium'],
    choices: [
      {
        label: '带小朋友看石斑鱼怎么跟同类打招呼',
        outcomes: [
          { weight: 3, remember: 'fishDiary', text: '小朋友在玻璃前学了半天，最后郑重地把投诉改成了观察日记。', delta: { network: 3, colleague: 4 } },
          { weight: 2, remember: 'fishDiary', text: '石斑鱼压根没醒。小朋友把观察日记题目改成了「今天谁也别打扰它」。', delta: { mood: 3, network: 2 } },
        ],
      },
      {
        label: '翻饲养日志，用鱼的口吻认真回信',
        outcomes: [{ weight: 1, text: '小朋友回寄了一张画。饲养员第一次发现，写了三年的投喂记录还能当作家的素材。', delta: { mood: 5, skill: 3 }, flag: { sideProject: true } }],
      },
    ],
  },
  {
    id: 'foley-lunch', title: '雨声师带来一盒生米',
    text: '这场戏在室内拍暴雨。录音师请假，导演递给你一把米和一只倒扣的铁饭盒。演员已经撑开了伞。',
    once: true,
    companies: ['studio'],
    choices: [
      {
        label: '躲到帘子后面试着下一场雨',
        outcomes: [{ weight: 1, text: '米落在饭盒边上像小雨，落在正中间像屋顶破了。收音助理把两段都用你的名字存了起来。', delta: { skill: 6, mood: 1 }, flag: { sideProject: true } }],
      },
      {
        label: '带演员去楼梯间等真的回声',
        outcomes: [
          { weight: 3, text: '楼上保洁正拧拖把。那滴水落地时，走廊里最着急的人也跟着安静了一下。', delta: { colleague: 5, health: 1 } },
          { weight: 2, text: '楼梯间没有回声，只有场务的肚子叫了。收音助理小声说，这段留着给怪兽。', delta: { mood: 3, network: 2 } },
        ],
      },
    ],
  },
]

export const CAREER_FINALES: EventDef[] = [
  {
    id: 'lost-button-offer', title: '鼠标旁边排起了队',
    text: '那张展签旁现在摆着四十件东西。街区美术馆来借展，还缺一个能讲清这些东西怎么报废的人。',
    companies: ['bigtech'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['lost-button'] >= 4,
    choices: [
      {
        label: '把展品借出去，自己回项目组',
        outcomes: [{ weight: 1, text: '你给每件展品留了维护说明。第一封观众来信是问那只鼠标到底还能不能双击。', delta: { network: 5, skill: 3 } }],
      },
      {
        label: '带着展品去做第一季展览',
        outcomes: [{ weight: 1, text: '你向同事借了七台旧显示器。布展那天，七个人全来了，各自带着一根他们坚信能用的视频线。', delta: { mood: 5 }, ending: 'lost-button' }],
      },
    ],
  },
  {
    id: 'box-office-offer', title: '有人订了五十张不存在的桌子',
    text: '当年的样品箱折法被展商传了几手。对方带着展位尺寸上门，问你能不能按期交货。',
    companies: ['startup'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['box-office'] >= 4,
    choices: [
      {
        label: '租间小工坊，接下第一批订单',
        outcomes: [{ weight: 1, text: '交租那天，你把第一张桌子展开当收银台。房东试着折了一遍，又给隔壁摊订了两张。', delta: { mood: 5 }, ending: 'box-office' }],
      },
      {
        label: '把图纸授权出去，继续做本职',
        outcomes: [{ weight: 1, text: '你把折痕标成虚线交给展商。下一次路演，自己的原型机终于有地方摆了。', delta: { network: 5, skill: 3 } }],
      },
    ],
  },
  {
    id: 'last-timezone-offer', title: '电台想借走一个地球的早晨',
    text: '那段接力录音已经攒满四季。一家社区电台腾出周末清晨的时段，问谁来负责第一年。',
    companies: ['foreign'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['last-timezone'] >= 4,
    choices: [
      {
        label: '把录音剪成特别篇，周一照常开工',
        outcomes: [{ weight: 1, text: '特别篇播完，纽约同事单独发来一段夜雨。你把文件留在了桌面上。', delta: { network: 5, skill: 3 } }],
      },
      {
        label: '接过节目表，做全职制作人',
        outcomes: [{ weight: 1, text: '拿到录音棚钥匙那天，你把原来的早会闹钟改名叫开台。第一段声音来自还没睡的老同事。', delta: { mood: 5 }, ending: 'last-timezone' }],
      },
    ],
  },
  {
    id: 'stamp-map-offer', title: '那盆歪脖子树印上了折页',
    text: '你的手绘路线已经被翻印了几百份。街道要重做整片街区的办事地图，希望你来驻点。',
    companies: ['soe'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['stamp-map'] >= 4,
    choices: [
      {
        label: '接下街区地图的长期编绘',
        outcomes: [{ weight: 1, text: '你拿着空白底图去街道报到。第一位受访者纠正你：那扇门只在礼拜二朝外开。', delta: { mood: 5 }, ending: 'stamp-map' }],
      },
      {
        label: '给第一版校完稿，再回原岗',
        outcomes: [{ weight: 1, text: '地图送印之前，你特地走了一遍雨天路线。回到窗口时，鞋湿了，图是对的。', delta: { network: 5, skill: 3 } }],
      },
    ],
  },
  {
    id: 'badge-choir-offer', title: '门禁路线歌被人安可了',
    text: '园区午间音乐会把你的路线歌列在压轴。演出方带来一份常驻声音设计的合同。',
    companies: ['outsource'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['badge-choir'] >= 4,
    choices: [
      {
        label: '把采样留给乐队，回去做交付',
        outcomes: [{ weight: 1, text: '乐队把你写进了演出单的采样栏。周一进门，物业师傅哼的正是副歌。', delta: { network: 5, skill: 3 } }],
      },
      {
        label: '带上录音机，签下园区巡演',
        outcomes: [{ weight: 1, text: '你交回三张卡，保安特意把每一道门又刷了一次，让你录完最后一轨。', delta: { mood: 5 }, ending: 'badge-choir' }],
      },
    ],
  },
  {
    id: 'fish-mail-offer', title: '鱼缸旁的信箱装不下了',
    text: '一整学期的来信堆在馆长桌上，出版社想把鱼的回信做成长刊。第一期还空着主编署名。',
    companies: ['aquarium'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['fish-mail'] >= 4,
    choices: [
      {
        label: '只写这一期，留在馆里带参观',
        outcomes: [{ weight: 1, text: '孩子们寄来了一袋折纸鱼。你把它们挂在入口，讲解从那封投诉信开始。', delta: { network: 5, skill: 3 } }],
      },
      {
        label: '交回原岗位的排班表，坐上编辑席',
        outcomes: [{ weight: 1, text: '你在编辑桌上摆了两个信筐。左边是来信，右边是需要等鱼醒来才能回答的问题。', delta: { mood: 5 }, ending: 'fish-mail' }],
      },
    ],
  },
  {
    id: 'foley-lunch-offer', title: '一整部片子的天气等你签收',
    text: '录音棚把那段饭盒雨放给了新导演听。他带来一张空白的拟音师合同，要求是雷声也得自己做。',
    companies: ['studio'], once: true, urgent: true, minQuarter: 8,
    when: (state) => state.flags.sideProject === true && state.quartersPlayed - state.seen['foley-lunch'] >= 4,
    choices: [
      {
        label: '带着饭盒正式进棚',
        outcomes: [{ weight: 1, text: '你把旧工牌留在盒饭车上，抱着铁盒进了棚。第一单是给一部晴天戏配远处的雷。', delta: { mood: 5 }, ending: 'foley-lunch' }],
      },
      {
        label: '只客串这一场，把饭盒还给道具组',
        outcomes: [{ weight: 1, text: '你把米倒回道具罐，在盖子上写了小雨的用量。杀青宴上，导演专门给你盛了碗汤。', delta: { network: 5, skill: 3 } }],
      },
    ],
  },
]

export const CAREER_ENDINGS: Ending[] = [
  {
    id: 'lost-button', name: '工位馆长', title: '展柜里那张便签是你的字',
    text: '你把离职工牌放在最后一个展柜。开馆第一天，一位程序员指着坏鼠标说，他当年就是靠双击三次才把版本发出去的。',
  },
  {
    id: 'box-office', name: '纸箱大王', title: '你的家具说明书只有四条折痕',
    text: '第一批折叠桌卖给了展会。拆展那天，五十张桌子被各自拎走，没有一张躺进垃圾箱。你给工坊订做了一张真正结实的工作台。',
  },
  {
    id: 'last-timezone', name: '时差电台', title: '全世界都有人替你接班',
    text: '节目第一次播到清晨五点，你听见耳机里有人推开百叶窗。片尾念了十八个城市，每个城市都有人在自己的上班路上听。',
  },
  {
    id: 'stamp-map', name: '认路人', title: '路标终于肯说人话了',
    text: '地图发到第七版，树已经扶正。你把地标改成「常有人问路的长椅」，那位大爷每周三都会坐在那里。',
  },
  {
    id: 'badge-choir', name: '门禁乐队', title: '第一排全是保安师傅',
    text: '首演最后一个音是食堂关门声。全场竟然一起起立往外走，后来这成了你们乐队专属的谢幕方式。',
  },
  {
    id: 'fish-mail', name: '鱼类笔友', title: '你的主编坐在水里',
    text: '创刊号寄出去后，最远的读者来自一座没有海的山城。你每天先去看石斑鱼，再把它今天忙了什么写给孩子们。',
  },
  {
    id: 'foley-lunch', name: '饭盒雷神', title: '演职员表终于写上了天气',
    text: '片尾滚到你名字时，影院外真的响了一声雷。旁边的观众说，还是电影里的那声更像。你回家把饭盒擦得锃亮。',
  },
]
