// 数说中国 — 图表工具：用内联 SVG 画折线、柱状、横向条形与环形图，无任何依赖。
// 支持 annotate: [{i, text}] 在指定数据点上方加一句朱红批注，像编辑在图上手写的那种。

const INK = "#191919";
const ACCENT = "#c05621";
const GRID = "#ececec";
const FAINT = "#8a94a6";

function fmt(n) {
  return n.toLocaleString("en-US");
}

function annotation(x, y, text) {
  return `<line x1="${x}" y1="${y - 4}" x2="${x}" y2="${y - 14}" stroke="${ACCENT}" stroke-width="1"/>` +
    `<text x="${x}" y="${y - 19}" text-anchor="middle" class="annot">${text}</text>`;
}

// 折线图：points = [{x: 标签, y: 数值}]，options: {unit, color, height, labels, annotate}
export function lineChart(points, options = {}) {
  const w = 720, h = options.height || 260, padL = 56, padR = 16, padT = 34, padB = 34;
  const ys = points.map((p) => p.y);
  let min = Math.min(...ys), max = Math.max(...ys);
  const span = (max - min) || 1;
  min -= span * 0.25; max += span * 0.3;
  const X = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const Y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const color = options.color || ACCENT;
  let grid = "";
  for (let g = 0; g <= 3; g++) {
    const v = min + ((max - min) * g) / 3, y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="tick">${fmt(Math.round(v))}</text>`;
  }
  const path = points.map((p, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(" ");
  const dots = points.map((p, i) =>
    `<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.5" fill="${color}"/>` +
    `<text x="${X(i)}" y="${h - 10}" text-anchor="middle" class="tick">${p.x}</text>` +
    (options.labels ? `<text x="${X(i)}" y="${Y(p.y) - 10}" text-anchor="middle" class="point-label">${p.y}${options.unit || ""}</text>` : "")
  ).join("");
  const notes = (options.annotate || []).map((a) => annotation(X(a.i), Y(points[a.i].y), a.text)).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${grid}<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5"/>${dots}${notes}</svg>`;
}

// 纵向柱状图：items = [{x: 标签, y: 数值}]
export function barChart(items, options = {}) {
  const w = 720, h = options.height || 260, padL = 56, padR = 16, padT = 38, padB = 34;
  const max = Math.max(...items.map((d) => d.y)) * 1.15;
  const bw = (w - padL - padR) / items.length;
  const color = options.color || INK;
  let grid = "";
  for (let g = 0; g <= 3; g++) {
    const v = (max * g) / 3, y = padT + (1 - v / max) * (h - padT - padB);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${GRID}"/>` +
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="tick">${fmt(Math.round(v))}</text>`;
  }
  const bars = items.map((d, i) => {
    const bh = (d.y / max) * (h - padT - padB), x = padL + i * bw + bw * 0.18, y = h - padB - bh;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${bh.toFixed(1)}" fill="${i === items.length - 1 ? ACCENT : color}"/>` +
      `<text x="${(x + bw * 0.32).toFixed(1)}" y="${y - 6}" text-anchor="middle" class="point-label">${fmt(d.y)}${options.unit || ""}</text>` +
      `<text x="${(x + bw * 0.32).toFixed(1)}" y="${h - 10}" text-anchor="middle" class="tick">${d.x}</text>`;
  }).join("");
  const notes = (options.annotate || []).map((a) => {
    const bh = (items[a.i].y / max) * (h - padT - padB);
    return annotation(padL + a.i * bw + bw * 0.5, h - padB - bh - 16, a.text);
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${grid}${bars}${notes}</svg>`;
}

// 横向条形图：items = [{name, value}]，适合省份排行
export function hBarChart(items, options = {}) {
  const rowH = 34, w = 720, h = items.length * rowH + 12, padL = 64, padR = 92;
  const max = Math.max(...items.map((d) => d.value));
  const color = options.color || INK;
  const rows = items.map((d, i) => {
    const y = 8 + i * rowH, bw = ((w - padL - padR) * d.value) / max;
    return `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" class="bar-name">${d.name}</text>` +
      `<rect x="${padL}" y="${y + 3}" width="${bw.toFixed(1)}" height="17" fill="${i === 0 ? ACCENT : color}"/>` +
      `<text x="${padL + bw + 8}" y="${y + 17}" class="point-label">${fmt(d.value)}${options.unit || ""}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${rows}</svg>`;
}

// 环形图：parts = [{name, share, color}]
export function donut(parts) {
  const size = 240, r = 92, cx = size / 2, cy = size / 2, sw = 34;
  let acc = -Math.PI / 2, segs = "";
  for (const p of parts) {
    const a = (p.share / 100) * Math.PI * 2;
    const x1 = cx + r * Math.cos(acc), y1 = cy + r * Math.sin(acc);
    acc += a;
    const x2 = cx + r * Math.cos(acc), y2 = cy + r * Math.sin(acc);
    segs += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="${sw}"/>`;
  }
  const legend = parts.map((p) =>
    `<div class="legend-row"><span class="swatch" style="background:${p.color}"></span>${p.name}<b>${p.share}%</b></div>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" class="donut" role="img">${segs}</svg><div class="legend">${legend}</div></div>`;
}

export const COLORS = { ink: INK, accent: ACCENT, faint: FAINT, blue: "#3e6fa3", gold: "#c99327" };

// 目标进度条：HTML 实现，pct 为 0–100
export function progressBar(pct, color) {
  const c = color || COLORS.accent;
  return `<div class="goal-bar"><div class="goal-fill" style="width:${Math.min(100, pct)}%;background:${c}"></div></div>`;
}
