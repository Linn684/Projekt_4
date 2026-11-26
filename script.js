// Lokales Skript für Countdown und Ticketformular
document.addEventListener('DOMContentLoaded', function () {
  var countdownEl = document.getElementById('event-countdown');
  if (countdownEl) {
    var targetDate = new Date('2027-07-17T16:00:00+02:00').getTime();
    var daysEl = document.getElementById('cd-days');
    var hoursEl = document.getElementById('cd-hours');
    var minsEl = document.getElementById('cd-mins');

    function updateCountdown() {
      var now = Date.now();
      var diff = targetDate - now;
      if (diff <= 0) {
        countdownEl.textContent = 'Das Open Air Kino hat begonnen! Wir freuen uns auf euch auf der Bauhaus-Wiese.';
        return;
      }
      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      var mins = Math.floor((diff / (1000 * 60)) % 60);
      if (daysEl) daysEl.textContent = String(days);
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 60000);
  }

  var ticketForm = document.getElementById('ticket-booking-form');
  var feedbackBox = document.getElementById('ticket-feedback');
  if (ticketForm && feedbackBox) {
    ticketForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!ticketForm.checkValidity()) {
        ticketForm.reportValidity();
        return;
      }
      var nameInput = document.getElementById('buyer-name');
      var emailInput = document.getElementById('buyer-email');
      var passInput = document.getElementById('ticket-category');
      var guestName = nameInput ? nameInput.value.trim() : 'Familie';
      var guestEmail = emailInput ? emailInput.value.trim() : '';
      var chosenPass = passInput ? passInput.options[passInput.selectedIndex].text : 'Familien-Ticket';

      feedbackBox.textContent =
        'Vielen Dank, ' + guestName + '! Eure Reservierung (' + chosenPass +
        ') wurde für das Open Air Kino am 17. Juli 2027 vorgemerkt. Eine Bestätigung an ' +
        guestEmail + ' wurde simuliert.';
      feedbackBox.classList.add('is-visible');
      ticketForm.reset();
    });
  }
});
