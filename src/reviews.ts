import type { EventDef } from './types'

export const YEAR_REVIEWS: EventDef[] = [
  {
    id: 'year-party',
    title: '年会抽奖前，主持人把话筒递给了你',
    text: `抽奖箱卡住了。主持人朝你求救：「帮我撑半分钟？讲讲今年组里谁救过场。」台下的同事已经开始互相指认。`,
    choices: [
      {
        label: '接过话筒，讲同事救场的糗事',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25, network: 0.02 },
            text: '你说上次投影罢工，小陈举着笔记本给三排人巡回放片。小陈站起来补了一句：「胳膊至今没好。」掌声全给了他。',
            delta: { network: 6, boss: 4, mood: 4, performance: 2 },
            flag: { famous: true },
          },
          {
            weight: 2,
            text: '你刚讲到小陈举起笔记本，抽奖箱突然转了。小陈在台下冲你举杯：「谢谢啊，最丢人的后半段省了。」',
            delta: { mood: -4, network: 1 },
          },
        ],
      },
      {
        label: '把话筒递还主持人，跟同桌碰杯先走',
        outcomes: [
          {
            weight: 1,
            text: '你跟同桌碰了杯就去赶车。到家时群里弹出一张照片：大家还围着奖箱，主持人手上多了一把螺丝刀。',
            delta: { boss: 3, health: 5, mood: 4, network: -1 },
          },
        ],
      },
      {
        label: '请邻座的主管聊聊明年想接的项目',
        min: { boss: 48 },
        outcomes: [
          {
            weight: 1,
            text: '喧闹里你还是说清了自己想接的那块。对方答应了。答应在酒局里不算合同，但比沉默有用。',
            delta: { boss: 5, performance: 4, mood: 2, network: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'year-handoff',
    title: '谁来接手明年的烂摊子',
    text: '年报还差最后一页，{lead}问谁愿意接明年的遗留项目。前两任负责人都已经换组。',
    choices: [
      {
        label: '先谈清资源，再把项目接过来',
        min: { boss: 46 },
        outcomes: [
          {
            weight: 1,
            text: '主管把一位同事每周两个下午排给了你。你让他当场发了日历邀请，才在负责人那一栏写下名字。',
            delta: { performance: 7, boss: 4, health: -3 },
          },
        ],
      },
      {
        label: '承诺交接两周，把问题写进文档',
        outcomes: [
          {
            weight: 1,
            text: '接手的人请你删掉文档里一个「很危险」。你改成了「请先读本节」，又贴了一份到群里。',
            delta: { skill: 4, colleague: 3, mood: 2, blame: -1 },
          },
        ],
      },
      {
        label: '拿出假期审批单，按原计划休假',
        outcomes: [
          {
            weight: 1,
            text: '你把电脑留在工位。到第三天才发现，手机关掉群通知照样能用。',
            delta: { health: 7, mood: 6, boss: -3 },
            flag: { overtime: false },
          },
        ],
      },
    ],
  },
  {
    id: 'year-budget',
    title: '部门预算还剩最后一格',
    text: '财务通知，没花完的年底预算要收回。{lead}让你在今天下班前给个用途。',
    choices: [
      {
        label: '拿预算报课，顺便把上课时间排进班表',
        outcomes: [
          {
            weight: 1,
            text: '课上完了。结业证放进抽屉，笔记里有三页真的能用。',
            delta: { skill: 7, mood: 3, performance: -2 },
          },
        ],
      },
      {
        label: '给全组换掉坏了半年的设备',
        min: { network: 40 },
        outcomes: [
          {
            weight: 1,
            text: '采购单绕了四个部门，最后真的到了工位。大家第二天才想起来，出了力的是你。',
            delta: { colleague: 8, network: 4, boss: 2 },
          },
        ],
      },
      {
        label: '把作用和成本写清楚，提议留作补贴',
        outcomes: [
          {
            weight: 3,
            favor: { boss: 0.03, luck: 0.2 },
            text: '财务退回过一次，第二次批了。工资条里多出来一行，名字叫临时补贴。',
            delta: { money: 5500, boss: 2, mood: 3 },
          },
          {
            weight: 3,
            text: '临时补贴被移到了明年讨论。你花了一下午填表，收回了一封自动回复。',
            delta: { mood: -3, skill: 1 },
          },
        ],
      },
    ],
  },
  {
    id: 'year-boundaries',
    title: '假期值班表缺一个名字',
    text: '表里最后一个空格还没填。{lead}说，有事再通知，平时应该不会响。',
    choices: [
      {
        label: '报名值班，把补贴写进确认邮件',
        outcomes: [
          {
            weight: 1,
            text: '手机响了三次，有两次确实需要你。补贴也确实到了。',
            delta: { money: 6000, boss: 5, health: -5, mood: -4 },
          },
        ],
      },
      {
        label: '和同事轮班，规定每个人的离线时间',
        min: { colleague: 46 },
        outcomes: [
          {
            weight: 1,
            text: '你们把电话转接和紧急情况写明白了。终于有人敢把手机调成静音。',
            delta: { colleague: 5, performance: 3, health: 4 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '今年已经排了私事，按时下班',
        outcomes: [
          {
            weight: 1,
            text: '下楼时电梯里也有人拎着行李。你第一次觉得，提前买车票是个好习惯。',
            delta: { mood: 8, health: 4, boss: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'year-priorities',
    title: '明年的计划只能留一件事',
    text: '{lead}把三张便签推到你面前。每张有人支持，明年却只能保住其中一张。',
    choices: [
      {
        label: '保住交付，答应亲自盯进度',
        outcomes: [
          {
            weight: 1,
            text: '最急的活留下了，你的名字跟在后面。大家散会，你留着改时间表。',
            delta: { performance: 8, boss: 4, health: -4, mood: -3 },
          },
        ],
      },
      {
        label: '把一年里反复出错的那道流程重做一遍',
        min: { skill: 52 },
        outcomes: [
          {
            weight: 1,
            text: '你拿出过去一年的故障记录。会议第一次把「少出事」也当作一种成果。',
            delta: { skill: 5, performance: 4, health: 3 },
            flag: { overtime: false },
          },
        ],
      },
      {
        label: '先保住人，给新人留出带教时间',
        outcomes: [
          {
            weight: 1,
            text: '工时表上终于有一格叫带教。新人下午发来一条消息，说自己已经敢提问题了。',
            delta: { colleague: 6, network: 3, mood: 3 },
            flag: { mentor: true },
          },
        ],
      },
    ],
  },
]
