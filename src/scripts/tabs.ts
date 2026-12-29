// Вкладки за шаблоном ARIA: стрілки, Home і End, один пункт у порядку Tab, рама на обраному.
import { createFrame } from "./frame";

export function initTabs(list: HTMLElement): void {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const frame = createFrame(list);
  const select = (tab: HTMLButtonElement, focus = false) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls") ?? "")?.toggleAttribute("data-active", on);
    }
    frame.moveTo(tab);
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const last = tabs.length - 1;
      const to: Record<string, number> = {
        ArrowRight: i === last ? 0 : i + 1, ArrowDown: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last,
      };
      const next = tabs[to[e.key] ?? -1];
      if (!next) return;
      e.preventDefault();
      select(next, true);
    });
  });
  const start = tabs.find((t) => t.getAttribute("aria-selected") === "true") ?? tabs[0];
  if (start) select(start);
}
