const lines = [...document.querySelectorAll(".typing-line")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion) {
  lines.forEach((line) => { line.textContent = line.dataset.text; });
} else {
  let lineIndex = 0;
  let charIndex = 0;
  const typeNext = () => {
    if (lineIndex >= lines.length) return;
    const line = lines[lineIndex];
    line.textContent = line.dataset.text.slice(0, ++charIndex);
    if (charIndex >= line.dataset.text.length) {
      lineIndex += 1;
      charIndex = 0;
      window.setTimeout(typeNext, lineIndex < lines.length ? 240 : 0);
    } else {
      window.setTimeout(typeNext, 58);
    }
  };
  window.setTimeout(typeNext, 450);
}
