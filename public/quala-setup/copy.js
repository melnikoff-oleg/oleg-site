const button = document.querySelector('#copy');
const panel = document.querySelector('#prompt');
const promptText = panel.querySelector('pre');
const statusBox = document.querySelector('#status');
document.querySelector('#show').onclick = () => { panel.open = true; };
button.onclick = async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent);
    button.querySelector('span').textContent = 'Скопировано';
    statusBox.textContent = 'Вставьте промпт в Claude Code в проекте quala.dev.';
  } catch {
    panel.open = true;
    promptText.focus();
    const range = document.createRange();
    range.selectNodeContents(promptText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusBox.textContent = 'Текст выделен. Скопируйте его вручную или скачайте TXT.';
    promptText.scrollIntoView({block:'center'});
  }
};
