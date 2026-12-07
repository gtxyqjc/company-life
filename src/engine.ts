import { RANKS, companyById, roleById } from './data'
import { EVENTS } from './events'
import type {
  Attrs,
  Card,
  CardChoice,
  Chip,
  CompanyId,
  CreateOptions,
  Delta,
  FavorKey,
  Flags,
  GameState,
  Outcome,
  RoleId,
  StatNeed,
  Tick,
} from './types'

export const RULES = {
  points: 20,
  maxAttr: 10,
  totalQuarters: 32,
  debt: -25000,
  expense: 9000,
  houseExpense: 15000,
  performanceDecay: 1,
  overtimeHealth: 4,
  overtimeMood: 2,
  promoPerformance: 64,
  promoBoss: 50,
  promoMinQuarters: 4,
}

const BONUS_MONTHS = { S: 4, A: 2.5, B: 1.2, C: 0.4, D: 0 } as const

const QUARTER_NAME = ['', '春', '夏', '秋', '冬']

const STAT_NAME: Record<keyof StatNeed, string> = {
  skill: '专业',
  network: '人脉',
  boss: '上级好感',
  colleague: '同事好感',
  performance: '绩效',
  mood: '心情',
  health: '健康',
  money: '存款',
  luck: '运气',
}

const COMPANY_OPENING: Record<CompanyId, string> = {
  bigtech: '前台的屏幕滚动着价值观，每个字你都认识，连在一起就不确定了。工牌照片比你本人更有精神。',
  startup: '办公室比招聘海报小一号。有人在拼桌子，有人在给投资人回消息，有人问你能不能先用自己的电脑。',
  foreign: '经理握了手，说了句认真的 welcome aboard。日历邀请从这周一直排到了下个季度。',
  soe: '门禁要到楼上盖章。茶水间已经有人给你留了位子，也留了问题：你是哪边介绍来的。',
  outsource: '工位在甲方的格子间里，电脑是自己的，网线是别人的。门禁有效期写着九十天。',
}

const ROLE_OPENING: Record<RoleId, string> = {
  dev: '显示器还没亮，群里已经丢来一个仓库地址，外加一句「你先看这个」。',
  pm: '入职礼物是一份没有目录的文档，批注比正文多。',
  design: '共享盘里有四个最终版，分别叫最终、最终2、真的最终、用这个。',
  ops: '活动明天上线，数据还是占位。有人说你来了就好了。',
  sales: '客户表里躺着三十个「很有意向」，最近一次跟进停在去年。',
  qa: '测试环境挂着。有人说是偶现，有人说是你还没熟悉。',
}

const LAYOFF_LINE: Record<CompanyId, string> = {
  bigtech: '小会议室的桌子上扣着一份材料。对方先夸了你的付出，夸完才翻开纸。',
  startup: '创始人难得把语气放慢。慢本身就是消息。',
  foreign: '经理说这是组织调整，每个词都挑过，像一封不会伤人的信。',
  soe: '谈话没有出现「裁员」两个字。出现的是「岗位优化」和一杯已经凉了的茶。',
  outsource: '甲方的名额少了一个。少的那个，驻场经理看着你。',
}

export function grade(performance: number): 'S' | 'A' | 'B' | 'C' | 'D' {
  if (performance >= 88) return 'S'
  if (performance >= 74) return 'A'
  if (performance >= 58) return 'B'
  if (performance >= 40) return 'C'
  return 'D'
}

export function formatMoney(value: number): string {
  const sign = value < 0 ? '-' : ''
  return `${sign}¥${Math.abs(Math.round(value)).toLocaleString('zh-CN')}`
}

export function whenLabel(state: { year: number; quarter: number }): string {
  return `第 ${state.year} 年 · ${QUARTER_NAME[state.quarter]}`
}

export function monthlySalary(state: GameState): number {
  const company = companyById(state.companyId)
  return Math.round(RANKS[state.rank].salary * company.salaryMul * state.payRaise)
}

export function faceOf(state: GameState): 'ok' | 'meh' | 'bad' {
  if (state.mood < 32 || state.health < 32) return 'bad'
  if (state.mood >= 62 && state.health >= 55) return 'ok'
  return 'meh'
}

export function startingStats(attrs: Attrs) {
  return {
    skill: clamp(18 + attrs.skill * 6),
    network: clamp(10 + attrs.talk * 5 + attrs.eq * 2),
    boss: clamp(38 + attrs.eq * 3),
    colleague: clamp(42 + attrs.talk * 3 + attrs.eq * 2),
    mood: clamp(56 + attrs.body * 2 + attrs.eq),
    health: clamp(50 + attrs.body * 4),
    performance: clamp(50 + attrs.skill * 2 + Math.round(attrs.eq * 0.5)),
    luck: attrs.luck,
  }
}

export function attrsError(attrs: Attrs): string | undefined {
  const values = [attrs.skill, attrs.talk, attrs.eq, attrs.body, attrs.luck]
  if (values.some((value) => !Number.isInteger(value) || value < 0 || value > RULES.maxAttr)) {
    return '每一项都要是 0 到 10 的整数'
  }
  const sum = values.reduce((total, value) => total + value, 0)
  if (sum !== RULES.points) return '属性点要正好用完 20 点'
  return undefined
}

export function createGame(options: CreateOptions): GameState {
  const name = options.name.trim()
  if (name.length < 1 || name.length > 12) throw new Error('名字需要 1 到 12 个字')
  const problem = attrsError(options.attrs)
  if (problem) throw new Error(problem)
  const company = companyById(options.companyId)
  roleById(options.roleId)
  const stats = startingStats(options.attrs)
  const seed = options.seed ?? Math.floor(Math.random() * 1_000_000_000) + 1
  const state: GameState = {
    seed,
    rng: seed >>> 0 || 1,
    name,
    companyId: options.companyId,
    roleId: options.roleId,
    year: 1,
    quarter: 1,
    quartersPlayed: 0,
    rank: 0,
    quartersInRank: 0,
    money: company.signing,
    mood: stats.mood,
    health: stats.health,
    performance: stats.performance,
    network: stats.network,
    skill: stats.skill,
    boss: stats.boss,
    colleague: stats.colleague,
    luck: stats.luck,
    runway: company.runway,
    equity: options.companyId === 'startup' ? 22 : 0,
    blame: 0,
    payRaise: 1,
    flags: emptyFlags(),
    seen: {},
    log: [],
    gossip: '',
    phase: 'play',
    card: emptyCard(),
  }
  state.card = openingCard(state)
  return state
}

export function weightOf(outcome: Outcome, state: GameState): number {
  let weight = outcome.weight
  if (outcome.favor) {
    for (const key of Object.keys(outcome.favor) as FavorKey[]) {
      const coef = outcome.favor[key]
      if (!coef) continue
      weight += state[key] * coef
    }
  }
  return Math.max(0, weight)
}

export function requirementReason(state: GameState, min?: Partial<StatNeed>): string | undefined {
  if (!min) return undefined
  for (const key of Object.keys(min) as (keyof StatNeed)[]) {
    const need = min[key]
    if (need == null) continue
    const have = key === 'money' ? state.money : state[key]
    if (have < need) {
      const label = STAT_NAME[key]
      return key === 'money' ? `需要${label} ${formatMoney(need)}` : `需要${label} ${need}`
    }
  }
  return undefined
}

export function choose(state: GameState, index: number): GameState {
  if (state.phase !== 'play') return state
  const choice = state.card.choices[index]
  if (!choice || requirementReason(state, choice.min)) return state
  const next = clone(state)
  const picked = pickWeighted(choice.outcomes, (outcome) => weightOf(outcome, next), next)
  const endingId = applyOutcome(next, picked)
  if (picked.gossip) next.gossip = fill(picked.gossip, next)
  next.result = {
    text: fill(picked.text, next),
    gossip: picked.gossip ? next.gossip : undefined,
    chips: diffChips(state, next),
    endingId,
  }
  next.phase = 'result'
  next.log.unshift({
    when: whenLabel(state),
    title: state.card.title,
    text: next.result.text,
  })
  if (next.log.length > 60) next.log.length = 60
  return next
}

export function continueGame(state: GameState): GameState {
  if (state.phase !== 'result') return state
  if (state.result?.endingId) {
    const next = clone(state)
    next.phase = 'ending'
    next.endingId = state.result.endingId
    return next
  }

  const next = clone(state)
  const closingQuarter = next.quarter
  next.lastTick = applyTick(next, closingQuarter === 4)
  next.quartersPlayed += 1
  next.quartersInRank += 1

  const collapsed = detectAuto(next)
  if (collapsed) return finish(next, collapsed, collapseText(collapsed))
  if (next.quartersPlayed >= RULES.totalQuarters) {
    next.year = 8
    next.quarter = 4
    return finish(
      next,
      'legend',
      '第八年的冬天把最后一笔工资打进了卡里。你还在这栋楼里，闸机也还认得你。',
    )
  }

  if (closingQuarter === 4) {
    next.year += 1
    next.quarter = 1
  } else if (closingQuarter === 1) next.quarter = 2
  else if (closingQuarter === 2) next.quarter = 3
  else next.quarter = 4

  if (closingQuarter === 4 && next.companyId === 'startup' && next.runway <= 0) {
    next.card = bustCard(next)
  } else if (next.quarter === 4) {
    next.card = yearCard(next)
  } else {
    next.card = urgentCard(next) ?? storyCard(next)
  }
  next.seen[next.card.id] = next.quartersPlayed
  next.phase = 'play'
  next.result = undefined
  return next
}

export function careerSummary(state: GameState): string {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId)
  const parts = [
    `${state.name}在${company.name}做${role.name}，时间停在${whenLabel(state)}，职级是${RANKS[state.rank].name}。`,
    `存款 ${formatMoney(state.money)}，绩效 ${grade(state.performance)}，心情 ${state.mood}，健康 ${state.health}。`,
  ]
  if (state.flags.married) parts.push('有一桩把项目期挤开的婚礼。')
  if (state.flags.house) parts.push('钥匙比工牌沉。')
  if (state.flags.famous) parts.push('有句话在公司里自己走了一段。')
  if (state.blame > 0) parts.push(`背锅记了 ${state.blame} 次。`)
  return parts.join('')
}

export function shareText(state: GameState): string {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId)
  return [
    `《工位人生》`,
    `${state.name} · ${company.name} · ${role.name} · ${RANKS[state.rank].name}`,
    whenLabel(state),
    `存款 ${formatMoney(state.money)} · 绩效 ${grade(state.performance)} · 心情 ${state.mood} · 健康 ${state.health}`,
    `种子 ${state.seed}`,
  ].join('\n')
}

export function canPromote(state: GameState): boolean {
  if (state.rank >= RANKS.length - 1) return false
  if (state.flags.pip) return false
  if (state.quartersInRank < RULES.promoMinQuarters) return false
  if (state.skill < 34 + state.rank * 8) return false
  if (state.performance < RULES.promoPerformance) return false
  if (state.boss < RULES.promoBoss) return false
  return true
}

export function facesLayoff(state: GameState): boolean {
  const score = state.performance
  if (state.year <= 1) return score < 30
  if (state.flags.pip && score < 66) return true
  switch (state.companyId) {
    case 'bigtech':
      return score < 44
    case 'outsource':
      return score < 42
    case 'startup':
      return score < 40
    case 'foreign':
      return score < 34
    case 'soe':
      return score < 28
  }
}

function finish(state: GameState, endingId: string, text: string): GameState {
  state.phase = 'ending'
  state.endingId = endingId
  state.result = { text, chips: [], gossip: state.gossip || undefined }
  return state
}

function collapseText(endingId: string): string {
  if (endingId === 'health') return '季度的账结清时，身体没有一起结清。同事帮你请了假，假条后来变成了离职。'
  if (endingId === 'mood') return '工资到了，你却不想再听见闸机响。辞职信比到账通知更短。'
  return '开销在发薪之后还站着。你把工牌放到人事窗口时，声音很轻。'
}

function detectAuto(state: GameState): string | undefined {
  if (state.health <= 0) return 'health'
  if (state.mood <= 0) return 'mood'
  if (state.money <= RULES.debt) return 'debt'
  return undefined
}

function applyTick(state: GameState, yearEnd: boolean): Tick {
  const monthly = monthlySalary(state)
  const income = monthly * 3
  let bonus = 0
  if (yearEnd) {
    const months = BONUS_MONTHS[grade(state.performance)] * companyById(state.companyId).bonusMul
    bonus = Math.round(monthly * months)
  }
  const expense = (state.flags.house ? RULES.houseExpense : RULES.expense) * 3
  state.money += income + bonus - expense
  const tick: Tick = {
    income,
    bonus,
    expense,
    performance: -RULES.performanceDecay,
    health: 0,
    skill: 0,
    mood: 0,
    runway: 0,
  }
  state.performance = clamp(state.performance - RULES.performanceDecay)
  if (state.flags.overtime) {
    state.health = clamp(state.health - RULES.overtimeHealth)
    state.mood = clamp(state.mood - RULES.overtimeMood)
    state.skill = clamp(state.skill + 2)
    tick.health = -RULES.overtimeHealth
    tick.mood = -RULES.overtimeMood
    tick.skill = 2
  } else {
    state.health = clamp(state.health + 1)
    state.skill = clamp(state.skill + 1)
    tick.health = 1
    tick.skill = 1
  }
  if (state.flags.remote) {
    state.mood = clamp(state.mood + 2)
    tick.mood += 2
  }
  if (yearEnd && state.companyId === 'startup') {
    state.runway = Math.max(0, state.runway - 2)
    tick.runway = -2
  }
  return tick
}

function applyOutcome(state: GameState, outcome: Outcome): string | undefined {
  const delta = outcome.delta
  if (delta) applyDelta(state, delta)
  if (outcome.flag) Object.assign(state.flags, outcome.flag)
  if (outcome.payRaise) state.payRaise = clampFloat(state.payRaise + outcome.payRaise, 0.85, 1.8)
  if (outcome.promote && state.rank < RANKS.length - 1) {
    state.rank += 1
    state.quartersInRank = 0
  }
  if (outcome.ending === 'ipo') state.money += state.equity * 12000
  if (outcome.ending) return outcome.ending
  if (outcome.promote && state.rank === RANKS.length - 1) return 'apex'
  return detectAuto(state)
}

function applyDelta(state: GameState, delta: Delta) {
  state.money += delta.money ?? 0
  state.mood = clamp(state.mood + (delta.mood ?? 0))
  state.health = clamp(state.health + (delta.health ?? 0))
  state.performance = clamp(state.performance + (delta.performance ?? 0))
  state.network = clamp(state.network + (delta.network ?? 0))
  state.skill = clamp(state.skill + (delta.skill ?? 0))
  state.boss = clamp(state.boss + (delta.boss ?? 0))
  state.colleague = clamp(state.colleague + (delta.colleague ?? 0))
  if (delta.runway != null) state.runway = clamp(state.runway + delta.runway, 0, 24)
  if (delta.equity != null) state.equity = clamp(state.equity + delta.equity, 0, 120)
  if (delta.blame != null) state.blame = clamp(state.blame + delta.blame, 0, 20)
}

function openingCard(state: GameState): Card {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId)
  return present(state, {
    id: 'opening',
    title: `${company.name}的第一天`,
    text: `${COMPANY_OPENING[state.companyId]}${ROLE_OPENING[state.roleId]}你的位子在${role.name}这侧，名牌还是一张便签。`,
    choices: [
      {
        label: '先把环境安顿好，今晚把材料读完',
        detail: '专业会记得你',
        outcomes: [
          {
            weight: 1,
            text: '你把环境搭通了，也把那叠材料看到了最后一页。第一天没有热闹，但你知道明天从哪下手。',
            delta: { skill: 5, performance: 4, mood: -2, colleague: -1 },
          },
        ],
      },
      {
        label: '挨个打招呼，记住谁管咖啡机',
        detail: '人比文档先认识你',
        outcomes: [
          {
            weight: 1,
            text: '你记住了六个人的名字和咖啡机的脾气。下午有人把你拉进了真正有消息的那个群。',
            delta: { network: 6, colleague: 6, boss: 2, skill: -1, mood: 3 },
          },
        ],
      },
      {
        label: `请${company.lead}喝一杯`,
        detail: '不一定喝得成',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.2, boss: 0.02 },
            text: `咖啡只喝了二十分钟。${company.lead}记住了你的名字，也把一个小任务交给了你。`,
            delta: { money: -40, boss: 7, mood: 2, performance: 2 },
          },
          {
            weight: 2,
            text: '对方下午满了。你把咖啡放在前台，留言写了自己的名字。名字会不会被看见，要到下周才知道。',
            delta: { money: -40, mood: -2, boss: 1 },
          },
        ],
      },
    ],
  })
}

function yearCard(state: GameState): Card {
  if (facesLayoff(state)) return layoffCard(state)
  if (canPromote(state)) return promoCard(state)
  if (state.year > 1 && state.performance < 52) return warningCard(state)
  return partyCard(state)
}

function layoffCard(state: GameState): Card {
  const monthly = monthlySalary(state)
  const payoff = monthly * (state.companyId === 'bigtech' ? 4 : 3)
  return present(state, {
    id: `year-layoff-${state.year}`,
    title: '谈话被约到了小会议室',
    text: `${LAYOFF_LINE[state.companyId]}你今年的绩效是 {grade}。纸页朝下，像还想再礼貌一会儿。`,
    choices: [
      {
        label: '签字，拿补偿离开',
        outcomes: [
          {
            weight: 1,
            text: '笔很快。补偿按月数进了卡，门禁在傍晚失效。你在楼下站了一会儿，风比会议室干净。',
            delta: { money: payoff, mood: -4 },
            ending: 'laid-off',
          },
        ],
      },
      {
        label: '请求留任观察',
        outcomes: [
          {
            weight: 4,
            favor: { boss: 0.05, performance: 0.04, luck: 0.3 },
            text: '你留下了，条件写得很清楚：下个季度拿出能被看见的结果。观察这两个字，被写进了你的档案。',
            delta: { performance: 6, mood: -6, boss: 2, health: -4 },
            flag: { pip: true, overtime: true },
          },
          {
            weight: 6,
            text: '请求被温和地拒绝了。温和没有改变结果，只改变了你走出门的速度。',
            delta: { money: Math.round(payoff * 0.7), mood: -8 },
            ending: 'laid-off',
          },
        ],
      },
      {
        label: '把成绩和锅摊开',
        min: { skill: 48 },
        outcomes: [
          {
            weight: 2,
            favor: { skill: 0.04, boss: 0.03 },
            text: '你把时间线摊在桌上。有一页被重新看了。你留下了，而且这次没有被写成观察对象。',
            delta: { performance: 8, boss: 3, mood: -2, blame: -1 },
            flag: { pip: false },
          },
          {
            weight: 2,
            text: '材料很完整，决定却在你进门前就做完了。你把纸收回来，比进来时整齐。',
            delta: { money: payoff, mood: -6 },
            ending: 'laid-off',
          },
        ],
      },
    ],
  })
}

function promoCard(state: GameState): Card {
  const nextName = RANKS[state.rank + 1].name
  const skillBar = 34 + state.rank * 8 + 12
  return present(state, {
    id: `year-promo-${state.year}`,
    title: '晋升窗口开了',
    text: `绩效是 {grade}。下一个位子是${nextName}。材料要在这个月底之前变成别人愿意念出声的句子。`,
    choices: [
      {
        label: '去做答辩',
        outcomes: [
          {
            weight: 6,
            favor: { skill: 0.08, boss: 0.05, luck: 0.45, performance: 0.03 },
            text: `你讲完的时候，房间里有人在点头。下午的邮件把你的职级写成了${nextName}。`,
            promote: true,
            delta: { mood: -3, boss: 5, performance: 3 },
          },
          {
            weight: 10,
            text: '你讲完了。沉默很礼貌。结果是再锻炼锻炼，锻炼的方式没有人解释。',
            delta: { mood: -8, boss: -4, performance: -3 },
          },
        ],
      },
      {
        label: '拿一件做成的事去讲',
        detail: '比讲潜力更硬',
        min: { skill: skillBar },
        outcomes: [
          {
            weight: 8,
            favor: { skill: 0.06, luck: 0.2 },
            text: `你没有讲潜力。你讲了一件已经发生的事。${nextName}的通知来得干脆。`,
            promote: true,
            delta: { boss: 3, performance: 2, mood: 2 },
          },
          {
            weight: 5,
            text: '事情是真的，排序却没排到你。你把材料存好，存到了明年还能用。',
            delta: { mood: -5, skill: 2, boss: -2 },
          },
        ],
      },
      {
        label: '今年让给自己',
        detail: '健康会记得这笔账',
        outcomes: [
          {
            weight: 1,
            text: '你没有报名。电梯里的自己看起来没那么赶。位子还在明年，人得先在。',
            delta: { mood: 10, health: 8, boss: -3, performance: -4 },
            flag: { overtime: false },
          },
        ],
      },
    ],
  })
}

function warningCard(state: GameState): Card {
  return present(state, {
    id: `year-warn-${state.year}`,
    title: '年终谈话没有笑',
    text: '绩效是 {grade}。{lead}把明年的期望说得很具体，具体到像一张还没签字的观察表。',
    choices: [
      {
        label: '接下个季度的硬仗',
        outcomes: [
          {
            weight: 1,
            text: '你把硬仗认了。档案上没有写观察，你的晚上先被预支了。',
            delta: { performance: 10, boss: 4, health: -7, mood: -4 },
            flag: { overtime: true, pip: false },
          },
        ],
      },
      {
        label: '先保证明年不再这样',
        outcomes: [
          {
            weight: 1,
            text: '你保证了。保证被记成了观察。观察比批评安静，也更难甩掉。',
            delta: { mood: -4, boss: 1, performance: 2 },
            flag: { pip: true },
          },
        ],
      },
      {
        label: '开始认真看外面的机会',
        outcomes: [
          {
            weight: 1,
            text: '你更新了简历，也继续开会。两件事同时进行的人，说话会变少。',
            delta: { mood: -2, performance: -2, network: 2 },
            flag: { hunted: true },
          },
        ],
      },
    ],
  })
}

function partyCard(state: GameState): Card {
  const lacks: string[] = []
  if (state.quartersInRank >= RULES.promoMinQuarters && state.rank < RANKS.length - 1 && !state.flags.pip) {
    if (state.performance < RULES.promoPerformance) lacks.push('绩效')
    if (state.skill < 34 + state.rank * 8) lacks.push('专业')
    if (state.boss < RULES.promoBoss) lacks.push('上级好感')
  }
  const hint = lacks.length > 0 && lacks.length < 3 ? `离晋升还差${lacks.join('和')}。` : ''
  return present(state, {
    id: `year-party-${state.year}`,
    title: '年会的灯比工位暖',
    text: `这一年的绩效是 {grade}。抽奖箱在旋转，{lead}在跟每个人碰杯。你手里的杯子还是满的。${hint}`,
    choices: [
      {
        label: '上台讲一个真的',
        outcomes: [
          {
            weight: 2,
            favor: { luck: 0.25, network: 0.02 },
            text: '你讲了一件今年真正做成的事，没有加形容词。散场时有人来加你，说终于听到人话。',
            delta: { network: 6, boss: 4, mood: 4, performance: 2 },
            flag: { famous: true },
          },
          {
            weight: 2,
            text: '话筒有回音。你的笑话只逗笑了前两排。后排已经在看手机，你也想看。',
            delta: { mood: -4, network: 1 },
          },
        ],
      },
      {
        label: '敬一杯，然后提前走',
        outcomes: [
          {
            weight: 1,
            text: '你敬到了该敬的人，外套在抽奖开始前就穿上了。第二天没有头痛，这是今年的隐藏奖金。',
            delta: { boss: 3, health: 5, mood: 4, network: -1 },
          },
        ],
      },
      {
        label: '趁着气氛谈明年的安排',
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
  })
}

function bustCard(state: GameState): Card {
  return present(state, {
    id: `bust-${state.year}`,
    title: '工资日先变成了全员会',
    text: '跑道见了底。{lead}把大家叫到一起，说的每句话都像最后一版公告。灯还亮着，亮得有点勉强。',
    choices: [
      {
        label: '散伙，各自下山',
        outcomes: [
          {
            weight: 1,
            text: '群公告只留了一句谢谢。你把显示器擦干净，期权还在邮箱里，公司已经不在了。',
            delta: { money: 6000, mood: -6 },
            ending: 'bust',
          },
        ],
      },
      {
        label: '再去找一笔过桥的钱',
        outcomes: [
          {
            weight: 3,
            favor: { network: 0.035, luck: 0.4, skill: 0.02 },
            text: '有人愿意再给一小笔。灯又亮了，亮得很紧。你们约定下个季度只做能收钱的事。',
            delta: { runway: 5, mood: -4, equity: -4, boss: 4, performance: 2 },
          },
          {
            weight: 5,
            text: '电话打完了，没有人接第二通。办公室的灯被最后离开的人关掉。',
            delta: { mood: -8 },
            ending: 'bust',
          },
        ],
      },
      {
        label: '把应收和设备变成几个月工资',
        min: { skill: 50 },
        outcomes: [
          {
            weight: 1,
            text: '你把最后一笔款和几台用旧的设备变成了时间。这不是翻盘，是把关机日往后推了推。',
            delta: { runway: 3, money: 8000, performance: 4, mood: -2, skill: 1 },
          },
        ],
      },
    ],
  })
}

function urgentCard(state: GameState): Card | undefined {
  const pool = available(state).filter((event) => event.urgent)
  if (pool.length === 0) return undefined
  return materialize(pickWeighted(pool, (event) => event.weight ?? 1, state), state)
}

function storyCard(state: GameState): Card {
  const pool = available(state).filter((event) => !event.urgent)
  const event = pool.length > 0 ? pickWeighted(pool, (item) => item.weight ?? 1, state) : EVENTS.find((item) => item.id === 'calm')!
  return materialize(event, state)
}

function available(state: GameState) {
  return EVENTS.filter((event) => {
    if (event.roles && !event.roles.includes(state.roleId)) return false
    if (event.companies && !event.companies.includes(state.companyId)) return false
    if (event.minQuarter != null && state.quartersPlayed < event.minQuarter) return false
    if (event.minRank != null && state.rank < event.minRank) return false
    if (event.when && !event.when(state)) return false
    const seenAt = state.seen[event.id]
    if (seenAt != null && (event.once || state.quartersPlayed - seenAt < 6)) return false
    return true
  })
}

function materialize(event: (typeof EVENTS)[number], state: GameState): Card {
  return present(state, {
    id: event.id,
    title: event.title,
    text: event.text,
    choices: event.choices,
  })
}

function present(
  state: GameState,
  card: { id: string; title: string; text: string; choices: CardChoice[] },
): Card {
  return {
    id: card.id,
    kicker: whenLabel(state),
    title: fill(card.title, state),
    text: fill(card.text, state),
    choices: card.choices.map((choice) => ({
      label: fill(choice.label, state),
      detail: choice.detail ? fill(choice.detail, state) : undefined,
      disabled: requirementReason(state, choice.min),
      min: choice.min,
      outcomes: choice.outcomes,
    })),
  }
}

function fill(text: string, state: GameState): string {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId)
  return text
    .replaceAll('{name}', state.name)
    .replaceAll('{company}', company.name)
    .replaceAll('{role}', role.name)
    .replaceAll('{rank}', RANKS[state.rank].name)
    .replaceAll('{lead}', company.lead)
    .replaceAll('{next}', RANKS[state.rank + 1]?.name ?? RANKS[state.rank].name)
    .replaceAll('{grade}', grade(state.performance))
}

function diffChips(before: GameState, after: GameState): Chip[] {
  const chips: Chip[] = []
  if (after.rank !== before.rank) {
    chips.push({ label: '职级', text: RANKS[after.rank].name, tone: 'up' })
  }
  if (after.payRaise - before.payRaise > 0.001) {
    chips.push({
      label: '底薪',
      text: `+${Math.round((after.payRaise - before.payRaise) * 100)}%`,
      tone: 'up',
    })
  }
  pushNumber(chips, '存款', after.money - before.money, true)
  pushNumber(chips, '绩效', after.performance - before.performance, false)
  pushNumber(chips, '专业', after.skill - before.skill, false)
  pushNumber(chips, '上级', after.boss - before.boss, false)
  pushNumber(chips, '同事', after.colleague - before.colleague, false)
  pushNumber(chips, '人脉', after.network - before.network, false)
  pushNumber(chips, '心情', after.mood - before.mood, false)
  pushNumber(chips, '健康', after.health - before.health, false)
  pushNumber(chips, '背锅', after.blame - before.blame, false, true)
  if (before.companyId === 'startup') pushNumber(chips, '跑道', after.runway - before.runway, false)
  pushNumber(chips, '期权', after.equity - before.equity, false)
  pushFlag(chips, before.flags, after.flags)
  return chips
}

function pushNumber(chips: Chip[], label: string, delta: number, money: boolean, lowerIsBetter = false) {
  if (!delta) return
  const text = money ? signedMoney(delta) : `${delta > 0 ? '+' : ''}${delta}`
  const good = lowerIsBetter ? delta < 0 : delta > 0
  chips.push({ label, text, tone: good ? 'up' : 'down' })
}

function pushFlag(chips: Chip[], before: Flags, after: Flags) {
  const rows: { key: keyof Flags; on?: Chip; off?: Chip }[] = [
    { key: 'pip', on: { label: '档案', text: '进入观察', tone: 'down' }, off: { label: '档案', text: '解除观察', tone: 'up' } },
    { key: 'overtime', on: { label: '作息', text: '加班体质', tone: 'down' }, off: { label: '作息', text: '准点下班', tone: 'up' } },
    { key: 'house', on: { label: '生活', text: '有了钥匙', tone: 'up' } },
    { key: 'married', on: { label: '生活', text: '有了伴', tone: 'up' } },
    { key: 'remote', on: { label: '工位', text: '可以远程', tone: 'up' } },
    { key: 'famous', on: { label: '名声', text: '被记住了', tone: 'up' } },
    { key: 'hunted', on: { label: '外部', text: '猎头在看', tone: 'up' } },
    { key: 'rival', on: { label: '人际', text: '结了梁子', tone: 'down' } },
    { key: 'mentor', on: { label: '职责', text: '开始带人', tone: 'up' } },
  ]
  for (const row of rows) {
    if (before[row.key] === after[row.key]) continue
    const chip = after[row.key] ? row.on : row.off
    if (chip) chips.push(chip)
  }
}

function signedMoney(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : ''
  return `${sign}¥${Math.abs(Math.round(value)).toLocaleString('zh-CN')}`
}

function pickWeighted<T>(items: T[], weight: (item: T) => number, state: GameState): T {
  const weights = items.map((item) => Math.max(0, weight(item)))
  const total = weights.reduce((sum, item) => sum + item, 0)
  if (total <= 0) return items[0]
  let cursor = roll(state) * total
  for (let index = 0; index < items.length; index += 1) {
    cursor -= weights[index]
    if (cursor <= 0) return items[index]
  }
  return items[items.length - 1]
}

function roll(state: GameState): number {
  const next = nextRng(state.rng)
  state.rng = next.state
  return next.value
}

function nextRng(seed: number): { value: number; state: number } {
  let state = seed >>> 0
  state = (state + 0x6d2b79f5) | 0
  let mix = Math.imul(state ^ (state >>> 15), 1 | state)
  mix = (mix + Math.imul(mix ^ (mix >>> 7), 61 | mix)) ^ mix
  return { value: ((mix ^ (mix >>> 14)) >>> 0) / 4294967296, state: state >>> 0 }
}

function emptyFlags(): Flags {
  return {
    mentor: false,
    rival: false,
    overtime: false,
    pip: false,
    hunted: false,
    married: false,
    house: false,
    famous: false,
    remote: false,
  }
}

function emptyCard(): Card {
  return { id: '', kicker: '', title: '', text: '', choices: [] }
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)))
}

function clampFloat(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value * 100) / 100))
}

function clone<T>(value: T): T {
  return structuredClone(value)
}

export function tickLines(tick: Tick, startup: boolean): string[] {
  const lines = [
    `工资 ${signedMoney(tick.income)}`,
    tick.bonus ? `奖金 ${signedMoney(tick.bonus)}` : '',
    `开销 ${signedMoney(-tick.expense)}`,
  ].filter(Boolean)
  const drifts = [
    drift('绩效', tick.performance),
    drift('健康', tick.health),
    drift('专业', tick.skill),
    drift('心情', tick.mood),
    startup && tick.runway ? drift('跑道', tick.runway) : '',
  ].filter(Boolean)
  return [lines.join(' · '), drifts.join(' · ')].filter(Boolean)
}

function drift(label: string, value: number): string {
  if (!value) return ''
  return `${label} ${value > 0 ? '+' : ''}${value}`
}
