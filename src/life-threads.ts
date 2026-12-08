import type { CompanyId, EventDef, GameState } from './types'

function after(id: string, gap: number) {
  return (state: GameState) => state.seen[id] != null && state.quartersPlayed - state.seen[id] >= gap
}

const canBuy = (state: GameState) => state.money >= 260000 && !state.flags.house

function life(company: CompanyId, event: EventDef): EventDef {
  return { ...event, once: true, companies: [company] }
}

const PRICE = { money: -250000, mood: 8, health: -2 }
const KEEP = { mood: -2 }

export const LIFE_THREADS: EventDef[] = [
  life('bigtech', {
    id: 'romance-bigtech-1',
    title: '许澄在班车门口等你的充电器',
    text: '她在另一栋楼值计费的夜班，你做{role}，今晚的日历也是红的。末班车停在两栋楼中间。你的充电器昨晚落在她的值班桌上。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '下车把充电器交给许澄，并约好下一次夜班一起走',
        detail: '今晚会晚到家，人先认识了',
        outcomes: [{
          weight: 1,
          text: '充电器还回去了。她把你的工号存在值班备注里，备注只写了四个字：末班车见。',
          delta: { mood: 8, health: -2, network: 2 },
          flag: { partner: true },
        }],
      },
      {
        label: '让前台转交充电器，自己先上这班车',
        detail: '东西能回去，人这次见不到',
        outcomes: [{
          weight: 1,
          text: '前台第二天把充电器还了你，上面夹着一张纸条：已签收，不必回。夜班备注里没有你。',
          delta: { mood: -2 },
        }],
      },
    ],
  }),
  life('bigtech', {
    id: 'romance-bigtech-2',
    title: '许澄的夜班和你的发布撞上了',
    text: '末班车的约定还在。今晚她的计费报警和你的发布单是同一个钟点。她问你：充电器可以再借一夜，人能不能也改期。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-bigtech-1', 2)(state),
    choices: [
      {
        label: '发布交给备份的同事，自己去末班车站',
        detail: '发布有人盯，你失约的是工位',
        outcomes: [{
          weight: 1,
          text: '车来的时候她已经在。你把发布群静音到下一站。她说下次报警如果是你的系统，她会先打给你，不先打给群。',
          delta: { mood: 6, performance: -2, colleague: -1 },
        }],
      },
      {
        label: '请她把夜班调开，你发布结束后去食堂等',
        detail: '班次要看计费组答不答应',
        outcomes: [
          {
            weight: 3,
            favor: { luck: 0.04, colleague: 0.02 },
            text: '计费组把她的班换到了后半夜。食堂关了灯，你们在门口的长椅上把两份报警对完，谁也没提工作以外的借口。',
            delta: { mood: 5, network: 2, health: -2 },
          },
          {
            weight: 2,
            text: '班没换成。她在群里回了一句「今晚算我的」。末班车你没赶上，备注还在，只是这周的饭没了。',
            delta: { mood: -4, boss: 1, performance: 2 },
          },
        ],
      },
      {
        label: '告诉许澄，发布这季排满了，末班车先停',
        detail: '约定结束，人还是同事',
        outcomes: [{
          weight: 1,
          text: '她把备注删了，充电器留在你桌上。之后夜班报警仍会抄送你，只是不再等人。',
          delta: { mood: -5, performance: 3 },
          flag: { partner: false },
        }],
      },
    ],
  }),
  life('bigtech', {
    id: 'romance-bigtech-3',
    title: '许澄问领证那天你还值不值班',
    text: '末班车走了两个季度。她把民政局的号约在周四，周四也是你这季唯一能改发布的空档。她要的不是婚礼，是这天你的名字不在值班表上。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-bigtech-2', 2)(state),
    choices: [
      {
        label: '把周四的值班换掉，和许澄去把证领了',
        detail: '发布日要挪，日子定下来',
        outcomes: [{
          weight: 1,
          text: '值班表上周四换成了别人。证很小，她把它和你的工牌放在同一个卡套里，说报警的时候别掏错。',
          delta: { mood: 10, performance: -2, health: 2 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '证先不领，把她写成你工牌背面的紧急联系人',
        detail: '关系还在，没有一张新的纸',
        outcomes: [{
          weight: 1,
          text: '行政按你的手写改了联系人。许澄看见短信通知，回了一个「末班车见」。号她退了，人没退。',
          delta: { mood: 4, network: 1 },
        }],
      },
    ],
  }),
  life('bigtech', {
    id: 'house-bigtech-1',
    title: '园区公寓只剩 7 栋的一个号',
    text: '行政的申购不是中介链接。7 栋离你加班的那扇门两站路，名额这周截止。月供从下个季度开始，和你的{role}补贴写在同一张表上。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '签下 7 栋，接受月供从下季度划走',
        detail: '存款少二十五万，下班可以走回去',
        outcomes: [{
          weight: 1,
          text: '钥匙是园区配的，门禁和工牌还不是一张。你把箱子放在空客厅，第一次在两站之内睡着。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '把 7 栋的号让回池子，继续住现在的合租',
        detail: '钱还在，名额这周就没了',
        outcomes: [{
          weight: 1,
          text: '号回到了池子。合租的灯还是那盏。你把申购短信删了，地铁多坐两站。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('bigtech', {
    id: 'house-bigtech-2',
    title: '7 栋的邻居来敲你的报警',
    text: '入住之后第一个发布夜，你的手机在客厅响。邻居穿着睡衣站在门口，说这栋楼不该有人把线上事故放在公放。',
    urgent: true,
    when: (state) => state.flags.house && after('house-bigtech-1', 2)(state),
    choices: [
      {
        label: '跟邻居约好，报警只走耳机，敲门算你的',
        detail: '夜班还在，楼里能睡',
        outcomes: [{
          weight: 1,
          text: '你们在门上贴了彼此的免扰时间。下次发布，邻居没来。早上他在电梯里点了下头，算这栋楼的新规矩。',
          delta: { mood: 3, colleague: 1, health: 2 },
        }],
      },
      {
        label: '把发布夜改回公司过夜，7 栋只用来睡觉',
        detail: '房子安静了，人又睡在工位',
        outcomes: [{
          weight: 1,
          text: '7 栋的灯夜里是灭的。邻居不敲了。你的牙刷还在公司抽屉里，钥匙倒是每天都带。',
          delta: { performance: 3, health: -4, mood: -3 },
          flag: { overtime: true },
        }],
      },
    ],
  }),
  life('bigtech', {
    id: 'house-bigtech-3',
    title: '7 栋的车位摇到了你的工号',
    text: '公寓群里点你的名字。车位要一次买断，不买就顺给下一位。你还没有车，有的是这把已经用了一个季度的钥匙。',
    urgent: true,
    when: (state) => state.flags.house && after('house-bigtech-2', 2)(state),
    choices: [
      {
        label: '不买车位，请物业把号让给真的有车的邻居',
        detail: '钱不动，7 栋还是你的',
        outcomes: [{
          weight: 1,
          text: '邻居把车停进了那个号，早上在电梯里说了声谢。你依旧走两站，钥匙还在原来的口袋。',
          delta: { mood: 3, network: 2 },
        }],
      },
      {
        label: '把车位买下来，先当一间不再响报警的储藏室',
        detail: '再走一笔钱，房子多一块写着你名字的地',
        min: { money: 80000 },
        outcomes: [{
          weight: 1,
          text: '车位空着。你把公司那箱冬天的值班毯挪了过去。7 栋终于有一个角落不响铃。',
          delta: { money: -80000, mood: 2 },
        }],
      },
    ],
  }),

  life('startup', {
    id: 'romance-startup-1',
    title: '江禾把你们落下的样品箱靠在了门边',
    text: '路演散场，投资人先走。共享办公区做活页本的江禾不是你们的人。她把散掉的样品箱按折痕收好，靠在你们锁不上的那扇门边。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '请江禾上楼，让她看箱子里到底装的是什么',
        detail: '路演已经结束，解释只给她一个人',
        outcomes: [{
          weight: 1,
          text: '她没投资，也没客气。临走把自己的活页本塞进箱盖，第一页写着：折法我改了一下，下次别散。',
          delta: { mood: 7, network: 2 },
          flag: { partner: true },
        }],
      },
      {
        label: '道谢，把箱子搬回去，不留她的联系方式',
        detail: '东西收回来了，人停在门口',
        outcomes: [{
          weight: 1,
          text: '箱盖上没有活页本。第二天门能锁了。共享区的灯还亮着，不再有人把东西靠过来。',
          delta: { mood: -1, performance: 1 },
        }],
      },
    ],
  }),
  life('startup', {
    id: 'romance-startup-2',
    title: '投资人以为江禾是联合创始人',
    text: '下一场路演，江禾来还那本被你写满批注的活页。投资人把她拉进合影，介绍词已经说到「另一位创始人」。她看着你。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-startup-1', 2)(state),
    choices: [
      {
        label: '当场说明江禾有自己的活页本生意，不在融资名单里',
        detail: '合影会少一个人，关系不会被写进商业计划',
        outcomes: [{
          weight: 1,
          text: '投资人把椅子拉开。江禾留到了问答结束，散场只跟你走。活页本回到她包里，批注那页她折了角。',
          delta: { mood: 5, boss: -1, network: 1 },
        }],
      },
      {
        label: '先把这轮讲完，散场再向江禾解释这句介绍',
        detail: '场面保住了，解释会晚一小时',
        outcomes: [
          {
            weight: 1,
            text: '她等到了。解释不长，她接受了，但说下次活页本不要出现在你们的桌上。',
            delta: { mood: 2, performance: 3, boss: 2 },
          },
        ],
      },
      {
        label: '顺着投资人的话，请江禾暂时不要拆穿',
        detail: '这一轮更好看，她会被写成不存在的合伙人',
        outcomes: [{
          weight: 1,
          text: '材料里多了一个没同意的名字。当晚她把活页本留在前台，附言只有一句：别再用我的折法。',
          delta: { boss: 3, mood: -6, network: -2 },
          flag: { partner: false },
        }],
      },
    ],
  }),
  life('startup', {
    id: 'romance-startup-3',
    title: '江禾不肯当公司的注册地址',
    text: '融资律师想要一个稳定住址。联合创始人看了你一眼，又看了江禾。她可以把日子定下来，但不肯让活页本工作室的门牌变成你们的注册地。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-startup-2', 2)(state),
    choices: [
      {
        label: '跟江禾去登记，注册地址另找一间不住人的工位',
        detail: '证和公司分开，两件事都要跑',
        outcomes: [{
          weight: 1,
          text: '登记处的队伍不长。律师后来用了那间空工位。江禾的活页本封面换成了你们的姓，里面仍是她的折法。',
          delta: { mood: 9, performance: -1 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '日子先不定，请她继续做隔壁那摊，公司地址你自己解决',
        detail: '关系维持原样，律师要另找门牌',
        outcomes: [{
          weight: 1,
          text: '律师改用了共享办公的虚拟地址。江禾当晚把新折的一页传给你，没有提登记。',
          delta: { mood: 3, boss: -2 },
        }],
      },
    ],
  }),
  life('startup', {
    id: 'house-startup-1',
    title: '老崔的尾房不收期权',
    text: '上一轮没融上的老崔要离开这座城，尾房卖给你。补充协议写明：首付只能是到账的钱，期权、称号、下轮一定，都不算数。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '用已经到账的存款签老崔的补充协议',
        detail: '二十五万划走，期权留在表格里',
        outcomes: [{
          weight: 1,
          text: '老崔把钥匙和一张手写的漏水位置交给你。协议最后一行是他的字：别用这套房去讲你们的故事。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '回绝尾房，请老崔把钥匙交给下一个真有现金的人',
        detail: '存款不动，人继续挤在办公室里睡',
        outcomes: [{
          weight: 1,
          text: '老崔走了。办公室的折叠床还在。你把补充协议的空白页订进了废合同。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('startup', {
    id: 'house-startup-2',
    title: '投资人要到老崔的房子里看团队',
    text: '有人把「创始人有稳定住所」写进了更新邮件。对方下午要来这套尾房。老崔的漏水位置图还贴在冰箱上，家里没有第二把椅子。',
    urgent: true,
    when: (state) => state.flags.house && after('house-startup-1', 2)(state),
    choices: [
      {
        label: '让投资人看房子，但说明这是你买的，不是公司资产',
        detail: '人会进门，资本不会写进房产证',
        outcomes: [{
          weight: 1,
          text: '对方坐了你唯一的椅子，看了漏水图，没提抵押。走的时候说了一句和老崔一样的话：别把家写进商业计划。',
          delta: { mood: 3, network: 2, boss: 1 },
        }],
      },
      {
        label: '把见面改回共享办公室，尾房不对外开放',
        detail: '房子还是房子，这轮少一个生活道具',
        outcomes: [{
          weight: 1,
          text: '办公室多了一张临时桌布。投资人没看到漏水图。你回家时椅子仍只有一把，这样也好。',
          delta: { performance: 2, mood: 1, boss: -1 },
        }],
      },
    ],
  }),
  life('startup', {
    id: 'house-startup-3',
    title: '老崔画过的那处漏水开始滴',
    text: '冰箱后面的印子变深了。老崔的电话已停机。物业说尾房的维修基金他带走了，现在签字的人是你。',
    urgent: true,
    when: (state) => state.flags.house && after('house-startup-2', 2)(state),
    choices: [
      {
        label: '自己找人修，把发票留着，不向公司报销',
        detail: '家里的洞用家里的钱',
        outcomes: [{
          weight: 1,
          text: '师傅按老崔的图找到了管子。发票抬头写你的名字。第二天路演，你没再提住所。',
          delta: { money: -4200, mood: 2, skill: 1 },
        }],
      },
      {
        label: '先用桶接着，等下轮到账再修',
        detail: '现金留在公司能看见的地方',
        outcomes: [{
          weight: 1,
          text: '桶接了十二天。下轮没有这个月到来。你最后还是修了，只是地板多了一圈深色。',
          delta: { money: -6000, mood: -3, health: -1 },
        }],
      },
    ],
  }),

  life('foreign', {
    id: 'romance-foreign-1',
    title: '梁安在重叠的那一小时举起饭团',
    text: '他从邻区派来支援一个季度，每周只有一小时你们都醒着。镜头里他在收工，你在开工。两个人不知怎么都举着便利店的饭团。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '把这小时固定下来，饭团当作开会前的签到',
        detail: '日历多一块不能再排会的时间',
        outcomes: [{
          weight: 1,
          text: '邀请的标题就叫饭团。他在自己的城市里把摄像头对准窗户，说你先听一分钟那边的下班铃。',
          delta: { mood: 7, network: 2, performance: -1 },
          flag: { partner: true },
        }],
      },
      {
        label: '这小时留给交接，饭团的事当没看见',
        detail: '派驻按原计划结束',
        outcomes: [{
          weight: 1,
          text: '交接文档很完整。季度结束那天，他的头像灰了。饭团没有再出现在任何一版纪要里。',
          delta: { performance: 2, mood: -2 },
        }],
      },
    ],
  }),
  life('foreign', {
    id: 'romance-foreign-2',
    title: '饭团会议被总部看成低效',
    text: '梁安的派驻还剩三周。总部问为什么有一小时不产出纪要。他已经在收拾寄回原办公室的纸箱，问这小时还要不要。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-foreign-1', 2)(state),
    choices: [
      {
        label: '纪要照写，饭团改到日历私人那一栏，继续打给梁安',
        detail: '总部能看见产出，这一小时不再公用',
        outcomes: [{
          weight: 1,
          text: '纪要只剩工作。私人日历上的饭团还在。他拆纸箱的速度慢了，说三周后也可以打，只是铃要换一边。',
          delta: { mood: 5, boss: 1, performance: 2 },
        }],
      },
      {
        label: '请经理批准这小时，并写明是跨区交接',
        detail: '名正言顺，也可能被要求取消',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, luck: 0.03 },
            text: '经理批了，条件是每月交一页跨区问题清单。梁安说这页他来写开头，你来写结尾。',
            delta: { boss: 3, mood: 4, network: 2 },
          },
          {
            weight: 2,
            text: '这小时被回收进培训。梁安的纸箱当天封上。清单没有开头。',
            delta: { boss: 1, mood: -5, performance: 1 },
            flag: { partner: false },
          },
        ],
      },
    ],
  }),
  life('foreign', {
    id: 'romance-foreign-3',
    title: '梁安的纸箱已经贴上了回程单',
    text: '派驻结束。回程单上是他原来的城市。你这边有一个同区域的空额，要再驻两年。饭团如果还想继续，就得有一个人换掉下班铃。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-foreign-2', 2)(state),
    choices: [
      {
        label: '申请调去梁安的城市，把两年驻期写进同一份申请',
        detail: '岗位要重批，人可以在同一个时区吃饭',
        outcomes: [{
          weight: 1,
          text: '申请过了。你的下班铃换成了他那边的。登记不是婚礼，是两份工牌终于能放在一张桌上。',
          delta: { mood: 8, performance: -2, network: 3 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '人不调，把饭团改成每月一次的跨区假期',
        detail: '工作留在原地，见面变得很稀',
        outcomes: [{
          weight: 1,
          text: '回程单还是寄出了。日历上每月多了一天不在线的假期。他在那头说，铃不同，饭团还是同一种。',
          delta: { mood: 2, health: 2, boss: 1 },
        }],
      },
    ],
  }),
  life('foreign', {
    id: 'house-foreign-1',
    title: '住房补贴只换一套要再驻一年的公寓',
    text: '补贴办公室把钥匙放在桌上。公寓在驻地，不是你护照上的城市。领了这把钥匙，就要在这里再住满一年，中途调走算违约。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '签下驻地公寓，用存款补上补贴不够的那部分',
        detail: '二十五万补进去，一年内不能把这城从地址栏删掉',
        outcomes: [{
          weight: 1,
          text: '钥匙牌上印着公寓编号，不是你家的门牌。你在阳台上听见的是这城的下班铃，和视频里的那只不是同一只。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '退回钥匙，住宿继续走差旅，不绑这一年',
        detail: '补贴作废，行程仍自由',
        outcomes: [{
          weight: 1,
          text: '钥匙回到托盘。差旅单下一季还是酒店。你没有违约，也没有一个固定的窗。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('foreign', {
    id: 'house-foreign-2',
    title: '总部要看驻地公寓的居住证明',
    text: '审计不认酒店发票了。他们要这套公寓的一年居住证明，和你本月的月结包放在同一封邮件。时差只够你选先回哪一封。',
    urgent: true,
    when: (state) => state.flags.house && after('house-foreign-1', 2)(state),
    choices: [
      {
        label: '先扫描公寓证明，月结注明今晚补齐差额',
        detail: '家先证明，账晚几个小时',
        outcomes: [{
          weight: 1,
          text: '证明过了。月结在你睡觉时被对方收下。回信只有一句：地址栏终于稳定了。',
          delta: { boss: 2, mood: 2, performance: 2 },
        }],
      },
      {
        label: '先锁月结，居住证明等审计第二次要再给',
        detail: '账按时，房子的事可能被写成不合格',
        outcomes: [
          {
            weight: 1,
            text: '月结锁上了。审计第二次才拿走证明，补贴没有追回。你多收到一封措辞很礼貌的提醒。',
            delta: { performance: 3, mood: -2 },
          },
        ],
      },
    ],
  }),
  life('foreign', {
    id: 'house-foreign-3',
    title: '驻地公寓要翻新一个月',
    text: '物业通知：你这层要改管道，钥匙暂时收回。补贴不覆盖这三十天。你的再驻承诺还没到期，人却不能进自己签过的门。',
    urgent: true,
    when: (state) => state.flags.house && after('house-foreign-2', 2)(state),
    choices: [
      {
        label: '自己订三十天的短租，不向总部申请破例',
        detail: '承诺还在，这个月的床不是那套公寓',
        outcomes: [{
          weight: 1,
          text: '短租的窗朝向另一条街。三十天后钥匙回来，门牌没变。你把短租的收据订在居住证明后面，没有寄出。',
          delta: { money: -9000, mood: 1, health: -1 },
        }],
      },
      {
        label: '请总部把这三十天算进差旅，公寓承诺顺延',
        detail: '要看他们认不认物业的通知',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, luck: 0.04 },
            text: '顺延批了。差旅只批了酒店上限。你补了差额，再驻的截止日期在系统里往后挪了一个月。',
            delta: { money: -3000, boss: 2, mood: 2 },
          },
          {
            weight: 2,
            text: '顺延没批。你仍住了酒店，截止日期没动。回到公寓那天，管道是新的，日历是旧的。',
            delta: { money: -12000, mood: -3, boss: -1 },
          },
        ],
      },
    ],
  }),

  life('soe', {
    id: 'romance-soe-1',
    title: '沈书在档案室把缺的那页留到了关门',
    text: '你的{role}材料少一页介绍信。档案室的沈书本来可以下班。她把灯留着，说这页今天不补，下周的报送就对不上号。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '留下来把那页补完，请沈书在登记簿上签收时间',
        detail: '报送能对上，两个人都晚走',
        outcomes: [{
          weight: 1,
          text: '登记簿上的时间是 18:40。她把笔帽扣好，说下次缺页早点来，别让灯单独亮着。',
          delta: { mood: 6, performance: 2, skill: 1 },
          flag: { partner: true },
        }],
      },
      {
        label: '先把缺页的事写成说明，明天再来档案室',
        detail: '今晚能走，报送多一份说明',
        outcomes: [{
          weight: 1,
          text: '说明交上去了。第二天换了值班的人，沈书的登记簿上没有你的名字。',
          delta: { mood: -1, performance: 1 },
        }],
      },
    ],
  }),
  life('soe', {
    id: 'romance-soe-2',
    title: '处长问起档案室那盏亮到很晚的灯',
    text: '报送过了。处长却在会上问：介绍信为什么是下班后补的，档案室的灯是谁批的。沈书坐在列席的最后一排，没抬头。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-soe-1', 2)(state),
    choices: [
      {
        label: '说明是你求她留门，灯的事你写检查，不写她的名字',
        detail: '手续落在你身上，她不必上会解释',
        outcomes: [{
          weight: 1,
          text: '检查不长。处长批了「下不为例」。散会后沈书在走廊把登记簿给你看，18:40 那行她用铅笔加了你的姓。',
          delta: { boss: -1, mood: 5, skill: 1 },
        }],
      },
      {
        label: '请沈书和你一起把留门的原因写成一条制度',
        detail: '灯以后有规矩，两个人都要署名',
        outcomes: [
          {
            weight: 1,
            text: '制度通过了：缺页可以留门到七点，过点要值班记录。她说这比检查好看，也比偷偷等灯结实。',
            delta: { boss: 3, performance: 3, mood: 3, colleague: 2 },
          },
        ],
      },
      {
        label: '告诉处长那只是补材料，请他不必再问人',
        detail: '会能短，沈书会觉得被你隔在门外',
        outcomes: [{
          weight: 1,
          text: '处长不再问。沈书把铅笔那行擦了。档案室的灯此后准点灭，缺页改走第二天。',
          delta: { boss: 2, mood: -5 },
          flag: { partner: false },
        }],
      },
    ],
  }),
  life('soe', {
    id: 'romance-soe-3',
    title: '领证要单位开的介绍信，又是沈书的柜',
    text: '这次缺的不是报送。民政要单位介绍信，介绍信仍从档案室出。沈书可以开，开了之后处室的传阅夹都会看见你们的名字。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-soe-2', 2)(state),
    choices: [
      {
        label: '请沈书按规矩开介绍信，传阅夹该看见就看见',
        detail: '流程完整，整个处室会知道',
        outcomes: [{
          weight: 1,
          text: '介绍信盖了章。传阅夹安静地走完。有人在食堂把你们的碗放在一起，没有再开灯的笑话。',
          delta: { mood: 8, network: 2, boss: 1 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '介绍信先不开，周末的相处继续，不进传阅夹',
        detail: '处室不知道，证也没有',
        outcomes: [{
          weight: 1,
          text: '柜门关上。周末她还是来档案室旁边的邮局等你。没有章，登记簿上也不再需要铅笔。',
          delta: { mood: 3 },
        }],
      },
    ],
  }),
  life('soe', {
    id: 'house-soe-1',
    title: '集资房轮到了你的工号',
    text: '工会把 3 号楼的名单贴在公告栏。你的工号在最后一行。集资款一次交清，房子在单位后面，退房要再排队。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '按工号交集资款，把名字写进 3 号楼',
        detail: '二十五万交给工会，房子和单位只隔一条马路',
        outcomes: [{
          weight: 1,
          text: '收据盖了两个章。钥匙在一个月后发。你从档案楼的窗能看见 3 号楼的脚手架，那是你的层。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '在公告栏写放弃，把工号让给下一位',
        detail: '钱留下，这轮名额作废',
        outcomes: [{
          weight: 1,
          text: '下一位的名字盖住了你的。你仍走原来的通勤。公告栏下一周换了别的通知。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('soe', {
    id: 'house-soe-2',
    title: '3 号楼的钥匙要一张单身或已婚证明',
    text: '工会发钥匙的窗口多了一栏。证明仍要从档案室开。你交过集资款，人却还进不了已经写着工号的那扇门。',
    urgent: true,
    when: (state) => state.flags.house && after('house-soe-1', 2)(state),
    choices: [
      {
        label: '按你现在的情况开证明，不多写也不少写',
        detail: '钥匙能拿，栏里是实话',
        outcomes: [{
          weight: 1,
          text: '证明和收据钉在一起。钥匙到手的重量和工牌差不多。3 号楼的门开了，里面还有工会没撤的涂料味。',
          delta: { mood: 4, skill: 1 },
        }],
      },
      {
        label: '请窗口先凭集资收据发钥匙，证明下周补',
        detail: '要看窗口肯不肯通融',
        outcomes: [
          {
            weight: 3,
            favor: { network: 0.03, luck: 0.04 },
            text: '窗口让你写了补交日期。你先进了门。证明下周补上时，栏里一个字都没改。',
            delta: { mood: 3, network: 2 },
          },
          {
            weight: 2,
            text: '窗口不通融。钥匙又在柜子里躺了一周。涂料味你是站在楼下闻到的。',
            delta: { mood: -3 },
          },
        ],
      },
    ],
  }),
  life('soe', {
    id: 'house-soe-3',
    title: '3 号楼的邻居在楼道里讨论你的灯',
    text: '邻居是另一处室的。他们说你这层夜里还亮，像把加班带进了集资房。楼道会要你表个态：灯是自家的，还是单位的。',
    urgent: true,
    when: (state) => state.flags.house && after('house-soe-2', 2)(state),
    choices: [
      {
        label: '在楼道会上说明，回家后的灯不代表还在办事',
        detail: '邻居会知道你的作息，房子仍是房子',
        outcomes: [{
          weight: 1,
          text: '没人要求你十点关灯。有人散会时说，脚手架拆了之后，这层终于像住人的。',
          delta: { mood: 3, network: 2, colleague: 1 },
        }],
      },
      {
        label: '把夜里要处理的材料留在单位，3 号楼只留一盏小灯',
        detail: '楼道安静，有些活第二天才能做',
        outcomes: [{
          weight: 1,
          text: '小灯足够找钥匙。第二天桌上的材料还在原处。邻居没再开会，你的早晨多出一段不亮的路。',
          delta: { health: 3, performance: -1, mood: 2 },
        }],
      },
    ],
  }),

  life('outsource', {
    id: 'romance-outsource-1',
    title: '唐小满的工牌和你的同一天失效',
    text: '她是另一家乙方的测试，工位在过道对面。两张临时卡一起亮起红灯。园区门口的风很大，保安说今天只能进一个公司的人。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '跟唐小满一起在门口把两家公司的值班电话打完',
        detail: '进门会晚，两个人都知道对方的合同期限',
        outcomes: [{
          weight: 1,
          text: '两家都派了人。进门时她把失效的卡和你的卡叠在一起，说下一次到期日，别再只靠保安记得。',
          delta: { mood: 6, network: 3, performance: -1 },
          flag: { partner: true },
        }],
      },
      {
        label: '先打自己公司的电话，请她去便利店等',
        detail: '你能进去，她这阵要自己想办法',
        outcomes: [{
          weight: 1,
          text: '你进去了。便利店的窗里没有她。对面工位第二天空着，临时卡没有再叠到一起。',
          delta: { performance: 2, mood: -3 },
        }],
      },
    ],
  }),
  life('outsource', {
    id: 'romance-outsource-2',
    title: '甲方不许两家乙方的人一起出现在周报里',
    text: '有人看见你和唐小满一起出园区。甲方发来一句：接口人不要串。她的测试账号明天评审，你的提交也在同一页。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-outsource-1', 2)(state),
    choices: [
      {
        label: '周报里把两家的名字分开写，晚饭改到园区外',
        detail: '交付看不出串线，人还见面',
        outcomes: [{
          weight: 1,
          text: '评审按两份材料过了。园区门外的面馆没有工牌阅读器。她说这样的周报，她能签。',
          delta: { mood: 4, performance: 2, boss: 1 },
        }],
      },
      {
        label: '请双方经理写明，私人往来不进项目群',
        detail: '要白纸黑字，也可能被要求保持距离',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, network: 0.02 },
            text: '两封邮件都回了「项目外自行把握」。她把邮件转给你，主题空着，只留了面馆的地址。',
            delta: { boss: 2, mood: 3, network: 2 },
          },
          {
            weight: 2,
            text: '甲方回的是禁止。对面工位被调到另一层。临时卡不再同一天失效，因为她的卡先被收回了。',
            delta: { boss: -2, mood: -5, performance: 1 },
            flag: { partner: false },
          },
        ],
      },
    ],
  }),
  life('outsource', {
    id: 'romance-outsource-3',
    title: '唐小满的乙方先撤场',
    text: '她的公司从名单上消失，你的门禁还亮着。撤场当天她在收拾对面的抽屉。甲方问你接口还稳不稳定，她问你晚上还出不出园区。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-outsource-2', 2)(state),
    choices: [
      {
        label: '接口仍按文档交接，下班后跟唐小满把抽屉里的私人物品分开',
        detail: '项目不断，人也不写进交接单',
        outcomes: [{
          weight: 1,
          text: '交接单上没有她的私人钥匙。钥匙在园区外交给你。她说下一份合同还不知道在哪，人先不撤。',
          delta: { mood: 6, performance: 3, network: 2 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '请她把简历投来你这家乙方，工位可以相邻但不进同一份周报',
        detail: '要看你们公司还有没有名额',
        outcomes: [
          {
            weight: 1,
            text: '名额有一个。她的新工牌和你的不是同一天到期。周报仍分开，抽屉终于在同一侧。',
            delta: { mood: 5, colleague: 2, boss: 1 },
            flag: { partner: true },
          },
        ],
      },
    ],
  }),
  life('outsource', {
    id: 'house-outsource-1',
    title: '楼梯房的房东只认驻场这一年',
    text: '园区后面有一间没有电梯的房子。房东说可以过户，但合同写明：甲方若提前撤场，他不负责你还要不要这座城。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '买下楼梯房，把撤场风险写进自己的预算而不是房东的',
        detail: '二十五万留下，城还在不在要看甲方',
        outcomes: [{
          weight: 1,
          text: '房产证上的地址离工位二十分钟。房东把「撤场与否与售方无关」念了一遍，你签了。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '不买，继续住公司订的短租，箱子始终装着',
        detail: '随时能走，也没有自己的地址',
        outcomes: [{
          weight: 1,
          text: '短租续了一个月。箱子没打开。房东把楼梯房挂给了下一家乙方。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('outsource', {
    id: 'house-outsource-2',
    title: '甲方搬了园区，楼梯房还在原地',
    text: '新工位在城的另一头。你的房产证没有跟着门禁迁移。早上的路程从二十分钟变成两小时，房东的那句免责开始像预言。',
    urgent: true,
    when: (state) => state.flags.house && after('house-outsource-1', 2)(state),
    choices: [
      {
        label: '房子不住人，改成你的落脚点，工作日住新园区附近',
        detail: '多一笔租金，楼梯房不卖',
        outcomes: [{
          weight: 1,
          text: '工作日的床是租的。周末你回到楼梯房，门禁卡换了，钥匙没有。两小时的路只在周五晚上走。',
          delta: { money: -6000, health: 2, mood: 1 },
        }],
      },
      {
        label: '向驻场经理申请就近的班次，继续从楼梯房出发',
        detail: '班次不一定批，房子才值得',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, luck: 0.03 },
            text: '有一个不需要天天到新园区的支持班给你。楼梯房的灯工作日也亮。两小时的路留给了别人。',
            delta: { boss: 2, mood: 4, performance: 1 },
          },
          {
            weight: 2,
            text: '班次没批。你还是搬了周中的行李。楼梯房周三黑着，像一份还没验收的交付。',
            delta: { mood: -3, health: -3, performance: 2 },
          },
        ],
      },
    ],
  }),
  life('outsource', {
    id: 'house-outsource-3',
    title: '撤场名单下来时，楼梯房不在名单上',
    text: '人可以走，房子不能刷门禁离开。甲方的补偿算到工牌，不算到房产证。你得决定这间楼梯房是资产还是行李。',
    urgent: true,
    when: (state) => state.flags.house && after('house-outsource-2', 2)(state),
    choices: [
      {
        label: '房子留下出租，人按撤场名单走',
        detail: '城里还剩一把钥匙，人自由了',
        outcomes: [{
          weight: 1,
          text: '租客是新来的乙方。你把房东当年的那句免责抄给了他。自己的箱子这次是真的合上了。',
          delta: { money: 8000, mood: 2, network: 1 },
        }],
      },
      {
        label: '人留下找下一份驻场，楼梯房继续当地址',
        detail: '不跟这张撤场名单，工作要自己找',
        outcomes: [{
          weight: 1,
          text: '下一份合同在同城。地址栏你填了楼梯房。新工牌的到期日和房子无关，这是头一回。',
          delta: { mood: 3, performance: -1, network: 2 },
          flag: { hunted: true },
        }],
      },
    ],
  }),

  life('aquarium', {
    id: 'romance-aquarium-1',
    title: '顾南请你帮忙开药品柜',
    text: '闭馆后兽医室的灯还亮着。夜班兽医顾南打不开最高一层柜门，里面是明天要用的药，不是展池里的任何一位。她看见你的{role}钥匙串，问上面有没有一把通用的。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '留下找到能开的办法，并把柜门的故障写进值班记录',
        detail: '闭馆后多留一阵，药明天取得到',
        outcomes: [{
          weight: 1,
          text: '柜门是合页松了，不是钥匙的问题。她在值班记录你的名字旁边加了一句：人不值班，但柜门归他。',
          delta: { mood: 6, skill: 2, health: -1 },
          flag: { partner: true },
        }],
      },
      {
        label: '把维修电话给她，自己去赶末班',
        detail: '记录上不会有你，车能赶上',
        outcomes: [{
          weight: 1,
          text: '维修第二天来了。值班记录里没有你的名字。兽医室的灯你后来只在路过时看见。',
          delta: { mood: -1 },
        }],
      },
    ],
  }),
  life('aquarium', {
    id: 'romance-aquarium-2',
    title: '顾南的季节合同快到期了',
    text: '柜门已经修好。她的合同只覆盖旺季。淡季的兽医室会锁上，钥匙交回馆长。她问你：记录上那句「柜门归他」，淡季还算不算。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-aquarium-1', 2)(state),
    choices: [
      {
        label: '请馆长把顾南的淡季排进门诊支援，不是展池值班',
        detail: '名额要馆长点头，她不必去表演',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, network: 0.02 },
            text: '馆长批了每周两天门诊。兽医室淡季也开一条缝。她说柜门那句可以留着，不用改成告别。',
            delta: { boss: 2, mood: 5, network: 2 },
          },
          {
            weight: 2,
            text: '馆长说淡季没有这张预算。她把值班记录的那一句划掉，划得很轻，药柜钥匙先交了。',
            delta: { boss: 1, mood: -4 },
            flag: { partner: false },
          },
        ],
      },
      {
        label: '不找馆长，淡季你去她下一个短期岗所在的城看她',
        detail: '工作不绑在一起，路费和时间是你的',
        outcomes: [{
          weight: 1,
          text: '她把下一站的地址写在药柜备忘背面。淡季的灯会灭。你请了两天假，假条事由写的是出门，没有写馆。',
          delta: { mood: 3, money: -800, health: 1 },
        }],
      },
    ],
  }),
  life('aquarium', {
    id: 'romance-aquarium-3',
    title: '顾南问淡季的地址要不要写成同一处',
    text: '门诊支援保住了，或者你已经跑过一趟。新的一年合同要填居住地址。她的笔停在那一栏，兽医室的柜门在你们身后关好了。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-aquarium-2', 2)(state),
    choices: [
      {
        label: '两份合同填同一个地址，柜门的记录不必再改',
        detail: '地址公开在人事表上，人不用分两地',
        outcomes: [{
          weight: 1,
          text: '人事表并排印了两个名字。她把药柜备用钥匙放进你的钥匙串，这次不是因为门打不开。',
          delta: { mood: 8, network: 1 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '地址各写各的，门诊日晚上仍一起锁兽医室',
        detail: '表上是同事，锁门的时间是你们的',
        outcomes: [{
          weight: 1,
          text: '两栏地址不同。闭馆后的最后一件事仍是听她把柜门扣上。钥匙串没有合并，步骤合并了。',
          delta: { mood: 4 },
        }],
      },
    ],
  }),
  life('aquarium', {
    id: 'house-aquarium-1',
    title: '馆后宿舍可以一次买断',
    text: '2 层靠水泵的那间，馆方不再安排值班住，改成卖给员工。夜里管道会响。城里另有安静的房子，贵，也不在闭馆后的路上。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '买断馆后 2 层，接受水泵的夜声',
        detail: '二十五万，下班不用再赶末班',
        outcomes: [{
          weight: 1,
          text: '宿舍的窗对着馆的后门。水泵第一夜很吵。你把闭馆钥匙和房门钥匙分了两个口袋，才没有摸错。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '不买宿舍，继续住离馆远、夜里安静的地方',
        detail: '末班还得赶，睡眠是自己的',
        outcomes: [{
          weight: 1,
          text: '2 层后来给了别人。你的末班还在。夜里没有水泵，早晨要更早出门。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('aquarium', {
    id: 'house-aquarium-2',
    title: '水泵夜修，敲的是你宿舍的门',
    text: '管道在墙里响得不正常。维修找值班室，值班室说业主在 2 层。你既是买下这间的人，也是明天还要开门迎客的人。',
    urgent: true,
    when: (state) => state.flags.house && after('house-aquarium-1', 2)(state),
    choices: [
      {
        label: '起来开门，让维修进管道井，明天的开馆你仍到',
        detail: '这一夜短，馆不用因为你的墙停业',
        outcomes: [{
          weight: 1,
          text: '井盖揭开又盖上。水泵恢复成原来那种能睡的响。你在开门前十分钟还是站到了岗位上。',
          delta: { health: -3, performance: 2, mood: 1 },
        }],
      },
      {
        label: '请维修天亮再来，这一夜你去馆内值班室睡',
        detail: '宿舍先安静，值班室的床不是你买的',
        outcomes: [{
          weight: 1,
          text: '天亮后管子好了。值班室的折叠床让你腰疼。2 层还是你的，只是你开始懂它也会叫你加班。',
          delta: { health: -2, mood: -2, boss: 1 },
        }],
      },
    ],
  }),
  life('aquarium', {
    id: 'house-aquarium-3',
    title: '淡季馆长想短租你的宿舍给实习讲解',
    text: '旺季过去，2 层空出半个床位就能多留一个实习。馆长问你肯不肯在淡季把宿舍借给馆里，租金走公对公，水泵的夜声要提前告诉对方。',
    urgent: true,
    when: (state) => state.flags.house && after('house-aquarium-2', 2)(state),
    choices: [
      {
        label: '淡季借出，合同写明水泵、钥匙和你回住的日期',
        detail: '房子有人气，你要另找几周的地方',
        outcomes: [{
          weight: 1,
          text: '实习的人在备注里写：响，但能睡。淡季结束你搬回来，杯架被人擦过，钥匙仍分两个口袋。',
          delta: { money: 5000, mood: 2, network: 2 },
        }],
      },
      {
        label: '不借，淡季的 2 层留给自己把觉补上',
        detail: '馆少一个床位，你的夜是完整的',
        outcomes: [{
          weight: 1,
          text: '馆长没再问。实习住进了别处。你在没有游客的早晨把窗打开，水泵声第一次像背景而不是召唤。',
          delta: { health: 4, mood: 3, boss: -1 },
        }],
      },
    ],
  }),

  life('studio', {
    id: 'romance-studio-1',
    title: '裴声说对讲机在你包里',
    text: '通告上多出来的名字是场记裴声。她不是来要戏份的。昨天你借走的对讲机没还，今天的第一条如果没有它，副导会先找她。',
    minQuarter: 4,
    weight: 3,
    choices: [
      {
        label: '把对讲机送回裴声手里，并听她讲今天的场次顺序',
        detail: '第一条能开，你少一次被点名',
        outcomes: [{
          weight: 1,
          text: '顺序比通告清楚。她在你的名字旁边画了个小圈，说圈不是角色，是「东西在谁那儿」。',
          delta: { mood: 6, performance: 2, colleague: 2 },
          flag: { partner: true },
        }],
      },
      {
        label: '把对讲机交给副导，不找裴声解释',
        detail: '机器回到组里，人情没有',
        outcomes: [{
          weight: 1,
          text: '副导拿到了机器，也拿到了理由责备场记。裴声的小圈没有画。之后通告上你的名字旁边是空的。',
          delta: { boss: 1, mood: -3, colleague: -2 },
        }],
      },
    ],
  }),
  life('studio', {
    id: 'romance-studio-2',
    title: '杀青通告上没有裴声的回程',
    text: '戏拍完了。她的小圈还在旧通告上，新的一张只写了器材归还。对讲机已经入库。她问你杀青夜留不留，留的话不要再把她写成器材负责人。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-studio-1', 2)(state),
    choices: [
      {
        label: '杀青夜留下，通告的备注改成送她，不改成还机器',
        detail: '组可以散，这句话先说清',
        outcomes: [{
          weight: 1,
          text: '备注改了。饭是组里最后一顿，话不是。她把画过小圈的那页通告折进本子，本子不交道具。',
          delta: { mood: 6, colleague: 2, health: -1 },
        }],
      },
      {
        label: '跟她一起把器材单签完再走，杀青夜不去',
        detail: '账目干净，夜晚各过各的',
        outcomes: [{
          weight: 1,
          text: '单子签完，对讲机的行是平的。她说这样也好。折叠的通告没有给你看。人还在城里，只是不在这顿饭上。',
          delta: { performance: 2, mood: 1, skill: 1 },
        }],
      },
      {
        label: '告诉裴声下一组你会很忙，圈不必再画',
        detail: '这条线停在杀青',
        outcomes: [{
          weight: 1,
          text: '她把旧通告放进回收。下一张通告上没有小圈，也没有多出来的名字。对讲机的故事到入库为止。',
          delta: { mood: -4, performance: 1 },
          flag: { partner: false },
        }],
      },
    ],
  }),
  life('studio', {
    id: 'romance-studio-3',
    title: '下一组在外地，裴声问名字写不写进家属栏',
    text: '新通告的差旅要填同行人。制片把家属栏空着推过来。裴声人在这城，戏在三百公里外。她说可以去，但不要再用「场记在就可以」把她算进器材。',
    urgent: true,
    when: (state) => state.flags.partner && !state.flags.married && after('romance-studio-2', 2)(state),
    choices: [
      {
        label: '家属栏写下裴声，差旅和场次分开两张表',
        detail: '她能去，身份不再是多出来的场记',
        outcomes: [{
          weight: 1,
          text: '两张表都过了。外地的通告上她的名字在生活栏，不在器材栏。小圈不用再画。',
          delta: { mood: 8, money: -1500, network: 1 },
          flag: { married: true, partner: true },
        }],
      },
      {
        label: '家属栏空着，约好这组结束再在这城见面',
        detail: '通告干净，三个月见不到',
        outcomes: [{
          weight: 1,
          text: '栏是空的。她没上这趟车。你在外地的通告背面仍留着旧的小圈复印件，没有交到剧务。',
          delta: { mood: 1, performance: 2 },
        }],
      },
    ],
  }),
  life('studio', {
    id: 'house-studio-1',
    title: '这套老楼不跟组走',
    text: '杀青奖够你补上尾款的缺口。老楼在城里，下一组戏在外地。钥匙留下，人要出车。房东说：戏可以散，房产证不收通告。',
    urgent: true,
    minQuarter: 8,
    when: canBuy,
    choices: [
      {
        label: '用杀青奖和存款买下老楼，接受它不出现在通告上',
        detail: '二十五万出去，组散了还有门',
        outcomes: [{
          weight: 1,
          text: '房产证的地址写不进场景表。你把钥匙留在城里的抽屉，自己先上了去外地的车。',
          delta: PRICE,
          flag: { house: true },
        }],
      },
      {
        label: '奖金存着，继续住组里包的房间',
        detail: '钱跟着人走，没有固定地址',
        outcomes: [{
          weight: 1,
          text: '包住的房间下一组还会有。老楼卖给了别人。你的箱子仍按通告搬家。',
          delta: KEEP,
        }],
      },
    ],
  }),
  life('studio', {
    id: 'house-studio-2',
    title: '老楼的水管是邻居来电才知道的',
    text: '你在外地组里过了三周。城里的邻居打电话：天花板在滴。通告上今天还有夜戏。老楼没有剧务，只有你的名字在房产证上。',
    urgent: true,
    when: (state) => state.flags.house && after('house-studio-1', 2)(state),
    choices: [
      {
        label: '请一天假回城关掉总阀，夜戏的位请场务标成空镜',
        detail: '戏会少你一个白天，房子不再滴',
        outcomes: [{
          weight: 1,
          text: '总阀关上，师傅约在明天。你连夜赶回组。空镜用了，邻居说天花板停了。通告上你的名字缺了半天，房子没缺主人。',
          delta: { money: -2000, performance: -2, mood: 2, health: -2 },
        }],
      },
      {
        label: '把钥匙寄给邻居，请他先找师傅，费用你远程付',
        detail: '人留在组里，房子交给一个愿意帮忙的人',
        outcomes: [
          {
            weight: 1,
            text: '邻居找到了师傅。账单发到你手机上。夜戏没停。回到老楼时，天花板有一块新的，比旧的白。',
            delta: { money: -3500, network: 2, mood: 1, performance: 2 },
          },
        ],
      },
    ],
  }),
  life('studio', {
    id: 'house-studio-3',
    title: '下一组开拍前，老楼要不要租给场务',
    text: '又要出车三个月。场务想在你出组时租老楼，租金按月，条件是不改你留下的地址标签。杀青奖买的那扇门，第一次可能住进别人。',
    urgent: true,
    when: (state) => state.flags.house && after('house-studio-2', 2)(state),
    choices: [
      {
        label: '租给场务，合同写清地址标签、植物和回城日期',
        detail: '三个月有租金，抽屉要先锁上',
        outcomes: [{
          weight: 1,
          text: '场务按月把租金打来，还附了一张没动过的标签照片。你在外地的通告上仍写着城里的地址，只是暂时不回去睡。',
          delta: { money: 7000, mood: 2 },
        }],
      },
      {
        label: '不租，老楼空着，钥匙继续留在那个抽屉',
        detail: '没有租金，也没有人动你的标签',
        outcomes: [{
          weight: 1,
          text: '抽屉没打开。三个月后你回来，灰有一点，地址标签还在原处。这套不跟组走的房子，终于自己等了你一次。',
          delta: { mood: 4, health: 1 },
        }],
      },
    ],
  }),
]
