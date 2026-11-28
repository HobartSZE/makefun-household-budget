// 过日子 · 家庭账本 — 路由：按 location.hash 在五个栏目间切换，无刷新、无网络请求。
import { viewOverview, viewMonthly, viewCategories, viewGoals, viewMethod } from "./views.js";

const ROUTES = {
  "/": viewOverview,
  "/monthly": viewMonthly,
  "/categories": viewCategories,
  "/goals": viewGoals,
  "/method": viewMethod,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  document.getElementById("app").innerHTML = ROUTES[route]();
  document.querySelectorAll("#siteNav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
