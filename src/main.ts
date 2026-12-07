import './style.css'
import { ATTR_META, COMPANIES, ENDINGS, NAMES, PRESETS, RANKS, companyRoles, companyById, roleById } from './data'
import {
  RULES,
  attrsError,
  canCloseCareer,
  careerSummary,
  careerSnapshot,
  choose,
  continueGame,
  createGame,
  faceOf,
  formatMoney,
  grade,
  layoffThreshold,
  monthlyExpense,
  monthlySalary,
  pointsLeft,
  promotionOffer,
  promotionRequirements,
  refreshPendingCard,
  roundProgress,
  shareText,
  startingStats,
  submitPromotion,
  tickLines,
  upgradeGame,
  whenLabel,
} from './engine'
import type { Attrs, CompanyId, GameState, RoleId } from './types'

const SAVE_KEY = 'gongwei-life-v1'
const MUTE_KEY = 'gongwei-mute'

interface Save {
  unlocked: string[]
  last?: { endingId: string; name: string; when: string }
  active?: { version: 1 | 2; state: GameState; draft: Draft }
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
  | GameScreen

interface GameScreen {
  kind: 'game'
  state: GameState
  draft: Draft
  logOpen: boolean
  detailsOpen: boolean
}

const found = document.querySelector('#app')
if (!found) throw new Error('找不到页面容器')
const app: Element = found

let screen: Screen = { kind: 'title' }
const save = loadSave()
let muted = readStored(MUTE_KEY) === '1'
let storageUnavailable = false
let copyNote = ''
let motion = ''
let audio: AudioContext | null = null

window.addEventListener('keydown', (event) => {
  if (screen.kind !== 'game' || screen.state.phase !== 'play') return
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
  if (!/^[1-9]$/.test(event.key)) return
  const index = Number(event.key) - 1
  if (index >= screen.state.card.choices.length) return
  event.preventDefault()
  act(index)
})

render()

function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function loadSave(): Save {
  try {
    const raw = readStored(SAVE_KEY)
    if (!raw) return { unlocked: [] }
    const parsed = JSON.parse(raw) as Partial<Save> | null
    if (!parsed || !Array.isArray(parsed.unlocked)) return { unlocked: [] }
    const active = parsed.active
    const valid = (active?.version === 1 || active?.version === 2) && active.draft && active.state?.card?.choices?.length
      && (active.state.phase === 'play' || (active.state.phase === 'result' && active.state.result))
    if (valid && active.state.phase === 'play' && active.state.card.id.startsWith('year-promo-')) {
      const deferred = active.state.card.choices.find((choice) => choice.label === '今年让给自己')
      if (deferred) deferred.label = '这次不报名，继续做现在的岗位'
    }
    return {
      unlocked: ENDINGS.filter(({ id }) => parsed.unlocked?.includes(id)).map(({ id }) => id),
      last: parsed.last,
      active: valid && active.version === 1
        ? { ...active, version: 2, state: upgradeGame(active.state, active.draft.attrs) }
        : valid ? active : undefined,
    }
  } catch {
    return { unlocked: [] }
  }
}

function persist() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save))
    storageUnavailable = false
  } catch {
    storageUnavailable = true
  }
}

function rememberGame(current: GameScreen) {
  const { state, draft } = current
  if (state.phase === 'ending' && state.endingId) {
    if (!save.unlocked.includes(state.endingId)) save.unlocked.push(state.endingId)
    save.last = { endingId: state.endingId, name: state.name, when: whenLabel(state) }
    delete save.active
  } else {
    save.active = { version: 2, state, draft }
  }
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

function renderGameTransition(target: string, fromTop = false) {
  render()
  if (fromTop) window.scrollTo(0, 0)
  const heading = document.getElementById(target)
  heading?.focus({ preventScroll: true })
  if (!fromTop) heading?.scrollIntoView({ block: 'nearest' })
}

function showTitle() {
  screen = { kind: 'title' }
  render()
  window.scrollTo(0, 0)
}

function shell(body: Node): HTMLElement {
  const mute = h('button', 'ghost tiny', muted ? '声音关' : '声音开')
  mute.type = 'button'
  mute.setAttribute('aria-pressed', muted ? 'true' : 'false')
  mute.addEventListener('click', () => {
    muted = !muted
    try {
      localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
    } catch {
      // 记不住开关也不影响这一局。
    }
    if (!muted) blip(620)
    mute.textContent = muted ? '声音关' : '声音开'
    mute.setAttribute('aria-pressed', String(muted))
  })
  return h('main', 'folder', h('div', 'topbar', h('div', 'tab', '工位人生 / 人事档案'), mute), body)
}

function view(): HTMLElement {
  if (screen.kind === 'title') return titleView()
  if (screen.kind === 'create') return createView(screen.draft)
  return screen.state.phase === 'ending' ? endingView(screen) : gameView(screen)
}

function titleView(): HTMLElement {
  const active = save.active
  const start = h('button', active ? 'ghost' : 'primary', '办理入职')
  start.type = 'button'
  start.addEventListener('click', () => {
    screen = { kind: 'create', draft: blankDraft() }
    render()
    window.scrollTo(0, 0)
  })
  const random = h('button', 'ghost', '随机入职')
  random.type = 'button'
  random.addEventListener('click', () => begin(randomDraft()))
  let resume: HTMLButtonElement | undefined
  if (active) {
    resume = h('button', 'primary resume',
      h('strong', '', '继续上班'),
      h('span', '', `${active.state.name} · 第 ${roundProgress(active.state).round} 回合`),
    )
    resume.type = 'button'
    resume.addEventListener('click', () => openGame(active.state, active.draft))
  }
  const last = save.last ? ENDINGS.find((ending) => ending.id === save.last?.endingId) : undefined
  return h(
    'section',
    'cover',
    h('div', 'cover-intro',
      h('h1', 'display', '工位人生'),
      h('p', 'lede', `一季一回合，最多 ${RULES.totalQuarters} 回合。想早点下班？第 12 或 20 回合的冬天，你也可以结清年终奖，主动交班。`),
      h('div', 'cover-actions', resume, start, random)),
    h('div', 'cover-art', h('div', 'punch-card', h('i', 'clock-face'))),
    h('div', 'collection', h('h2', 'display', `结局图鉴 ${save.unlocked.length}/${ENDINGS.length}`),
      last ? h('p', 'muted', `上次：${save.last?.name ?? ''} · ${last.name}`) : null, codex()),
  )
}

function createView(draft: Draft): HTMLElement {
  const back = h('button', 'ghost tiny', '返回')
  back.type = 'button'
  back.addEventListener('click', showTitle)
  const name = document.createElement('input')
  name.className = 'field'
  name.id = 'profile-name'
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
    name.value = draft.name
    refreshStart()
  })
  const companies = h('div', 'companies')
  for (const company of COMPANIES) {
    const salary = Math.round(RANKS[0].salary * company.salaryMul)
    const button = h('button', 'pick',
      h('strong', '', `${company.name} · ${company.short}`),
      h('span', '', `月薪 ${formatMoney(salary)} · 入职补贴 ${formatMoney(company.signing)}`),
    )
    button.id = `company-${company.id}`
    button.type = 'button'
    button.setAttribute('aria-pressed', company.id === draft.companyId ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.companyId = company.id
      if (!company.jobs[draft.roleId]) draft.roleId = companyRoles(company.id)[0].id
      renderCreate(button.id)
    })
    companies.append(button)
  }
  const roles = h('div', 'roles')
  for (const role of companyRoles(draft.companyId)) {
    const button = h('button', 'pick', role.name)
    button.id = `role-${role.id}`
    button.type = 'button'
    button.setAttribute('aria-pressed', role.id === draft.roleId ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.roleId = role.id
      renderCreate(button.id)
    })
    roles.append(button)
  }
  const presets = h('div', 'presets')
  for (const preset of PRESETS) {
    const button = h('button', 'preset', preset.name)
    button.id = `preset-${preset.id}`
    button.type = 'button'
    button.setAttribute('aria-pressed', sameAttrs(preset.attrs, draft.attrs) ? 'true' : 'false')
    button.addEventListener('click', () => {
      draft.attrs = { ...preset.attrs }
      renderCreate(button.id)
    })
    presets.append(button)
  }
  const attrs = h('div', 'attrs')
  for (const meta of ATTR_META) {
    const minus = h('button', 'step', '−')
    const plus = h('button', 'step', '+')
    minus.id = `attr-${meta.key}-minus`
    plus.id = `attr-${meta.key}-plus`
    minus.type = 'button'
    plus.type = 'button'
    minus.disabled = draft.attrs[meta.key] <= 0
    plus.disabled = draft.attrs[meta.key] >= RULES.maxAttr || pointsLeft(draft.attrs) <= 0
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
    metric('绩效', stats.performance),
    metric('上级好感', stats.boss),
    metric('同事好感', stats.colleague),
    metric('运气', stats.luck),
  )
  const company = companyById(draft.companyId)
  const companyRule = company.id === 'startup'
    ? '有期权，融资和资金跑道会影响公司能否撑下去。'
    : `第二年起，年末绩效低于 ${company.layoffFloor} 会触发裁员谈话。`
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
  const seedOptions = h('details', 'game-details', h('summary', '', '复现一局'), h('label', 'block', '种子', seed), h('p', 'error', problem ?? ''))
  seedOptions.id = 'seed-options'
  seedOptions.open = Boolean(draft.seed)
  const form = h(
    'form',
    'stack create-form',
    h('div', 'form-heading', h('h1', 'display', '入职登记'), back),
    h('div', 'name-row', h('label', 'block', '名字', name), rollName),
    h('div', 'enrollment-grid',
      h('div', 'enrollment-panel',
        h('fieldset', '', h('legend', '', '公司'), companies, h('p', 'selection-note', company.blurb),
          h('p', 'selection-note', companyRule)),
        h('fieldset', '', h('legend', '', '岗位'), roles, h('p', 'selection-note', roleById(draft.roleId, draft.companyId).blurb))),
      h('div', 'enrollment-panel',
        h('fieldset', '', h('legend', '', `${RULES.points} 点属性`), presets, attrs),
        h('fieldset', '', h('legend', '', '入职属性预览'), preview), seedOptions)),
    h('div', 'create-submit', h('p', 'selection-note', profileStatus(draft)), start),
  )
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!canStart(draft)) return
    begin(draft)
  })
  return form
}

function renderCreate(control: string, fallback?: string) {
  const seedOpen = document.querySelector<HTMLDetailsElement>('#seed-options')?.open
  render()
  const seedOptions = document.querySelector<HTMLDetailsElement>('#seed-options')
  if (seedOptions && seedOpen) seedOptions.open = true
  const button = document.querySelector<HTMLButtonElement>(`#${control}`)
  if (button?.disabled && fallback) document.getElementById(fallback)?.focus({ preventScroll: true })
  else button?.focus({ preventScroll: true })
}

function roundStatus(state: GameState): HTMLElement {
  const { round, total, remaining } = roundProgress(state)
  const ended = state.phase === 'ending'
  const title = ended ? `止于第 ${round} / ${total} 回合` : `第 ${round} / ${total} 回合`
  const meter = h('progress', 'round-meter')
  meter.max = total
  meter.value = round
  meter.setAttribute('aria-label', '回合进度')
  let note = `最多还可玩 ${remaining} 回合（含本回合）`
  if (ended) note = round < total ? '提前结束' : '已到最后一回合'
  else if (state.result?.endingId) note = '本回合触发了结局'
  else if (remaining === 1) note = '最后一回合 · 本季结算后结束'
  return h(
    'section',
    'round-status',
    h('div', 'round-line', h('strong', '', title), h('span', '', whenLabel(state))),
    meter,
    h('p', 'round-note', note),
  )
}

function gameView(current: GameScreen): HTMLElement {
  const state = current.state
  const enterKey = `${state.phase}:${state.card.id}:${state.quartersPlayed}`
  const enter = enterKey !== motion
  motion = enterKey
  const card = h('article', enter ? 'card enter' : 'card')
  const heading = h('h2', 'display', state.card.title)
  heading.id = 'turn-title'
  heading.tabIndex = -1
  card.append(heading)
  if (state.phase === 'result' && state.result) {
    const resultTitle = h('h3', 'kicker', '本回合结果')
    resultTitle.id = 'choice-result'
    resultTitle.tabIndex = -1
    const outcome = h('div', 'outcome', resultTitle, h('p', '', state.result.text))
    if (state.result.chips.length) outcome.append(chips(state.result.chips))
    if (state.result.gossip) outcome.append(h('p', 'gossip', `茶水间 · ${state.result.gossip}`))
    const next = h(
      'button',
      'primary',
      state.result.endingId ? '查看结局' : roundProgress(state).remaining === 1 ? '结算最后一季' : '进入下一季',
    )
    next.type = 'button'
    next.addEventListener('click', () => advance())
    const offer = promotionOffer(state)
    if (offer) {
      const options = h('div', 'choices')
      offer.choices.forEach((choice, index) => {
        const button = h('button', 'choice', choice.label)
        button.type = 'button'
        button.disabled = Boolean(choice.disabled)
        if (choice.disabled) button.append(h('small', 'need', '当前条件不足'))
        button.addEventListener('click', () => {
          if (screen.kind !== 'game' || screen.state !== state) return
          const evaluated = submitPromotion(state, index)
          if (evaluated === state) return
          screen.state = evaluated
          rememberGame(screen)
          renderGameTransition('choice-result')
          blip(540)
        })
        options.append(button)
      })
      outcome.append(h('details', 'game-details promotion-offer', h('summary', '', offer.title),
        h('p', '', offer.text), options))
    }
    outcome.append(h('div', 'actions', next))
    if (canCloseCareer(state)) {
      const leave = h('button', 'ghost', '结清本季，办理离职')
      leave.type = 'button'
      leave.addEventListener('click', () => advance(true))
      outcome.append(h('details', 'game-details', h('summary', '', '考虑在这里收尾'),
        h('p', '', '这份工作可以告一段落了。签交接单会在本季工资和年终奖结算后结束本局。'), leave))
    }
    card.append(outcome)
  } else {
    const choices = h('div', 'choices')
    state.card.choices.forEach((choice, index) => {
      const button = h('button', 'choice')
      button.type = 'button'
      button.disabled = Boolean(choice.disabled)
      button.append(h('span', 'choice-label', h('span', 'key', String(index + 1)), choice.label))
      if (choice.disabled) button.append(h('small', 'need', '当前条件不足'))
      button.addEventListener('click', () => act(index))
      choices.append(button)
    })
    card.append(h('p', '', state.card.text), choices, h('p', 'keys-hint muted', '按选项前的数字键可快速选择'))
  }
  const logButton = h('button', 'ghost', current.logOpen ? '收起档案' : `档案 ${state.log.length}`)
  let log = current.logOpen ? logList(state) : null
  logButton.type = 'button'
  logButton.setAttribute('aria-expanded', String(current.logOpen))
  logButton.addEventListener('click', () => {
    current.logOpen = !current.logOpen
    logButton.textContent = current.logOpen ? '收起档案' : `档案 ${state.log.length}`
    logButton.setAttribute('aria-expanded', String(current.logOpen))
    if (current.logOpen) {
      log = logList(state)
      logButton.parentElement?.after(log)
    } else {
      log?.remove()
      log = null
    }
  })
  const home = h('button', 'ghost', '回到标题')
  home.type = 'button'
  home.addEventListener('click', showTitle)
  return h(
    'section',
    'game-board',
    roundStatus(state),
    h('aside', 'employee-file', identity(state), metrics(state), attributes(state), pills(state)),
    h('div', 'story-column', card, riskNotice(state), gameDetails(current),
      h('div', 'actions', logButton, home), log,
      storageUnavailable ? h('p', 'error', '浏览器无法保存本局，刷新后会丢失进度。') : null),

  )
}

function endingView({ state, draft }: GameScreen): HTMLElement {
  const ending = ENDINGS.find((item) => item.id === state.endingId)
  const again = h('button', 'primary', '同角色，换一局')
  again.type = 'button'
  again.addEventListener('click', () => begin({ ...draft, seed: '' }))
  const replay = h('button', 'ghost', '重玩同一种子')
  replay.type = 'button'
  replay.addEventListener('click', () => begin({ ...draft, seed: String(state.seed) }))
  const fresh = h('button', 'ghost', '回到标题')
  fresh.type = 'button'
  fresh.addEventListener('click', showTitle)
  const copy = h('button', 'ghost', '复制结局')
  copy.type = 'button'
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(shareText(state, ending))
      copyNote = '已复制，可以贴给同事。'
    } catch {
      copyNote = '浏览器没有允许复制。'
    }
    if (screen.kind === 'game' && screen.state === state) render()
  })
  const heading = h('h2', 'display', ending?.title ?? '档案合上了')
  heading.id = 'turn-title'
  heading.tabIndex = -1
  return h(
    'section',
    'ending stack',
    h('div', 'ending-story',
      h('div', ending && ending.name.length > 2 ? 'seal big small' : 'seal big', ending?.name ?? '结局'),
      heading, h('p', '', ending?.text ?? state.result?.text),
      h('div', 'career-snapshot', h('h3', 'kicker', '档案夹页'), h('p', '', careerSnapshot(state))),
      state.result?.chips.length ? chips(state.result.chips) : null),
    h('div', 'ending-record', roundStatus(state), h('p', 'summary', careerSummary(state)), settlement(state), h(
      'div',
      'stats',
      metric('存款', formatMoney(state.money)),
      metric('职级', RANKS[state.rank].name),
      metric('月薪', formatMoney(monthlySalary(state))),
    ), h('details', 'game-details', h('summary', '', '查看结局时的九项属性'), attributes(state))),
    h('div', 'actions', again, fresh, replay, copy),
    h('p', 'note', copyNote || (storageUnavailable ? '浏览器无法保存本次结局。' : '')),
  )
}

function identity(state: GameState): HTMLElement {
  const face = h('div', 'face', h('i', ''))
  face.dataset.face = faceOf(state)
  face.setAttribute('aria-hidden', 'true')
  return h(
    'div',
    'who',
    face,
    h('div', 'identity', h('h2', 'display', state.name), h('p', '', `${companyById(state.companyId).name} · ${roleById(state.roleId, state.companyId).name}`)),
  )
}

function metrics(state: GameState): HTMLElement {
  return h(
    'div',
    'metrics',
    h('div', '', h('span', 'grade', '存款'), h('b', '', formatMoney(state.money)), h('span', '', `月薪 ${formatMoney(monthlySalary(state))}`)),
    h('div', '', h('span', 'grade', '职级'), h('b', '', RANKS[state.rank].name)),
  )
}

function gameDetails(current: GameScreen): HTMLElement {
  const { state } = current
  const details = h('details', 'game-details',
    h('summary', '', '晋升与季度账单'),
    h('p', 'muted', `每月固定开销 ${formatMoney(monthlyExpense(state))}。健康或心情归零，或存款降至 ${formatMoney(RULES.debt)}，本局会提前结束。`),
    promotionDetail(state),
    settlement(state),
    h('p', 'muted', `种子 ${state.seed}`),
  )
  details.open = current.detailsOpen
  details.addEventListener('toggle', () => {
    if (details.isConnected) current.detailsOpen = details.open
  })
  return details
}

function promotionDetail(state: GameState): HTMLElement | null {
  const nextRank = RANKS[state.rank + 1]
  if (!nextRank) return null
  const required = promotionRequirements(state)
  const quarters = Math.min(state.quartersInRank, RULES.promoMinQuarters)
  let status = `当前职级已任职 ${quarters}/${RULES.promoMinQuarters} 季。达标后可在本季事件结果页申请。`
  if (state.promotionRetryAt != null) {
    const wait = state.promotionRetryAt - state.quartersPlayed
    status = wait > 0 ? `评审已留名额，距补件还有 ${wait} 季。` : '评审已留名额，本季事件结束后可补交材料。'
    if (state.promotionRetryAt >= RULES.totalQuarters) status = '本局剩余时间已赶不上下一次补件。'
  }
  return h('div', 'promotion-detail',
    h('strong', '', `晋升条件 · ${nextRank.name}`),
    h('p', '', `绩效 ${state.performance}/${required.performance} · 专业 ${state.skill}/${required.skill} · 上级好感 ${state.boss}/${required.boss}`),
    h('p', '', status + '观察期内暂停办理。'),
  )
}

function riskNotice(state: GameState): HTMLElement | null {
  const notices: string[] = []
  if (state.flags.pip) {
    const remaining = RULES.reviewQuarters - state.reviewStreak
    notices.push(`观察期 · 再连续 ${remaining} 季结算绩效达到 ${RULES.reviewScore} 可解除。`)
  } else if (state.phase === 'play' && state.card.id.startsWith('year-layoff')) {
    notices.push(`年末绩效低于 ${layoffThreshold(state)}，本季有裁员风险。`)
  }
  if (state.companyId === 'startup' && state.runway <= 2) {
    notices.push(`资金跑道 ${state.runway}。年底降到 0 会触发停摆危机。`)
  }
  if (state.health <= 32 || state.mood <= 30) {
    const low = [state.health <= 32 ? '健康' : '', state.mood <= 30 ? '心情' : ''].filter(Boolean).join('和')
    notices.push(`${low}偏低，归零会结束本局。`)
  }
  if (notices.length) return h('p', 'risk-notice', notices.join(' '))
  if (state.phase === 'play' && state.lastTick?.clearedReview) {
    return h('p', 'risk-notice cleared', '已解除观察期，可以重新参加晋升评审。')
  }
  return null
}

function attributes(state: GameState): HTMLElement {
  const items: [string, number, number][] = [
    ['专业', state.skill, 100], ['人脉', state.network, 100], ['绩效 ' + grade(state.performance), state.performance, 100],
    ['上级好感', state.boss, 100], ['同事好感', state.colleague, 100], ['心情', state.mood, 100],
    ['健康', state.health, 100], ['体力', state.stamina, RULES.maxAttr], ['运气', state.luck, RULES.maxAttr],
  ]
  return h('div', 'attribute-grid', ...items.map(([label, value, max]) => {
    const meter = h('meter', '')
    meter.max = max
    meter.value = value
    meter.setAttribute('aria-label', label)
    const score = max === 100 ? String(value) : `${value}/${max}`
    return h('div', 'attribute', h('span', '', label), h('b', '', score), meter)
  }))
}

function pills(state: GameState): HTMLElement {
  const box = h('div', 'pills')
  if (state.companyId === 'startup') {
    const runway = h('span', state.runway <= 2 ? 'pill danger' : 'pill', `资金跑道 ${state.runway}`)
    box.append(runway)
  }
  if (state.equity > 0) box.append(h('span', 'pill', `期权 ${state.equity}`))
  if (state.blame > 0) box.append(h('span', 'pill danger', `背锅 ${state.blame}`))
  const flags: [boolean, string][] = [
    [state.flags.overtime, '加班中'],
    [state.flags.remote, '远程'],
    [state.flags.house, '有房'],
    [state.flags.partner && !state.flags.married, '有伴'],
    [state.flags.married, '已婚'],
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
  const title = state.phase === 'ending' ? '本季度结算' : '上季度结算'
  const rows = lines.map((items) => h('div', 'tick-row', ...items.map((item) => h('span', '', item))))
  return h('div', 'tick', h('p', 'tick-label', title), ...rows)
}

function chips(changes: NonNullable<GameState['result']>['chips']): HTMLElement {
  const row = h('div', 'chips')
  for (const chip of changes) {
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
  for (const ending of ENDINGS) {
    if (save.unlocked.includes(ending.id)) {
      list.append(h('details', 'codex-entry', h('summary', '', ending.name),
        h('strong', '', ending.title), h('p', '', ending.text)))
    } else {
      list.append(h('span', 'locked', ending.name))
    }
  }
  return list
}

function metric(label: string, value: string | number): HTMLElement {
  return h('div', 'stat', h('span', '', label), h('b', '', String(value)))
}

function act(index: number) {
  if (screen.kind !== 'game' || screen.state.phase !== 'play') return
  const next = choose(screen.state, index)
  if (next === screen.state) return
  screen.state = next
  rememberGame(screen)
  renderGameTransition('choice-result')
  blip(540)
}

function advance(closeCareer = false) {
  if (screen.kind !== 'game' || screen.state.phase !== 'result') return
  screen.state = continueGame(screen.state, closeCareer)
  rememberGame(screen)
  renderGameTransition('turn-title', true)
  blip(screen.state.phase === 'ending' ? 360 : 480)
}

function begin(draft: Draft) {
  if (!canStart(draft)) return
  if (save.active && !window.confirm('你还有一局进行中的游戏。开始新的一局会替换这份进度，继续吗？')) return
  const seedText = draft.seed.trim()
  const state = createGame({
    name: draft.name,
    companyId: draft.companyId,
    roleId: draft.roleId,
    attrs: draft.attrs,
    seed: seedText ? Number(seedText) : undefined,
  })
  const profile = { ...draft, name: state.name, attrs: { ...draft.attrs } }
  openGame(state, profile, true)
}

function openGame(state: GameState, draft: Draft, saveNow = false) {
  copyNote = ''
  motion = ''
  screen = { kind: 'game', state: refreshPendingCard(state), draft, logOpen: false, detailsOpen: false }
  if (saveNow) rememberGame(screen)
  renderGameTransition(state.phase === 'result' ? 'choice-result' : 'turn-title', true)
}

function changeAttr(draft: Draft, key: keyof Attrs, delta: number) {
  const next = draft.attrs[key] + delta
  if (next < 0 || next > RULES.maxAttr) return
  if (delta > 0 && pointsLeft(draft.attrs) <= 0) return
  draft.attrs = { ...draft.attrs, [key]: next }
  const step = delta < 0 ? 'minus' : 'plus'
  const opposite = delta < 0 ? 'plus' : 'minus'
  renderCreate(`attr-${key}-${step}`, `attr-${key}-${opposite}`)
}

function profileStatus(draft: Draft): string {
  const remaining = pointsLeft(draft.attrs)
  if (remaining) return `剩余 ${remaining} 点待分配`
  if (!draft.name.trim()) return '填写名字即可上班'
  if (seedProblem(draft.seed)) return '检查复现种子'
  return '入职档案已就绪'
}

function refreshStart() {
  const button = document.querySelector('#start')
  const error = document.querySelector('.error')
  const status = document.querySelector('.create-submit p')
  if (!(button instanceof HTMLButtonElement) || screen.kind !== 'create') return
  if (error) error.textContent = seedProblem(screen.draft.seed) ?? ''
  if (status) status.textContent = profileStatus(screen.draft)
  button.disabled = !canStart(screen.draft)
}

function canStart(draft: Draft): boolean {
  const length = draft.name.trim().length
  return length > 0 && length <= 12 && !seedProblem(draft.seed) && !attrsError(draft.attrs)
}

function seedProblem(raw: string): string | undefined {
  if (!raw.trim()) return undefined
  if (!/^\d{1,10}$/.test(raw.trim())) return '种子请填 1 到 10 位数字'
  if (Number(raw.trim()) < 1) return '种子从 1 开始'
  return undefined
}

function sameAttrs(a: Attrs, b: Attrs): boolean {
  return ATTR_META.every(({ key }) => a[key] === b[key])
}

function blankDraft(): Draft {
  return {
    name: '',
    companyId: 'bigtech',
    roleId: 'dev',
    attrs: { ...PRESETS[0].attrs },
    seed: '',
  }
}

function randomDraft(): Draft {
  const company = COMPANIES[Math.floor(Math.random() * COMPANIES.length)]
  const roles = companyRoles(company.id)
  return {
    name: NAMES[Math.floor(Math.random() * NAMES.length)],
    companyId: company.id,
    roleId: roles[Math.floor(Math.random() * roles.length)].id,
    attrs: rollAttrs(),
    seed: '',
  }
}

function rollAttrs(): Attrs {
  const attrs: Attrs = { skill: 0, talk: 0, eq: 0, body: 0, luck: 0 }
  let left = RULES.points
  while (left > 0) {
    const { key } = ATTR_META[Math.floor(Math.random() * ATTR_META.length)]
    if (attrs[key] < RULES.maxAttr) {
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
