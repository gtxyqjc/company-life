import type { EventDef, GameState, Memory } from './types'
import { CAREER_FINALES, COMPANY_STORIES } from './career-stories'
import { WORKPLACE_EVENTS } from './workplace-events'

function remembers(memory: Memory) {
  return (state: GameState) => state.quartersPlayed - (state.memories?.[memory] ?? Infinity) >= 2
}

export const CALM_EVENT: EventDef = {
  id: 'calm',
  title: '难得安静的一季',
  text: '下午三点，最后一个会取消了。日历空着，茶还是热的。',
  weight: 0.65,
  choices: [
    {
      label: '翻出上次没看懂的操作手册，再试一遍',
      detail: '专业会涨，日子过得没那么松',
      outcomes: [
        {
          weight: 1,
          text: '你把安静换成了本事。季末的你看文档更快了，也更不想说话。',
          delta: { skill: 6, performance: 4, mood: -2 },
          flag: { overtime: false },
        },
      ],
    },
    {
      label: '把下班闹钟打开，今晚回家做饭',
      detail: '把加班体质先放下',
      outcomes: [
        {
          weight: 1,
          text: '你开始在天还亮着的时候出地铁。绩效没人鼓掌，睡眠先鼓了掌。',
          delta: { health: 8, mood: 8, performance: -6, boss: -2 },
          flag: { overtime: false },
        },
      ],
    },
    {
      label: '问邻座还有哪份表没填，接一份过来',
      outcomes: [
        {
          weight: 1,
          text: '你没成为英雄，只是让两个人准时下班。茶水间开始有人给你留座位。',
          delta: { network: 6, colleague: 6, performance: 2, mood: 2 },
        },
      ],
    },
  ],
}

export const EVENTS: EventDef[] = [
  ...COMPANY_STORIES,
  ...CAREER_FINALES,
  ...WORKPLACE_EVENTS,
  {
    id: 'newbie-walkthrough', title: '小许在你讲错的时候举了手',
    text: '你正给一屋子人演示流程，小许举起手。屏幕上那一步，恰好是你当年带他走过的。上周它改了。',
    once: true, urgent: true, when: remembers('walkthrough'),
    choices: [
      { label: '把翻页笔递给小许', outcomes: [{ weight: 1, text: '他接过去，先教大家怎么撤回刚才那一步。台下响起一片很整齐的鼠标声。', delta: { colleague: 5, network: 2 } }] },
      { label: '让大家先别点，自己从头走一遍', outcomes: [{ weight: 1, text: '原来点错了也有回头路。散会时，小许把那一页拍走，说这个错值得留给下届看。', delta: { skill: 4, performance: 3 } }] },
    ],
  },
  {
    id: 'newbie-bookmarks', title: '小许带来了《死链名录》',
    text: '当初你发给小许的链接，他逐个点过。今天他带着一张表回来，其中三个入口绕一圈还能回到第一个。',
    once: true, urgent: true, when: remembers('bookmarks'),
    choices: [
      { label: '陪他逐个敲门，找页面的主人', outcomes: [{ weight: 1, text: '两个人敲到财务，发现最后一页归一位已经退休的会计。她在电话里一字不差地背出了报销流程。', delta: { network: 5, colleague: 3 } }] },
      { label: '把循环路线画成寻路题，请下一批新人试走', outcomes: [{ weight: 1, text: '试走的人在第一个路口就停了：「我连账号都没有。」小许默默给地图加了个起点。', delta: { skill: 4, performance: 2 } }] },
    ],
  },
  {
    id: 'newbie-first-task', title: '小许也有了一个新人',
    text: '小许把当年接手的那个小问题写进了入职练习。轮到他带人，他拿着答案来问你：「我该憋到什么时候？」',
    once: true, urgent: true, when: remembers('firstTask'),
    choices: [
      { label: '坐到最后一排，陪他一起憋', outcomes: [{ weight: 1, text: '新人交了第三种答案。小许低头看了看自己的两种，把讲义最后一页撕了。', delta: { colleague: 4, skill: 3 } }] },
      { label: '找个信封，把答案封好交给新人', outcomes: [{ weight: 1, text: '那人一整天没拆。下班前你看见信封上的字：「实在没辙了再开。」', delta: { mood: 4, network: 2 } }] },
    ],
  },
  {
    id: 'fish-diary-visit', title: '石斑鱼的观察员又来了',
    text: '上次写观察日记的小朋友这回带了全班。二十多支铅笔举在玻璃前。饲养员问你：「它要是睡一下午呢？」',
    companies: ['aquarium'], once: true, urgent: true, when: remembers('fishDiary'),
    choices: [
      { label: '请全班轮流值班，记下它第一次动', outcomes: [{ weight: 1, text: '等到第三组，鱼动了一下左鳍。记录员把时间写到秒，划了两道下划线。', delta: { skill: 3, colleague: 4 } }] },
      { label: '让饲养员坐到玻璃这边，也领张观察纸', outcomes: [{ weight: 1, text: '孩子们画鱼，师傅画孩子。收作业时，两边都说对方今天特别活跃。', delta: { mood: 5, network: 3 } }] },
    ],
  },
  CALM_EVENT,
  {
    id: 'req-change',
    title: '需求在下班后更新了',
    text: '晚上九点四十，文档多出一节「顺便」。产品说只是微调。微调从按钮蔓延到了数据库。群里已经有人回了「收到」。',
    roles: ['dev', 'pm', 'design', 'qa'],
    choices: [
      {
        label: '今晚就改完',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.05, luck: 0.25 },
            text: '你把「顺便」按进了主干。第二天站会上，有人第一次念对了你的名字。',
            delta: { performance: 10, skill: 4, health: -8, mood: -5, boss: 6 },
            flag: { overtime: true },
            gossip: '听说有人昨晚把需求啃完了。',
          },
          {
            weight: 3,
            text: '改到一点，环境回滚了。你的名字出现在时间线第一行，字体还加粗了。',
            delta: { performance: -6, health: -10, mood: -8, blame: 1, boss: -4 },
            flag: { overtime: true },
            gossip: '昨晚的上线，今早变成了复盘。',
          },
        ],
      },
      {
        label: '写清排期，周一再动',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03 },
            text: '你发了一张表。对方沉默十分钟，回了个「行」。这个「行」比掌声值钱。',
            delta: { performance: 4, mood: 4, boss: 3, skill: 2 },
          },
          {
            weight: 2,
            text: '表被转了上去。批注只有两个字：意识。你盯着这两个字看了很久。',
            delta: { boss: -6, performance: -4, mood: -4 },
            gossip: '有人因为一张排期表被说了意识。',
          },
        ],
      },
      {
        label: '把相关的人拉进语音',
        min: { network: 36 },
        outcomes: [
          {
            weight: 1,
            text: '语音四十分钟。需求缩了回去，对方答应自己去跟业务解释。你保住了这个晚上。',
            delta: { performance: 6, network: 5, colleague: 4, mood: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'blame-mail',
    title: '一封抄送了所有人的信',
    text: '邮件标题是「同步一下」。正文把延期轻轻放在你这边，抄送从你的上级一路抄到了他们的上级。光标在回复框里一闪一闪。',
    choices: [
      {
        label: '逐条对时间线',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04 },
            text: '你贴出了日期和原话。邮件链安静了。有人私下跟你说：写得好，下次别写得这么好。',
            delta: { performance: 4, boss: -2, colleague: -3, mood: -2, skill: 2 },
          },
          {
            weight: 2,
            text: '时间线是对的，读的人却已经站好了队。你赢了事实，输了这个下午。',
            delta: { boss: -6, colleague: -4, mood: -6, blame: 1 },
          },
        ],
      },
      {
        label: '先私下打电话',
        outcomes: [
          {
            weight: 2,
            favor: { network: 0.04 },
            text: '电话里对方松了口，公开回复改成了「共同对齐」。锅还在，只是换成了砂锅，大家一起端。',
            delta: { boss: 2, colleague: 3, mood: 2, network: 3 },
          },
          {
            weight: 2,
            text: '对方说邮件已发出，流程上不好改。你听懂了：流程有时是一种态度。',
            delta: { mood: -5, boss: -3, blame: 1 },
          },
        ],
      },
      {
        label: '认下，换以后的人情',
        outcomes: [
          {
            weight: 1,
            text: '你回复「这块我来补」。信到此为止。补的那些夜，没有再被抄送。',
            delta: { blame: 1, boss: 5, colleague: 4, health: -6, performance: 3 },
            gossip: '那封邮件最后是你接住的。',
          },
        ],
      },
    ],
  },
  {
    id: 'overtime-night',
    title: '灯还亮着的楼层',
    text: '{lead}说今晚最好都在。理由是节点，节点的理由是客户，客户的理由谁也没见过。外卖群已经开始统计甜度和辣度。',
    choices: [
      {
        label: '留下，把活做完',
        outcomes: [
          {
            weight: 1,
            text: '你留下了。凌晨的办公室有一种虚假的战友情，第二天谁也不提。',
            delta: { performance: 8, boss: 6, health: -9, mood: -6, skill: 2 },
            flag: { overtime: true },
          },
        ],
      },
      {
        label: '做完自己的部分就走',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.03 },
            text: '你把自己那块交出去，外套穿上了。没人拦你，也没人送你。工作日没人提起这件事。',
            delta: { performance: 3, health: 2, mood: 3, boss: -3 },
            flag: { overtime: false },
          },
          {
            weight: 2,
            text: '你走的时候，{lead}正好抬头。什么都没说。这种没说，通常会在考核里补上。',
            delta: { boss: -7, performance: -4, mood: -2, health: 3 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '把进度写成所有人能看懂的话',
        min: { skill: 40 },
        outcomes: [
          {
            weight: 1,
            text: '你发了一版真实进度。节点被改到了下周。有人恨你，有人今晚能见到自己的床。',
            delta: { performance: 5, boss: 1, colleague: 5, mood: 4, network: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'caught',
    title: '摸鱼的时候门开了',
    text: '你正把一个视频压到最小。门没有敲。{lead}站在门口，目光在你的屏幕上停留了半秒，那半秒很长。',
    choices: [
      {
        label: '把正在看的东西讲成调研',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.35 },
            text: '你编得又快又圆。对方居然点了头，让你整理成三段发群里。你只好真的去调研。',
            delta: { boss: 2, skill: 2, mood: -2, performance: 2 },
          },
          {
            weight: 3,
            text: '故事讲到一半就破了。对方说「你继续」，语气礼貌，礼貌得很累。',
            delta: { boss: -8, performance: -6, mood: -6 },
            gossip: '有人摸鱼被抓了个正着。',
          },
        ],
      },
      {
        label: '承认，然后把活补上',
        outcomes: [
          {
            weight: 1,
            text: '你说就是在休息。对方愣了一下，留下一句「那休息完把那页做了」。你做了。',
            delta: { boss: 3, mood: 2, performance: 3, health: -3 },
          },
        ],
      },
      {
        label: '把屏幕转过去给对方看个正经页面',
        min: { luck: 4 },
        outcomes: [
          {
            weight: 1,
            text: '你手比脑子快。屏幕上是一页真的文档。对方只说了声「辛苦」，门又关上了。',
            delta: { mood: 4, boss: 1 },
            gossip: '门口那场危机，被一页文档救了。',
          },
        ],
      },
    ],
  },
  {
    id: 'coffee-spill',
    title: '咖啡洒在键盘上',
    text: '一杯美式以缓慢而残忍的方式进入你的键盘。冒烟的味道让半个楼层都闻见了。有人问你要不要先借用备用机，语气里有同情，也有节目效果。',
    once: true,
    choices: [
      {
        label: '自己买一把，今晚继续',
        outcomes: [
          {
            weight: 1,
            text: '新键盘比旧的响。你把损失写成了「设备更新」，心情却没那么容易更新。',
            delta: { money: -800, performance: 3, mood: -4, health: -2 },
          },
        ],
      },
      {
        label: '报修，今天到此为止',
        outcomes: [
          {
            weight: 1,
            text: '工单排到了后天。你获得了一个光明正大的空档，也获得了一点点负罪感。',
            delta: { performance: -3, mood: 5, health: 4 },
          },
        ],
      },
      {
        label: '借同事的备用机，请奶茶还人情',
        min: { network: 28 },
        outcomes: [
          {
            weight: 1,
            text: '备用机有点旧，人情是热的。下午你们居然把一个拖了两周的问题解了。',
            delta: { money: -40, colleague: 5, network: 3, performance: 4, mood: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'weekly',
    title: '周报写到第三行就空了',
    text: '这一周你明明很忙。忙到要写成句子的时候，却只剩下「跟进」「对齐」「推进」。光标停在第三个项目符号后面，像在等一个更体面的你。',
    choices: [
      {
        label: '照实写，包括没做成的',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.025 },
            text: '你写了卡住的原因。{lead}回了句「这样清楚」。清楚在这家公司里，有时是一种夸奖。',
            delta: { boss: 4, performance: 3, skill: 1, mood: 2 },
          },
          {
            weight: 2,
            text: '实话被转发到了更大的群。有人觉得你在抛问题，而抛问题的人通常要负责接住。',
            delta: { boss: -3, blame: 1, mood: -4, performance: -2 },
          },
        ],
      },
      {
        label: '写成进展顺利',
        outcomes: [
          {
            weight: 1,
            text: '句子很光滑。光滑维持到了下周，下周的你得为这些句子找证据。',
            delta: { boss: 2, mood: -3, performance: -2 },
            gossip: '有份周报写得太顺了。',
          },
        ],
      },
      {
        label: '做成一页能看懂的图',
        min: { skill: 45 },
        outcomes: [
          {
            weight: 1,
            text: '一张图比四十行字有用。会短了十一分钟。这十一分钟是你这周最实在的业绩。',
            delta: { performance: 7, skill: 3, boss: 5, colleague: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'teambuild',
    title: '团建投票只剩一个选项',
    text: '选项曾经有三个，现在只剩「郊外剧本杀」。费用公摊一部分。你看了看日历，那个周六本来能用来什么都不做。',
    choices: [
      {
        label: '去，还主动带零食',
        outcomes: [
          {
            weight: 1,
            text: '你在剧本里扮演了一个不太重要的角色，在现实里却被多记住了一点。回来的大巴上有人把肩膀靠了过来。',
            delta: { money: -200, network: 6, colleague: 6, mood: 4, health: -3 },
          },
        ],
      },
      {
        label: '请假，理由写家里有事',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '请假通过了。周六的阳光很好，好得你有点不好意思发给任何人看。',
            delta: { mood: 8, health: 5, colleague: -4, network: -2 },
          },
          {
            weight: 2,
            text: '你没去。周一茶水间的笑话你都接不上。笑话本身不重要，接不上的那几秒很重要。',
            delta: { colleague: -6, network: -4, mood: 3, health: 4 },
            gossip: '团建那天，有个座位是空的。',
          },
        ],
      },
      {
        label: '提议改成工作日下午的饭',
        min: { network: 40 },
        outcomes: [
          {
            weight: 1,
            text: '居然改成了。周六被还了回来。你在组里的位置，从「那个谁」变成了「还挺会安排的谁」。',
            delta: { network: 5, colleague: 5, mood: 6, boss: 2, money: -80 },
          },
        ],
      },
    ],
  },
  {
    id: 'ac-war',
    title: '空调战争',
    text: '靠窗的人裹着围巾，靠机房的人在扇风。遥控器放在谁桌上，谁就拥有这个下午的道德争议。今天它在你桌上。',
    once: true,
    choices: [
      {
        label: '调到一个两边都不满的温度',
        outcomes: [
          {
            weight: 1,
            text: '二十六度。所有人都有一点意见，于是谁也没法把意见变成攻击。你度过了一个普通的下午。',
            delta: { colleague: 4, mood: 2 },
          },
        ],
      },
      {
        label: '站在怕冷的那边',
        outcomes: [
          {
            weight: 1,
            text: '你把温度调高了。靠窗的人给你带了咖啡，靠机房的人给你起了个外号。',
            delta: { colleague: 2, network: 2, mood: -2 },
            gossip: '遥控器引发了一场很小的内战。',
          },
        ],
      },
      {
        label: '把遥控器交还给行政',
        outcomes: [
          {
            weight: 1,
            text: '行政定了一个谁都不能怨你的制度。你失去了权力，也失去了被怨的资格。很划算。',
            delta: { mood: 4, colleague: 1, network: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'microwave',
    title: '微波炉里的鱼',
    text: '十一点五十二分，茶水间升起一种无法被企业文化解释的气味。有人装着没闻见。你的便当还在袋子里，这个点已经不算早。',
    once: true,
    choices: [
      {
        label: '打开窗，什么都不说',
        outcomes: [
          {
            weight: 1,
            text: '风进来了。没人感谢你，但下午的会少了一层味道。你觉得这就是文明。',
            delta: { colleague: 2, mood: 3 },
          },
        ],
      },
      {
        label: '在群里委婉提醒',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '你发了个「鱼也很香，就是会议室离得近」。有人回了道歉表情。危机解除。',
            delta: { colleague: 1, mood: 2, network: 1 },
          },
          {
            weight: 2,
            text: '群里安静了很久，然后有人私聊你：那是处座的鱼。你决定下午去买空气清新剂，也买一点教训。',
            delta: { boss: -4, mood: -3 },
            gossip: '有人在群里评论了那条鱼。',
          },
        ],
      },
      {
        label: '出去吃，把位置让给气味',
        outcomes: [
          {
            weight: 1,
            text: '你在楼下吃了一碗面。阳光普通，面普通，普通得让人想把工位搬到这里来。',
            delta: { money: -35, mood: 6, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'elevator',
    title: '电梯里只有你和领导',
    text: '电梯从负一层往上走。周五要交的样品还没到，周报上却写着「一切正常」。领导收起手机：「最近还顺吧？」',
    choices: [
      {
        label: '告诉领导样品还没到，周五可能交不了',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.03, boss: 0.02 },
            text: '到十八层，你刚好把情况讲完。下午领导把供货商拉进电话，三个人定下了备用交货日。',
            delta: { boss: 8, performance: 5, skill: 2, mood: -2 },
          },
          {
            weight: 2,
            text: '你讲得太满。电梯门开的时候，对方只「嗯」了一声。这个「嗯」轻得像没发生过。',
            delta: { boss: -4, mood: -4 },
          },
        ],
      },
      {
        label: '夸楼下面包店',
        outcomes: [
          {
            weight: 1,
            text: '你们聊了盐面包。第二天对方把一块盐面包放在了前台，说是多买的。你不确定这算不算政治。',
            delta: { boss: 4, mood: 4, network: 1 },
          },
        ],
      },
      {
        label: '看手机，把空间留给对方',
        outcomes: [
          {
            weight: 1,
            text: '十八层很短，也很安全。你没有加分，也没有留下把柄。有些胜利就是什么都没发生。',
            delta: { mood: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'moments',
    title: '朋友圈被同事看见了',
    text: '你发了一句「又是充满意义的一天」，配图是深夜的工位。你以为只有朋友能懂。早上，同组的人给你点了赞，还评论：辛苦，注意身体。',
    once: true,
    choices: [
      {
        label: '删掉',
        outcomes: [
          {
            weight: 1,
            text: '你删了。评论还在通知里。你学会了一件事：发出去的疲惫，会自己长腿。',
            delta: { mood: -3, boss: -1 },
          },
        ],
      },
      {
        label: '回同事一句：「工位灯太好看，多看了一眼」',
        outcomes: [
          {
            weight: 1,
            text: '对方翻出昨晚拍的同款灯，角度刚好相反。原来昨晚就隔着一堵墙，谁也没发现对方还在。',
            delta: { colleague: 3, mood: 3, network: 2 },
          },
        ],
      },
      {
        label: '干脆发一条正经的复盘',
        min: { skill: 48 },
        outcomes: [
          {
            weight: 1,
            text: '你补了一条真正有内容的复盘。赞变多了，私聊也变多了。有人开始觉得你不只是会熬夜。',
            delta: { network: 6, performance: 4, skill: 2, boss: 3 },
            flag: { famous: true },
            gossip: '有条朋友圈，后来在组里被转发了。',
          },
        ],
      },
    ],
  },
  {
    id: 'recruiter',
    title: '猎头的开场白很熟',
    text: '猎头连你手上项目的内部代号都叫得出来。新岗位开价更高，但他只字没提，上一位为什么走。',
    minQuarter: 4,
    choices: [
      {
        label: '接电话，问问这个岗位平时几点下班',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, luck: 0.3 },
            text: '聊完你知道了自己的市场价。这个数字会在以后每一次加班里，轻轻敲你的桌子。',
            delta: { mood: 4, network: 4 },
            flag: { hunted: true },
            gossip: '有人最近总在会议室里压低声音打电话。',
          },
          {
            weight: 2,
            text: '对方的热情在你问到加班之后冷却了。你得到的不是 offer，是一次免费的自我介绍练习。',
            delta: { mood: -2, skill: 1 },
            flag: { hunted: true },
          },
        ],
      },
      {
        label: '拿着这个价回去谈',
        min: { boss: 45 },
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.03, performance: 0.02 },
            text: '{lead}沉默了一阵，答应给你调一档。你留下了，价格也留下了。',
            delta: { boss: -2, mood: 6, performance: 2 },
            payRaise: 0.08,
          },
          {
            weight: 2,
            text: '你被夸了贡献，然后被提醒「公司看重长期主义」。工资没动，长期主义开始看你。',
            delta: { boss: -6, mood: -6, performance: -2 },
          },
        ],
      },
      {
        label: '请猎头安排面试，去新公司谈入职',
        min: { skill: 55 },
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.03, luck: 0.25 },
            text: '流程比想象中短。你交出工牌的那天，新工位的照片先发到了你手机上，窗户朝南。',
            delta: { money: 50000, mood: 12, health: 6 },
            ending: 'hop',
          },
          {
            weight: 2,
            text: '口头 offer 在背调那一步停住了。你还在旧工位上，只是看屏幕的眼神变了。',
            delta: { mood: -8, boss: -4, performance: -3 },
            gossip: '有人的离职，停在了最后一步。',
          },
        ],
      },
    ],
  },
  {
    id: 'rumor',
    title: '裁员名单的传闻',
    text: '传闻没有原文，只有「我听说」。工位一张张空出来的时候，传闻就长得更像新闻。你开始数自己这一年被点名的次数。',
    minQuarter: 3,
    choices: [
      {
        label: '把今年交付过的项目逐项整理给主管',
        outcomes: [
          {
            weight: 1,
            text: '你把这一季做成了能被别人转述的样子。传闻还在，你的名字从传闻里靠了靠后。',
            delta: { performance: 8, skill: 3, health: -6, mood: -4, boss: 4 },
            flag: { overtime: true },
          },
        ],
      },
      {
        label: '跟可信的人交换消息',
        min: { network: 42 },
        outcomes: [
          {
            weight: 1,
            text: '消息很碎，拼起来却够用。你提前知道了哪几个项目安全，并把自己的时间挪了过去。',
            delta: { network: 4, performance: 5, mood: 3, boss: 2 },
          },
        ],
      },
      {
        label: '当没听见，照常下班',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.35 },
            text: '你没参加任何暗线。季度结束时，空出来的不是你的桌子。你不知道这算勇气还是运气。',
            delta: { mood: 6, health: 4, performance: -4 },
          },
          {
            weight: 2,
            text: '你的安静被理解成了可有可无。可有可无的人，在表格里很好被选中。',
            delta: { performance: -8, boss: -5, mood: -6 },
            flag: { pip: true },
            gossip: '传闻过后，有人开始被频繁约谈。',
          },
        ],
      },
    ],
  },
  {
    id: 'newbie',
    title: '新来的人被分到了你旁边',
    text: '小许第一天报到，已经收藏了三份《最新版入职须知》。他推过椅子，小声问你：「这三份连 Wi-Fi 密码都不一样，我信哪份？」',
    once: true,
    minQuarter: 4,
    minRank: 1,
    choices: [
      {
        label: '认认真真带一周',
        outcomes: [
          {
            weight: 1,
            remember: 'walkthrough',
            text: '你带小许把报销走了一遍。周五他独自去财务，回来时顺手捎回了你上个月漏签的单子。',
            delta: { performance: -2, colleague: 6, network: 4, mood: 3, boss: 3, skill: 1 },
            flag: { mentor: true },
          },
        ],
      },
      {
        label: '丢一堆链接，让对方自助',
        outcomes: [
          {
            weight: 1,
            remember: 'bookmarks',
            text: '小许新建了一个收藏夹。下午你路过，看见他在茶水间问人：「这一页写的三楼，指的是搬家前还是搬家后？」',
            delta: { performance: 2, colleague: -4, mood: 1 },
          },
        ],
      },
      {
        label: '让对方先改一个你懒得改的小问题',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            remember: 'firstTask',
            text: '小许修好了表单里那个谁也点不动的勾。午饭前他偷偷点开了三次，专门看那个勾落下去。',
            delta: { performance: 4, colleague: 3, skill: 1 },
          },
          {
            weight: 2,
            remember: 'firstTask',
            text: '小许一改，整张表都不能勾了。你们挨个把格子救回来，复盘记录的署名栏里也挤了两个人。',
            delta: { performance: -4, blame: 1, colleague: -2, mood: -4 },
          },
        ],
      },
    ],
  },
  {
    id: 'cross-team',
    title: '跨部门的会，从对齐开成了对质',
    text: '周五的交付晚了半天。会上两个部门各拿出一份排期，日期都对不上。主管转向你们组：「你们是哪天接到通知的？」',
    choices: [
      {
        label: '把话题拉回事实',
        min: { skill: 42 },
        outcomes: [
          {
            weight: 1,
            text: '你用三个数字把音量按了下去。会后有人加你，说下次这种会想坐你旁边。',
            delta: { performance: 6, network: 5, boss: 4, skill: 2, mood: -2 },
          },
        ],
      },
      {
        label: '替组里解释为什么那天没能交付',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.03 },
            text: '你认下了没提前通知的疏漏，也说清了谁在补救。组里的人出会议室时拍了拍你的椅背。',
            delta: { colleague: 5, boss: 4, blame: 1, mood: -3 },
          },
          {
            weight: 2,
            text: '你说是周四才接到通知。对方投出周二发的邮件，还贴心地放大了收件人那一栏。',
            delta: { boss: -5, performance: -4, blame: 1, mood: -5 },
          },
        ],
      },
      {
        label: '记下两份排期的出入，会后找经手人核对',
        outcomes: [
          {
            weight: 1,
            text: '你在会上当了一块安静的木头。会后你把补丁打好了。功劳不明显，事故也没有长大。',
            delta: { performance: 3, skill: 2, colleague: -1, mood: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'incident',
    title: '线上在晚饭时报警',
    text: '监控先红了，然后是群，然后是电话。有人在问影响面，有人在问谁发的版。你的筷子还夹着一口没吃完的饭。',
    roles: ['dev', 'qa', 'ops'],
    choices: [
      {
        label: '先止血，再解释',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.05 },
            text: '你把开关按下去的时候，手是稳的。事后说明写得很干净。有人记住了你在乱的时候不乱。',
            delta: { performance: 10, skill: 4, boss: 6, health: -6, mood: -4 },
          },
          {
            weight: 2,
            text: '止血的动作带倒了另一块。事故从一页变成了两页，你的名字在两页都出现了。',
            delta: { performance: -6, blame: 1, health: -8, mood: -8, boss: -4 },
          },
        ],
      },
      {
        label: '把现场交代给更熟的人',
        min: { network: 38 },
        outcomes: [
          {
            weight: 1,
            text: '你叫来了真正熟悉那块的人，自己去挡问题。事故停了，功劳被两个人分开拿，拿得很公平。',
            delta: { performance: 5, network: 4, colleague: 5, boss: 3 },
          },
        ],
      },
      {
        label: '先把晚饭吃完，等更明确的告警',
        outcomes: [
          {
            weight: 1,
            text: '告警没有自己变清楚。等你回到座位，时间线里多了一段「响应偏慢」。',
            delta: { health: 2, performance: -7, boss: -5, blame: 1, mood: -4 },
            gossip: '事故那段时间线，有一段空白。',
          },
        ],
      },
    ],
  },
  {
    id: 'retro',
    title: '复盘会需要一个原因',
    text: '昨天发给客户的清单少了一页。群里有人催过「先发再核」，交接表上也没有复核栏。今天白板上只写了三个字：「不追责」。',
    minQuarter: 2,
    choices: [
      {
        label: '在交接表上加一栏，请第二个人核对页数',
        min: { skill: 44 },
        outcomes: [
          {
            weight: 1,
            text: '你改写了那块白板。会结束时，没人被单独留下。这种结果在公司里非常奢侈。',
            delta: { performance: 5, colleague: 6, boss: 3, skill: 2, network: 2 },
          },
        ],
      },
      {
        label: '翻出群聊，念出那句「先发再核」',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2, boss: 0.02 },
            text: '你指出了那个决定。房间凉了一下，然后有人承认了。你获得了尊敬，也获得了一个需要小心的人。',
            delta: { performance: 3, colleague: 2, boss: -2 },
            flag: { rival: true },
          },
          {
            weight: 2,
            text: '你指出了事实。事实被要求「注意场合」。场合这个词，比事实重。',
            delta: { boss: -7, mood: -6, blame: 1 },
            flag: { rival: true },
          },
        ],
      },
      {
        label: '认下没数页码这件事，先给客户补发',
        outcomes: [
          {
            weight: 1,
            text: '你揽了一个不大不小的原因。会散了。晚上有人私聊你：今天谢谢，下次轮到我。',
            delta: { blame: 1, colleague: 6, boss: 2, mood: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'options',
    title: '期权谈话被约在周五下午',
    text: '幻灯片里的曲线一律向右上。对方说这是信任，也是绑定。你看着自己的名字出现在一张还不能换成饭的表格里。',
    once: true,
    minQuarter: 4,
    companies: ['bigtech', 'startup'],
    choices: [
      {
        label: '在期权协议上签字，把它算进年终奖',
        outcomes: [
          {
            weight: 1,
            text: '你签了。曲线还在右上，你的生活还在原地。只是以后有了一个可以跟朋友讲的故事。',
            delta: { equity: 18, mood: 4, boss: 3 },
            gossip: '有人签字的时候，笔顿了一下。',
          },
        ],
      },
      {
        label: '少拿些期权，换一笔现金奖金',
        outcomes: [
          {
            weight: 1,
            text: '你把一部分换成了这个月能花的钱。对方的笑容浅了一点，你的卡深了一点。',
            delta: { money: 18000, equity: 4, boss: -2, mood: 3 },
          },
        ],
      },
      {
        label: '先翻协议，问清离职后还能保留多少期权',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '答案写在附录第七页。你读完了，签了，并且从此知道附录比正文诚实。',
            delta: { equity: 12, skill: 1, mood: 2, network: 1 },
          },
          {
            weight: 1,
            text: '问题让谈话提前结束。你没拿到更多，只拿到一个「你很谨慎」的评价。',
            delta: { boss: -3, equity: 6, mood: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'vest',
    title: '解禁窗口开了十五分钟',
    text: '内网第一次允许员工卖出一部分持股。窗口只开十五分钟，倒计时下面有个「确认卖出」，点之前还得自己输一遍密码。',
    once: true,
    urgent: true,
    minQuarter: 14,
    companies: ['bigtech'],
    when: (s) => s.equity >= 12,
    choices: [
      {
        label: '卖掉，落袋',
        outcomes: [
          {
            weight: 1,
            text: '你卖了。数字落到卡里的时候很安静。你请自己吃了顿好的，然后开始害怕自己会习惯。',
            delta: { money: 160000, equity: -12, mood: 8 },
          },
        ],
      },
      {
        label: '留着，继续赌公司',
        outcomes: [
          {
            weight: 1,
            text: '你关了页面。曲线还在。你的睡眠里开始偶尔出现股价。',
            delta: { equity: 6, mood: -2, performance: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'salary',
    title: '你算了算自己的市场价',
    text: '同组新来的人在闲聊里漏了一个数字。那个数字比你大，入职时间比你短。你看着天花板，天花板没有给出薪酬制度。',
    once: true,
    minQuarter: 4,
    choices: [
      {
        label: '约一次正式谈话',
        outcomes: [
          {
            weight: 2,
            favor: { performance: 0.03, boss: 0.03 },
            text: '你带了结果，没有带委屈。谈话二十分钟，调薪从下个月开始。',
            payRaise: 0.07,
            delta: { mood: 8, boss: 2, performance: 2 },
          },
          {
            weight: 2,
            text: '对方肯定了你的贡献，并建议你把眼光放长远。长远这个词，今天没有汇率。',
            delta: { mood: -7, boss: -2 },
          },
        ],
      },
      {
        label: '先把活做得无法被忽略',
        outcomes: [
          {
            weight: 1,
            text: '你没有谈。你把下一个交付做得又硬又亮。亮的东西，以后谈工资时可以用。',
            delta: { performance: 7, skill: 4, health: -4, mood: -2 },
          },
        ],
      },
      {
        label: '把委屈讲给同事听',
        outcomes: [
          {
            weight: 1,
            text: '同事很同情你，同情完也担心自己。茶水间多了一段关系，工资条没有任何新变化。',
            delta: { colleague: 3, network: 2, mood: -2, boss: -2 },
            gossip: '薪酬的数字，在茶水间走了一圈。',
          },
        ],
      },
    ],
  },
  {
    id: 'age',
    title: '有人在饭桌上开了年龄的玩笑',
    text: '笑话的落点是三十五。所有人都笑了，包括你。笑完之后，筷子都显得有点不知道往哪放。',
    once: true,
    minQuarter: 12,
    choices: [
      {
        label: '举杯问：「三十五有员工餐半价吗？」',
        outcomes: [
          {
            weight: 1,
            text: '最年长的同事举手说要先领半价券。服务员正好端菜进来，认真解释了一遍本店优惠。',
            delta: { colleague: 3, mood: -2, network: 2 },
          },
        ],
      },
      {
        label: '认真问：我们组怎么留人',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.03, network: 0.02 },
            text: '饭桌安静了几秒。后来这事真的进了一次小会。小会没有改变世界，但改变了你在组里的分量。',
            delta: { boss: 4, network: 5, performance: 3, mood: 2 },
            flag: { famous: true },
          },
          {
            weight: 2,
            text: '有人说你太严肃。严肃在饭桌上是一种不合群。你把剩下的饭吃完了。',
            delta: { colleague: -4, mood: -6, boss: -2 },
          },
        ],
      },
      {
        label: '回去更新简历',
        outcomes: [
          {
            weight: 1,
            text: '简历比笑话诚实。你把它存好，没有投。知道自己能走，和真的走，是两种自由。',
            delta: { mood: 3, skill: 1 },
            flag: { hunted: true },
          },
        ],
      },
    ],
  },
  {
    id: 'house',
    title: '中介发来一套能看的',
    text: '户型图被修得很亮。首付的数字也亮着。你在工位上把月供和月薪叠在一起看，叠了三次。',
    once: true,
    urgent: true,
    minQuarter: 8,
    when: (s) => s.money >= 260000 && !s.flags.house,
    choices: [
      {
        label: '付首付',
        outcomes: [
          {
            weight: 1,
            text: '钥匙比工牌重。每个月的工资有了一部分新的去处。你站在空房间里，突然很想睡觉。',
            delta: { money: -250000, mood: 10, health: -2 },
            flag: { house: true },
            gossip: '有人开始研究装修，而不是跳槽。',
          },
        ],
      },
      {
        label: '再租一阵',
        outcomes: [
          {
            weight: 1,
            text: '你把户型图关了。钱还在，选择也还在。你只是还没准备好让一间房子来安排你的季度。',
            delta: { mood: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'date',
    title: '家里给你安排了一顿晚饭',
    text: '对方也在互联网公司，这被双方家长视为一种兼容性。地点在你公司附近，时间卡在一个你可能要加班的周四。',
    once: true,
    minQuarter: 3,
    choices: [
      {
        label: '去，把手机扣过来',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.35 },
            text: '晚饭比预想的好。你们抱怨了各自的周报，抱怨完居然还想再约。',
            delta: { mood: 10, health: 2, performance: -2 },
            flag: { partner: true },
            gossip: '有人周四晚上居然没在工位。',
          },
          {
            weight: 2,
            text: '对方也在看消息。你们礼貌地结束了这顿饭，像结束一场没有结论的评审。',
            delta: { mood: -4, money: -120 },
          },
        ],
      },
      {
        label: '加班，让家里替你道歉',
        outcomes: [
          {
            weight: 1,
            text: '你留下了。项目没有因为你留下而提前结束，晚饭却结束了。',
            delta: { performance: 3, mood: -6, boss: 2, health: -3 },
            flag: { overtime: true },
          },
        ],
      },
    ],
  },
  {
    id: 'wedding',
    title: '婚礼和上线在同一个月',
    text: '请柬已经印了。项目组的日历也印了，虽然它不是印在纸上。两边都觉得自己才是那个不能改期的仪式。',
    once: true,
    urgent: true,
    minQuarter: 6,
    when: (s) => s.flags.partner && !s.flags.married,
    choices: [
      {
        label: '请假，把交接写清楚',
        min: { skill: 40 },
        outcomes: [
          {
            weight: 1,
            text: '你请假的那些天，线上很安静。安静是你写的那份交接带来的。你在婚礼上居然没有看群。',
            delta: { mood: 12, health: 4, performance: 2, colleague: 3, boss: 1 },
            flag: { married: true },
          },
        ],
      },
      {
        label: '婚礼当天远程盯着',
        outcomes: [
          {
            weight: 1,
            text: '你在敬酒的间隙回了三条消息。没人怪你，除了你自己。项目没事，照片里你的眼睛在看别处。',
            delta: { performance: 4, mood: -8, health: -4, boss: 3 },
            flag: { married: true },
          },
        ],
      },
      {
        label: '把上线日期谈走',
        min: { boss: 55 },
        outcomes: [
          {
            weight: 1,
            text: '你把日期谈开了。{lead}说了句「家庭重要」，并且看起来是真的这么想。你记住了这句。',
            delta: { boss: 2, mood: 8, network: 2, performance: -1 },
            flag: { married: true },
          },
        ],
      },
    ],
  },
  {
    id: 'farewell',
    title: '同事的离职饭局',
    text: '要走的人说「都是好聚好散」。散伙饭的菜单却点得很隆重。有人问你要不要一起看看机会，问得很轻。',
    choices: [
      {
        label: '去，认真听',
        outcomes: [
          {
            weight: 1,
            text: '你听到了这家公司在外部被人怎么形容。形容不算残酷，只是没那么神话。你把神话从自己身上拿下来一点。',
            delta: { network: 5, mood: 2, colleague: 3, money: -150 },
            flag: { hunted: true },
          },
        ],
      },
      {
        label: '送个礼物，饭局不去',
        outcomes: [
          {
            weight: 1,
            text: '礼物送到了。人没到。关系保持在刚刚好的距离，这个距离在公司里很安全。',
            delta: { money: -100, colleague: 2, mood: 1 },
          },
        ],
      },
      {
        label: '饭局上帮对方介绍一个位置',
        min: { network: 48 },
        outcomes: [
          {
            weight: 1,
            text: '你牵了根线。后来对方入职了新组，第一件事是回头拉了你一把消息。人脉这种东西，原来会回头。',
            delta: { network: 8, colleague: 4, mood: 4, money: -80 },
          },
        ],
      },
    ],
  },
  {
    id: 'new-boss',
    title: '空降的领导第一天就改了站会',
    text: '新来的人笑容标准，问题也标准：「这件事的负责人是谁？」负责人这个词在会议室里走了一圈，像找一个可以坐下的空位。',
    once: true,
    minQuarter: 4,
    choices: [
      {
        label: '主动认下一块',
        outcomes: [
          {
            weight: 1,
            text: '你认了一块别人都不想碰的。新领导记住了你的名字。你也记住了，被记住是要还的。',
            delta: { boss: 8, performance: 4, health: -4, mood: -2 },
          },
        ],
      },
      {
        label: '先观察两周',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25 },
            text: '你看清了对方在乎什么。两周后你的汇报开始长在那个点上。这不算迎合，这是翻译。',
            delta: { boss: 5, skill: 2, performance: 3 },
          },
          {
            weight: 2,
            text: '你观察的时候，别人已经占好了位置。等你开口，地图画完了。',
            delta: { boss: -4, network: -2, mood: -3 },
            flag: { rival: true },
          },
        ],
      },
      {
        label: '把旧规矩讲清楚，免得一刀切',
        min: { network: 40 },
        outcomes: [
          {
            weight: 1,
            text: '你讲了哪些规矩是真有用的。对方听完，砍掉了一半会。组里第一次觉得变迁不一定是灾难。',
            delta: { boss: 4, colleague: 6, network: 3, mood: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'okr',
    title: 'OKR 还差一个看起来像目标的句子',
    text: '去年的句子今年还能用，这本身就是一种失败。表格在催你。你得写出一个既不会被骂空想、也不会被骂没野心的目标。',
    choices: [
      {
        label: '写成自己真能做到的',
        outcomes: [
          {
            weight: 1,
            text: '目标不高，路径很清。季度末你真的做到了。做到的人，在复盘里反而要解释为什么不多要一点。',
            delta: { performance: 6, skill: 2, boss: 1, mood: 2 },
          },
        ],
      },
      {
        label: '写成会让领导眼前一亮的',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.035, luck: 0.2 },
            text: '句子很亮。你这个季度也被它追着跑，跑到了。亮的东西一旦成真，就会变成你的新地板。',
            delta: { performance: 9, boss: 6, health: -6, skill: 3 },
            flag: { overtime: true },
          },
          {
            weight: 2,
            text: '句子太亮了，亮到季度末只完成了一半。一半在表格里看起来像零。',
            delta: { performance: -6, mood: -6, boss: -4, health: -4 },
          },
        ],
      },
      {
        label: '和组里写成同一条，避免互相撞车',
        min: { network: 34 },
        outcomes: [
          {
            weight: 1,
            text: '你们写成了一条共同的。季度结束时，功劳不好拆开，失败也不好甩给某一个人。',
            delta: { colleague: 5, performance: 4, network: 3, boss: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'ppt',
    title: '汇报被要求「再大气一点」',
    text: '内容昨天已经对过。今天早上的意见是：大气。大气没有单位。你看着那页幻灯片，它明明已经很满了。',
    roles: ['pm', 'design', 'ops', 'sales'],
    choices: [
      {
        label: '重做一版更少字的',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04 },
            text: '你删到只剩一句人话。会上第一次没人问「这页什么意思」。',
            delta: { performance: 7, skill: 3, boss: 5, health: -3 },
          },
          {
            weight: 2,
            text: '你删完，对方说「还是太空了」。大气原来是一种心情，不是一种版式。',
            delta: { mood: -6, health: -4, performance: -2 },
          },
        ],
      },
      {
        label: '问清楚大气指的是哪一个决定',
        outcomes: [
          {
            weight: 1,
            text: '你问到了真正要的那个结论。幻灯片没变大气，会议变短了。你把这算作设计的一种。',
            delta: { performance: 5, boss: 3, mood: 3, skill: 2 },
          },
        ],
      },
      {
        label: '加一页大图，先过这一关',
        outcomes: [
          {
            weight: 1,
            text: '大图很好看。好看让这场会通过了。会后你还是得回去补那句没人敢写的结论。',
            delta: { performance: 3, boss: 2, mood: -2, skill: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'sideproject',
    title: '你的业余作品被领导看见了',
    text: '那个小项目本来只是晚上的一口气。现在它躺在对方的手机里。对方笑着说：公司是不是也可以做一版？',
    once: true,
    roles: ['dev', 'design'],
    choices: [
      {
        label: '谈清楚，做成正式项目',
        min: { skill: 50 },
        outcomes: [
          {
            weight: 1,
            text: '你谈下了署名和排期。业余的一口气变成了工作的一部分。它更大了，也更不再只属于你。',
            delta: { performance: 8, boss: 6, skill: 3, mood: 2, network: 3 },
            flag: { famous: true },
          },
        ],
      },
      {
        label: '婉拒，把它留在下班之后',
        outcomes: [
          {
            weight: 1,
            text: '你说这是自己的练习。对方没再提。你保住了晚上，也知道自己被看过一眼。',
            delta: { mood: 5, boss: -2, skill: 2 },
          },
        ],
      },
      {
        label: '开源出去，顺手写进简历',
        outcomes: [
          {
            weight: 1,
            text: '仓库公开了。星不多，但猎头看得懂。你的晚上仍然是你的，只是多了几个 issue。',
            delta: { network: 5, skill: 4, mood: 4 },
            flag: { hunted: true },
          },
        ],
      },
    ],
  },
  {
    id: 'referral',
    title: '亲戚让你内推一个简历',
    text: '简历和岗位的关系，像两段礼貌但互不认识的自我介绍。家里说「先推上，后面的事后面再说」。后面通常来得很快。',
    once: true,
    choices: [
      {
        label: '如实告诉对方匹配度',
        outcomes: [
          {
            weight: 1,
            text: '你把话讲明白了。家里有点不高兴，你的专业声誉还在。有些不高兴是可以修复的，声誉不一定。',
            delta: { mood: -3, skill: 1, boss: 1 },
          },
        ],
      },
      {
        label: '推上去，并在备注里写实情',
        outcomes: [
          {
            weight: 1,
            text: '备注救了你。面试官知道这是人情，也知道边界在哪。亲戚后来没通过，家里至少觉得你试过。',
            delta: { mood: 2, network: 1, colleague: -1 },
          },
        ],
      },
      {
        label: '硬推，当个人情',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.3 },
            text: '居然过了初面。你松了一口气，又开始担心后头的每一个月。',
            delta: { mood: 3, boss: -2, network: 2 },
          },
          {
            weight: 2,
            text: '面试进行到一半就散了。散的那个场面，后来以故事的形式回到了你的组里。',
            delta: { boss: -6, colleague: -3, mood: -6, blame: 1 },
            gossip: '有一次内推，变成了组里的故事。',
          },
        ],
      },
    ],
  },
  {
    id: 'expense',
    title: '报销被打了回来',
    text: '财务的批注很短：「票据不合规」。那顿跟客户的饭明明是被要求去的。合规这个词现在坐在你的账单旁边。',
    choices: [
      {
        label: '按要求重贴一遍',
        outcomes: [
          {
            weight: 1,
            text: '你重贴了发票、行程和说明。钱回来了。一个晚上就这样交给了胶水。',
            delta: { money: 600, mood: -4, health: -1, skill: 1 },
          },
        ],
      },
      {
        label: '找当时拍板的人一起回复',
        min: { boss: 40 },
        outcomes: [
          {
            weight: 1,
            text: '{lead}回复了财务。票据还是要补，但语气不再像你一个人在违规。',
            delta: { money: 800, boss: 2, mood: 3 },
          },
        ],
      },
      {
        label: '算了，当请大家吃饭',
        outcomes: [
          {
            weight: 1,
            text: '你点了放弃。钱包轻了，心里某种期待也轻了。轻不全是坏事。',
            delta: { money: -900, mood: -2, colleague: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'trip',
    title: '出差通知发在今晚的机票里',
    text: '客户要见「真正做事的人」。真正做事的人被定义成了你。行李箱在公司地下室，你不确定里面还有没有一件能见人的衬衫。',
    once: true,
    roles: ['sales', 'pm', 'ops'],
    choices: [
      {
        label: '去，把问题在现场收掉',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, network: 0.02 },
            text: '你在客户的会议室里把一个拖了两个月的结解开了。回来的时候，组里看你的眼神亮了一档。',
            delta: { performance: 9, network: 6, boss: 6, health: -7, skill: 2 },
          },
          {
            weight: 2,
            text: '现场比邮件更乱。你尽力了，客户还是把语气留在了邮件里。差旅报销倒是很快。',
            delta: { performance: -3, health: -6, mood: -5, money: 500, blame: 1 },
          },
        ],
      },
      {
        label: '让更该去的人去，自己做后援',
        min: { network: 36 },
        outcomes: [
          {
            weight: 1,
            text: '你把前线让给了更熟客户的人，自己在后方把材料补齐。这次交付没有英雄，所以很稳。',
            delta: { performance: 5, colleague: 5, network: 2, mood: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'wfh',
    title: '居家的通知来得突然',
    text: '办公室要封闭检修一周。群里一半人在发工位照片作别，一半人已经开始讨论午饭怎么解决。你的桌子终于可以只属于你。',
    once: true,
    choices: [
      {
        label: '认真在家上班',
        outcomes: [
          {
            weight: 1,
            text: '你发现自己少掉通勤之后，脑子能多盛下一块难的东西。周报因此厚了一点。',
            delta: { performance: 5, skill: 3, health: 4, mood: 4 },
            flag: { remote: true },
          },
        ],
      },
      {
        label: '把生活也安排进去',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '你做饭、散步、把该交的交了。没人觉得你消失，因为你回消息很快。',
            delta: { health: 8, mood: 8, performance: 1 },
            flag: { remote: true, overtime: false },
          },
          {
            weight: 2,
            text: '生活安排得太成功，消息回得太慢。慢在远程里会被放大成一种态度。',
            delta: { health: 6, mood: 4, performance: -6, boss: -4 },
            flag: { remote: true },
            gossip: '远程那周，有人的绿点总是暗的。',
          },
        ],
      },
      {
        label: '申请以后每周留一天在家',
        min: { performance: 60 },
        outcomes: [
          {
            weight: 1,
            text: '申请过了。你的一周从此有了一天不用刷工牌。这一天被你保护得很好。',
            delta: { mood: 8, health: 4, boss: 1 },
            flag: { remote: true },
          },
        ],
      },
    ],
  },
  {
    id: 'credit',
    title: '你的方案出现在别人的汇报里',
    text: '句子几乎没改。署名改了。幻灯片放完，有人鼓掌。鼓掌的时候你的手不知道该放在哪里。',
    choices: [
      {
        label: '会后私下要一个说法',
        outcomes: [
          {
            weight: 2,
            favor: { network: 0.03, boss: 0.02 },
            text: '对方道歉了，并在群里补了一句你的名字。晚了，但是补上了。你决定这事到此为止。',
            delta: { boss: 2, colleague: -2, mood: 2, performance: 3 },
            flag: { rival: true },
          },
          {
            weight: 2,
            text: '对方说「都是团队成果」。团队这个词把你的晚上收了进去，没有再吐出来。',
            delta: { mood: -7, colleague: -4, boss: -2 },
            flag: { rival: true },
          },
        ],
      },
      {
        label: '在更大的会上自己讲下一版',
        min: { skill: 52 },
        outcomes: [
          {
            weight: 1,
            text: '你讲了下一版，讲到谁听了都会知道源头在哪。署名这件事，后来变得不那么重要。',
            delta: { performance: 8, skill: 3, boss: 5, network: 4, mood: 3 },
            flag: { famous: true },
          },
        ],
      },
      {
        label: '算了，记住这个人',
        outcomes: [
          {
            weight: 1,
            text: '你没有揭穿。你只是在以后的合作里，把交付物的名字写在文件名里。文件名比掌声先到。',
            delta: { mood: -3, skill: 2, colleague: -3 },
            flag: { rival: true },
            gossip: '有一页幻灯片的原作者，茶水间都知道。',
          },
        ],
      },
    ],
  },
  {
    id: 'forum',
    title: '匿名论坛在聊你们组',
    text: '帖子半真半假。真的那一半，刚好包括你上周说的一句气话。楼里已经有人在猜工号。',
    once: true,
    minQuarter: 6,
    weight: 0.55,
    choices: [
      {
        label: '让行政去处理，自己不下场',
        outcomes: [
          {
            weight: 1,
            text: '帖子沉了。你也沉了一点。你学会了气话要在走路时说，不要在能被截图的地方说。',
            delta: { mood: -3, boss: -2 },
          },
        ],
      },
      {
        label: '公开把那句话说完，说清楚',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.03, network: 0.03, luck: 0.25 },
            text: '你把半句话补成了一个完整的、站得住的判断。补完之后，连吐槽你的人都开始转发。',
            delta: { network: 8, boss: 2, mood: 4, performance: 3 },
            flag: { famous: true },
            ending: 'famous',
          },
          {
            weight: 3,
            text: '你的澄清被截成了新的图。图比原文传得更远。你这个季度的名字，先红在了不该红的地方。',
            delta: { boss: -8, mood: -8, network: -3, performance: -4 },
            gossip: '那张图，出了公司还在转。',
          },
        ],
      },
      {
        label: '私下找到发帖的人',
        min: { network: 50 },
        outcomes: [
          {
            weight: 1,
            text: '你找对了人。对方删了帖，你没有追打。你们后来甚至能一起吃饭，只是都不再说心里话。',
            delta: { network: 2, mood: 2, colleague: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'fundraise',
    title: '投资人下午要来办公室',
    text: '有人在藏纸箱，有人在补文化墙。你被要求「看起来像一个正在赢的团队」。赢这个字，今天要靠表情演出。',
    companies: ['startup'],
    minQuarter: 2,
    weight: 1.6,
    choices: [
      {
        label: '把真实数据和风险讲圆',
        min: { skill: 46 },
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, luck: 0.3 },
            text: '你没有演戏。你把风险和出路放在同一页。投资人在那一页上停留得最久，钱后来也停留了下来。',
            delta: { runway: 4, equity: 4, performance: 6, boss: 5, mood: 4 },
            gossip: '投资人走的时候，在笑。',
          },
          {
            weight: 2,
            text: '你讲得太真。真让房间冷了。融资没有当场死，只是进入了「再看看」的季节。',
            delta: { runway: -2, mood: -4, boss: -3, performance: 2 },
          },
        ],
      },
      {
        label: '配合演出，先把钱留下来',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25 },
            text: '演出成功。钱进来的那个晚上大家真的高兴。高兴里有一小块是你知道哪些话被说大了。',
            delta: { runway: 3, mood: 3, boss: 3, performance: 2 },
          },
          {
            weight: 2,
            text: '对方问了一个你接不住的细节。纸箱后来又从柜子里拿了出来。',
            delta: { runway: -3, mood: -6, boss: -4, blame: 1 },
          },
        ],
      },
      {
        label: '低调做事，让创始人去讲',
        outcomes: [
          {
            weight: 1,
            text: '你把材料准备好，人退到了后面。融资过了。你的名字没有出现在感谢里，工资倒是准时了。',
            delta: { runway: 3, performance: 3, mood: 1, skill: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'crisis',
    title: '账上的钱开始被按周讨论',
    text: '以前谈的是增长，这周开始谈的是工资日。有人已经在悄悄面试。办公室的灯还开着，只是每个人心里有一张自己的时间表。',
    companies: ['startup'],
    urgent: (s) => s.runway <= 2,
    minQuarter: 4,
    when: (s) => s.runway <= 4,
    choices: [
      {
        label: '留下，跟公司换更多期权',
        outcomes: [
          {
            weight: 1,
            text: '你用留下换了一份更厚的期权。厚是一种安慰，也是一种更紧的绑定。',
            delta: { equity: 12, runway: 1, mood: -2, boss: 5, performance: 3 },
          },
        ],
      },
      {
        label: '帮公司砍掉一块不赚钱的',
        min: { skill: 50 },
        outcomes: [
          {
            weight: 1,
            text: '你提议砍掉的那块，真的被砍了。有人不痛快，账却松了一口气。',
            delta: { runway: 2, performance: 5, colleague: -3, boss: 4, mood: -2 },
          },
        ],
      },
      {
        label: '把自己的下一步先安排好',
        outcomes: [
          {
            weight: 1,
            text: '你更新了简历，也继续上班。两件事同时进行的时候，人会变得很安静。',
            delta: { mood: -3, performance: -2 },
            flag: { hunted: true },
            gossip: '有人的简历，据说已经在外面走了。',
          },
        ],
      },
    ],
  },
  {
    id: 'english',
    title: '英文例会轮到你讲',
    text: '内容你准备好了。语言还在嘴边排队。经理用很慢的语速说了句 take your time。时间这个东西，在会上其实很贵。',
    companies: ['foreign'],
    choices: [
      {
        label: '用短句把结论讲完',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, luck: 0.2 },
            text: '你讲得很短，短到没有给紧张留座位。会后经理说 clear。这个词你决定收藏起来。',
            delta: { performance: 7, boss: 6, skill: 3, mood: 4 },
          },
          {
            weight: 2,
            text: '你卡在一个词上。有人好意地接了过去，好意让你的耳朵热到散会。',
            delta: { mood: -6, boss: -2, performance: -2 },
          },
        ],
      },
      {
        label: '先写在文档里，会上只讲页码',
        outcomes: [
          {
            weight: 1,
            text: '文档比口语完整。会上你只负责带路。带路也是一种表达，而且这次没出错。',
            delta: { performance: 4, skill: 2, boss: 3, mood: 2 },
          },
        ],
      },
      {
        label: '报一个语言班，自己补',
        outcomes: [
          {
            weight: 1,
            text: '你报名了。每周晚上少掉两小时，几个月后例会不再是一种刑罚。',
            delta: { money: -2000, skill: 4, mood: 3, health: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'backchannel',
    title: '正式通知还没发，茶水间已经发过了',
    text: '调动的消息在开水房里被说得有鼻子有眼。红头文件要等下周。你现在知道了，就得决定自己是提前站队，还是假装不知道。',
    companies: ['soe'],
    choices: [
      {
        label: '去跟真正能决定的人打个招呼',
        min: { network: 40 },
        outcomes: [
          {
            weight: 1,
            text: '招呼打得很轻。轻到像闲聊。闲聊结束时，你的名字已经不在要被挪走的那一列里了。',
            delta: { boss: 5, network: 4, performance: 2, mood: 3 },
          },
        ],
      },
      {
        label: '等正式文件',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.3 },
            text: '文件下来的时候，你的岗位没动。你庆幸自己没有提前表演忠诚。',
            delta: { mood: 4, performance: 1 },
          },
          {
            weight: 2,
            text: '文件把你调到了一个更边的位置。边不是惩罚，只是以后要花更多时间走回中心。',
            delta: { boss: -4, mood: -5, network: -3, performance: -2 },
          },
        ],
      },
      {
        label: '把消息告诉可能被影响的同事',
        outcomes: [
          {
            weight: 1,
            text: '你私下提醒了两个人。他们记下了。茶水间的消息第一次被你用来帮忙，而不是自保。',
            delta: { colleague: 6, network: 4, mood: 3, boss: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'badge',
    title: '甲方的门禁这周到期',
    text: '续期需要一封谁都不想写的邮件。在那之前，你每天进门都要在前台登记，登记本上你的名字已经占了半页。',
    companies: ['outsource'],
    choices: [
      {
        label: '自己把续期材料跑完',
        outcomes: [
          {
            weight: 1,
            text: '你跑完了行政、甲方和自己公司的三边。门禁响了一声绿灯。这声绿灯来得不容易。',
            delta: { performance: 4, mood: -3, boss: 3, skill: 1, health: -2 },
          },
        ],
      },
      {
        label: '让驻场经理去协调',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.04 },
            text: '经理推了一把，门禁续上了。你欠下一次周末的紧急支持。债写在空气里。',
            delta: { boss: 2, mood: 2, performance: 1 },
            flag: { overtime: true },
          },
          {
            weight: 2,
            text: '协调停在了「再看看」。你又在前台登记了一周。保安已经能叫出你的名字。',
            delta: { mood: -6, performance: -3, health: -2 },
          },
        ],
      },
      {
        label: '借这个机会谈驻场补贴',
        min: { performance: 58 },
        outcomes: [
          {
            weight: 1,
            text: '你把每天的登记和加班放在同一张表里。补贴下来了一点。不多，但是是你谈来的。',
            payRaise: 0.05,
            delta: { mood: 6, boss: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'codereview',
    title: '评审评论比代码还长',
    text: '一条评论写着「这里为什么这样写」。问号很轻，轻得像随便一问。下面已经跟了七条。你的提交停在那里，像一个还没被放行的人。',
    roles: ['dev'],
    choices: [
      {
        label: '逐条改，也逐条解释',
        outcomes: [
          {
            weight: 1,
            text: '你改完了，也把理由写清楚了。评论的人回了个「学到了」。你不确定谁在学谁。',
            delta: { skill: 4, performance: 4, colleague: 3, mood: -2, health: -2 },
          },
        ],
      },
      {
        label: '约十五分钟，把评论说完',
        min: { network: 30 },
        outcomes: [
          {
            weight: 1,
            text: '语音里，七条评论收成了一个真正的担心。你解决了那个担心。提交过了，关系也过了。',
            delta: { skill: 3, colleague: 5, performance: 5, mood: 3 },
          },
        ],
      },
      {
        label: '先按对方说的改，少争',
        outcomes: [
          {
            weight: 1,
            text: '你照改了。代码风格统一了，你的判断被放下了。放下有时是效率，有时是慢慢变小。',
            delta: { performance: 2, skill: -1, mood: -4, colleague: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'revision',
    title: '第四版被说「还是差点意思」',
    text: '意思这个词没有坐标。你已经给过稳的、跳的、贵的三版。对方把三版拼在一起，说想要一个「都有一点」的东西。',
    roles: ['design'],
    choices: [
      {
        label: '做一版，并写上你不建议的部分',
        outcomes: [
          {
            weight: 1,
            text: '你交出了第五版，旁边附了一段为什么不该这么做。会上有人第一次站到了你这边。',
            delta: { skill: 3, performance: 5, boss: 3, mood: -2, colleague: 2 },
          },
        ],
      },
      {
        label: '按「都有一点」再拼一版',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25 },
            text: '拼出来的东西居然被通过了。你知道它不纯粹。通过在这个季度比纯粹先兑换成绩效。',
            delta: { performance: 6, boss: 4, mood: -4, health: -3 },
          },
          {
            weight: 2,
            text: '拼盘谁看了都觉得满。满被理解成了没有判断。你又回到了第一版的起点。',
            delta: { mood: -7, performance: -3, health: -4 },
          },
        ],
      },
      {
        label: '拉上产品一起定一个取舍',
        min: { network: 36 },
        outcomes: [
          {
            weight: 1,
            text: '你们一起删掉了两个要求。稿子突然就有了意思。意思原来是删出来的。',
            delta: { performance: 6, colleague: 4, network: 3, mood: 5, skill: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'metrics',
    title: '活动数据差一口气',
    text: '差的那口气，刚好决定这页汇报是红还是绿。有人暗示口径可以「优化一下」。优化这两个字今天特别滑。',
    roles: ['ops'],
    choices: [
      {
        label: '用真实数字，改讲下一步',
        outcomes: [
          {
            weight: 1,
            text: '你把差的那口气讲成了下一周的动作。没人鼓掌，但会后{lead}让你继续盯。盯是一种信任。',
            delta: { performance: 4, boss: 4, skill: 2, mood: 2 },
          },
        ],
      },
      {
        label: '把口径调到能看的程度',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '页面绿了。绿维持了两周。两周后有人问起口径，你开始睡不实。',
            delta: { performance: 6, boss: 3, mood: -6 },
            gossip: '有组的数据，好看得出奇。',
          },
          {
            weight: 3,
            text: '口径没撑过财务的一个问题。问题很简单，简单到你无法再解释第二句。',
            delta: { performance: -10, boss: -8, blame: 2, mood: -8 },
            flag: { pip: true },
          },
        ],
      },
      {
        label: '把差的原因拆给能改的人',
        min: { network: 38 },
        outcomes: [
          {
            weight: 1,
            text: '你没有一个人扛那口气。渠道、产品和你各领一块。下周的数字自己动了。',
            delta: { performance: 7, network: 4, colleague: 4, mood: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'quota',
    title: '季度还差一单',
    text: '差的这一单挂在一个犹豫的客户身上。客户说再看看。再看看如果跨过季度，你的数字就不好看，好看的是别人。',
    roles: ['sales'],
    choices: [
      {
        label: '亲自去一趟',
        outcomes: [
          {
            weight: 2,
            favor: { network: 0.03, luck: 0.3 },
            text: '你去了。客户在第三杯茶之后点了头。你回程的高铁上才觉得肩膀是酸的。',
            delta: { performance: 10, money: 4000, network: 4, health: -6, boss: 5 },
          },
          {
            weight: 2,
            text: '你去了。客户还是说再看看。再看看把你的季度留在了站台上。',
            delta: { performance: -6, health: -5, mood: -6, money: -300 },
          },
        ],
      },
      {
        label: '让一个老客户提前续上',
        min: { network: 46 },
        outcomes: [
          {
            weight: 1,
            text: '老客户卖了你一个面子。你记下了。面子在这一行里是要连本带利还的。',
            delta: { performance: 8, network: 2, boss: 4, mood: 3 },
          },
        ],
      },
      {
        label: '如实报差，不拆别的季度',
        outcomes: [
          {
            weight: 1,
            text: '你报了实数。这个季度难看，下个季度是干净的。干净在销售这里，是一种很少被表扬的品质。',
            delta: { performance: -3, boss: 2, mood: 2, skill: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'flaky',
    title: '又被说是环境问题',
    text: '一个偶现的缺陷在发布前夜出现了第三次。开发说环境，产品说概率，所有人看向你，好像概率是你养的。',
    roles: ['qa'],
    choices: [
      {
        label: '留下，把偶现变成必现',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.05 },
            text: '你把它做成了任何人都能点出来的步骤。争论停了。停的方式是你少睡了四个小时。',
            delta: { performance: 8, skill: 5, health: -8, boss: 4, colleague: 3 },
            flag: { overtime: true },
          },
          {
            weight: 2,
            text: '你留到很晚，它却不再出现。没有证据的正确，在夜里特别像错误。',
            delta: { health: -7, mood: -6, performance: -2, blame: 1 },
          },
        ],
      },
      {
        label: '拦住发布',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.025, luck: 0.2 },
            text: '你拦住了。第二天那个缺陷在预发上炸开。拦住这件事，被写成了你的判断力。',
            delta: { performance: 7, boss: 5, colleague: -2, mood: 2 },
          },
          {
            weight: 2,
            text: '你拦住了。它之后没再出现。发布推迟的账，记在了你的判断上。',
            delta: { performance: -5, boss: -4, colleague: -3, mood: -5, blame: 1 },
          },
        ],
      },
      {
        label: '把风险写进发布单，让拍板的人签',
        min: { skill: 42 },
        outcomes: [
          {
            weight: 1,
            text: '发布单上有了你的句子，也有了别人的签名。后来无论发不发生，责任都有了自己的座位。',
            delta: { performance: 4, skill: 2, boss: 2, mood: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'prd',
    title: '评审会上有人问「这需求为什么存在」',
    text: '问题来自研发，语气不重。不重的问题有时最难。整个房间等你给出一个不靠「业务很急」过关的理由。',
    roles: ['pm'],
    choices: [
      {
        label: '用用户路径把理由讲具体',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.045 },
            text: '你讲了一个具体的人在具体的一步会卡住。房间安静下来，然后开始讨论怎么做，而不是为什么做。',
            delta: { performance: 7, skill: 3, colleague: 4, boss: 4 },
          },
          {
            weight: 2,
            text: '你讲的路径自己都觉得虚。虚被问了两个问题之后就站不住了。需求被退了回来。',
            delta: { performance: -5, mood: -6, boss: -3, skill: 1 },
          },
        ],
      },
      {
        label: '承认该砍，当场砍范围',
        outcomes: [
          {
            weight: 1,
            text: '你砍掉了一半。业务方不高兴，研发给你递了瓶水。这瓶水是今天最诚实的反馈。',
            delta: { colleague: 6, performance: 4, boss: -1, mood: 2, network: 2 },
          },
        ],
      },
      {
        label: '把业务方拉进来一起答',
        min: { network: 40 },
        outcomes: [
          {
            weight: 1,
            text: '业务方自己讲了为什么急。急变得具体了。你不再一个人站在问题前面。',
            delta: { performance: 5, network: 4, boss: 3, mood: 4 },
          },
        ],
      },
    ],
  },
  {
    id: 'meeting',
    title: '这个会本来可以是一封邮件',
    text: '八个人，四十分钟，结论还停在「会后同步」。你看着自己的待办在会议里一动不动，像一盆缺水的植物。',
    choices: [
      {
        label: '会后写出结论，让别人确认',
        outcomes: [
          {
            weight: 1,
            text: '你写了五条结论。四条被默默接受，一条引发了真正该有的争论。争论终于有了对象。',
            delta: { performance: 5, skill: 2, colleague: 2, boss: 3 },
          },
        ],
      },
      {
        label: '当场要求今天就定一件事',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.03, network: 0.02 },
            text: '你把会议按住了。一件事被定了下来。散会时有人觉得你急，也有人觉得终于能回去干活。',
            delta: { performance: 4, boss: 2, colleague: 2, mood: 3 },
            flag: { famous: true },
          },
          {
            weight: 2,
            text: '你催得太硬。结论没定，你先被定成了「会上很冲的那个」。',
            delta: { colleague: -4, boss: -3, mood: -4 },
          },
        ],
      },
      {
        label: '下次直接不参加，邮件回复',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25, performance: 0.02 },
            text: '你用邮件把意见说完了。会照开，你的那段下午被救了下来。没人在会上念你的名字。',
            delta: { mood: 6, health: 3, performance: 2, network: -2 },
          },
          {
            weight: 2,
            text: '你缺席的那次，正好把你的项目排进了下个季度的缝里。缝很小，小到你得再挤回去。',
            delta: { performance: -5, boss: -4, mood: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'checkup',
    title: '体检报告你先看了一眼',
    text: '有两个箭头向上。医生的建议短得像一句你在站会上听过的话：别再这样了。你把报告折好，折痕很深。',
    once: true,
    urgent: true,
    minQuarter: 2,
    when: (s) => s.health <= 32,
    choices: [
      {
        label: '请一周假，真的去休息',
        outcomes: [
          {
            weight: 1,
            text: '你请假了。世界没有停转，你的指标倒退了一点点。这一点点，比任何绩效都难买。',
            delta: { health: 16, mood: 8, performance: -6, boss: -3 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '改成准点走，其他照旧',
        outcomes: [
          {
            weight: 1,
            text: '你开始准点离开。前两周很愧疚，第三周愧疚淡了，睡眠先回来了。',
            delta: { health: 8, mood: 5, performance: -3 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '先把这个项目扛完再说',
        outcomes: [
          {
            weight: 1,
            text: '你把报告塞进了抽屉。项目还在。箭头也还在。你跟自己说就这一次，这句话你以前说过。',
            delta: { health: -8, performance: 6, boss: 4, mood: -6 },
            flag: { overtime: true },
          },
        ],
      },
    ],
  },
  {
    id: 'burnout',
    title: '周日晚上你开始害怕周一',
    text: '害怕没有具体对象。不是某个人，也不是某个需求。是那种一想到工牌就要响，胃就先响的感觉。',
    once: true,
    urgent: true,
    minQuarter: 2,
    when: (s) => s.mood <= 30,
    choices: [
      {
        label: '跟领导说自己需要缓一缓',
        outcomes: [
          {
            weight: 2,
            favor: { boss: 0.03 },
            text: '你说了。对方没有讲鸡汤，只是把你从两个群里先摘了出去。你获得了两周能呼吸的节奏。',
            delta: { mood: 14, health: 6, performance: -4, boss: 2 },
            flag: { overtime: false },
          },
          {
            weight: 2,
            text: '你说了。对方说大家都难。难被平均了之后，你的那一份还在原地。',
            delta: { mood: -4, boss: -3 },
          },
        ],
      },
      {
        label: '请三天假，谁也不解释',
        outcomes: [
          {
            weight: 1,
            text: '三天里你没有成为更好的人，只是把睡眠补回了人类的范围。周一还是来了，但没那么像审判。',
            delta: { mood: 10, health: 6, performance: -3 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '把辞职信先写在备忘录里',
        outcomes: [
          {
            weight: 1,
            text: '信写好了，没有发。知道自己有一封可以发出去的信，恐惧就小了一圈。',
            delta: { mood: 6, performance: -2 },
            flag: { hunted: true },
          },
        ],
      },
      {
        label: '发出辞职信，开始交接',
        outcomes: [
          {
            weight: 1,
            text: '发出去之后，最先变安静的是你的手机。你把明天原本属于周会的一小时留给了自己。',
            delta: { mood: 8, health: 3 },
            ending: 'mood',
          },
        ],
      },
    ],
  },
  {
    id: 'hackathon',
    title: '内部黑客松，奖品是一天年假',
    text: '报名自愿。自愿在这家公司里有时是一种被观察的态度。主题大得可以装下任何你平时没机会做的东西。',
    once: true,
    minQuarter: 3,
    weight: 0.7,
    companies: ['bigtech', 'startup'],
    roles: ['dev', 'design', 'pm'],
    choices: [
      {
        label: '拉同事做个小工具，专挑大家都有空的饭点',
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, luck: 0.25 },
            text: '工具读完整组日历，推荐大家早上九点吃午饭。台下先笑了，翻完自己的日历又都投了票。你们拿走了那天年假。',
            delta: { skill: 4, network: 5, mood: 8, colleague: 4, performance: 3 },
            flag: { famous: true },
          },
          {
            weight: 2,
            text: '演示时网络掉了。掉线的两分钟很长。你们后来在群里互道辛苦，辛苦是真的。',
            delta: { skill: 2, mood: -2, health: -3, colleague: 3 },
          },
        ],
      },
      {
        label: '不报名，周五下班去吃顿热饭',
        outcomes: [
          {
            weight: 1,
            text: '面刚端上来，比赛群里开始接龙订盒饭。你把手机扣在桌上，请老板再卧个蛋。',
            delta: { health: 4, mood: 4, network: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'allhands',
    title: '全员会上留了一段提问时间',
    text: '台上刚宣布明年要开三个新项目，台下还坐着上个月连续值班的同事。主持人说只剩一个问题，把麦递到你手里。',
    once: true,
    minQuarter: 2,
    weight: 0.6,
    choices: [
      {
        label: '问新项目什么时候公布排期',
        outcomes: [
          {
            weight: 1,
            text: '负责人翻到日历，说周三公布。你刚坐回去，邻座已经发了一个周三早上九点的提醒。',
            delta: { network: 3, boss: 2, mood: 2 },
          },
        ],
      },
      {
        label: '问三个新项目会招人，还是让这屋人加班',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.3, network: 0.02 },
            text: '负责人说预算只批了两个人。后排第一次有人放下手机，举手接着问：「那第三个项目谁排班？」',
            delta: { network: 8, boss: 1, mood: 5 },
            flag: { famous: true },
            gossip: '全员会上那个问题，晚上还在被讨论。',
          },
          {
            weight: 2,
            text: '负责人回答「大家一起想办法」。散会后主管找到你，问下回能不能先把问题发给他。',
            delta: { boss: -6, mood: -5, network: 3 },
            flag: { famous: true },
          },
        ],
      },
      {
        label: '把麦递给别人',
        outcomes: [
          {
            weight: 1,
            text: '麦传了过去。你保持了安全。安全有时会在晚上变成一点点后悔，一点点就好。',
            delta: { mood: -1 },
          },
        ],
      },
    ],
  },
  {
    id: 'dinner',
    title: '客户的饭局排到了第三家',
    text: '前两家已经把该说的话说完了。第三家是「再坐坐」。再坐坐的价格通常不显示在菜单上，显示在第二天的状态里。',
    roles: ['sales'],
    choices: [
      {
        label: '去，但到点就撤',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2 },
            text: '你坐到了刚好的时候。单子有了进展，你也在还能走直线的时候上了车。',
            delta: { performance: 6, network: 4, health: -4, boss: 3, money: 800 },
          },
          {
            weight: 2,
            text: '你走得太早。客户笑着说年轻人注意身体。这句话听起来不像表扬。',
            delta: { performance: -4, network: -2, health: 2, mood: -3 },
          },
        ],
      },
      {
        label: '陪到底',
        outcomes: [
          {
            weight: 1,
            text: '你陪到了最后。单子近了，第二天的会你几乎是闭着眼开完的。',
            delta: { performance: 8, boss: 5, health: -12, mood: -6, network: 3 },
          },
        ],
      },
      {
        label: '换一个白天的拜访',
        min: { network: 44 },
        outcomes: [
          {
            weight: 1,
            text: '你把第三家换成了第二天的咖啡。客户居然觉得这样更专业。单子还在，肝脏也还在。',
            delta: { performance: 5, network: 3, health: 2, mood: 4, boss: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'printer',
    title: '打印机在你最急的时候卡纸',
    text: '合同要在十分钟后被拿走。机器发出一种小动物受伤的声音。前台说维修下午到。下午对这张纸来说是下一个地质年代。',
    once: true,
    choices: [
      {
        label: '自己把纸掏出来',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.3 },
            text: '你掏出来了，手上一块碳粉，纸是完整的。前台看你的眼神像在看一位老师傅。',
            delta: { mood: 3, colleague: 2, performance: 2 },
          },
          {
            weight: 2,
            text: '纸碎在了里面。你的手上、合同上、心情上，都是碳粉。',
            delta: { mood: -5, performance: -2 },
          },
        ],
      },
      {
        label: '跑到楼下打印店',
        outcomes: [
          {
            weight: 1,
            text: '你跑下去又跑上来，刚好赶上。电梯里你看着那张还热的纸，觉得自己今天的运动量达标了。',
            delta: { money: -20, health: -2, mood: 2, performance: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'ipo',
    title: '收购意向书到了创始人手机上',
    text: '消息先泄露到了工位，然后才是正式的会。数字大得不像真的。真的那部分是：你可以现在下车，也可以继续坐到下一站。',
    once: true,
    urgent: true,
    companies: ['startup'],
    minQuarter: 10,
    when: (s) => s.equity >= 16 && s.runway >= 5 && s.performance >= 64,
    choices: [
      {
        label: '兑现，离开',
        outcomes: [
          {
            weight: 1,
            text: '你在一堆拥抱里办了离职。卡里的数字过了好几天才让你相信这不是表格里的条件格式。',
            delta: { money: 20000, mood: 14, health: 6 },
            ending: 'ipo',
          },
        ],
      },
      {
        label: '留下继续做项目，签新的期权协议',
        outcomes: [
          {
            weight: 1,
            text: '你留下了。新的期权覆盖了旧的故事。你看着还在拼的桌子，决定再信他们一次。',
            delta: { equity: 14, runway: 3, mood: 2, boss: 4, performance: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'freedom',
    title: '表格算出一个可以走的数字',
    text: '你把存款、开销和「什么都不做也能过多久」放进同一张表。表没有感情。它只是亮出一个你以前不敢看完的结果。',
    once: true,
    urgent: true,
    minQuarter: 8,
    when: (s) => s.money >= 1600000,
    choices: [
      {
        label: '递交辞职信，用存款给自己放长假',
        outcomes: [
          {
            weight: 1,
            text: '你把表格关了，把辞职信打开。发出去之前你在工位上坐到了天黑，只是这次没有加班。',
            delta: { mood: 12, health: 6 },
            ending: 'free',
          },
        ],
      },
      {
        label: '把辞职信存进草稿箱，周一照常来',
        outcomes: [
          {
            weight: 1,
            text: '你知道自己可以走。知道这件事之后，周一反而没那么重了。你决定再看一程。',
            delta: { mood: 6, performance: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'expert',
    title: '有人离职前说，这组不能没有你',
    text: '这句话听起来像表扬，也像一副担子。你看着自己的日历，上面全是别人的问题。问题信任你，也会慢慢占满你。',
    once: true,
    urgent: true,
    minQuarter: 12,
    when: (s) => s.skill >= 88 && s.rank >= 3,
    choices: [
      {
        label: '接下全组的疑难问题，做长期负责人',
        outcomes: [
          {
            weight: 1,
            text: '你接了。从此很多会以你的一句「我看一下」开始，以你的一句「就这样定」结束。',
            delta: { performance: 6, boss: 4, network: 4 },
            ending: 'expert',
          },
        ],
      },
      {
        label: '把担子拆给别人，自己留一手',
        outcomes: [
          {
            weight: 1,
            text: '你开始教别人接这些题。组没有散，你的晚上也回来了一部分。主心骨原来可以是好几个人。',
            delta: { colleague: 6, mood: 6, skill: 2, performance: 2, network: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'slack',
    title: '你已经很久没有焦虑了',
    text: '绩效停在一个不会被表扬也不会被谈话的位置。花是活的，周末是周末。新来的人问你怎么做到的，你一时不知道该从哪句讲起。',
    once: true,
    urgent: true,
    minQuarter: 16,
    when: (s) =>
      (s.companyId === 'soe' || s.companyId === 'foreign') &&
      s.mood >= 68 &&
      s.health >= 55 &&
      s.performance >= 42 &&
      s.performance <= 74 &&
      !s.flags.overtime,
    choices: [
      {
        label: '告诉新人：「下班铃一响，跟我一起走」',
        outcomes: [
          {
            weight: 1,
            text: '你决定不把这种生活解释成上进心不足。它只是一种你终于养出来的节奏。',
            delta: { mood: 4 },
            ending: 'slack',
          },
        ],
      },
      {
        label: '向主管报名，接下组里空着的项目',
        outcomes: [
          {
            weight: 1,
            text: '你请缨做了一个没人想做的题。焦虑按时回来了。你想起它的味道，居然还有点想念以外的兴奋。',
            delta: { performance: 8, mood: -4, health: -3, boss: 4 },
            flag: { overtime: true },
          },
        ],
      },
    ],
  },
  {
    id: 'scapegoat',
    title: '复盘模板里已经默认有你',
    text: '新来的同事问你：为什么每次总结的改进项里都有你的名字？你笑了一下。笑完发现自己答不上来，因为次数多到像一种格式。',
    once: true,
    urgent: true,
    minQuarter: 6,
    when: (s) => s.blame >= 6,
    choices: [
      {
        label: '把交接单签完，递交辞职信',
        outcomes: [
          {
            weight: 1,
            text: '你把这门并不想要的手艺留在了旧工位。离职证明干干净净，你的记忆不是。',
            ending: 'scapegoat',
          },
        ],
      },
      {
        label: '把每一次的记录翻出来对质',
        min: { skill: 48 },
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, network: 0.03 },
            text: '你把时间线摊开。摊开之后，模板被改了。你的名字终于从默认项里被请了出去。',
            delta: { blame: -4, boss: -2, colleague: 3, mood: 8, performance: 3, network: 2 },
          },
          {
            weight: 2,
            text: '记录是真的，场合是错的。你被评价为「太计较」。计较的人会继续出现在下一份模板里。',
            delta: { mood: -8, boss: -6, blame: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'nickname',
    title: '你有了一个不是本名的叫法',
    text: '外号来自一次事故，或者一次救急，你已经分不清。它在群里比你的真名更顺口。顺口是一种接纳，也可能是一种盒子。',
    once: true,
    minQuarter: 2,
    weight: 0.55,
    choices: [
      {
        label: '笑着认下',
        outcomes: [
          {
            weight: 1,
            text: '你认了。外号从此是亲昵，不是刺。茶水间叫你的时候，你知道自己算这个地方的人了。',
            delta: { colleague: 5, network: 3, mood: 4 },
          },
        ],
      },
      {
        label: '温和地要回自己的名字',
        outcomes: [
          {
            weight: 1,
            text: '你说了一句「叫我名字就行」。之后大家真的改了。改的过程有两天尴尬，尴尬过去就好了。',
            delta: { colleague: 1, mood: 3, boss: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'cert',
    title: '公司愿意报销一门课',
    text: '目录很长，和你的工作有关的只有三门。三门都要晚上上。晚上在这家公司里是一种已经被预订过的资源。',
    once: true,
    minQuarter: 2,
    choices: [
      {
        label: '报，硬挤出晚上',
        outcomes: [
          {
            weight: 1,
            text: '你上完了。证书不好看，本事是真的多了一块。这块在下一次事故里悄悄派上了用场。',
            delta: { skill: 7, performance: 3, health: -4, mood: -2, money: 300 },
          },
        ],
      },
      {
        label: '报一门能让自己高兴的',
        outcomes: [
          {
            weight: 1,
            text: '你选了门跟绩效无关的课。老师很慢，慢得刚刚好。你有好几个晚上没有提工作。',
            delta: { mood: 8, health: 2, skill: 2, money: 200 },
          },
        ],
      },
      {
        label: '不报，把晚上还给我自己',
        outcomes: [
          {
            weight: 1,
            text: '你放弃了报销。晚上回到了你手里。手里的东西不一定被看见，但它们让你第二天还能说话。',
            delta: { mood: 5, health: 4, performance: -1 },
          },
        ],
      },
    ],
  },
  {
    id: 'dev-debt',
    title: '值班手册只剩一个人能看懂',
    text: '半夜的告警已经连续第三次叫醒同一个人。准备新功能的排期和补旧系统的时间，写在了同一格里。',
    roles: ['dev'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '抽一周补监控和回滚脚本',
        min: { skill: 55 },
        outcomes: [
          {
            weight: 1,
            text: '新功能晚了一周。下一次告警响的时候，第一条消息来自值班同事，他说已经回滚了。',
            delta: { skill: 7, health: 4, performance: -3, colleague: 5 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '先交现有承诺，带同事轮一次值班',
        outcomes: [
          {
            weight: 1,
            text: '版本按期出去了。你跟同事一起守了两晚，下一次值班表总算多了个名字。',
            delta: { performance: 7, boss: 3, health: -5, colleague: 3 },
            flag: { mentor: true },
          },
        ],
      },
    ],
  },
  {
    id: 'pm-outcome',
    title: '上线半年，只有周报说它成功',
    text: '当初拍板的客户不再用这个功能。评审要求你带一份下季度计划，顺便说明上一季的钱花在了哪。',
    roles: ['pm'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '带真实使用数据，提议停掉功能',
        min: { skill: 52 },
        outcomes: [
          {
            weight: 1,
            text: '有两个人反对。你把问题说成了可验证的假设，最后只留下了一条有用户反馈的路线。',
            delta: { performance: 6, skill: 4, boss: 2, mood: -3 },
          },
        ],
      },
      {
        label: '找一线同事复盘，把功能缩到一个场景',
        outcomes: [
          {
            weight: 1,
            text: '反馈晚来两天，排期也跟着晚了。你拿到了一个有人愿意试用的具体场景。',
            delta: { network: 6, colleague: 5, performance: 2, mood: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'design-system',
    title: '按钮有七种蓝，交付只剩一周',
    text: '新业务要一套完整的界面，组件库和线上却各有一套写法。有人建议先复制一个旧页面。',
    roles: ['design'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '定一套组件规则，拉开发一起迁移',
        min: { colleague: 50 },
        outcomes: [
          {
            weight: 1,
            text: '做得慢了些。第二个页面开始，开发不再发截图问你用哪一种蓝。',
            delta: { skill: 6, colleague: 6, performance: 2, health: -3 },
          },
        ],
      },
      {
        label: '先收敛当前页面，记下必须返工的地方',
        outcomes: [
          {
            weight: 1,
            text: '交付赶上了。你把三个真实问题留在下次迭代里，剩下的放过了自己。',
            delta: { performance: 5, mood: 3, boss: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'ops-retention',
    title: '排行榜很好看，用户却没回来',
    text: '活动新增创了纪录。七天后，复访曲线只剩一条贴着底线的线。下次要怎么花预算，等你填在表里。',
    roles: ['ops'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '按来源拆复访，把预算给留得住的渠道',
        min: { skill: 54 },
        outcomes: [
          {
            weight: 1,
            text: '总新增的数字小了一圈。连续两周，回来的人真的变多了。',
            delta: { skill: 5, performance: 7, network: 2, mood: -2 },
          },
        ],
      },
      {
        label: '缩小活动，找老用户做一轮访谈',
        outcomes: [
          {
            weight: 1,
            text: '日报上的图没那么热闹了。几位老用户说出的原因，终于比猜测具体。',
            delta: { network: 6, colleague: 4, mood: 5, performance: -2 },
          },
        ],
      },
    ],
  },
  {
    id: 'sales-renewal',
    title: '大客户愿意续约，但要你口头答应',
    text: '对方要一项尚未排期的功能。签约日就快到了，交付同事只问了一句，能不能先看到书面范围。',
    roles: ['sales'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '谈分期续约，把能交付的部分写进合同',
        min: { network: 47 },
        outcomes: [
          {
            weight: 1,
            text: '金额少了一截，首期却按时进账。交付第一次把你拉进了内部感谢群。',
            delta: { money: 6000, performance: 5, colleague: 5 },
          },
        ],
      },
      {
        label: '拒绝口头承诺，另找可以落地的客户',
        outcomes: [
          {
            weight: 1,
            text: '大单没续上。隔了两周，另一位客户夸你把边界说明白了。',
            delta: { performance: -3, network: 7, boss: -2, mood: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'qa-release',
    title: '离发布只剩一小时，回归少了一组',
    text: '旧用户的迁移脚本刚变过。测试报告一片绿，有一栏却还空着。有人说先上线，出事再回滚。',
    roles: ['qa'],
    minQuarter: 8,
    once: true,
    choices: [
      {
        label: '用迁移数据复测，要求保留发布窗口',
        min: { skill: 53 },
        outcomes: [
          {
            weight: 1,
            text: '一批旧数据在第二轮才报错。版本延后了，工单没有跟着增长。',
            delta: { skill: 6, performance: 6, boss: 2, health: -3 },
          },
        ],
      },
      {
        label: '缩小灰度范围，约定指标一红就回滚',
        outcomes: [
          {
            weight: 1,
            text: '首批只有几个账号。指标没红，留下的监控下周还在用。',
            delta: { colleague: 5, performance: 3, health: 3, mood: 2 },
          },
        ],
      },
    ],
  },
]
