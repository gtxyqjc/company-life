import './style.css'
import { ATTR_META, COMPANIES, ENDINGS, NAMES, PRESETS, RANKS, ROLES } from './data'
import {
  attrsError,
  careerSummary,
  choose,
  continueGame,
  createGame,
  faceOf,
  formatMoney,
  grade,
  monthlySalary,
  shareText,
  startingStats,
  tickLines,
  whenLabel,
} from './engine'
import type { Attrs, CompanyId, GameState, RoleId } from './types'

const SAVE_KEY = 'gongwei-life-v1'

interface Save {
  unlocked: string[]
  last?: { endingId: string; name: string; when: string }
}

interface Draft {
  name: string
  companyId: CompanyId
  roleId: RoleId
  attrs: Attrs
  seed: string
}

type Screen =
  | { kind: 'title' }
  | { kind: 'create'; draft: Draft }
  | { kind: 'game'; state: GameState; logOpen: boolean }

const found = document.querySelector('#app')
if (!found) throw new Error('找不到页面容器')
const app: Element = found

let screen: Screen = { kind: 'title' }
let save = loadSave()
let lastDraft: Draft | null = null
let muted = localStorage.getItem('gongwei-mute') === '1'
let copyNote = ''
let motion = ''
let audio: AudioContext | null = null

window.addEventListener('keydown', (event) => {
  if (screen.kind !== 'game' || screen.state.phase !== 'play') return
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
  if (!/^[1-9]$/.test(event.key)) return
  const index = Number(event.key) - 1
  if (index >= screen.state.card.choices.length) return
  event.preventDefault()
  act(index)
})

render()

function loadSave(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return { unlocked: [] }
    const parsed = JSON.parse(raw) as Save
    if (!parsed || !Array.isArray(parsed.unlocked)) return { unlocked: [] }
    return parsed
  } catch {
    return { unlocked: [] }
  }
}

function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save))
  } catch {
    // 隐私模式下图鉴留不住，这一局仍然可以玩完。
  }
}

function unlock(id: string) {
  if (!save.unlocked.includes(id)) save.unlocked.push(id)
  persist()
}

function blip(freq: number) {
  if (muted) return
  const Context = window.AudioContext
  if (!Context) return
  audio ??= new Context()
  void audio.resume()
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'triangle'
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.03, audio.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.07)
  osc.connect(gain).connect(audio.destination)
  osc.start()
  osc.stop(audio.currentTime + 0.08)
}

function render() {
  app.replaceChildren(shell(view()))
}

function shell(body: Node): HTMLElement {
  const mute = h('button', 'ghost tiny', muted ? '声音关' : '声音开')
  mute.type = 'button'
  mute.setAttribute('aria-pressed', muted ? 'true' : 'false')
  mute.addEventListener('click', () => {
    muted = !muted
    try {
      localStorage.setItem('gongwei-mute', muted ? '1' : '0')
    } catch {
      // 记不住开关也不影响这一局。
    }
    if (!muted) blip(620)
    render()
  })
  return h('div', 'folder', h('div', 'topbar', h('div', 'tab', '人事档案'), mute), body)
}

function view(): HTMLElement {
  if (screen.kind === 'title') return titleView()
  if (screen.kind === 'create') return createView(screen.draft)
  return screen.state.phase === 'ending' ? endingView(screen.state) : gameView(screen)
}

function titleView(): HTMLElement {
  const start = h('button', 'primary', '办理入职')
  start.type = 'button'
  start.addEventListener('click', () => {
    screen = { kind: 'create', draft: blankDraft() }
    render()
  })
  const random = h('button', 'ghost', '随机入职')
  random.type = 'button'
  random.addEventListener('click', () => begin(randomDraft()))
  const last = save.last ? ENDINGS.find((ending) => ending.id === save.last?.endingId) : undefined
  return h(
    'section',
    'stack',
    h('div', 'seal', '在职'),
    h('h1', 'display', '工位人生'),
    h('p', 'lede', '一季一选。周报、绩效、咖啡，以及你还想不想干下去。'),
    start,
    random,
    last ? h('p', 'muted', `上次：${save.last?.name ?? ''} · ${last.name}`) : null,
    h('h2', 'display', `结局图鉴 ${save.unlocked.length}/${ENDINGS.length}`),
    codex(),
  )
}

function createView(draft: Draft): HTMLElement {
  const back = h('button', 'ghost tiny', '返回')
  back.type = 'button'
  back.addEventListener('click', () => {
    screen = { kind: 'title' }
    render()
  })
  const name = document.createElement('input')
  name.className = 'field'
  name.maxLength = 12
  name.placeholder = '怎么称呼你'
  name.autocomplete = 'off'
  name.value = draft.name
  name.addEventListener('input', () => {
    draft.name = name.value
    refreshStart()
  })
  const rollName = h('button', 'ghost tiny', '换个名字')
  rollName.type = 'button'
  rollName.addEventListener('click', () => {
    draft.name = NAMES[Math.floor(Math.random() * NAMES.length)]
    render()
  })
  const companies = h('div', 'companies')
  for (const company of COMPANIES) {
    const button = h('button', 'pick', h('strong', '', company.name), h('span', '', `${company.short} · ${company.blurb}`))
    button.type = 'button'
    button.setAttribute('aria-pressed', company.id === draft.companyId ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.companyId = company.id
      render()
    })
    companies.append(button)
  }
  const roles = h('div', 'roles')
  for (const role of ROLES) {
    const button = h('button', 'pick', h('strong', '', role.name), h('span', '', role.blurb))
    button.type = 'button'
    button.setAttribute('aria-pressed', role.id === draft.roleId ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.roleId = role.id
      render()
    })
    roles.append(button)
  }
  const presets = h('div', 'presets')
  for (const preset of PRESETS) {
    const button = h('button', 'preset', preset.name)
    button.type = 'button'
    button.setAttribute('aria-pressed', sameAttrs(preset.attrs, draft.attrs) ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.attrs = { ...preset.attrs }
      render()
    })
    presets.append(button)
  }
  const attrs = h('div', 'attrs')
  for (const meta of ATTR_META) {
    const minus = h('button', 'step', '−')
    const plus = h('button', 'step', '+')
    minus.type = 'button'
    plus.type = 'button'
    minus.disabled = draft.attrs[meta.key] <= 0
    plus.disabled = draft.attrs[meta.key] >= 10 || pointsLeft(draft.attrs) <= 0
    minus.setAttribute('aria-label', `${meta.name}减少`)
    plus.setAttribute('aria-label', `${meta.name}增加`)
    minus.addEventListener('click', () => changeAttr(draft, meta.key, -1))
    plus.addEventListener('click', () => changeAttr(draft, meta.key, 1))
    attrs.append(
      h(
        'div',
        'attr',
        h('strong', '', `${meta.name} ${draft.attrs[meta.key]}`),
        h('div', 'stepper', minus, plus),
        h('p', '', meta.blurb),
      ),
    )
  }
  const stats = startingStats(draft.attrs)
  const preview = h(
    'div',
    'preview',
    metric('专业', stats.skill),
    metric('心情', stats.mood),
    metric('健康', stats.health),
    metric('人脉', stats.network),
  )
  const company = COMPANIES.find((item) => item.id === draft.companyId)!
  const salary = Math.round(RANKS[0].salary * company.salaryMul)
  const seed = document.createElement('input')
  seed.className = 'field'
  seed.inputMode = 'numeric'
  seed.placeholder = '留空则随机'
  seed.value = draft.seed
  seed.addEventListener('input', () => {
    draft.seed = seed.value
    refreshStart()
  })
  const problem = seedProblem(draft.seed)
  const start = h('button', 'primary', '开始上班')
  start.id = 'start'
  start.type = 'submit'
  start.disabled = !canStart(draft)
  const form = h(
    'form',
    'stack',
    back,
    h('label', 'block', '名字', name),
    rollName,
    h('fieldset', '', h('legend', '', '公司'), companies),
    h('fieldset', '', h('legend', '', '岗位'), roles),
    h('fieldset', '', h('legend', '', '20 点属性'), h('p', 'muted', '先减再加。也可以直接用下面四种活法。'), presets, attrs),
    h('div', 'points', h('span', '', '剩余点数'), h('b', '', String(pointsLeft(draft.attrs)))),
    preview,
    h('p', 'muted', `${company.name}初级月薪约 ${formatMoney(salary)}，入职补贴 ${formatMoney(company.signing)}。`),
    h('label', 'block', '种子（同一份选择可以复现）', seed),
    h('p', 'error', problem ?? ''),
    start,
  )
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!canStart(draft)) return
    begin(draft)
  })
  return form
}

function gameView(current: Extract<Screen, { kind: 'game' }>): HTMLElement {
  const state = current.state
  const company = COMPANIES.find((item) => item.id === state.companyId)!
  const role = ROLES.find((item) => item.id === state.roleId)!
  const enterKey = `${state.phase}:${state.card.id}:${state.quarter}:${state.result?.text ?? ''}`
  const enter = enterKey !== motion
  motion = enterKey
  const card = h('article', enter ? 'card enter' : 'card')
  card.setAttribute('aria-live', 'polite')
  card.append(
    h('p', 'kicker', state.card.kicker),
    h('h2', 'display', state.card.title),
    h('p', '', state.card.text),
  )
  if (state.phase === 'result' && state.result) {
    const outcome = h('div', 'outcome', h('p', '', state.result.text))
    if (state.result.chips.length) outcome.append(chips(state))
    if (state.result.gossip) outcome.append(h('p', 'gossip', `茶水间：${state.result.gossip}`))
    const next = h(
      'button',
      'primary',
      state.result.endingId ? '查看结局' : state.quartersPlayed === 31 && state.quarter === 4 ? '走完第八年' : '进入下一季',
    )
    next.type = 'button'
    next.addEventListener('click', advance)
    outcome.append(h('div', 'actions', next))
    card.append(outcome)
  } else {
    const choices = h('div', 'choices')
    state.card.choices.forEach((choice, index) => {
      const button = h('button', 'choice')
      button.type = 'button'
      button.disabled = Boolean(choice.disabled)
      button.append(h('span', 'choice-label', h('span', 'key', String(index + 1)), choice.label))
      if (choice.detail) button.append(h('small', '', choice.detail))
      if (choice.disabled) button.append(h('small', 'need', choice.disabled))
      button.addEventListener('click', () => act(index))
      choices.append(button)
    })
    card.append(choices, h('p', 'keys-hint muted', '键盘数字可以直接选'))
  }
  const logButton = h('button', 'ghost', current.logOpen ? '收起档案' : `档案 ${state.log.length}`)
  logButton.type = 'button'
  logButton.addEventListener('click', () => {
    if (screen.kind !== 'game') return
    screen.logOpen = !screen.logOpen
    render()
  })
  const home = h('button', 'ghost', '回到标题')
  home.type = 'button'
  home.addEventListener('click', () => {
    screen = { kind: 'title' }
    render()
  })
  return h(
    'section',
    '',
    identity(state, `${company.name} · ${role.name}`),
    metrics(state),
    bars(state),
    pills(state),
    state.phase === 'play' ? settlement(state) : null,
    card,
    h('div', 'actions', logButton, home),
    current.logOpen ? logList(state) : null,
    h('p', 'muted', `种子 ${state.seed}`),
  )
}

function endingView(state: GameState): HTMLElement {
  const ending = ENDINGS.find((item) => item.id === state.endingId)
  const again = h('button', 'primary', '同一份档案再入职')
  again.type = 'button'
  again.addEventListener('click', () => {
    if (!lastDraft) {
      screen = { kind: 'title' }
      render()
      return
    }
    begin({ ...lastDraft, attrs: { ...lastDraft.attrs }, seed: String(state.seed) })
  })
  const fresh = h('button', 'ghost', '回到标题')
  fresh.type = 'button'
  fresh.addEventListener('click', () => {
    screen = { kind: 'title' }
    render()
  })
  const copy = h('button', 'ghost', '复制结局')
  copy.type = 'button'
  copy.addEventListener('click', () => {
    const text = [`《工位人生》· ${ending?.name ?? ''}`, ending?.title ?? '', shareText(state)].filter(Boolean).join('\n')
    navigator.clipboard.writeText(text).then(
      () => {
        copyNote = '已复制，可以贴给同事。'
        render()
      },
      () => {
        copyNote = '浏览器没有允许复制。'
        render()
      },
    )
  })
  return h(
    'section',
    'ending stack',
    h('div', ending && ending.name.length > 2 ? 'seal big small' : 'seal big', ending?.name ?? '结局'),
    h('h2', 'display', ending?.title ?? '档案合上了'),
    h('p', '', ending?.text ?? ''),
    state.result ? h('p', 'last', state.result.text) : null,
    state.result?.chips.length ? chips(state) : null,
    h('p', 'summary', careerSummary(state)),
    state.lastTick && !state.result?.chips.length ? settlement(state) : null,
    h(
      'div',
      'stats',
      metric('存款', formatMoney(state.money)),
      metric('绩效', grade(state.performance)),
      metric('职级', RANKS[state.rank].name),
      metric('心情', state.mood),
      metric('健康', state.health),
      metric('月薪', formatMoney(monthlySalary(state))),
    ),
    h('div', 'actions', again, copy, fresh),
    h('p', 'note', copyNote),
  )
}

function identity(state: GameState, line: string): HTMLElement {
  const face = h('div', 'face', h('i', ''))
  face.dataset.face = faceOf(state)
  face.setAttribute('aria-hidden', 'true')
  return h(
    'div',
    'who',
    face,
    h('div', 'identity', h('h2', 'display', state.name), h('p', '', `${line} · ${whenLabel(state)}`)),
  )
}

function metrics(state: GameState): HTMLElement {
  return h(
    'div',
    'metrics',
    h('div', '', h('span', 'grade', '存款'), h('b', '', formatMoney(state.money)), h('span', '', `月薪 ${formatMoney(monthlySalary(state))}`)),
    h('div', '', h('span', 'grade', '绩效'), h('div', 'grade', h('b', '', grade(state.performance)), String(state.performance)), h('span', '', RANKS[state.rank].name)),
  )
}

function bars(state: GameState): HTMLElement {
  return h(
    'div',
    'bars',
    bar('心情', state.mood, 'mood'),
    bar('健康', state.health, 'health'),
    bar('人脉', state.network, ''),
    bar('专业', state.skill, ''),
    bar('上级', state.boss, ''),
    bar('同事', state.colleague, ''),
  )
}

function bar(label: string, value: number, tone: string): HTMLElement {
  const fill = h('div', tone ? `fill ${tone}` : 'fill')
  fill.style.width = `${Math.max(0, Math.min(100, value))}%`
  return h('div', 'bar', h('div', 'bar-top', h('span', '', label), h('span', '', String(value))), h('div', 'track', fill))
}

function pills(state: GameState): HTMLElement {
  const box = h('div', 'pills')
  if (state.companyId === 'startup') {
    const runway = h('span', state.runway <= 2 ? 'pill danger' : 'pill', `跑道 ${state.runway} 季`)
    box.append(runway)
  }
  if (state.equity > 0) box.append(h('span', 'pill', `期权 ${state.equity}`))
  if (state.blame > 0) box.append(h('span', 'pill danger', `背锅 ${state.blame}`))
  const flags: [boolean, string][] = [
    [state.flags.pip, '观察期'],
    [state.flags.overtime, '加班体质'],
    [state.flags.remote, '远程'],
    [state.flags.house, '有房'],
    [state.flags.married, '有伴'],
    [state.flags.famous, '出名'],
    [state.flags.hunted, '猎头'],
    [state.flags.rival, '梁子'],
    [state.flags.mentor, '带人'],
  ]
  for (const [on, label] of flags) if (on) box.append(h('span', 'pill', label))
  return box
}

function settlement(state: GameState): HTMLElement | null {
  if (!state.lastTick) return null
  const lines = tickLines(state.lastTick, state.companyId === 'startup')
  return h('div', 'tick', h('p', 'tick-label', '上季度结算'), ...lines.map((line) => h('p', '', line)))
}

function chips(state: GameState): HTMLElement {
  const row = h('div', 'chips')
  for (const chip of state.result?.chips ?? []) {
    row.append(h('span', chip.tone === 'down' ? 'chip down' : 'chip', `${chip.label} ${chip.text}`))
  }
  return row
}

function logList(state: GameState): HTMLElement {
  const list = h('div', 'log')
  if (state.log.length === 0) list.append(h('p', 'muted', '还没有写进档案的选择。'))
  for (const entry of state.log) {
    list.append(h('article', '', h('p', 'kicker', entry.when), h('h3', '', entry.title), h('p', '', entry.text)))
  }
  return list
}

function codex(): HTMLElement {
  const list = h('div', 'codex')
  const unlocked = ENDINGS.filter((ending) => save.unlocked.includes(ending.id))
  if (unlocked.length === 0) list.append(h('p', 'muted', '还没有结局。先去上一个季度的班。'))
  for (const ending of unlocked) {
    const detail = h('details', 'ending')
    detail.append(h('summary', '', `${ending.name} · ${ending.title}`), h('p', '', ending.text))
    list.append(detail)
  }
  const locked = ENDINGS.length - unlocked.length
  if (locked > 0 && unlocked.length > 0) list.append(h('p', 'muted', `还有 ${locked} 种结局没写进档案。`))
  return list
}

function metric(label: string, value: string | number): HTMLElement {
  return h('div', 'stat', h('span', '', label), h('b', '', String(value)))
}

function act(index: number) {
  if (screen.kind !== 'game' || screen.state.phase !== 'play') return
  const choice = screen.state.card.choices[index]
  if (!choice || choice.disabled) return
  blip(540)
  screen.state = choose(screen.state, index)
  render()
}

function advance() {
  if (screen.kind !== 'game' || screen.state.phase !== 'result') return
  screen.state = continueGame(screen.state)
  if (screen.state.phase === 'ending' && screen.state.endingId) {
    unlock(screen.state.endingId)
    save.last = { endingId: screen.state.endingId, name: screen.state.name, when: whenLabel(screen.state) }
    persist()
    blip(360)
  } else blip(480)
  render()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function begin(draft: Draft) {
  const problem = attrsError(draft.attrs) ?? seedProblem(draft.seed)
  if (problem || draft.name.trim().length === 0) return
  const seedText = draft.seed.trim()
  lastDraft = { ...draft, name: draft.name.trim(), attrs: { ...draft.attrs } }
  const state = createGame({
    name: lastDraft.name,
    companyId: draft.companyId,
    roleId: draft.roleId,
    attrs: lastDraft.attrs,
    seed: seedText ? Number(seedText) : undefined,
  })
  copyNote = ''
  screen = { kind: 'game', state, logOpen: false }
  render()
  window.scrollTo(0, 0)
}

function changeAttr(draft: Draft, key: keyof Attrs, delta: number) {
  const next = draft.attrs[key] + delta
  if (next < 0 || next > 10) return
  if (delta > 0 && pointsLeft(draft.attrs) <= 0) return
  draft.attrs = { ...draft.attrs, [key]: next }
  render()
}

function refreshStart() {
  const button = document.querySelector('#start')
  const error = document.querySelector('.error')
  if (!(button instanceof HTMLButtonElement) || screen.kind !== 'create') return
  if (error) error.textContent = seedProblem(screen.draft.seed) ?? ''
  button.disabled = !canStart(screen.draft)
}

function canStart(draft: Draft): boolean {
  return draft.name.trim().length > 0 && pointsLeft(draft.attrs) === 0 && !seedProblem(draft.seed) && !attrsError(draft.attrs)
}

function pointsLeft(attrs: Attrs): number {
  return 20 - (attrs.skill + attrs.talk + attrs.eq + attrs.body + attrs.luck)
}

function seedProblem(raw: string): string | undefined {
  if (!raw.trim()) return undefined
  if (!/^\d{1,10}$/.test(raw.trim())) return '种子请填 1 到 10 位数字'
  if (Number(raw.trim()) < 1) return '种子从 1 开始'
  return undefined
}

function sameAttrs(a: Attrs, b: Attrs): boolean {
  return a.skill === b.skill && a.talk === b.talk && a.eq === b.eq && a.body === b.body && a.luck === b.luck
}

function blankDraft(): Draft {
  return {
    name: '',
    companyId: 'bigtech',
    roleId: 'dev',
    attrs: { skill: 4, talk: 4, eq: 4, body: 4, luck: 4 },
    seed: '',
  }
}

function randomDraft(): Draft {
  return {
    name: NAMES[Math.floor(Math.random() * NAMES.length)],
    companyId: COMPANIES[Math.floor(Math.random() * COMPANIES.length)].id,
    roleId: ROLES[Math.floor(Math.random() * ROLES.length)].id,
    attrs: rollAttrs(),
    seed: '',
  }
}

function rollAttrs(): Attrs {
  const attrs: Attrs = { skill: 0, talk: 0, eq: 0, body: 0, luck: 0 }
  const keys = Object.keys(attrs) as (keyof Attrs)[]
  let left = 20
  while (left > 0) {
    const key = keys[Math.floor(Math.random() * keys.length)]
    if (attrs[key] < 10) {
      attrs[key] += 1
      left -= 1
    }
  }
  return attrs
}

function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  ...children: (Node | string | null | undefined | false)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (className) node.className = className
  for (const child of children) {
    if (child == null || child === false) continue
    node.append(typeof child === 'string' ? document.createTextNode(child) : child)
  }
  return node
}
