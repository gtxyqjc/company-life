export type RoleId = 'dev' | 'pm' | 'design' | 'ops' | 'sales' | 'qa' | 'hr' | 'finance' | 'pr'

export type CompanyId = 'bigtech' | 'startup' | 'foreign' | 'soe' | 'outsource' | 'aquarium' | 'studio'

export interface Attrs {
  skill: number
  talk: number
  eq: number
  body: number
  luck: number
}

export interface Delta {
  money?: number
  mood?: number
  health?: number
  performance?: number
  network?: number
  skill?: number
  boss?: number
  colleague?: number
  runway?: number
  equity?: number
  blame?: number
}

export interface Flags {
  sideProject?: boolean
  mentor: boolean
  rival: boolean
  overtime: boolean
  pip: boolean
  hunted: boolean
  partner: boolean
  married: boolean
  house: boolean
  famous: boolean
  remote: boolean
}

export type FavorKey =
  | 'skill'
  | 'network'
  | 'luck'
  | 'boss'
  | 'colleague'
  | 'performance'
  | 'mood'
  | 'health'

export type Memory = 'walkthrough' | 'bookmarks' | 'firstTask' | 'fishDiary'

export interface Outcome {
  weight: number
  remember?: Memory
  favor?: Partial<Record<FavorKey, number>>
  text: string
  gossip?: string
  delta?: Delta
  flag?: Partial<Flags>
  promote?: boolean
  payRaise?: number
  ending?: string
}

export interface StatNeed {
  skill: number
  network: number
  boss: number
  colleague: number
  performance: number
  mood: number
  health: number
  money: number
  luck: number
}

export interface ChoiceDef {
  label: string
  detail?: string
  min?: Partial<StatNeed>
  outcomes: Outcome[]
}

export interface EventDef {
  id: string
  title: string
  text: string
  weight?: number
  once?: boolean
  urgent?: boolean | ((state: GameState) => boolean)
  minQuarter?: number
  minRank?: number
  roles?: RoleId[]
  companies?: CompanyId[]
  when?: (s: GameState) => boolean
  choices: ChoiceDef[]
}

export interface CardChoice extends ChoiceDef {
  disabled?: string
}

export interface Card {
  id: string
  title: string
  text: string
  choices: CardChoice[]
}

export interface Chip {
  label: string
  text: string
  tone: 'up' | 'down'
}

export interface Tick {
  income: number
  bonus: number
  expense: number
  performance: number
  health: number
  skill: number
  mood: number
  runway: number
  clearedReview?: boolean
}

export interface Result {
  text: string
  gossip?: string
  chips: Chip[]
  endingId?: string
}

export interface LogEntry {
  when: string
  title: string
  text: string
}

export type Phase = 'play' | 'result' | 'ending'

export interface GameState {
  seed: number
  rng: number
  name: string
  companyId: CompanyId
  roleId: RoleId
  year: number
  quarter: 1 | 2 | 3 | 4
  quartersPlayed: number
  rank: number
  quartersInRank: number
  promotionRetryAt?: number
  money: number
  mood: number
  health: number
  performance: number
  network: number
  skill: number
  boss: number
  colleague: number
  luck: number
  stamina: number
  reviewStreak: number
  runway: number
  equity: number
  blame: number
  payRaise: number
  flags: Flags
  seen: Record<string, number>
  memories?: Partial<Record<Memory, number>>
  log: LogEntry[]
  gossip: string
  phase: Phase
  card: Card
  result?: Result
  lastTick?: Tick
  endingId?: string
}

export interface Company {
  jobs: Partial<Record<RoleId, string>>
  id: CompanyId
  name: string
  short: string
  blurb: string
  lead: string
  salaryMul: number
  bonusMul: number
  signing: number
  runway: number
  layoffFloor: number
}

export interface Role {
  id: RoleId
  name: string
  blurb: string
}

export interface Rank {
  name: string
  salary: number
}

export interface Ending {
  id: string
  name: string
  title: string
  text: string
}

export interface CreateOptions {
  name: string
  companyId: CompanyId
  roleId: RoleId
  attrs: Attrs
  seed?: number
}
