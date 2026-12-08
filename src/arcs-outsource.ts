import { jobArc, type ArcBeat } from './job-arc'

const dev: ArcBeat[] = [
  {
    title: '不给仓库权限，却要你今晚修线上',
    text: '驻场开发的甲方群在晚上九点@你：支付回调坏了。你没有生产权限，也没有仓库账号。驻场经理说先用对方的电脑看，别提权限。',
    choices: [
      {
        label: '请甲方开共享屏幕，你只口头指出要改的位置，由他们输入',
        detail: '你不碰没有权限的键盘，修复过程有人见证',
        text: '对方按你的指点改完了。记录留在他们的账号下。群里至少知道不是你登录生产的。',
        delta: { skill: 4, performance: 3, colleague: 2, mood: -1 },
      },
      {
        label: '书面要求临时只读权限，没有权限就无法承诺今晚修好',
        detail: '今晚可能修不成，责任边界是清楚的',
        text: '甲方开了两小时只读。你定位到配置，仍由他们修改。事后只读被收回。',
        delta: { skill: 4, boss: 2, performance: 3, network: 2 },
      },
    ],
  },
  {
    title: '你只能看着对方的屏幕',
    text: '第二天同样的回调又失败。甲方说你昨晚看过，应该知道怎么根治。共享屏幕再次打开，仓库还是不给你。',
    choices: [
      {
        label: '把根治需要的权限和步骤写成清单，没有权限就不承诺根治',
        detail: '你能修表象，根治被你写成前提',
        text: '清单发到群里。甲方暂不开权限，也不再把「根治」写进今晚的要求。',
        delta: { skill: 3, performance: 3, boss: 2, mood: 1 },
      },
      {
        label: '在共享屏幕上把临时修法演示两遍，让对方自己记下来',
        detail: '今晚能恢复，方法留在他们手里',
        text: '对方记下了步骤。第三次故障时，他们自己改好了，没有再半夜叫你。',
        delta: { colleague: 3, skill: 3, mood: 2, performance: 2 },
      },
    ],
  },
  {
    title: '提交记录上是甲方的名字',
    text: '修复进了版本库，作者显示甲方工程师。周报要你写个人贡献。驻场经理说写成「协助」就行，别去要作者名。',
    choices: [
      {
        label: '周报写协助，并附上你发出的步骤清单和时间',
        detail: '作者名不争，贡献有邮件可查',
        text: '经理把邮件时间贴进了验收材料。甲方没有改作者，但在验收单上写了你提供了定位。',
        delta: { performance: 3, boss: 3, skill: 2, network: 2 },
      },
      {
        label: '请甲方在提交说明里加一句「方案由驻场提出」',
        detail: '不是改作者，但句子会留在仓库里',
        text: '说明加上了。你没有账号，这句话成了你在那个仓库里唯一的痕迹。',
        delta: { skill: 2, colleague: 2, performance: 3, mood: 2 },
      },
    ],
  },
  {
    title: '群里问你为什么没根治',
    text: '故障第四次出现。甲方负责人在群里问：人天每天都在计，为什么还是同一处。驻场经理私聊你：别提权限。',
    choices: [
      {
        label: '在群里重发权限清单，说明没有仓库权限就无法改根因',
        detail: '你会违背经理的私聊，但群里能看见前提',
        text: '负责人这回把只读开成了分支权限。根因进了他们的分支，由他们合并。',
        delta: { skill: 4, performance: 4, boss: -1, network: 2 },
      },
      {
        label: '私下把群消息转给驻场经理，请他出面谈权限',
        detail: '你不在群里顶撞，经理必须说话',
        text: '经理出面了。权限批给了公司的公共账号，不再只借某个人的屏幕。',
        delta: { boss: 3, colleague: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '经理说先把人天做满',
    text: '根因可以改了，但改完这个需求就没了。驻场经理说人天还差一周，让你把修复拆成每天一点，别一次做完。',
    choices: [
      {
        label: '拒绝拆成空转，把剩余人天改成书面的后续观察项',
        detail: '这周的修复会做完，账单不会靠重复故障',
        text: '观察项写了七天。故障没有再被故意留着。甲方按观察期付了剩余人天。',
        delta: { skill: 3, performance: 4, boss: 1, mood: 2 },
      },
      {
        label: '修复一次做完，剩余时间用来写甲方要的操作说明',
        detail: '人天仍有事做，不是制造故障',
        text: '说明写完了。甲方用它培训了自己的人。经理没再说把一个 bug 拆成一周。',
        delta: { colleague: 3, skill: 4, performance: 3, mood: 2 },
      },
    ],
  },
  {
    title: '验收问这个账号为什么能改生产',
    text: '验收会上，安全员看见公共账号改过生产配置。他问这是谁的责任。甲方和你的驻场经理都看向你。',
    choices: [
      {
        label: '说明每次修改都由甲方合并，你没有生产登录记录',
        detail: '你拿出记录，不替公共账号背锅',
        text: '登录记录对上了。安全员把问题改成公共账号的审批，没有写成你的个人违规。',
        delta: { skill: 3, performance: 4, boss: 2, mood: 2 },
      },
      {
        label: '请甲方当场展示审批单，没有审批单的修改标出来',
        detail: '会上会尴尬一会儿，责任按单子走',
        text: '有一张审批单对不上。甲方补了事后说明。你的名字没有出现在违规名单里。',
        delta: { network: 2, performance: 3, colleague: 1, boss: 2 },
      },
    ],
  },
]

const qa: ArcBeat[] = [
  {
    title: '验收要再测一轮，人天已经用完',
    text: '验收测试的合同人天今天归零。甲方仍说再测一轮支付。驻场经理说再测就是白送，让你找理由结束。',
    choices: [
      {
        label: '列出这一轮还没测的支付步骤，问甲方是否签变更加人天',
        detail: '没有新单子就不测，范围写在纸上',
        text: '甲方签了一天变更。你只测纸上的支付步骤，没有把整包回归搭进去。',
        delta: { skill: 3, performance: 4, boss: 2, colleague: 2 },
      },
      {
        label: '拒绝加测，把已完成的用例和结果交给验收会',
        detail: '今天可以收工，遗漏要在会上自己说清',
        text: '验收会按你交的结果开。甲方把未测支付记成遗留，没有要求你当场免费补。',
        delta: { performance: 3, boss: 2, mood: 1, skill: 2 },
      },
    ],
  },
  {
    title: '上一轮漏了一个必现步骤',
    text: '你复盘时发现：用优惠券再支付必现失败，上一轮用例没写这一步。甲方还不知道。经理说别自己掀出来。',
    choices: [
      {
        label: '把漏测步骤补进报告，并写明上一轮未覆盖',
        detail: '报告会难看，问题不会等用户先发现',
        text: '甲方感谢你提前说了。失败被标成缺陷，而不是验收后的投诉。',
        delta: { skill: 4, performance: 3, boss: 2, mood: 1 },
      },
      {
        label: '先自己复现并让开发确认，再一起写进报告',
        detail: '你不单独背漏测，开发要承认复现',
        text: '开发确认了。报告由你们联名。甲方只问修复日期，没有追问谁漏的。',
        delta: { colleague: 4, skill: 3, performance: 3 },
      },
    ],
  },
  {
    title: '甲方改了你报告里的一句话',
    text: '转给领导的版本把「未通过」改成了「基本通过」。驻场经理说这是甲方的内部汇报，你别管。原件还在你邮箱里。',
    choices: [
      {
        label: '请甲方在原件上保留未通过，内部汇报由他们自己负责',
        detail: '你的正式报告不变，他们怎么汇报是另一份文件',
        text: '原件没改。领导后来问到差异，甲方只能解释内部用词，不能说你写过基本通过。',
        delta: { skill: 3, performance: 3, boss: 2, mood: -1 },
      },
      {
        label: '写一封邮件确认：对外以邮箱原件为准',
        detail: '多留一封信，会上有处可指',
        text: '甲方回复了「内部汇报不影响原件」。你把这句存在验收文件夹的第一封。',
        delta: { skill: 2, network: 2, performance: 3, colleague: 1 },
      },
    ],
  },
  {
    title: '你要决定测不测那一轮',
    text: '变更单还没签，甲方测试负责人私下求你先跑优惠券那一步。他说领导今晚要结论。驻场经理说没有签字就别点开始。',
    choices: [
      {
        label: '不开始，告诉他结论只能等变更签字后的正式轮次',
        detail: '今晚没有结果，你也不会白做',
        text: '对方抱怨了，还是去催签字。变更在第二天上午签完，你才开始测。',
        delta: { boss: 3, performance: 2, mood: -1, skill: 2 },
      },
      {
        label: '只做复现给开发看，不把结果写成验收结论',
        detail: '开发能修，验收记录里没有你提前开工',
        text: '开发看到了失败。验收报告仍写「未开始」。没人把这次私下复现当成通过。',
        delta: { colleague: 4, skill: 3, performance: 2, mood: 1 },
      },
    ],
  },
  {
    title: '再测就被说成免费赠送',
    text: '变更签了一天，实际步骤要一天半。驻场经理说多出来的半天不能出现在工时里。甲方认为你既然开始了就该做完。',
    choices: [
      {
        label: '做到签字范围的最后一步就停，剩下的另计半天',
        detail: '报告会显示未完，免费的部分到此为止',
        text: '你停在了最后一步之前。甲方补了半天，剩下的步骤才写进同一份报告。',
        delta: { skill: 3, performance: 4, boss: 2, colleague: 1 },
      },
      {
        label: '把超时风险上午就报给双方，请他们中午前决定补不补',
        detail: '决定提前做，不会拖到下班才爆发',
        text: '中午前半天批了。你按完整步骤做完，工时和报告对得上。',
        delta: { performance: 4, boss: 3, mood: 2, network: 2 },
      },
    ],
  },
  {
    title: '签字页空着遗留问题',
    text: '验收签字页递到你面前。遗留问题栏是空的，优惠券缺陷已经修好，但还有一个低概率的对账差异没测完。甲方催你今天签。',
    choices: [
      {
        label: '把对账差异写进遗留栏，再签字',
        detail: '页上不好看，签的是你知道的范围',
        text: '遗留栏有了一行。甲方签了。后来对账问题单独开单，没有说你当时隐瞒。',
        delta: { skill: 4, performance: 4, boss: 2, mood: 1 },
      },
      {
        label: '今天不签，请甲方给你半天把对账差异测完',
        detail: '验收再晚半天，栏可以真的空着',
        text: '半天测完，差异没有复现。你在报告里写了测试次数，然后才签字。',
        delta: { skill: 3, performance: 3, health: -2, colleague: 2 },
      },
    ],
  },
]

const pm: ArcBeat[] = [
  {
    title: '甲方要加功能，报价里没有',
    text: '交付产品的两个群同时响。甲方群要加导出报表，自己公司的群说报价不含。驻场经理让你先在甲方群回「可以」。',
    choices: [
      {
        label: '两边都回复：先评估工作量，评估完再决定做不做',
        detail: '没有先答应，两个群听到的是同一句',
        text: '评估要三天。甲方愿意等。公司群不再说你擅自答应。',
        delta: { skill: 3, performance: 3, boss: 2, colleague: 2 },
      },
      {
        label: '只在公司群问能否追加报价，甲方群先不回可以',
        detail: '对外沉默半天，对内先把价格问清',
        text: '公司给了追加价。你再回甲方：可以做，需要变更单。两句话没有互相矛盾。',
        delta: { boss: 3, skill: 2, performance: 3, mood: 1 },
      },
    ],
  },
  {
    title: '你在两个群里写了不同的句子',
    text: '昨晚你太困，甲方群写了「这周能做」，公司群写了「这周做不了」。今天两边都截了图。',
    choices: [
      {
        label: '在两个群同时更正：以变更单为准，昨晚的两句都作废',
        detail: '你公开改口，口径从此只有变更单',
        text: '更正发了。有人开玩笑，但没有人再拿昨晚的句子当承诺。',
        delta: { skill: 3, mood: -1, performance: 3, boss: 2 },
      },
      {
        label: '先跟驻场经理承认写错，请他定一句你再同步',
        detail: '你不自己再发明第三句',
        text: '经理定了「未变更不做」。你原句同步到两个群，截图战停了。',
        delta: { boss: 3, colleague: 2, performance: 2, mood: 1 },
      },
    ],
  },
  {
    title: '周会上两边都在',
    text: '甲方负责人和你的驻场经理出现在同一个会。主持人让你当着面对齐报表功能这周做不做。',
    choices: [
      {
        label: '说这周不做，除非会上签变更并确认价格',
        detail: '当面把条件说死，不会再有两个版本',
        text: '会上没有签字。功能从本周名单划掉。会后没人再私聊你改口。',
        delta: { skill: 3, performance: 4, boss: 2, mood: 1 },
      },
      {
        label: '请双方各说自己听到的版本，你只做记录',
        detail: '你不裁决，记录会暴露差异',
        text: '两边说法不同。主持人让他们先统一，你把记录发了出来，自己没有选边。',
        delta: { network: 3, skill: 2, colleague: 2, performance: 2 },
      },
    ],
  },
  {
    title: '有一页需求只存在口头里',
    text: '甲方说上周电话里你答应了筛选条件。你的笔记里没有这句。开发问你做不做，今晚要封版。',
    choices: [
      {
        label: '不做，请甲方把电话内容写成文字再进版本',
        detail: '这版没有筛选，口头承诺不会自动生效',
        text: '甲方补了文字，但来不及进今晚的版本。筛选进了下一版清单。',
        delta: { skill: 3, performance: 3, colleague: 3, boss: 1 },
      },
      {
        label: '若开发确认改动小于一小时，就做，并让甲方马上补文字',
        detail: '小改可以进，文字必须补上',
        text: '改动很小。文字补来了，和做出来的筛选一致。你把电话日期写在了文字下面。',
        delta: { colleague: 3, performance: 3, skill: 2, mood: 1 },
      },
    ],
  },
  {
    title: '你补了一份变更单',
    text: '变更单写了报表和筛选的价格、日期。公司已签字。甲方说先开发，章他们内部慢慢走。',
    choices: [
      {
        label: '没有甲方章就不开发，把单子停在待签',
        detail: '进度停住，范围不会先做后认',
        text: '章两天后回来了。开发按签字日期开工，没有先斩后奏。',
        delta: { boss: 3, performance: 3, skill: 2, mood: 1 },
      },
      {
        label: '只做公司已经认价的部分，请甲方用邮件确认先做',
        detail: '有一部分能动，邮件要写清先做哪段',
        text: '邮件确认了报表先做。筛选等章。开发没有同时开两摊。',
        delta: { colleague: 3, performance: 4, network: 2 },
      },
    ],
  },
  {
    title: '变更单回来又多了一行',
    text: '盖章版比你发出的多了一行「含历史数据迁移」。开发说这行能再做一个月。甲方说章都盖了就按章执行。',
    choices: [
      {
        label: '停止新增的那一行，要求就多出来的迁移另签一份',
        detail: '原变更继续，迁移不会被夹带',
        text: '甲方同意另签。迁移没有混进这周。你在原件上圈出了多出的那行。',
        delta: { skill: 4, performance: 4, boss: 3, colleague: 2 },
      },
      {
        label: '请公司和甲方一起估计迁移人天，估完再决定这行算不算',
        detail: '先不干活，数字出来再谈',
        text: '估算是二十人天。甲方把那行划掉了，说这不是他们想夹带的东西。',
        delta: { skill: 3, network: 3, performance: 3, mood: 2 },
      },
    ],
  },
]

const sales: ArcBeat[] = [
  {
    title: '采购要更低的价，经理说不能降',
    text: '客户拓展遇到甲方采购：再降一成就进短名单。驻场经理说再降就要亏人天，让你去回绝。',
    choices: [
      {
        label: '回复不能降价，问他们短名单还看不看别的条件',
        detail: '价格守住，你还能知道赢面在哪',
        text: '采购说价格分占一半，案例和驻场响应占另一半。你把这句带回给了经理。',
        delta: { network: 3, skill: 2, performance: 3, boss: 2 },
      },
      {
        label: '不谈总价，改问哪一项人天他们觉得虚高',
        detail: '可能砍掉一项，而不是整单打折',
        text: '他们觉得培训人天虚。你建议拿掉培训。经理说这样可以，总价降了，剩下的人天还在。',
        delta: { skill: 4, boss: 3, performance: 4, mood: 1 },
      },
    ],
  },
  {
    title: '你去现场听他们真正要什么',
    text: '采购桌上的标书写的是平台重建。业务负责人私下说：其实只想把月报导出，重建是采购习惯写大。',
    choices: [
      {
        label: '按业务说的月报导出重写一版范围，请采购确认是不是这个',
        detail: '标书会变小，确认之前你不报价',
        text: '采购承认可以按月报分项。经理说这单终于像能做的。',
        delta: { skill: 4, network: 4, performance: 3, boss: 2 },
      },
      {
        label: '仍按标书报价，把月报导出单列为可选包',
        detail: '大标书还在，真需求不会被你藏起来',
        text: '可选包被业务圈了出来。采购后来允许先买可选包，重建改成明年。',
        delta: { performance: 4, network: 3, skill: 2, mood: 2 },
      },
    ],
  },
  {
    title: '对手的报价放在你面前',
    text: '采购把另一家的低价扫描件推过来，说你看着办。驻场经理在电话里说假的也别跟，先问范围是否一样。',
    choices: [
      {
        label: '只问范围差异，不评价对方价格真假',
        detail: '你不跟价，也不指责对手',
        text: '差异在驻场响应和月报。采购说价格不能单独比。你把这句话写进了纪要。',
        delta: { skill: 3, performance: 3, network: 3, boss: 2 },
      },
      {
        label: '请经理出一份同范围对照，你不在现场口头改价',
        detail: '现场不拍板，对照表今天得补上',
        text: '对照表显示对方不含驻场。采购把低价扫描件收了回去，说那页不能这么比。',
        delta: { boss: 3, skill: 3, performance: 4, mood: 1 },
      },
    ],
  },
  {
    title: '你改的是范围，不是单价',
    text: '新方案拿掉了重建，只留月报和驻场。单价没降。采购说领导只看总价，总价低了才像降过。',
    choices: [
      {
        label: '在总价旁写明减少了哪些项，避免被看成偷偷折扣',
        detail: '总价低了，原因印在同一页',
        text: '领导看懂了是范围变小。审批按新范围走，没有要求你再把单价打下去。',
        delta: { skill: 4, performance: 4, boss: 3, network: 2 },
      },
      {
        label: '保持原总价，把拿掉的重建写成赠送评估，不施工',
        detail: '总价不变，领导可能仍觉得贵',
        text: '评估没有施工承诺。业务接受了，采购仍抱怨总价。经理说这比假折扣干净。',
        delta: { boss: 2, skill: 2, mood: -1, performance: 2 },
      },
    ],
  },
  {
    title: '有人希望你赢，但不能留痕迹',
    text: '业务负责人让你把竞争对手的弱点写进一封不抄送采购的邮件。驻场经理说这种邮件不能发。',
    choices: [
      {
        label: '拒绝私下写对手弱点，只提供自己方案的范围说明',
        detail: '你不得分于小动作，材料可以公开转发',
        text: '你发了范围说明，并抄送了采购。业务没再要那封不能留痕的邮件。',
        delta: { skill: 3, boss: 3, performance: 3, mood: 2 },
      },
      {
        label: '把能公开说的差异写成问答，让业务自己决定转不转',
        detail: '没有攻击信，差异仍在一份能见光的稿里',
        text: '问答里只有「含不含驻场」。业务转给了采购。没有人收到一封不能存档的邮件。',
        delta: { network: 3, skill: 3, performance: 3, colleague: 2 },
      },
    ],
  },
  {
    title: '中标附件里的人天和你报的不一样',
    text: '中标通知到了。附件人天比你盖章的报价少了十天，总价却没变。采购说按附件执行。驻场经理说不能认。',
    choices: [
      {
        label: '回复中标有效，但人天以盖章报价为准，请他们更正附件',
        detail: '你接单，不接那份被改过的人天',
        text: '附件更正了。十天加回去后，驻场计划才开始排。',
        delta: { skill: 4, boss: 3, performance: 4, mood: 2 },
      },
      {
        label: '先不启动，约采购和经理一起对三份文件的页码',
        detail: '开工推迟，三份文件会放在同一张桌上',
        text: '对页时发现附件用了旧模板。采购收回通知，按盖章版重发。',
        delta: { network: 3, skill: 3, performance: 3, boss: 2 },
      },
    ],
  },
]

const hr: ArcBeat[] = [
  {
    title: '三个人的门禁下周到期',
    text: '驻场招聘刚接到甲方通知：名额只续两人，第三人的门禁下周失效。三个人都还在写代码。驻场经理让你去通知。',
    choices: [
      {
        label: '先问甲方标准是什么，再决定通知谁不能来',
        detail: '你不按印象挑人，标准要甲方写出来',
        text: '标准是到岗时间。最晚到的那位被点名。你按这个标准通知，没有自己改顺序。',
        delta: { skill: 3, performance: 3, boss: 2, mood: -1 },
      },
      {
        label: '请经理一起通知，并说明公司会安排远程或换项目',
        detail: '坏消息不只由你一个人说',
        text: '经理说了换项目的安排。被点名的人问清了下周去哪，才把私人物品装箱。',
        delta: { colleague: 4, boss: 3, mood: 1, network: 2 },
      },
    ],
  },
  {
    title: '人还在工位上',
    text: '门禁到期前一天，那位同事仍在甲方工位提交代码。甲方保安说明天刷不开就不要进。他自己还不知道你是否已替他争取过。',
    choices: [
      {
        label: '当面告诉他明天进不去，并给他今天的交接清单',
        detail: '消息不好听，交接不会拖到门口',
        text: '他按清单交了代码和账号。保安第二天没有在大厅拦住一个还在干活的人。',
        delta: { colleague: 3, skill: 2, performance: 3, mood: -1 },
      },
      {
        label: '再去甲方人事试一次续期，试完无论结果都告诉他',
        detail: '你再跑一趟，他今天就能知道还有没有门',
        text: '续期仍被拒。你当天告诉了他。他说谢谢你没有瞒到早上。',
        delta: { network: 2, colleague: 4, mood: 1, performance: 2 },
      },
    ],
  },
  {
    title: '你要告诉他们能不能来',
    text: '另外两个人的续期批了，邮件在你草稿箱。第三人在群里问「我们三个是不是一起续」。经理说先别回群。',
    choices: [
      {
        label: '分别私聊：两人续期成功，一人调离并说明原因',
        detail: '群里不公开比较，每个人都从你这里得到准确消息',
        text: '三个人都回复了收到。群里没有再出现「是不是一起」的追问。',
        delta: { colleague: 4, skill: 2, mood: 2, performance: 3 },
      },
      {
        label: '让经理在群里宣布名单，你负责回答后续问题',
        detail: '宣布的人是经理，解释的人仍是你',
        text: '经理发了名单。你私下一个个补了下一周的去向，没有在群里讨论谁更该留下。',
        delta: { boss: 3, colleague: 3, performance: 2, network: 2 },
      },
    ],
  },
  {
    title: '甲方把名单发错了组',
    text: '新的门禁名单里，离开的人还在，留下的一个人写成了别的项目组。保安说按名单办，不听口头解释。',
    choices: [
      {
        label: '请甲方人事发更正邮件给保安，你不口头担保进门',
        detail: '今天可能有人在大厅等，进门凭邮件',
        text: '更正邮件到了。保安放行时只看邮件，不再问你这个人算不算。',
        delta: { skill: 3, performance: 3, colleague: 2, boss: 2 },
      },
      {
        label: '陪被写错的人去保安室，对原名单和正确名单',
        detail: '人可以先进，你得在现场把两张纸对完',
        text: '保安复印了更正。他进了门。你把复印件也发给了另外两个相关的人。',
        delta: { colleague: 4, network: 2, mood: 1, performance: 2 },
      },
    ],
  },
  {
    title: '公司催你继续招人填人天',
    text: '人天空出来一周。招聘指标却要求你本周再推两个新人进场。甲方说没有新工位，也没有新门禁。',
    choices: [
      {
        label: '暂停推荐进场，书面说明没有工位和门禁就不安排面试后的入场',
        detail: '指标会难看，新人不会被你送去吃闭门羹',
        text: '公司接受了暂停。两个候选人改约到有名额之后，没有人白跑一趟甲方大厅。',
        delta: { skill: 3, boss: 2, performance: 2, mood: 2 },
      },
      {
        label: '面试可以继续，但offer 写明入场日期取决于甲方名额',
        detail: '招聘不停，入场日期不写死',
        text: '候选人看懂了条件。一个愿意等，一个退出。你没有承诺下周一定能进门。',
        delta: { network: 3, skill: 2, performance: 3, colleague: 1 },
      },
    ],
  },
  {
    title: '续期批了，少了一个名字',
    text: '最终续期名单到了，比你预期少一人：上周说能留下的小陈不在上面。他明天的工位还留着显示器。',
    choices: [
      {
        label: '先跟甲方核对是漏了还是改了决定，当天把结果告诉小陈',
        detail: '你不先安慰，也不先吓他，先核对',
        text: '甲方说是漏了。补录邮件下午到。你告诉小陈时，显示器还没被收走。',
        delta: { colleague: 4, skill: 2, mood: 3, performance: 3 },
      },
      {
        label: '请经理一起告诉小陈可能进不去，同时继续催核对',
        detail: '坏的可能先说清，核对仍在进行',
        text: '小陈把私人物品先带走了。核对结果是漏名，他第二天凭补录邮件回来，没有和保安发生冲突。',
        delta: { boss: 2, colleague: 3, mood: 1, network: 2 },
      },
    ],
  },
]

export const OUTSOURCE_ARCS = [
  ...jobArc('outsource', 'dev', dev),
  ...jobArc('outsource', 'qa', qa),
  ...jobArc('outsource', 'pm', pm),
  ...jobArc('outsource', 'sales', sales),
  ...jobArc('outsource', 'hr', hr),
]
