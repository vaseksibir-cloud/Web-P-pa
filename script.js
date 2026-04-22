const form = document.getElementById('reservationForm');
const statusEl = document.getElementById('status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    statusEl.textContent = 'Prosím doplňte všechna povinná pole.';
    statusEl.className = 'status err';
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const reservation = Object.fromEntries(formData.entries());

  statusEl.textContent = `Děkujeme ${reservation.name}, vaše rezervace na ${reservation.date} byla přijata.`;
  statusEl.className = 'status ok';

  form.reset();
});
