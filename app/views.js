// 过日子 · 家庭账本 — 五页：总览 / 月度 / 分类 / 目标 / 方法。
import {
  HOUSEHOLD, INCOME_SOURCES, MONTHLY_INCOME, MONTHLY_EXPENSE, CATEGORIES, GOALS, RULE_CHECK,
  sum, money,
} from "./data.js";
import { barChart, lineChart, hBarChart, donut, progressBar, COLORS } from "./charts.js";

const GREEN = "#177245";
const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const totalIn = sum(MONTHLY_INCOME);
const totalOut = sum(MONTHLY_EXPENSE);
const saved = totalIn - totalOut;

function foot() {
  return `<p class="source">本站为示例账本：家庭与金额均为虚构示例，结构、分类与口径按真实家庭记账方式设计。金额单位：元（人民币）。</p>`;
}

function figureList() {
  const rows = [
    { label: "年收入", value: money(totalIn), note: "工资 + 年终奖 + 副业" },
    { label: "年支出", value: money(totalOut), note: "月均 " + money(Math.round(totalOut / 12)) },
    { label: "储蓄率", value: (saved / totalIn * 100).toFixed(1) + "%", note: "高于 50/30/20 规则的 20%" },
    { label: "最大单项支出", value: "房贷 62,400", note: "占支出 29.0%" },
    { label: "吃饭花销", value: "41,900", note: "外食占 37%，是可调项" },
  ];
  return `<div class="fig-list">${rows.map((r) => `
    <div class="fig-row">
      <span class="fig-label">${r.label}</span>
      <span class="fig-value">${r.value}</span>
      <span class="fig-note">${r.note}</span>
    </div>`).join("")}</div>`;
}

export function viewOverview() {
  return `
  <section class="lead">
    <div class="lead-main">
      <p class="kicker">总览 · ${HOUSEHOLD.year} 年账</p>
      <div class="lead-num">${money(saved)}<small> 元结余</small></div>
      <p class="lead-cap">${HOUSEHOLD.desc}。这一年挣 ${money(totalIn)}，花 ${money(totalOut)}，
      存下 ${money(saved)}——储蓄率 ${(saved / totalIn * 100).toFixed(1)}%。不算有钱人的账，
      胜在每一笔都对得上：月度加总、分类加总，都是这一个数。</p>
      <aside class="handnote">
        <h4>记账人手记</h4>
        <p>这本账最难记的从来不是大钱：房贷自动扣，工资自动到。难的是「其他」那一栏——
        一年 6,500 元，说不清花在哪。所以今年定了个规矩：单笔超过 200 的，必须写去向。</p>
      </aside>
    </div>
    <div class="lead-side">
      <h3 class="rail-title">这一年</h3>
      ${figureList()}
    </div>
  </section>

  <h2 class="section-title">钱从哪儿来</h2>
  <table class="stat-table">
    ${INCOME_SOURCES.map((s) => `<tr><th>${s.name}</th><td>${money(s.amount)}</td><td>${s.note}</td></tr>`).join("")}
    <tr><th>合计</th><td>${money(totalIn)}</td><td></td></tr>
  </table>
  <p class="read-note">收入结构很典型：九成以上靠工资，年终奖决定 12 月的脸色。
  副业只有 6,400 元——不多，但它是唯一「自己能使劲」的部分。</p>

  <h2 class="section-title">去各页看看</h2>
  <nav class="explore">
    <a href="#/monthly"><span class="idx">01</span>月度<em>哪个月最能花，哪个月最能存</em></a>
    <a href="#/categories"><span class="idx">02</span>分类<em>21.5 万花去了哪十一处</em></a>
    <a href="#/goals"><span class="idx">03</span>目标<em>四个存钱目标，进度各不同</em></a>
    <a href="#/method"><span class="idx">04</span>方法<em>50/30/20 规则套在这个家合不合身</em></a>
  </nav>
  ${foot()}`;
}

export function viewMonthly() {
  const surplus = MONTHLY_INCOME.map((v, i) => v - MONTHLY_EXPENSE[i]);
  return `
  <p class="kicker">月度</p>
  <h1 class="page-title">十二个月，两种脸色</h1>
  <p class="page-lede">2 月最能花（过年），12 月最能存（年终奖）。其余月份其实很稳：
  支出在 1.7 万上下浮动，说明这个家的日常开支已经形成了惯性——惯性有好有坏，好处是可预测。</p>

  <h2 class="section-title">每月支出（元）</h2>
  <div class="chart-block">
    ${barChart(MONTHLY_EXPENSE.map((v, i) => ({ x: MONTHS[i], y: v })),
      { height: 250, annotate: [{ i: 1, text: "过年" }, { i: 8, text: "开学季" }] })}
    <p class="read-note">2 月的 21,300 里，红包和年货占了约 4,000；9 月幼儿园开学，
    学费和兴趣班一起扣。把这两个月单拎出来，剩下的月份平均约 17,500。</p>
  </div>

  <h2 class="section-title">每月结余（元）</h2>
  <div class="chart-block">
    ${lineChart(surplus.map((v, i) => ({ x: MONTHS[i], y: v })),
      { height: 230, color: GREEN, annotate: [{ i: 11, text: "年终奖到账" }] })}
    <p class="read-note">普通月份每月存 2,000–3,500，不声不响（只有 2 月是负数，靠 1 月的结余补上）；12 月一笔年终奖，
    结余直接跳到 43,100。全年结余的六成是在最后一个月攒下的——这也是为什么年终奖不能提前花。</p>
  </div>
  ${foot()}`;
}

export function viewCategories() {
  const top = CATEGORIES.slice(0, 6);
  const shares = top.map((c) => ({
    name: c.name, share: Math.round(c.amount / totalOut * 1000) / 10,
    color: [GREEN, COLORS.ink, COLORS.blue, COLORS.gold, COLORS.accent, COLORS.faint][top.indexOf(c)],
  }));
  const rest = totalOut - sum(top.map((c) => c.amount));
  shares.push({ name: "其余五项", share: Math.round(rest / totalOut * 1000) / 10, color: "#cfd4da" });
  return `
  <p class="kicker">分类</p>
  <h1 class="page-title">21.5 万，花去了十一处</h1>
  <p class="page-lede">房贷和吃饭两项占了一半。这个比例不丢人——有房贷、有孩子的家庭大多如此。
  真正能动的，是外食、购物和人情这三项，加起来约 4.3 万。</p>

  <h2 class="section-title">支出构成</h2>
  ${donut(shares)}
  <p class="read-note">「吃饭」41,900 里外食占 15,500。如果每周少点两次外卖，
  一年能多出约 4,000——差不多是旅行基金缺口（5,200）的大半。</p>

  <h2 class="section-title">全部分类（元 / 年）</h2>
  <div class="chart-block">
    ${hBarChart(CATEGORIES.map((c) => ({ name: c.name, value: c.amount })), { color: GREEN })}
  </div>
  <table class="stat-table">
    ${CATEGORIES.map((c) => `<tr><th>${c.name}</th><td>${money(c.amount)}</td><td>${c.note}</td></tr>`).join("")}
  </table>
  ${foot()}`;
}

export function viewGoals() {
  return `
  <p class="kicker">目标</p>
  <h1 class="page-title">存钱，要有名字</h1>
  <p class="page-lede">这个家的钱分成四个「有名字」的账户。经验是：钱一旦有了名字，就不容易被顺手花掉；
  没名字的结余，月底总会莫名其妙少一截。</p>
  ${GOALS.map((g) => {
    const pct = Math.round(g.saved / g.target * 100);
    return `<section class="goal">
      <div class="goal-head"><span class="goal-name">${g.name}</span>
      <span class="goal-nums">已存 ${money(g.saved)} / 目标 ${money(g.target)} · ${pct}%</span></div>
      ${progressBar(pct, GREEN)}
      <p class="read-note">${g.note}。还差 ${money(g.target - g.saved)} 元。</p>
    </section>`;
  }).join("")}
  <aside class="method">
    <h4>顺序为什么重要</h4>
    <p>应急金排第一不是图吉利：没有这笔钱，一次失业或大病就会动到教育金和换车钱，
    所有目标一起塌。先存够 3 个月支出（6 万），再谈其他——这是这本账的第一原则。</p>
  </aside>
  ${foot()}`;
}

export function viewMethod() {
  const r = RULE_CHECK;
  const row = (label, d) => `
    <tr><th>${label}</th><td>规则 ${d.rule}%</td><td>实际 ${d.actual}%</td><td>${money(d.amount)}</td></tr>`;
  return `
  <p class="kicker">方法</p>
  <h1 class="page-title">50/30/20，合不合身</h1>
  <p class="page-lede">流行的 50/30/20 规则说：需要的开支占收入 50%，想要的 30%，储蓄 20%。
  把这个家的账套进去，结果有点意外——不是花太多，而是结构被房贷顶歪了。</p>

  <h2 class="section-title">对照表（占年收入）</h2>
  <table class="stat-table">
    ${row("需要", r.needs)}${row("想要", r.wants)}${row("储蓄", r.saving)}
  </table>
  <p class="read-note">${r.needs.note}；${r.wants.note}；${r.saving.note}。
  另有「其他」6,500 元（占收入 2.3%）实在归不进任何一类，没有计入上表——这本账不打算假装每一分钱都有名有姓。
  结论：规则是用来体检的，不是用来打分的。这个家的体检结果是「储蓄达标、结构偏紧」。</p>

  <h2 class="section-title">这个家在用的三个土办法</h2>
  <table class="stat-table">
    <tr><th>工资日自动转</th><td>发薪次日，固定 3,000 转入储蓄账户</td></tr>
    <tr><th>大额先过夜</th><td>单笔超过 1,000 的非必需消费，想一晚再买</td></tr>
    <tr><th>年底对账</th><td>12 月底把分类加总，和月度加总对上才算记完</td></tr>
  </table>
  <p class="read-note">没有一条是高科技。全是笨办法——但笨办法的好处是，不需要意志力的时候，它们自己会运行。</p>
  ${foot()}`;
}
