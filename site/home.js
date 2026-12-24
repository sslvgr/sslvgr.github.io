// Страница полностью читается и без этого файла: здесь тема, длина шкалы на сегодня и курсор с датой.
const root = document.documentElement;
const trace = document.querySelector(".trace");
const { year, month, start } = trace.dataset;

const themeButton = document.querySelector(".bar button");
themeButton.hidden = false;
themeButton.onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {} // хранение запрещено — тема живёт до перезагрузки
};

// Сборка записывает длину шкалы на свой день; к моменту просмотра могли пройти месяцы.
const [startYear, startMonth] = start.split("-").map(Number);
const now = new Date();
const total = (now.getUTCFullYear() - startYear) * 12 + now.getUTCMonth() + 1 - startMonth + 1;
trace.style.setProperty("--total", total);
for (const el of trace.querySelectorAll("[data-open-from]")) {
  const months = total - Number(el.dataset.openFrom);
  el.textContent = [[Math.floor(months / 12), year], [months % 12, month]]
    .filter(([n]) => n)
    .map(([n, unit]) => `${n} ${unit}`)
    .join(" ");
}

const axis = trace.querySelector(".axis");
const cursor = axis.querySelector(".cursor");
for (let y = startYear + axis.children.length; y <= now.getUTCFullYear(); y++) {
  const tick = document.createElement("i");
  tick.textContent = y;
  tick.style.setProperty("--at", (y - startYear) * 12 + 1 - startMonth);
  cursor.before(tick);
}
const label = cursor.firstElementChild;
const format = new Intl.DateTimeFormat(root.lang, { month: "short", year: "numeric" });

trace.addEventListener("pointermove", (e) => {
  const box = axis.getBoundingClientRect();
  const x = e.clientX - box.left;
  const inside = e.pointerType === "mouse" && x >= 0 && x <= box.width;
  cursor.style.visibility = inside ? "visible" : "hidden";
  if (!inside) return;
  cursor.style.left = `${x}px`;
  cursor.classList.toggle("flip", x > box.width / 2);
  const at = Math.min(Math.floor((x / box.width) * total), total - 1);
  label.textContent = format.format(new Date(startYear, startMonth - 1 + at));
});
trace.addEventListener("pointerleave", () => (cursor.style.visibility = "hidden"));
