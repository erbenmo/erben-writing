// GitHub renders math fences directly. On Pages, Jekyll emits code blocks.
for (const code of document.querySelectorAll('article pre code')) {
  const block = code.closest('pre');
  if (!code.closest('.language-math')) continue;
  const equation = document.createElement('div');
  equation.className = 'equation';
  try {
    katex.render(code.textContent.trim(), equation, {displayMode: true});
    (block.closest('.language-math') || block).replaceWith(equation);
  } catch (error) {
    console.warn('Leaving the equation in plain text.', error);
  }
}
