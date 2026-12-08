import type { Delta } from './types'

/** 第 3、5 季的退让选项。做成了走原台词，做不成走这里。 */
export const ARC_SLIPS: Record<string, { choice: 0 | 1; text: string; delta: Delta }> = {
  'arc-bigtech-dev-3': {
    choice: 1,
    text: '新功能上了，开关没在天亮前补完。回滚切到一半，付款页闪了四分钟。增长组不再说两套系统可以分开看。',
    delta: { performance: -4, boss: -3, health: -6, mood: -4 },
  },
  'arc-bigtech-dev-5': {
    choice: 1,
    text: '写入停了，下载也停了。客服早上打开旧发票入口，得到的是一张空白页。妥协被写成了事故。',
    delta: { performance: -3, colleague: -3, boss: -2, mood: -3 },
  },
  'arc-bigtech-pm-3': {
    choice: 1,
    text: '红包文案做成了分支，统计口径却和主实验缠在一起。数据组说这张图不能用，客服说用户已经在晒截图。',
    delta: { performance: -3, colleague: -2, mood: -3 },
  },
  'arc-bigtech-pm-5': {
    choice: 1,
    text: '名额让出去了。推送实验第一周就把老人的搜索框又藏了一次，回访名单上全是来投诉的人。',
    delta: { performance: -4, boss: -2, colleague: -2, mood: -3 },
  },
  'arc-bigtech-qa-3': {
    choice: 1,
    text: '五个百分点打开了。崩溃没有等比例变小，客服群在发布后二十分钟就开始点你的名字。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-bigtech-qa-5': {
    choice: 1,
    text: '讨论拉走了，截图留下了。全员群里那条崩溃日志被转到了三个外部群，致歉还没写完。',
    delta: { network: -2, boss: -3, mood: -4, performance: -2 },
  },
  'arc-bigtech-design-3': {
    choice: 1,
    text: '验收推了一天，颜色和间距仍对不齐。开发说标注在评审后又改过一版，你手里的那份已经过期。',
    delta: { performance: -3, colleague: -2, mood: -3 },
  },
  'arc-bigtech-design-5': {
    choice: 1,
    text: '整体晚一周没批下来。周五系统照样冻了，七个按钮里有两个停在你还没看过的灰上。',
    delta: { performance: -3, boss: -3, mood: -2 },
  },
  'arc-bigtech-hr-3': {
    choice: 1,
    text: '私聊还没说完，一位主管已经在群里转发了自己的那封意向。小周问：所以刚才那句「以群里为准」还算不算。',
    delta: { colleague: -3, boss: -2, mood: -3, network: -2 },
  },
  'arc-bigtech-hr-5': {
    choice: 1,
    text: '电话打通时，小周说他早上已经答应了另一封。你再点发送，系统弹出的是「候选人已锁定」。',
    delta: { performance: -4, boss: -3, mood: -4 },
  },
  'arc-bigtech-pr-3': {
    choice: 1,
    text: '演示进行到一半，记者把话筒递回来：日期呢？产品同事看了你一眼，没有替你把这句话接走。',
    delta: { performance: -3, boss: -2, mood: -3, network: -2 },
  },
  'arc-bigtech-pr-5': {
    choice: 1,
    text: '道歉写到第三稿，发帖的人先发了一条朋友圈。评论区把工牌照片和草稿截图对上了。',
    delta: { mood: -5, boss: -3, network: -3 },
  },
  'arc-startup-dev-3': {
    choice: 1,
    text: '邮件发出去了。投资人回了一句：三家太少，这周还是要能点的地址。你既没有地址，也没有那封邮件想换来的时间。',
    delta: { boss: -3, performance: -3, mood: -3 },
  },
  'arc-startup-dev-5': {
    choice: 1,
    text: '信用卡过了，报销单被财务退回：公司账户还不能对私垫付。演示没断，账单先记在你名下。',
    delta: { money: -2800, mood: -4, boss: -1 },
  },
  'arc-startup-pm-3': {
    choice: 1,
    text: '临时表交上去的当天下午，投资人把它截进了更新邮件，标题里的「手工」两个字被删掉了。',
    delta: { boss: -2, performance: -3, mood: -4 },
  },
  'arc-startup-pm-5': {
    choice: 1,
    text: '预付款进了个人收款码。财务说这不能算公司收入，用户第二天就来问发票。路线图上仍没有这一项。',
    delta: { performance: -4, boss: -3, mood: -3, money: -1500 },
  },
  'arc-startup-ops-3': {
    choice: 1,
    text: '回信发出去一百封，退回六十封。留下的人问的是合影，不是那个功能。下一场还是没人记得产品。',
    delta: { performance: -3, mood: -3, network: -2 },
  },
  'arc-startup-ops-5': {
    choice: 1,
    text: '你只报了九个人。创始人把合影发进投资人群，人数对不上，现场被问成了「是不是到场的人没留下」。',
    delta: { boss: -4, performance: -3, mood: -3 },
  },
  'arc-startup-sales-3': {
    choice: 1,
    text: '九折写进了邮件。财务说这个价仍过不了本月工资，客户却拿着邮件说再谈就没有诚意。',
    delta: { boss: -3, performance: -3, mood: -3 },
  },
  'arc-startup-sales-5': {
    choice: 1,
    text: '你按原页做了续费。客户拿换过的那一页来验收，说没做的功能才是这单的理由。两边都说你先动了手。',
    delta: { performance: -4, boss: -3, network: -2, mood: -3 },
  },
  'arc-startup-design-3': {
    choice: 1,
    text: '你讲了三句，投影上仍是一块浅灰。后排有人举起手机拍照，拍到的是一张没有字的片子。',
    delta: { performance: -3, mood: -3, boss: -2 },
  },
  'arc-startup-design-5': {
    choice: 1,
    text: '截图还是发出去了。评论问这是不是收购了另一家应用，测试包来不及换，解释先追上了热度。',
    delta: { network: -2, mood: -4, boss: -2 },
  },
  'arc-foreign-sales-3': {
    choice: 1,
    text: '会推迟了，客户没等。他们在原时间开完，纪要里写着：本地负责人缺席，价格按上次口头折扣暂记。',
    delta: { performance: -4, boss: -3, network: -2 },
  },
  'arc-foreign-sales-5': {
    choice: 1,
    text: '全球合同签了，发票协议拖过了付款日。客户财务说没有本地页就无法打款，总部说合同已经生效。',
    delta: { performance: -3, boss: -2, mood: -4 },
  },
  'arc-foreign-finance-3': {
    choice: 1,
    text: '电话约好了看图。图发出去之后，总部直接转发了没有三行数字的那一版，税率仍被问成政策问题。',
    delta: { performance: -3, boss: -2, mood: -3 },
  },
  'arc-foreign-finance-5': {
    choice: 1,
    text: '邮件写了可能调整。月结锁上之后，那两笔被审计抽中，调整窗口已经关了。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-foreign-hr-3': {
    choice: 1,
    text: '经理举的例子太具体，会上没点名，散会就被认出来了。那个人下午来问你，低分是谁写的。',
    delta: { colleague: -4, mood: -3, boss: -2 },
  },
  'arc-foreign-hr-5': {
    choice: 1,
    text: '延期没批。新表按旧答案直接提交，有人发现自评被贴错了栏，总部把整表打了回来。',
    delta: { performance: -3, colleague: -2, mood: -3 },
  },
  'arc-foreign-pr-3': {
    choice: 1,
    text: '英文稿先出去了。本地媒体引用的是没有签字的那一版，中文稿变成了「事后补发」。',
    delta: { performance: -4, boss: -3, network: -2 },
  },
  'arc-foreign-pr-5': {
    choice: 1,
    text: '删除申请递出，编辑拒绝，转载还在。总部只看到申请没有结果，早会把这件事记成你没删掉。',
    delta: { boss: -4, mood: -3, performance: -2 },
  },
  'arc-foreign-pm-3': {
    choice: 1,
    text: '客服拦下了三单，第四单在拦截规则上线前付了款。用户收到的货寄到了你用来测试的那个地址。',
    delta: { performance: -3, mood: -4, colleague: -2 },
  },
  'arc-foreign-pm-5': {
    choice: 1,
    text: '这个城市退出灰度的通知晚了两个小时。邮编红字还在，客服已经按「系统故障」登记了一下午。',
    delta: { performance: -3, colleague: -3, mood: -2 },
  },
  'arc-soe-ops-3': {
    choice: 1,
    text: '换班的人迟到了二十分钟。这段时间里，队伍又跟着旧箭头绕回了起点，处长说口头引导没有记录。',
    delta: { performance: -3, boss: -2, mood: -3, health: -2 },
  },
  'arc-soe-ops-5': {
    choice: 1,
    text: '处长不在会场。章没补上，玻璃内侧的图也被行政收走了，理由是未经盖章的路线不能示人。',
    delta: { performance: -3, boss: -3, mood: -2 },
  },
  'arc-soe-finance-3': {
    choice: 1,
    text: '影像对上了，纸质第二天没到。跨月之后审计不认影像，这笔账仍停在上个月。',
    delta: { performance: -4, boss: -2, mood: -3 },
  },
  'arc-soe-finance-5': {
    choice: 1,
    text: '八块的票开不出来。业务说没有这种票据，科目对不上，月底这格还是空的。',
    delta: { performance: -3, mood: -3, boss: -2 },
  },
  'arc-soe-hr-3': {
    choice: 1,
    text: '负责人签了「先计入」。核对结果交上去的第二天，上面问这笔多出来的人谁批的，签名栏只有你转交的那一页。',
    delta: { boss: -3, performance: -3, mood: -3 },
  },
  'arc-soe-hr-5': {
    choice: 1,
    text: '你这边剔除了，对方没有。汇总数仍多一个人。两边都说是对方的表没改。',
    delta: { performance: -4, colleague: -2, boss: -2 },
  },
  'arc-soe-pr-3': {
    choice: 1,
    text: '更正发出去了，旧版还在门户首页挂着。处长看到的是两篇并存，问你到底哪篇算数。',
    delta: { boss: -3, performance: -3, mood: -3 },
  },
  'arc-soe-pr-5': {
    choice: 1,
    text: '牌匾裁掉了，连窗口的名字一起裁掉了。记者说这张不能用，见报仍用了原图。',
    delta: { performance: -3, boss: -3, mood: -2 },
  },
  'arc-soe-dev-3': {
    choice: 1,
    text: '差异表发到窗口时，又有两笔写进了新库。认领还没开始，两库已经不是你列出的那一版。',
    delta: { performance: -4, mood: -3, skill: 1 },
  },
  'arc-soe-dev-5': {
    choice: 1,
    text: '接待日改成咨询没批下来。窗口照常叫号，未迁完的三项被办成了半截，第二天旧库里多出对不上的记录。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-outsource-dev-3': {
    choice: 1,
    text: '甲方没加那一句。提交记录仍是他们的名字，周报里的步骤清单被说成事后补的。',
    delta: { performance: -3, boss: -2, mood: -3 },
  },
  'arc-outsource-dev-5': {
    choice: 1,
    text: '操作说明写完了，人天也记满了。验收时对方问：说明里的步骤，生产上为什么还是老样子。',
    delta: { performance: -4, boss: -2, mood: -3 },
  },
  'arc-outsource-qa-3': {
    choice: 1,
    text: '邮件没被当成正式版本。甲方汇报用的仍是改过的那句，漏测写成了你已经确认通过。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-outsource-qa-5': {
    choice: 1,
    text: '中午前没有人拍板。你停了，甲方说这是拖延；你要是继续，经理的表上已经把这半天写成赠送。',
    delta: { performance: -3, boss: -3, mood: -4 },
  },
  'arc-outsource-pm-3': {
    choice: 1,
    text: '记录写了两页，会上没人签字。散会后两个群各自转发了自己的那一版，你的记录不在任何一版里。',
    delta: { performance: -3, colleague: -2, mood: -3 },
  },
  'arc-outsource-pm-5': {
    choice: 1,
    text: '邮件确认被转进了合同群，又被说成默认同意加功能。你做出来的那部分，价格仍按原单结算。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-outsource-sales-3': {
    choice: 1,
    text: '对照表下午才到，客户已经散会。他们留下一句：人到了现场，价却要等邮件，下次不必来了。',
    delta: { network: -3, performance: -3, mood: -3 },
  },
  'arc-outsource-sales-5': {
    choice: 1,
    text: '问答被原样转给了对手那边的熟人。能公开的差异变成了你私下给的材料，经理问你谁让你写的。',
    delta: { boss: -4, network: -2, mood: -3 },
  },
  'arc-outsource-hr-3': {
    choice: 1,
    text: '经理在群里只发了两个名字。第三个人是在工位上看到群消息的，下午没来，门禁晚上就停了。',
    delta: { colleague: -4, mood: -3, boss: -2 },
  },
  'arc-outsource-hr-5': {
    choice: 1,
    text: '面试继续了。候选人拿着写了「入场另等通知」的 offer 直接到了前台，甲方说这个名字不在名单上。',
    delta: { performance: -3, boss: -3, mood: -3, network: -2 },
  },
  'arc-aquarium-ops-3': {
    choice: 1,
    text: '纸写好了，隧道口的人流把字挡住了。你在喊的时候，一个班级已经往已经闭馆的企鹅馆走。',
    delta: { performance: -3, health: -3, mood: -3 },
  },
  'arc-aquarium-ops-5': {
    choice: 1,
    text: '领队不接受明天补讲。旅行团坐在隧道里不走，企鹅馆的灯先关了，投诉写的是你赶人。',
    delta: { boss: -3, network: -2, mood: -4 },
  },
  'arc-aquarium-design-3': {
    choice: 1,
    text: '地面上的水位没有展池的反光。你按这个样改完，真正贴上墙的字在水下还是一块白。',
    delta: { performance: -3, skill: 1, mood: -3 },
  },
  'arc-aquarium-design-5': {
    choice: 1,
    text: '家长换了角度，孩子还是问这行字是什么。你示范的站位只在你自己的身高上看得清。',
    delta: { mood: -2, performance: -2, colleague: -1 },
  },
  'arc-aquarium-pr-3': {
    choice: 1,
    text: '孩子读说明牌的镜头不够用。晚上的新闻仍是鱼转身游开，标题没有改。',
    delta: { performance: -3, boss: -2, mood: -3 },
  },
  'arc-aquarium-pr-5': {
    choice: 1,
    text: '信没有发到官号，家长把它发到了本地群。群里说馆方收了信、不回复。',
    delta: { network: -3, mood: -3, boss: -2 },
  },
  'arc-aquarium-finance-3': {
    choice: 1,
    text: '两个人对不上是不是同一位客人。券一直锁着，闭馆前馆长要的数里仍缺这一笔。',
    delta: { performance: -3, mood: -3, boss: -2 },
  },
  'arc-aquarium-finance-5': {
    choice: 1,
    text: '旅行社把免费讲解当成了又一次让步，结算单上学生人数仍按原价。两张导游票还在。',
    delta: { performance: -3, boss: -2, mood: -2 },
  },
  'arc-aquarium-sales-3': {
    choice: 1,
    text: '单子让出去的第二天，对方把白天的散客也改到了别家。你留下的合作一栏是空的。',
    delta: { performance: -4, boss: -3, network: -2 },
  },
  'arc-aquarium-sales-5': {
    choice: 1,
    text: '约了改会议室，对方没来，合同仍带着夜间那一行。档期在你等待的两天里被别家订走了。',
    delta: { performance: -3, boss: -2, mood: -3 },
  },
  'arc-studio-design-3': {
    choice: 1,
    text: '室内景连夜搭完，月亮第二天在道具箱底找到了。导演说已经改了的戏不改回来，灯板的钱算美术超支。',
    delta: { performance: -3, boss: -3, mood: -3 },
  },
  'arc-studio-design-5': {
    choice: 1,
    text: '空镜补拍时真月亮被云挡住了。演员的戏没有改，道具记录改了，杀青单上月亮仍算丢失。',
    delta: { performance: -2, mood: -3, boss: -2 },
  },
  'arc-studio-ops-3': {
    choice: 1,
    text: '短信发出去的时候，导演已经让美术往演员身上洒水。没有备用水这件事，变成了你通知太晚。',
    delta: { boss: -3, performance: -3, mood: -3 },
  },
  'arc-studio-ops-5': {
    choice: 1,
    text: '借出的一小桶被邻组拍成了一整场。你们的补镜头没有雨，锁上的那些也因为对不上数被说成你藏起来的。',
    delta: { colleague: -3, boss: -3, mood: -3 },
  },
  'arc-studio-pr-3': {
    choice: 1,
    text: '「非最终版」被营销号截成了「官方承认还有结局」。原定日期没保住，解释先被删掉了。',
    delta: { performance: -4, boss: -3, mood: -3 },
  },
  'arc-studio-pr-5': {
    choice: 1,
    text: '制片人接手之后多说了一句预告里没有的情节。记者把这句话和泄露的镜头对上了，口径回到你桌上。',
    delta: { boss: -3, performance: -3, mood: -4 },
  },
  'arc-studio-finance-3': {
    choice: 1,
    text: '重新点数的人各报了一个数。这一顿没付成，供应商把下一顿盒饭也停了，片场中午没有饭。',
    delta: { colleague: -4, boss: -2, mood: -3 },
  },
  'arc-studio-finance-5': {
    choice: 1,
    text: '邻组的十份没有进账。供应商按逾期停了最后两天的餐，杀青前的表仍差着那一笔。',
    delta: { performance: -3, boss: -3, mood: -3 },
  },
  'arc-studio-hr-3': {
    choice: 1,
    text: '你等的两个人没出现。四个划掉的人里有一个其实在化妆间，场面按二十四人改完，他又被算成多出来的。',
    delta: { performance: -3, colleague: -2, mood: -3 },
  },
  'arc-studio-hr-5': {
    choice: 1,
    text: '副导演把数字改成了三十，衣服仍按早上发出的份数收回。对不上的六套，签字栏写的是你核对过。',
    delta: { boss: -3, performance: -3, mood: -2 },
  },
}
