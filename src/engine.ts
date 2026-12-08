import { ATTR_META, RANKS, companyById, roleById } from './data'
import { CALM_EVENT, EVENTS } from './events'
import { COMPANY_STORIES, FIRST_DAYS } from './career-stories'
import { YEAR_REVIEWS } from './reviews'
import type {
  Attrs,
  Card,
  ChoiceDef,
  Chip,
  CompanyId,
  CreateOptions,
  Delta,
  Ending,
  EventDef,
  FavorKey,
  Flags,
  GameState,
  Outcome,
  StatNeed,
  Tick,
} from './types'

export const RULES = {
  points: 20,
  maxAttr: 10,
  totalQuarters: 32,
  quartersPerYear: 4,
  repeatGap: 6,
  debt: -25000,
  expense: 9000,
  houseExpense: 15000,
  performanceDecay: 1,
  overtimeHealth: 4,
  overtimeMood: 2,
  promoPerformance: 64,
  promoBoss: 50,
  promoMinQuarters: 4,
  promoRetryDelay: 2,
  reviewScore: 66,
  reviewQuarters: 2,
  firstYearLayoff: 30,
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

const LAYOFF_LINE: Record<CompanyId, string> = {
  bigtech: '小会议室的桌子上扣着一份材料。对方先夸了你的付出，夸完才翻开纸。',
  startup: '创始人难得把语气放慢。慢本身就是消息。',
  foreign: '经理说这是组织调整，每个词都挑过，像一封不会伤人的信。',
  soe: '谈话没有出现「裁员」两个字。出现的是「岗位优化」和一杯已经凉了的茶。',
  aquarium: '淡季排班表贴出来了。馆长把你叫进办公室，窗外的企鹅隔着玻璃看着你们。',
  studio: '制片人合上通告单。下一个项目的预算只够拍半场雨戏，你的名字也从通告上消失了。',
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

export function roundProgress(state: Pick<GameState, 'year' | 'quarter'>) {
  const round = (state.year - 1) * RULES.quartersPerYear + state.quarter
  const total = RULES.totalQuarters
  return { round, total, remaining: total - round + 1 }
}

export function monthlySalary(state: GameState): number {
  return Math.round(RANKS[state.rank].salary * companyById(state.companyId).salaryMul * state.payRaise)
}

export function monthlyExpense(state: GameState): number {
  return state.flags.house ? RULES.houseExpense : RULES.expense
}

export function overtimeHealthCost(stamina: number): number {
  return RULES.overtimeHealth - Number(stamina >= 6) - Number(stamina >= 9)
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
  if (ATTR_META.some(({ key }) => !Number.isInteger(attrs[key]) || attrs[key] < 0 || attrs[key] > RULES.maxAttr)) {
    return `每一项都要是 0 到 ${RULES.maxAttr} 的整数`
  }
  if (pointsLeft(attrs) !== 0) return `属性点要正好用完 ${RULES.points} 点`
  return undefined
}

export function pointsLeft(attrs: Attrs): number {
  return ATTR_META.reduce((points, { key }) => points - attrs[key], RULES.points)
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
    stamina: options.attrs.body,
    reviewStreak: 0,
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

const LEGACY_VOW = '婚礼和上线在同一个月'

function vowedInLog(state: GameState): boolean {
  const titles = new Set(
    EVENTS.filter((event) => event.choices.some((choice) => choice.outcomes.some((outcome) => outcome.flag?.married))).map((event) => event.title),
  )
  titles.add(LEGACY_VOW)
  return state.log.some((entry) => titles.has(entry.title))
}

export function upgradeGame(state: GameState, attrs: Attrs): GameState {
  const upgraded = {
    ...state,
    stamina: attrs.body,
    reviewStreak: 0,
    flags: {
      ...state.flags,
      partner: state.flags.married,
      married: state.flags.married && vowedInLog(state),
    },
  }
  if (state.phase === 'play' && /^(date|wedding|romance-|house-)/.test(state.card.id)) {
    const event = EVENTS.find(({ id }) => id === state.card.id)
    if (event) upgraded.card = present(upgraded, event)
  }
  return upgraded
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
  const missing: string[] = []
  for (const key of Object.keys(min) as (keyof StatNeed)[]) {
    const need = min[key]
    const value = state[key]
    if (need != null && value < need) {
      const display = key === 'money' ? formatMoney : String
      missing.push(`${STAT_NAME[key]} ${display(need)}（当前 ${display(value)}）`)
    }
  }
  return missing.length ? `需要 ${missing.join('、')}` : undefined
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

export function canCloseCareer(state: GameState): boolean {
  return state.phase === 'result' && !state.result?.endingId && state.quarter === 4 && (state.year === 3 || state.year === 5)
}

export function continueGame(state: GameState, closeCareer = false): GameState {
  if (state.phase !== 'result') return state
  if (closeCareer && !canCloseCareer(state)) return state
  const next = clone(state)
  if (state.result?.endingId) {
    next.phase = 'ending'
    next.endingId = state.result.endingId
    next.lastTick = undefined
    return next
  }

  const yearEnd = next.quarter === RULES.quartersPerYear
  next.lastTick = applyTick(next, yearEnd)
  next.quartersPlayed += 1
  next.quartersInRank += 1

  const collapsed = detectAuto(next)
  if (collapsed) return finish(next, collapsed, collapseText(collapsed))
  if (closeCareer) return finish(next, 'handover', '年终账单结清，你在交接表的最后一栏签下名字。')
  if (next.quartersPlayed >= RULES.totalQuarters) {
    return finish(
      next,
      'legend',
      '第八年的冬天把最后一笔工资打进了卡里。你还在这栋楼里，闸机也还认得你。',
    )
  }

  next.year = Math.floor(next.quartersPlayed / RULES.quartersPerYear) + 1
  next.quarter = (next.quartersPlayed % RULES.quartersPerYear + 1) as GameState['quarter']

  if (yearEnd && next.companyId === 'startup' && next.runway <= 0) {
    next.card = bustCard(next)
  } else if (next.quarter === RULES.quartersPerYear) {
    next.card = yearCard(next)
  } else {
    next.card = storyCard(next)
  }
  next.seen[next.card.id] = next.quartersPlayed
  next.phase = 'play'
  next.result = undefined
  return next
}

export function careerSummary(state: GameState): string {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId, state.companyId)
  const parts = [`${state.name}在${company.name}做${role.name}。`]
  if (state.flags.married) parts.push('有一段已经写进日子里的关系。')
  else if (state.flags.partner) parts.push('有了一个下班后还想见的人。')
  if (state.flags.house) parts.push('有一把不跟工牌放在一起的钥匙。')
  if (state.flags.famous) parts.push('有句话在公司里自己走了一段。')
  if (state.blame > 0) parts.push(`背锅记了 ${state.blame} 次。`)
  return parts.join('')
}

export function careerSnapshot(state: GameState): string {
  if (state.health <= 30) return '工牌套里还夹着一张调休单。「事由」那一栏，你头一次只写了两个字：休息。'
  if (state.mood <= 30) return '你翻完相册才发现，最近最喜欢的一张照片，是某天下班时偶然拍到的晚霞。那天干了什么，倒忘了。'
  const craft = (state.skill + state.performance) / 2
  const people = (state.colleague + state.network + state.boss) / 3
  const life = (state.health + state.mood) / 2
  if (Math.max(craft, people, life) - Math.min(craft, people, life) < 8) {
    return '抽屉里有本写到一半的笔记。前半本记工作，后半本从末页倒着记午饭搭子推荐的小馆子。两头快碰上了。'
  }
  if (people >= craft && people >= life) return '那张大合照洗出来的时候，有人把名字写在背面。写到你这儿，三个人抢笔，各自添了一个只有他们才叫的外号。'
  if (craft >= life) return '那本被借得卷了边的手册终于回到你桌上。你翻到自己写的那一页，旁边多了一行陌生的铅笔字：「照这个做，成了。」'
  return '手机里留着一张手绘地图。从公司出发，走十五分钟，有面馆、有球场，还有一张傍晚刚好晒得到太阳的长椅。'
}

export function shareText(state: GameState, ending?: Ending): string {
  const company = companyById(state.companyId)
  const role = roleById(state.roleId, state.companyId)
  const { round, total } = roundProgress(state)
  return [
    ending ? `《工位人生》· ${ending.name}` : '《工位人生》',
    ending?.title,
    `${state.name} · ${company.name} · ${role.name} · ${RANKS[state.rank].name}`,
    `${whenLabel(state)} · 第 ${round} / ${total} 回合`,
    `存款 ${formatMoney(state.money)} · 绩效 ${grade(state.performance)} · 心情 ${state.mood} · 健康 ${state.health}`,
    `种子 ${state.seed}`,
  ].filter(Boolean).join('\n')
}

export function promotionRequirements(state: GameState) {
  return { performance: RULES.promoPerformance, skill: 34 + state.rank * 8, boss: RULES.promoBoss }
}

function eligibleForPromotion(state: GameState): boolean {
  return state.rank < RANKS.length - 1 && !state.flags.pip && state.quartersInRank >= RULES.promoMinQuarters
}

export function canPromote(state: GameState): boolean {
  return eligibleForPromotion(state) && !requirementReason(state, promotionRequirements(state))
}

export function facesLayoff(state: GameState): boolean {
  return state.performance < layoffThreshold(state)
}

export function layoffThreshold(state: GameState): number {
  if (state.year <= 1) return RULES.firstYearLayoff
  return state.flags.pip ? RULES.reviewScore : companyById(state.companyId).layoffFloor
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
  const expense = monthlyExpense(state) * 3
  const { performance, health, skill, mood, runway } = state
  applyDelta(state, {
    money: income + bonus - expense,
    performance: -RULES.performanceDecay,
    health: state.flags.overtime ? -overtimeHealthCost(state.stamina) : 1,
    skill: state.flags.overtime ? 2 : 1,
    mood: state.flags.overtime ? -RULES.overtimeMood : 0,
  })
  if (state.flags.remote) state.mood = clamp(state.mood + 2)
  if (yearEnd && state.companyId === 'startup') state.runway = Math.max(0, runway - 2)
  const clearedReview = advanceReview(state)

  return {
    income,
    bonus,
    expense,
    performance: state.performance - performance,
    health: state.health - health,
    skill: state.skill - skill,
    mood: state.mood - mood,
    runway: state.runway - runway,
    clearedReview,
  }
}

function advanceReview(state: GameState): boolean {
  if (!state.flags.pip) return false
  state.reviewStreak = state.performance >= RULES.reviewScore ? state.reviewStreak + 1 : 0
  if (state.reviewStreak < RULES.reviewQuarters) return false
  state.flags.pip = false
  state.reviewStreak = 0
  return true
}

function applyOutcome(state: GameState, outcome: Outcome): string | undefined {
  if (outcome.remember) (state.memories ??= {})[outcome.remember] = state.quartersPlayed
  const delta = outcome.delta
  if (delta) applyDelta(state, delta)
  if (outcome.flag) {
    if (outcome.flag.pip !== undefined && state.flags.pip !== outcome.flag.pip) state.reviewStreak = 0
    Object.assign(state.flags, outcome.flag)
  }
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
  const arc = nextArcChapter(state)
  const local = COMPANY_STORIES.filter((event) => event.companies?.includes(state.companyId))
  const job = EVENTS.filter((event) => event.roles?.length === 1 && !event.id.startsWith('arc-') && isAvailable(event, state))
  const event = arc ?? pickWeighted([...FIRST_DAYS, ...local, ...job], eventWeight, state)
  state.seen[event.id] = 0
  return present(state, event)
}

function nextArcChapter(state: GameState): EventDef | undefined {
  const prefix = `arc-${state.companyId}-${state.roleId}-`
  return EVENTS.filter((event) => event.id.startsWith(prefix) && isAvailable(event, state))
    .sort((left, right) => arcChapter(left.id) - arcChapter(right.id))[0]
}

function arcChapter(id: string): number {
  const match = /-(\d+)$/.exec(id)
  return match ? Number(match[1]) : 99
}

function yearCard(state: GameState): Card {
  if (facesLayoff(state)) return layoffCard(state)
  if (state.year > 1 && state.performance < 52 && state.seen[`year-warn-${state.year - 1}`] == null) return warningCard(state)
  return storyCard(state, true)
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
        label: '在补偿协议上签字，拿钱离开这家公司',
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
        label: '请求留下来，并接受下个季度被列入观察',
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
        label: '带上交付记录，当面核对责任归属',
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

// Previewing an application must leave the story, clock and seeded draw untouched.
export function promotionOffer(state: GameState): Card | undefined {
  if (state.phase !== 'result' || !state.result || state.result.endingId || state.card.id.startsWith('year-promo-')) return
  if (!eligibleForPromotion(state)) return
  const nextName = RANKS[state.rank + 1].name
  const track = state.rank < 2 ? {
    question: '评委把项目报告翻到署名那页：「这里面，哪一步是你亲手做的？」',
    pitch: '挑一个最难的环节，当面讲讲自己怎么做的',
    evidence: '带上交付前后的两份样本，让评委现场对照',
    min: { skill: promotionRequirements(state).skill + 12 },
    favor: { skill: 0.06, luck: 0.2 },
    feedback: '评委想看两份样本，一份改之前，一份改之后，请你标出自己动过的地方。',
    revision: '把样本并排贴好，标出自己改的那一步',
    signed: '评委沿着你画的箭头看完两份样本，在署名旁打了个勾。',
  } : state.rank < 4 ? {
    question: '评委把排班表转了半圈：「如果你明天休假，这组人接得住吗？」',
    pitch: '拿上次交接举例，讲清谁在什么时候接了班',
    evidence: '请搭过班的同事来演示一次交接',
    min: { colleague: 60 }, favor: { colleague: 0.06, luck: 0.2 },
    feedback: '评委在排班表上圈了个空格：两个人同时请假，谁能顶上？',
    revision: '带上改好的轮班表，请替班同事签字确认',
    signed: '替班同事在空格里签了名。评委把备用排班表复印了一份留下。',
  } : {
    question: '两个部门都把同一周写进了计划。评委指着日历问：「你准备怎么让他们各退一步？」',
    pitch: '摊开两份排期，说明先交哪一项',
    evidence: '请两边的负责人带着共同签过字的排期到场',
    min: { network: 65 }, favor: { network: 0.06, luck: 0.2 },
    feedback: '两边都同意了排期，还缺一句：临时插单时，究竟谁来拍板？',
    revision: '请两边把插单时谁来拍板写进排期',
    signed: '两个负责人在同一个名字下面签了字。评委终于把日历合上了。',
  }
  if (state.promotionRetryAt != null) {
    if (state.quartersPlayed < state.promotionRetryAt) return
    return present(state, {
      id: 'year-promo-revision', title: `晋升补件 · ${nextName}`,
      text: '上次评审已保留名额。人事把待签的任命书发来，补齐评委点名的那份材料就能签发。',
      choices: [{ label: track.revision, outcomes: [{
        weight: 1, promote: true, text: `${track.signed}人事确认：你已晋升为${nextName}。`,
      }] }],
    })
  }
  if (!canPromote(state)) return
  const hasTime = state.quartersPlayed + RULES.promoRetryDelay < RULES.totalQuarters
  const missed: Outcome = {
    weight: 8, text: hasTime
      ? `本次未通过。${track.feedback}名额会保留，两季后可以补件。`
      : `本次未通过。${track.feedback}本局剩余时间已赶不上下一次补件。`,
    delta: { mood: -3 },
  }
  const passed: Outcome = {
    weight: 6, favor: { skill: 0.08, boss: 0.05, luck: 0.45, performance: 0.03 },
    promote: true, text: `评委在你的名字旁签了字。当天下午，人事发来通知：你已晋升为${nextName}。`,
    delta: { mood: 3, boss: 3 },
  }
  return present(state, {
    id: 'year-promo-application', title: `申请晋升 · ${nextName}`,
    text: `${track.question}你已取得报名资格。首次评审可能落选，表现和临场运气都会影响结果。`,
    choices: [
      { label: track.pitch, outcomes: [passed, missed] },
      { label: track.evidence, min: track.min, outcomes: [
        { ...passed, weight: 8, favor: track.favor, text: `这次提问都落在你带来的材料上。评审结束，人事请你核对通知上的新职级：${nextName}。` },
        { ...missed, weight: 5 },
      ] },
    ],
  })
}

export function submitPromotion(state: GameState, index: number): GameState {
  const card = promotionOffer(state)
  if (!card || !card.choices[index] || card.choices[index].disabled) return state
  const next = choose({ ...state, phase: 'play', card }, index)
  next.promotionRetryAt = next.rank === state.rank ? state.quartersPlayed + RULES.promoRetryDelay : undefined
  return next
}

// Refresh pending authored scenes on resume without drawing a different event.
export function refreshPendingCard(state: GameState): GameState {
  if (state.phase !== 'play') return state
  const event = [...YEAR_REVIEWS, ...EVENTS].find((entry) => entry.id === state.card.id)
  return event ? { ...state, card: present(state, event) } : state
}

function warningCard(state: GameState): Card {
  return present(state, {
    id: `year-warn-${state.year}`,
    title: '年终谈话没有笑',
    text: '绩效是 {grade}。{lead}把明年的期望说得很具体，具体到像一张还没签字的观察表。',
    choices: [
      {
        label: '接手下季最赶的项目，自己盯排期',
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
        label: '跟主管约好每周五汇报进度',
        outcomes: [
          {
            weight: 1,
            text: '主管当场发来每周五的日历邀请。你点了接受，才看清整串会议的名字叫「绩效观察」。',
            delta: { mood: -4, boss: 1, performance: 2 },
            flag: { pip: true },
          },
        ],
      },
      {
        label: '更新简历，开始看外面的工作机会',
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


function bustCard(state: GameState): Card {
  return present(state, {
    id: `bust-${state.year}`,
    title: '工资日先变成了全员会',
    text: '跑道见了底。{lead}把大家叫到一起，说的每句话都像最后一版公告。灯还亮着，亮得有点勉强。',
    choices: [
      {
        label: '同意停业清算，和同事一起办离职',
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
        label: '再给投资人打电话，求一笔能发下个月工资的钱',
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
        label: '把还没到账的货款和旧设备卖掉，换成几个月工资',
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

function storyCard(state: GameState, winter = false): Card {
  const available = EVENTS.filter((event) => isAvailable(event, state))
  const urgent = available.filter((event) => typeof event.urgent === 'function' ? event.urgent(state) : event.urgent)
  if (urgent.length) return present(state, pickWeighted(urgent, eventWeight, state))

  if (winter) {
    const previousWinter = state.quartersPlayed - RULES.quartersPerYear
    const hadReview = YEAR_REVIEWS.some((event) => state.seen[event.id] === previousWinter)
    const freshReviews = YEAR_REVIEWS.filter((event) => state.seen[event.id] == null)
    if (!hadReview && freshReviews.length) return present(state, pickWeighted(freshReviews, eventWeight, state))
  }

  const arc = nextArcChapter(state)
  if (arc) return present(state, arc)

  const fresh = available.filter((event) => state.seen[event.id] == null && !event.id.startsWith('arc-'))
  const tailored = fresh.filter((event) =>
    Boolean(event.companies?.includes(state.companyId)) || Boolean(event.roles?.includes(state.roleId)),
  )
  const source = tailored.length ? tailored : fresh
  const signature = source.find((event) => COMPANY_STORIES.some((story) => story.id === event.id))
  if (signature) return present(state, signature)
  if (state.quartersPlayed === (state.seed % 2 === 0 ? 2 : 1)) {
    const local = source.filter((event) => event.companies?.length === 1)
    if (local.length) return present(state, pickWeighted(local, eventWeight, state))
  }
  const specialty = source.filter((event) => event.roles?.length === 1)
  const recentlyFeatured = EVENTS.some((event) =>
    event.roles?.length === 1 && event.roles[0] === state.roleId
      && state.quartersPlayed - (state.seen[event.id] ?? -Infinity) < RULES.repeatGap,
  )
  const pool = specialty.length && !recentlyFeatured ? specialty : source.length ? source : available.filter((event) => !event.id.startsWith('arc-'))
  const event = pool.length
    ? pickWeighted(pool, eventWeight, state)
    : CALM_EVENT
  return present(state, event)
}

function eventWeight(event: EventDef): number {
  return event.weight ?? 1
}

function isAvailable(event: EventDef, state: GameState): boolean {
  if (event.roles && !event.roles.includes(state.roleId)) return false
  if (event.companies && !event.companies.includes(state.companyId)) return false
  if (event.minQuarter != null && state.quartersPlayed < event.minQuarter) return false
  if (event.minRank != null && state.rank < event.minRank) return false
  if (event.when && !event.when(state)) return false
  const seenAt = state.seen[event.id]
  return seenAt == null || (!event.once && state.quartersPlayed - seenAt >= RULES.repeatGap)
}

function present(
  state: GameState,
  card: { id: string; title: string; text: string; choices: ChoiceDef[] },
): Card {
  return {
    id: card.id,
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
  const role = roleById(state.roleId, state.companyId)
  const values = {
    name: state.name,
    company: company.name,
    role: role.name,
    rank: RANKS[state.rank].name,
    lead: company.lead,
    next: RANKS[state.rank + 1]?.name ?? RANKS[state.rank].name,
    grade: grade(state.performance),
  }
  return text.replace(/\{(name|company|role|rank|lead|next|grade)\}/g, (_, key: keyof typeof values) => values[key])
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
    { key: 'partner', on: { label: '生活', text: '有了伴', tone: 'up' } },
    { key: 'married', on: { label: '生活', text: '成婚', tone: 'up' } },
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
    if (cursor < 0) return items[index]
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
    partner: false,
    married: false,
    house: false,
    famous: false,
    remote: false,
  }
}

function emptyCard(): Card {
  return { id: '', title: '', text: '', choices: [] }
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

export function tickLines(tick: Tick, startup: boolean): string[][] {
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
  const review = tick.clearedReview ? ['已解除观察期'] : []
  return [lines, drifts, review].filter((row) => row.length)
}

function drift(label: string, value: number): string {
  if (!value) return ''
  return `${label} ${value > 0 ? '+' : ''}${value}`
}
