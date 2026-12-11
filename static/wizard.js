// Installeren blijft uitgeschakeld tot alle verklaringen in stap 1 zijn aangevinkt.
// ESP Web Tools heeft zelf geen uitgeschakelde staat; daarom een eigen knop in
// slot="activate" die echt disabled is.
(function () {
  const boxes = Array.from(document.querySelectorAll('#agreements input[type="checkbox"]'));
  const button = document.getElementById('install-button');
  const status = document.getElementById('gate-status');
  if (!boxes.length || !button || !status) return;

  function update() {
    const done = boxes.filter((box) => box.checked).length;
    const ready = done === boxes.length;
    button.disabled = !ready;
    status.dataset.ready = String(ready);
    status.textContent = ready
      ? 'Alles aangevinkt. Je kunt installeren.'
      : `Vink eerst alle punten bij stap 1 aan (${done} van ${boxes.length}).`;
  }

  boxes.forEach((box) => box.addEventListener('change', update));
  update();
})();
