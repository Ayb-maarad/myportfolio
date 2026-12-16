import { useLayoutEffect } from "react";

export default function ScrollBackground() {
  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll("main > section, footer")];
    let frame = 0;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const tops = sections.map(
        (section) => section.getBoundingClientRect().top,
      );
      sections.forEach((section, index) => {
        if (!index) return;
        // Start blending before the next section reaches the viewport.
        const progress = Math.max(
          0,
          Math.min(1, (1.28 - tops[index] / height) / 1.56),
        );
        const blend = progress * progress * (3 - 2 * progress);
        const style = section.style;
        const state = blend === 0 ? "hidden" : blend === 1 ? "full" : "mix";
        if (state !== "mix" && section.dataset.layer === state) return;
        section.dataset.layer = state;
        if (state !== "mix") return;
        if (index === 1) {
          style.setProperty("--fade", blend);
        } else {
          // Keep the outgoing and incoming text on contrasting backgrounds.
          // The last section cannot scroll past the top on a full-height screen.
          const radius = Math.min(
            164,
            height * 0.24,
            index === sections.length - 1 ? Math.max(0, tops[index]) : Infinity,
          );
          style.setProperty("--start", tops[index] - radius + "px");
          style.setProperty("--end", tops[index] + radius + "px");
          style.setProperty("--low", blend * 0.18);
          style.setProperty("--high", 1 - (1 - blend) * 0.18);
        }
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
