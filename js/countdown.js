/* ==========================================================================
   Countdown Engine — Asish & Neema
   ========================================================================== */
(function () {
  'use strict';

  var EVENT_DATE = new Date('2027-01-02T11:00:00+05:30').getTime();

  var elDays = document.getElementById('cd-days');
  var elHours = document.getElementById('cd-hours');
  var elMins = document.getElementById('cd-mins');
  var elSecs = document.getElementById('cd-secs');

  if (!elDays) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    var now = Date.now();
    var diff = Math.max(0, EVENT_DATE - now);

    if (diff <= 0) {
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMins.textContent = '00';
      elSecs.textContent = '00';
      if (countdownTimer) clearInterval(countdownTimer);
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var mins = Math.floor((diff / (1000 * 60)) % 60);
    var secs = Math.floor((diff / 1000) % 60);

    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMins.textContent = pad(mins);
    elSecs.textContent = pad(secs);
  }

  var countdownTimer = null;
  updateCountdown();
  if (EVENT_DATE - Date.now() > 0) countdownTimer = setInterval(updateCountdown, 1000);
})();
