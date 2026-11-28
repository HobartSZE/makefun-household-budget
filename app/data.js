// 过日子 · 家庭账本 — 示例家庭「林家」的 2026 年账本（虚构示例数据，结构与口径按真实家庭账本设计）。
// 月度与分类两套数互相勾稽：年收入 285,600，年支出 215,300，年结余 70,300。

export const HOUSEHOLD = {
  name: "林家",
  desc: "广州 · 三口之家（夫妻 + 4 岁孩子）· 示例家庭",
  year: 2026,
};

export const INCOME_SOURCES = [
  { name: "丈夫工资", amount: 138000, note: "11,500 × 12 个月" },
  { name: "妻子工资", amount: 103200, note: "8,600 × 12 个月" },
  { name: "年终奖（两人合计）", amount: 38000, note: "12 月到账" },
  { name: "副业与理财", amount: 6400, note: "零散入账" },
];

// 每月收入（含工资、副业零散入账；12 月含年终奖）
export const MONTHLY_INCOME = [20633, 20100, 20633, 20100, 20633, 20100, 20634, 20100, 20633, 20100, 20634, 61300];

// 每月支出（2 月含过年开支，9 月含开学季）
export const MONTHLY_EXPENSE = [17800, 21300, 16900, 17200, 17500, 17100, 18300, 17600, 18900, 17400, 17100, 18200];

export const CATEGORIES = [
  { name: "房贷", amount: 62400, note: "5,200 × 12 个月，雷打不动" },
  { name: "吃饭", amount: 41900, note: "买菜 26,400 + 外食 15,500" },
  { name: "孩子", amount: 26300, note: "幼儿园 21,600 + 兴趣班与用品 4,700" },
  { name: "人情往来", amount: 14600, note: "过年红包是大头" },
  { name: "旅行娱乐", amount: 13800, note: "两次短途 + 日常消遣" },
  { name: "购物日用", amount: 13200, note: "衣物、家居、个护" },
  { name: "保险", amount: 12600, note: "一家三口医疗险 + 意外险，年缴" },
  { name: "水电物业通讯", amount: 10100, note: "四项合一，夏天电费最高" },
  { name: "交通", amount: 9600, note: "地铁月票 + 偶尔打车" },
  { name: "其他", amount: 6500, note: "说不清道不明的零碎" },
  { name: "医疗", amount: 4300, note: "小病小痛 + 体检" },
];

export const GOALS = [
  { name: "应急金", target: 60000, saved: 45300, note: "目标是 3 个月支出，先存够再谈理财" },
  { name: "换车首付", target: 80000, saved: 31200, note: "现车已开 8 年，不急，慢慢攒" },
  { name: "2027 旅行基金", target: 15000, saved: 9800, note: "想带孩子去一次长线旅行" },
  { name: "孩子教育金", target: 100000, saved: 22500, note: "长期账户，只进不出" },
];

// 50/30/20 对照（占收入比）：需要 / 想要 / 储蓄
export const RULE_CHECK = {
  needs: { rule: 50, actual: 58.5, amount: 167200, note: "房贷一项就占了 21.8%，需要类很难压到 50%" },
  wants: { rule: 30, actual: 14.6, amount: 41600, note: "想要类反而远低于上限——省下的都去了储蓄" },
  saving: { rule: 20, actual: 24.6, amount: 70300, note: "储蓄率跑赢规则 4.6 个百分点" },
};

export const sum = (arr) => arr.reduce((a, b) => a + b, 0);
export const money = (n) => n.toLocaleString("en-US");
