import "./reveal.css";

// One observer also handles items mounted when changing a tab or a project.
const entries =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver((changes) => {
        for (const { target, isIntersecting, boundingClientRect } of changes) {
          if (!isIntersecting) {
            target.dataset.entry =
              boundingClientRect.bottom <= 0 ? "top" : "bottom";
          }
          target.toggleAttribute("data-visible", isIntersecting);
        }
      });

export function reveal(node) {
  if (!entries) return;
  node.dataset.entry = "bottom";
  entries.observe(node);
  return () => entries.unobserve(node);
}
