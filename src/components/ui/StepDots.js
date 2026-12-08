/**
 * Lépésjelző pöttyök (projekt): StepDots({ total: 7, done: 2, current: 3 })
 * Stílus: styles/components/step-dots.css
 */
export function StepDots({ total, done, current, titles = [] }) {
  return `<ol class="stepdots">${Array.from({ length: total }, (_, i) => {
    const n = i + 1, st = n <= done ? "is-done" : n === current ? "is-current" : "";
    return `<li class="stepdots__dot ${st}" title="${(titles[i] || "").replace(/"/g, "&quot;")}">${n}</li>`;
  }).join("")}</ol>`;
}
