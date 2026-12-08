import { describe, expect, it } from 'vitest'
import { COMPANIES, ROLES, companyRoles } from '../src/data'
import { CAREER_ENDINGS, COMPANY_STORIES } from '../src/career-stories'
import { EVENTS } from '../src/events'
import { YEAR_REVIEWS } from '../src/reviews'
import {
  RULES,
  canCloseCareer,
  careerSnapshot,
  choose,
  continueGame,
  createGame,
  monthlySalary,
  promotionOffer,
  refreshPendingCard,
  requirementReason,
  roundProgress,
  submitPromotion,
  upgradeGame,
  weightOf,
} from '../src/engine'
import type { Attrs, CardChoice, CompanyId, GameState, RoleId } from '../src/types'

const steady: Attrs = { skill: 4, talk: 4, eq: 4, body: 4, luck: 4 }

function base(companyId: CompanyId = 'bigtech', seed = 7): GameState {
  return createGame({ name: '测试', companyId, roleId: 'dev', attrs: steady, seed })
}

function calmStep(state: GameState): GameState {
  state.phase = 'play'
  state.card = {
    id: 'forced',
    title: '安静',
    text: '安静',
    choices: [{ label: '休息', outcomes: [{ weight: 1, text: '休息了', delta: { mood: 1 } }] }],
  }
  return continueGame(choose(state, 0))
}

describe('开局', () => {
  it('同一公司和岗位的开局固定且可复现，换岗位就是另一条冒险', () => {
    const first = base('bigtech', 1)
    expect(first.card.id).toBe('arc-bigtech-dev-1')
    expect(first.seen[first.card.id]).toBe(0)
    for (let seed = 2; seed <= 12; seed++) {
      expect(base('bigtech', seed).card).toEqual(first.card)
    }
    const pm = createGame({ name: '测试', companyId: 'bigtech', roleId: 'pm', attrs: steady, seed: 1 })
    expect(pm.card.id).toBe('arc-bigtech-pm-1')
    expect(pm.card.title).not.toBe(first.card.title)
    const openings = new Set(
      COMPANIES.flatMap((company) =>
        companyRoles(company.id).map(
          (role) =>
            createGame({ name: '测试', companyId: company.id, roleId: role.id, attrs: steady, seed: 1 }).card.id,
        ),
      ),
    )
    expect(openings.size).toBeGreaterThanOrEqual(30)
  })

  it('各公司的支线都能通过真实选择走到对应结局', () => {
    for (const company of COMPANIES) {
      const story = COMPANY_STORIES.find((event) => event.companies?.includes(company.id))!
      expect(CAREER_ENDINGS.some((ending) => ending.id === story.id)).toBe(true)
      let state = createGame({
        name: '测',
        attrs: steady,
        roleId: companyRoles(company.id)[0].id,
        companyId: company.id,
        seed: 1,
      })
      for (let guard = 0; guard < 80 && state.phase !== 'ending' && state.card.id !== story.id; guard += 1) {
        const options = enabled(state)
        const safe = options.find((index) => state.card.choices[index].outcomes.some((outcome) => !outcome.ending))
        state = choose(state, safe ?? options[0])
        if (state.phase === 'result') state = continueGame(state)
      }
      expect(state.card.id, company.name).toBe(story.id)
      state = playUntil(state, (current) => {
        const options = enabled(current)
        const storyAction = options.find((index) =>
          current.card.choices[index].outcomes.some((outcome) => outcome.ending === story.id || outcome.flag?.sideProject),
        )
        return storyAction ?? options.find((index) => !choose(current, index).result?.endingId) ?? options[0]
      })
      expect(state.endingId, company.name).toBe(story.id)
    }
  })
  it('同一颗种子走出同一条季度', () => {
    const left = continueGame(choose(base('startup', 42), 0))
    const right = continueGame(choose(base('startup', 42), 0))
    expect(left.card.id).toBe(right.card.id)
    expect(left.money).toBe(right.money)
    expect(left.performance).toBe(right.performance)
  })

  it('拒绝不合规则的属性', () => {
    expect(() => createGame({ name: '甲', companyId: 'soe', roleId: 'pm', attrs: { ...steady, luck: 5 } })).toThrow()
  })

  it('大厂一季度后存款变多，外包更紧', () => {
    const rich = calmStep(base('bigtech', 3))
    const tight = calmStep(base('outsource', 3))
    expect(rich.money).toBeGreaterThan(20000)
    expect(tight.money).toBeLessThan(5000)
    expect(monthlySalary(rich)).toBeGreaterThan(monthlySalary(tight))
  })
})

describe('选择与结局', () => {
  it.each([
    ['newbie', '认认真真带一周', 'newbie-walkthrough'],
    ['newbie', '丢一堆链接，让对方自助', 'newbie-bookmarks'],
    ['newbie', '让对方先改一个你懒得改的小问题', 'newbie-first-task'],
    ['fish-mail', '带小朋友看石斑鱼怎么跟同类打招呼', 'fish-diary-visit'],
  ])('在 %s 选择「%s」会隔季遇到对应的后续', (id, label, followupId) => {
    let state = base(id === 'fish-mail' ? 'aquarium' : 'soe')
    const first = EVENTS.find((e) => e.id === id)!
    const followup = EVENTS.find((e) => e.id === followupId)!
    expect(followup.when!(state)).toBe(false)
    state.card = first
    state.seen[id] = state.quartersPlayed
    state = continueGame(choose(state, first.choices.findIndex((c) => c.label === label)))
    expect(followup.when!(state)).toBe(false)
    state = calmStep(JSON.parse(JSON.stringify(state)))
    expect(state.card.id).toBe(followupId)
    for (let i = 0; i < 6; i++) {
      state = calmStep(state)
      expect(state.card.id).not.toBe(followupId)
    }
  })

  it('同为八年结局，专长、人际、生活状态和透支会留下不同夹页', () => {
    const state = { ...base(), endingId: 'legend', skill: 50, performance: 50, boss: 50, network: 50, colleague: 50, health: 50, mood: 50 }
    expect(new Set([
      careerSnapshot(state), careerSnapshot({ ...state, skill: 90 }),
      careerSnapshot({ ...state, colleague: 90 }), careerSnapshot({ ...state, mood: 90 }),
      careerSnapshot({ ...state, health: 25 }), careerSnapshot({ ...state, mood: 25 }),
    ]).size).toBe(6)
  })

  it('没达到条件的选项不会生效', () => {
    const state = base()
    state.card = {
      id: 'locked',
      title: '锁',
      text: '锁',
      choices: [{ label: '不行', min: { skill: 100 }, outcomes: [{ weight: 1, text: '不该发生', delta: { money: 99999 } }] }],
    }
    expect(choose(state, 0)).toBe(state)
    expect(state.money).toBe(20000)
  })

  it('身体归零会停机', () => {
    const state = calmStep(base())
    expect(state.lastTick).toBeDefined()
    state.card = {
      id: 'sick',
      title: '病',
      text: '病',
      choices: [{ label: '扛', outcomes: [{ weight: 1, text: '扛不住了', delta: { health: -100 } }] }],
    }
    const next = choose(state, 0)
    expect(next.result?.endingId).toBe('health')
    const end = continueGame(next)
    expect(end.phase).toBe('ending')
    expect(roundProgress(end)).toEqual(roundProgress(state))
    expect(end.lastTick).toBeUndefined()
  })

  it('升到副总裁会收束成高升', () => {
    const state = base()
    state.rank = 5
    state.card = {
      id: 'promo',
      title: '升',
      text: '升',
      choices: [{ label: '答辩', outcomes: [{ weight: 1, text: '过了', promote: true }] }],
    }
    const next = choose(state, 0)
    expect(next.rank).toBe(6)
    expect(next.result?.endingId).toBe('apex')
  })

  it('第一年冬天会进入年终', () => {
    let state = base('foreign', 9)
    state = calmStep(state)
    state = calmStep(state)
    state = calmStep(state)
    expect(state.quarter).toBe(4)
    expect(YEAR_REVIEWS.map(({ id }) => id)).toContain(state.card.id)
    expect(roundProgress(state)).toEqual({ round: 4, total: 32, remaining: 29 })
    const next = calmStep(state)
    expect(roundProgress(next)).toEqual({ round: 5, total: 32, remaining: 28 })
    expect(next.quarter).toBe(1)
  })

  it('撑满八年会走到还在的结局', () => {
    let state = base('soe', 11)
    expect(roundProgress(state)).toEqual({ round: 1, total: 32, remaining: 32 })
    for (let round = 1; round < RULES.totalQuarters; round += 1) {
      state = calmStep(state)
      expect(roundProgress(state).round).toBe(round + 1)
      expect(state.phase).toBe('play')
    }
    expect(roundProgress(state).remaining).toBe(1)
    state.performance = 60
    state = calmStep(state)
    expect(state.phase).toBe('ending')
    expect(state.endingId).toBe('legend')
    expect(state).toMatchObject({ year: 8, quarter: 4, quartersPlayed: 32 })
    expect(roundProgress(state).round).toBe(32)
    expect(state.lastTick?.bonus).toBeGreaterThan(0)
  })

  it('属性已到上下限时只显示实际变化', () => {
    const state = base('startup')
    Object.assign(state, { skill: 100, health: 100, performance: 0, mood: 100 })
    state.flags.remote = true
    const next = calmStep(state)
    expect(next.lastTick).toMatchObject({ skill: 0, health: 0, performance: 0, mood: 0 })
  })
})

describe('事件排期', () => {
  it('不同种子的首个冬季有不同场景，达标也不会被强制送进答辩', () => {
    const ids = new Set<string>()
    for (let seed = 1; seed <= 36; seed++) {
      let state = Object.assign(base('foreign', seed), { quartersInRank: 5, performance: 90, skill: 90, boss: 90 })
      for (let i = 0; i < 3; i++) state = calmStep(state)
      ids.add(state.card.id)
      expect(state.card.id).not.toContain('year-promo')
      if (YEAR_REVIEWS.some((e) => e.id === state.card.id)) {
        for (let i = 0; i < 4; i++) state = calmStep(state)
        expect(YEAR_REVIEWS.some((e) => e.id === state.card.id)).toBe(false)
      }
    }
    expect(ids.size).toBeGreaterThanOrEqual(3)
  })
  it('大厂开发的前三季顺着同一条岗位冒险往下走', () => {
    let state = base('bigtech', 3)
    const ids = [state.card.id]
    for (let index = 0; index < 2; index += 1) {
      state = continueGame(choose(state, 0))
      ids.push(state.card.id)
    }
    expect(ids).toEqual(['arc-bigtech-dev-1', 'arc-bigtech-dev-2', 'arc-bigtech-dev-3'])
    for (const event of EVENTS.filter((item) => ids.includes(item.id))) {
      for (const choice of event.choices) expect(choice.label.length).toBeGreaterThanOrEqual(12)
    }
  })

  it('各岗位在入职后的第一个普通回合都有专属事件', () => {
    for (const role of ROLES) {
      const state = createGame({ name: '测', companyId: 'foreign', roleId: role.id, attrs: steady, seed: 42 })
      const next = continueGame(choose(state, 0))
      expect(EVENTS.find(({ id }) => id === next.card.id)?.roles).toEqual([role.id])
    }
  })

  it('还有合适的新事件时不重抽普通事件', () => {
    let state = base('foreign', 42)
    const seen = new Set<string>()
    const storyIds = new Set(EVENTS.map(({ id }) => id))
    for (let index = 0; index < 24; index += 1) {
      state = calmStep(state)
      if (!storyIds.has(state.card.id)) continue
      expect(seen.has(state.card.id), state.card.id).toBe(false)
      seen.add(state.card.id)
    }
    expect(seen.size).toBeGreaterThan(15)
  })

  it('低健康预警优先于普通新事件，且只出现一次', () => {
    let state = base()
    state.health = 25
    state = calmStep(calmStep(state))
    expect(state.card.id).toBe('checkup')
    for (let index = 0; index < RULES.repeatGap + 2; index += 1) {
      state.health = 25
      state = calmStep(state)
      expect(state.card.id).not.toBe('checkup')
    }
  })

  it('连续没有晋升时会遇到不同的年末事件', () => {
    let state = base('foreign', 42)
    const reviews = new Set<string>()
    for (let index = 0; index < 20; index += 1) {
      state.performance = 58
      state = calmStep(state)
      if (state.quarter === 4) reviews.add(state.card.id)
    }
    expect(reviews.size).toBe(5)
  })
})

describe('选择提示和长期状态', () => {
  function eligibleResult(): GameState {
    const state = base('foreign')
    Object.assign(state, { year: 2, quarter: 1, quartersPlayed: 4, quartersInRank: 4, skill: 70, boss: 70, performance: 78 })
    state.card = { id: 'ordinary', title: '午餐', text: '', choices: [{ label: '拼桌', outcomes: [{ weight: 1, text: '吃完了。' }] }] }
    return choose(state, 0)
  }

  it('申请完全自愿，预览不消耗随机数；报名可能通过或退回，运气影响通过权重', () => {
    const state = eligibleResult()
    const before = structuredClone(state)
    const offer = promotionOffer(state)!
    expect(promotionOffer(state)).toEqual(offer)
    expect(state).toEqual(before)
    expect(continueGame(state).rank).toBe(state.rank)
    const success = offer.choices[0].outcomes.find((o) => o.promote)!
    const miss = offer.choices[0].outcomes.find((o) => !o.promote)!
    expect(weightOf(success, { ...state, luck: 10 })).toBeGreaterThan(weightOf(success, { ...state, luck: 0 }))
    expect(weightOf(miss, state)).toBeGreaterThan(0)
    const ranks = new Set<number>()
    for (let i = 0; i < 40; i++) {
      const judged = submitPromotion({ ...state, rng: (i + 1) * 10000 }, 0)
      ranks.add(judged.rank)
      expect(judged.quartersPlayed).toBe(state.quartersPlayed)
      expect(judged.log[1]).toEqual(state.log[0])
      expect(submitPromotion(judged, 0)).toBe(judged)
      expect(continueGame(judged).quartersPlayed).toBe(5)
    }
    expect(ranks).toEqual(new Set([0, 1]))
  })

  it('退回后隔两季能补件晋升，读档不重抽，观察期和终局优先', () => {
    const state = eligibleResult()
    let rejected = state
    for (let i = 1; !rejected.promotionRetryAt && i <= 40; i++) rejected = submitPromotion({ ...state, rng: i * 10000 }, 0)
    expect(rejected.promotionRetryAt).toBe(6)
    const saved = JSON.parse(JSON.stringify(rejected)) as GameState
    let next = continueGame(saved)
    next = choose(next, enabled(next)[0])
    expect(promotionOffer(next)).toBeUndefined()
    next = continueGame(next)
    next = choose(next, enabled(next)[0])
    expect(promotionOffer(next)?.id).toBe('year-promo-revision')
    expect(promotionOffer({ ...next, flags: { ...next.flags, pip: true } })).toBeUndefined()
    expect(promotionOffer({ ...next, result: { ...next.result!, endingId: 'health' } })).toBeUndefined()
    expect(submitPromotion(next, 0)).toMatchObject({ rank: 1, quartersInRank: 0, promotionRetryAt: undefined })
  })

  it('第三和第五年冬季可在正常结算后收尾，其他季度照常继续', () => {
    for (const year of [2, 3, 4, 5, 8]) {
      const state = { ...eligibleResult(), year, quarter: 4 as const, quartersPlayed: year * 4 - 1 }
      const normal = continueGame(state)
      const allowed = year === 3 || year === 5
      expect(canCloseCareer(state)).toBe(allowed)
      if (allowed) {
        const end = continueGame(state, true)
        expect(end).toMatchObject({ phase: 'ending', endingId: 'handover', money: normal.money, lastTick: normal.lastTick })
        expect(normal.phase).toBe('play')
      } else expect(continueGame(state, true)).toBe(state)
    }
  })

  it('旧存档停在年会时可以原地读到新台词', () => {
    const state = base()
    state.card = { ...YEAR_REVIEWS[0], choices: [{ label: '上台讲一个真的', outcomes: [] }] }
    const resumed = refreshPendingCard(state)
    expect(resumed.card.choices[0].label).toContain('救场')
    expect(resumed.rng).toBe(state.rng)
  })
  it('引擎检查全部未达到的选择条件', () => {
    const state = base()
    const initialRng = state.rng
    expect(requirementReason(state, { boss: 90, money: 30000 })).toBe('需要 上级好感 90（当前 50）、存款 ¥30,000（当前 ¥20,000）')
    expect(state.rng).toBe(initialRng)
    expect(state.mood).toBe(68)
  })

  it('体力档位减少后续各季的加班健康消耗', () => {
    const costs = [4, 6, 9].map((body) => {
      const state = createGame({
        name: '测',
        companyId: 'bigtech',
        roleId: 'dev',
        attrs: { skill: 4, talk: 10 - body, eq: 2, luck: 4, body },
      })
      state.flags.overtime = true
      return calmStep(state).lastTick?.health
    })
    expect(costs).toEqual([-4, -3, -2])
  })

  it('观察期要连续达标，未达标会重置进度', () => {
    let state = base()
    state.flags.pip = true
    state.performance = RULES.reviewScore + 1
    state = calmStep(state)
    expect(state.reviewStreak).toBe(1)
    state = calmStep(state)
    expect(state.reviewStreak).toBe(0)
    state.performance = RULES.reviewScore + 2
    state = calmStep(calmStep(state))
    expect(state.flags.pip).toBe(false)
    expect(state.lastTick?.clearedReview).toBe(true)
  })

  it('创业公司要有资金跑道和绩效才能遇到收购', () => {
    const state = base('startup')
    const eligible = EVENTS.find(({ id }) => id === 'ipo')!.when!
    Object.assign(state, { runway: 4, performance: 70 })
    expect(eligible(state)).toBe(false)
    Object.assign(state, { runway: 5, performance: 63 })
    expect(eligible(state)).toBe(false)
    state.performance = 64
    expect(eligible(state)).toBe(true)
  })

  it('旧存档的关系阶段按已完成的婚礼迁移', () => {
    const state = base()
    state.flags.married = true
    expect(upgradeGame(state, steady).flags).toMatchObject({ partner: true, married: false })
    state.log.unshift({ when: '第 2 年 · 夏', title: '婚礼和上线在同一个月', text: '婚礼' })
    expect(upgradeGame(state, steady).flags).toMatchObject({ partner: true, married: true })
    expect(upgradeGame(state, steady).stamina).toBe(steady.body)
  })

  it('感情和房子顺着同一条线往下走，没开始就不会硬续', () => {
    const romance = EVENTS.find((event) => event.id === 'romance-bigtech-1')!
    const sequel = EVENTS.find((event) => event.id === 'romance-bigtech-2')!
    expect(sequel.when!(base())).toBe(false)
    let state = base('bigtech', 1)
    state.card = { id: romance.id, title: romance.title, text: romance.text, choices: romance.choices }
    state.seen[romance.id] = state.quartersPlayed
    const yes = romance.choices.findIndex((choice) => choice.outcomes.some((outcome) => outcome.flag?.partner))
    state = continueGame(choose(state, yes))
    expect(state.flags.partner).toBe(true)
    expect(state.card.id).not.toBe(sequel.id)
    state = calmStep(state)
    expect(state.card.id).toBe(sequel.id)
    expect(state.card.title).toContain('许澄')

    let declined = base('bigtech', 1)
    declined.card = { id: romance.id, title: romance.title, text: romance.text, choices: romance.choices }
    declined.seen[romance.id] = declined.quartersPlayed
    const no = romance.choices.findIndex((choice) => !choice.outcomes.some((outcome) => outcome.flag?.partner))
    declined = continueGame(choose(declined, no))
    expect(declined.flags.partner).toBe(false)
    for (let index = 0; index < 4; index += 1) declined = calmStep(declined)
    expect(declined.card.id).not.toBe(sequel.id)

    const deed = EVENTS.find((event) => event.id === 'house-bigtech-1')!
    const rooms = EVENTS.find((event) => event.id === 'house-bigtech-2')!
    let housed = base('bigtech', 1)
    housed.money = 300000
    expect(deed.when!(housed)).toBe(true)
    housed.card = { id: deed.id, title: deed.title, text: deed.text, choices: deed.choices }
    housed.seen[deed.id] = housed.quartersPlayed
    const buy = deed.choices.findIndex((choice) => choice.outcomes.some((outcome) => outcome.flag?.house))
    housed = continueGame(choose(housed, buy))
    expect(housed.flags.house).toBe(true)
    housed = calmStep(housed)
    expect(housed.card.id).toBe(rooms.id)
    expect(housed.card.title).toContain('7 栋')

    const romanceTitles = COMPANIES.map((company) => EVENTS.find((event) => event.id === `romance-${company.id}-1`)!.title)
    const houseTitles = COMPANIES.map((company) => EVENTS.find((event) => event.id === `house-${company.id}-1`)!.title)
    expect(new Set(romanceTitles).size).toBe(COMPANIES.length)
    expect(new Set(houseTitles).size).toBe(COMPANIES.length)
    for (const company of COMPANIES) {
      for (const chapter of [1, 2, 3]) {
        const event = EVENTS.find((item) => item.id === `romance-${company.id}-${chapter}`)!
        expect(event.choices.every((choice) => choice.label.length >= 12)).toBe(true)
        expect(JSON.stringify(event)).not.toContain('石斑鱼')
        expect(JSON.stringify(event)).not.toContain('打印机')
      }
    }
  })
})

describe('自动对局', () => {
  it('所有公司和岗位组合都能走到结局', () => {
    for (const company of COMPANIES) {
      for (const role of ROLES) {
        const state = createGame({ name: '测', companyId: company.id, roleId: role.id, attrs: steady, seed: 7 })
        const end = playUntil(state, (next) => pickSlot(next, next.quartersPlayed))
        expect(end.endingId, `${company.name} · ${role.name}`).toBeTruthy()
        expect(roundProgress(end).round).toBeLessThanOrEqual(RULES.totalQuarters)
      }
    }
  })

  it('不同活法会碰到不同结局', () => {
    const endings = new Set<string>()
    let quarters = 0
    let games = 0
    for (let seed = 1; seed <= 24; seed += 1) {
      const companyId = COMPANIES[seed % COMPANIES.length].id
      const roleId = ROLES[seed % ROLES.length].id as RoleId
      const styles = [pickGrind, pickRest, (state: GameState) => pickSlot(state, seed)]
      for (const pick of styles) {
        const end = playUntil(
          createGame({ name: '测', companyId, roleId, attrs: steady, seed }),
          pick,
        )
        endings.add(end.endingId ?? '')
        quarters += end.quartersPlayed
        games += 1
      }
    }
    expect(endings.size, [...endings].join(',')).toBeGreaterThanOrEqual(4)
    expect(quarters / games).toBeGreaterThan(6)
  })
})

function playUntil(state: GameState, pick: (state: GameState) => number): GameState {
  let current = state
  for (let step = 0; step < 80 && current.phase !== 'ending'; step += 1) {
    if (current.phase === 'result') {
      current = continueGame(current)
      continue
    }
    const index = pick(current)
    const next = choose(current, index)
    if (next === current) throw new Error(`无法选择：${current.card.title}`)
    current = next
  }
  if (current.phase !== 'ending') throw new Error(`对局没有结束：${current.card.title}`)
  return current
}

function enabled(state: GameState): number[] {
  return state.card.choices.flatMap((choice, index) => (choice.disabled ? [] : [index]))
}

function pickGrind(state: GameState): number {
  return pickBy(state, ['performance', 'skill', 'boss'])
}

function pickRest(state: GameState): number {
  return pickBy(state, ['mood', 'health'])
}

function pickSlot(state: GameState, seed: number): number {
  const indexes = enabled(state)
  return indexes[seed % indexes.length] ?? 0
}

function pickBy(state: GameState, keys: ('mood' | 'health' | 'performance' | 'skill' | 'boss')[]): number {
  const indexes = enabled(state)
  return [...indexes].sort((left, right) => score(state, state.card.choices[right], keys) - score(state, state.card.choices[left], keys))[0] ?? 0
}

function score(state: GameState, choice: CardChoice, keys: ('mood' | 'health' | 'performance' | 'skill' | 'boss')[]): number {
  let total = 0
  let weight = 0
  for (const outcome of choice.outcomes) {
    const value = weightOf(outcome, state)
    weight += value
    const delta = keys.reduce((sum, key) => sum + (outcome.delta?.[key] ?? 0), 0)
    total += value * (delta - (outcome.ending ? 8 : 0))
  }
  return weight ? total / weight : -999
}
