import type { Attrs, Company, Ending, Rank, Role } from './types'
import { CAREER_ENDINGS } from './career-stories'

export const COMPANIES: Company[] = [
  {
    id: 'bigtech',
    name: '大饼云科技',
    jobs: { dev: '云平台开发', pm: '增长产品', qa: '发布测试', design: '交互设计', hr: '人才招聘', pr: '品牌公关' },
    short: '大厂',
    lead: '直属主管',
    blurb: '咖啡免费，发量另算。绩效写在墙上，也写在你明年还在不在的那张座位表上。',
    salaryMul: 1.4,
    bonusMul: 1.35,
    signing: 20000,
    runway: 99,
    layoffFloor: 44,
  },
  {
    id: 'startup',
    name: '下轮一定科技',
    jobs: { dev: '全栈开发', pm: '创始产品', ops: '增长运营', sales: '首单销售', design: '产品设计' },
    short: '创业',
    lead: '联合创始人',
    blurb: 'Title 很大，办公室很小。期权在表格里发着光，工资有时要等融资消息一起到。',
    salaryMul: 0.9,
    bonusMul: 0.55,
    signing: 8000,
    runway: 8,
    layoffFloor: 40,
  },
  {
    id: 'foreign',
    name: '自动回复环球',
    jobs: { sales: '区域客户经理', finance: '区域财务', hr: '人力伙伴', pr: '企业传播', pm: '本地化产品' },
    short: '外企',
    lead: '经理',
    blurb: '邮件礼貌得像问候，假期写进合同。升得慢，周末却真的属于你。',
    salaryMul: 1.22,
    bonusMul: 1,
    signing: 15000,
    runway: 99,
    layoffFloor: 34,
  },
  {
    id: 'soe',
    name: '章章有据集团',
    jobs: { ops: '综合运营', finance: '预算会计', hr: '人事专员', pr: '宣传干事', dev: '信息化开发' },
    short: '国企',
    lead: '处长',
    blurb: '稳定是这里的硬通货。茶水间的消息，常常比红头文件先到你耳朵里。',
    salaryMul: 0.82,
    bonusMul: 1.15,
    signing: 10000,
    runway: 99,
    layoffFloor: 28,
  },
  {
    id: 'outsource',
    name: '乙方乙方服务社',
    jobs: { dev: '驻场开发', qa: '验收测试', pm: '交付产品', sales: '客户拓展', hr: '驻场招聘' },
    short: '外包',
    lead: '驻场经理',
    blurb: '工位在甲方的格子间里。门禁九十天一换，背锅按人天结算。',
    salaryMul: 0.72,
    bonusMul: 0.35,
    signing: 5000,
    runway: 99,
    layoffFloor: 42,
  },
  {
    id: 'aquarium', name: '鱼已读海洋馆',
    jobs: { ops: '场馆运营', design: '展陈设计', pr: '海洋科普宣传', finance: '票务会计', sales: '团游销售' }, short: '文旅', lead: '馆长',
    blurb: '旺季看游客，淡季看团购。企鹅可以迟到，你得打卡。',
    salaryMul: 0.94, bonusMul: 1.25, signing: 9500, runway: 99, layoffFloor: 33,
  },
  {
    id: 'studio', name: '再保一条影业',
    jobs: { design: '影视美术', ops: '制片统筹', pr: '电影宣发', finance: '剧组会计', hr: '剧组招募' }, short: '影视', lead: '制片人',
    blurb: '底薪随组走，年终奖看戏卖得如何。盒饭一直是双拼。',
    salaryMul: 1.06, bonusMul: 1.65, signing: 6500, runway: 99, layoffFloor: 43,
  },
]

export const ROLES: Role[] = [
  { id: 'dev', name: '开发', blurb: '把「顺便」写成可以上线的东西' },
  { id: 'pm', name: '产品', blurb: '在业务和研发中间传话，还得负责' },
  { id: 'design', name: '设计', blurb: '像素要对齐，意见也要对齐' },
  { id: 'ops', name: '运营', blurb: '活动、数据和下一轮复盘' },
  { id: 'sales', name: '销售', blurb: '业绩是这个季度的天气' },
  { id: 'qa', name: '测试', blurb: '环境安静的时候，才轮到你被点名' },
  { id: 'hr', name: '人事', blurb: '招人、带新人，还得解释那台考勤机' },
  { id: 'finance', name: '财务', blurb: '替每一笔钱找到能说得通的科目' },
  { id: 'pr', name: '公关', blurb: '让官号在热搜上安全降落' },
]

export const RANKS: Rank[] = [
  { name: '初级', salary: 12000 },
  { name: '中级', salary: 19000 },
  { name: '高级', salary: 28000 },
  { name: '主管', salary: 38000 },
  { name: '经理', salary: 52000 },
  { name: '总监', salary: 72000 },
  { name: '副总裁', salary: 98000 },
]

export const ATTR_META: { key: keyof Attrs; name: string; blurb: string }[] = [
  { key: 'skill', name: '专业', blurb: '提高入职专业与绩效，能解锁需要专业的选项。' },
  { key: 'talk', name: '沟通', blurb: '提高入职人脉与同事好感，适合多走协作路线。' },
  { key: 'eq', name: '情商', blurb: '提高入职好感、人脉、心情和少量绩效。' },
  { key: 'body', name: '体力', blurb: '提高入职健康与心情，并在 6 点和 9 点时降低加班损耗。' },
  { key: 'luck', name: '运气', blurb: '影响抽奖、融资等部分选项的随机结果。' },
]

export const PRESETS: { id: string; name: string; attrs: Attrs }[] = [
  { id: 'steady', name: '均衡', attrs: { skill: 4, talk: 4, eq: 4, body: 4, luck: 4 } },
  { id: 'grind', name: '冲绩效', attrs: { skill: 8, talk: 2, eq: 2, body: 6, luck: 2 } },
  { id: 'social', name: '走协作', attrs: { skill: 2, talk: 7, eq: 6, body: 2, luck: 3 } },
  { id: 'gamble', name: '拼运气', attrs: { skill: 4, talk: 3, eq: 2, body: 3, luck: 8 } },
]

export const NAMES = [
  '周予安',
  '林知夏',
  '陈牧',
  '苏晚',
  '赵一楠',
  '何嘉树',
  '许星河',
  '江澄',
  '沈清和',
  '顾南风',
  '唐小满',
  '宋迟',
]

export const ENDINGS: Ending[] = [
  {
    id: 'handover',
    name: '交班',
    title: '工位留给下一位',
    text: '接班的人第一次独自锁了办公室的门。你走到楼下才发现，自己还攥着抽屉钥匙。只好再上去一趟，这回两个人都笑了。',
  },
  ...CAREER_ENDINGS,
  {
    id: 'apex',
    name: '高升',
    title: '工牌换了材质',
    text: '电梯在你这层多停了一秒。新工牌比旧的沉，上面的字少了，会议室却变多了。你终于坐到了能决定别人周报的那一侧。',
  },
  {
    id: 'free',
    name: '自由',
    title: '你对周会说了不',
    text: '存款越过了那条你私下算过很多次的线。你关掉日历，把工牌放进抽屉最里面。城市还在上班，你先不了。',
  },
  {
    id: 'health',
    name: '停机',
    title: '身体先于项目上线',
    text: '医院的灯比办公室白。医生说再这样下去，项目可以延期，你不行。离职手续是同事帮你跑的，你在病床上签的字有点歪。',
  },
  {
    id: 'mood',
    name: '裸辞',
    title: '辞职信比周报短',
    text: '你写了三行，删掉两行，剩下的那行发出去了。群里先是沉默，然后有人发了个拥抱的表情。你把绿萝留给了工位。',
  },
  {
    id: 'debt',
    name: '透支',
    title: '账单比 OKR 先红了',
    text: '还款日和发薪日撞在一起，发薪日输了。你在人事窗口办停职的时候，声音很轻，像怕再产生一笔费用。',
  },
  {
    id: 'laid-off',
    name: '优化',
    title: '毕业纪念册',
    text: '谈话很短，纸很厚。补偿按月数打进卡里，门禁在当天傍晚失效。你在楼下站了一会儿，不知道下一步该刷哪张卡。',
  },
  {
    id: 'bust',
    name: '停摆',
    title: '服务器停在欠费通知',
    text: '群公告只留了一句谢谢。期权还在邮箱里，公司已经不在了。你把显示器擦干净，留给了房东。',
  },
  {
    id: 'ipo',
    name: '升空',
    title: '火箭真的点着了',
    text: '传闻成真的那天，办公室安静了十分钟。你的期权第一次变成可以花的数字。有人哭，有人开始订机票。',
  },
  {
    id: 'hop',
    name: '下家',
    title: '新工位朝南',
    text: '你交出旧工牌的时候，新 offer 已经在邮箱第二封。下家的窗户真的朝南。你决定这次先养一周绿萝，再养绩效。',
  },
  {
    id: 'slack',
    name: '摸鱼',
    title: '茶水间的活化石',
    text: '你没有成为传奇，也没有成为反面教材。你准点下班，绩效永远刚好，花还活着。新人都想知道你是怎么做到的。',
  },
  {
    id: 'expert',
    name: '主心骨',
    title: '这组没你转不动',
    text: '有人离职前说：找你问过路的人，后来都成为了别人的路。你的名字很少出现在海报上，总出现在出问题的那个群里。',
  },
  {
    id: 'scapegoat',
    name: '背锅',
    title: '已列入非正式文化',
    text: '复盘文档里你的名字出现得太有规律，渐渐像一种格式。你决定把这门手艺带到别的地方，或者再也不带了。',
  },
  {
    id: 'legend',
    name: '八年',
    title: '你还在这栋楼里',
    text: '八年足够让前台换三拨人，让你的工位长出一层只有你认得的秩序。你没有轰轰烈烈地离开。你只是还在。',
  },
  {
    id: 'famous',
    name: '出圈',
    title: '你的一句发言被做成了表情包',
    text: '那句话本来只是想让会短一点。后来全公司都会背。你走出会议室时，有人举手向你致意，像见到了一个不太严肃的传说。',
  },
]

export function companyById(id: string): Company {
  const found = COMPANIES.find((item) => item.id === id)
  if (!found) throw new Error(`未知公司：${id}`)
  return found
}

export function companyRoles(id: Company['id']): Role[] {
  const jobs = companyById(id).jobs
  return ROLES.flatMap((role) => {
    const name = jobs[role.id]
    return name ? [{ ...role, name }] : []
  })
}

export function roleById(id: string, companyId?: Company['id']): Role {
  const found = ROLES.find((item) => item.id === id)
  if (!found) throw new Error(`未知岗位：${id}`)
  const name = companyId && companyById(companyId).jobs[found.id]
  return name ? { ...found, name } : found
}
