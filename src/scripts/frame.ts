// Бурштинова рама вибору: переїжджає на обраний пункт через transform.
// Розмір ставиться одразу, без анімації: пункти групи однакові.
export interface Frame { moveTo(item: HTMLElement): void }

export function createFrame(group: HTMLElement): Frame {
  const frame = document.createElement("span");
  frame.className = "choice__frame";
  frame.setAttribute("aria-hidden", "true");
  group.append(frame);
  let current: HTMLElement | null = null;
  const place = (animate: boolean) => {
    if (!current || !current.offsetWidth) return;
    frame.classList.toggle("is-moving", animate && frame.classList.contains("is-placed"));
    frame.style.width = `${current.offsetWidth}px`;
    frame.style.height = `${current.offsetHeight}px`;
    frame.style.transform = `translate(${current.offsetLeft}px, ${current.offsetTop}px)`;
    frame.classList.add("is-placed");
  };
  let width = 0;
  new ResizeObserver(() => {
    if (group.offsetWidth === width) return;
    width = group.offsetWidth;
    place(false);
  }).observe(group);
  return { moveTo(item) { current = item; place(true); } };
}
