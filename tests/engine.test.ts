import { describe, expect, it } from 'vitest'
import { COMPANIES, ROLES } from '../src/data'
import {
  choose,
  continueGame,
  createGame,
  monthlySalary,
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
    kicker: '',
    title: '安静',
    text: '安静',
    choices: [{ label: '休息', outcomes: [{ weight: 1, text: '休息了', delta: { mood: 1 } }] }],
  }
  return continueGame(choose(state, 0))
}

describe('开局', () => {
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
  it('没达到条件的选项不会生效', () => {
    const state = base()
    state.card = {
      id: 'locked',
      kicker: '',
      title: '锁',
      text: '锁',
      choices: [{ label: '不行', min: { skill: 100 }, outcomes: [{ weight: 1, text: '不该发生', delta: { money: 99999 } }] }],
    }
    expect(choose(state, 0)).toBe(state)
    expect(state.money).toBe(20000)
  })

  it('身体归零会停机', () => {
    const state = base()
    state.card = {
      id: 'sick',
      kicker: '',
      title: '病',
      text: '病',
      choices: [{ label: '扛', outcomes: [{ weight: 1, text: '扛不住了', delta: { health: -100 } }] }],
    }
    const next = choose(state, 0)
    expect(next.result?.endingId).toBe('health')
    expect(continueGame(next).phase).toBe('ending')
  })

  it('升到副总裁会收束成高升', () => {
    const state = base()
    state.rank = 5
    state.card = {
      id: 'promo',
      kicker: '',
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
    expect(state.card.id).toBe('year-party-1')
  })

  it('撑满八年会走到还在的结局', () => {
    let state = base('soe', 11)
    for (let index = 0; index < 40 && state.phase !== 'ending'; index += 1) state = calmStep(state)
    expect(state.phase).toBe('ending')
    expect(state.endingId).toBe('legend')
    expect(state.year).toBe(8)
  })
})

describe('自动对局', () => {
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
