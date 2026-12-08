/* ==========================================================================
   Asish & Neema — app.js
   Invitation cover · GSAP ScrollTrigger reveals · Lightbox · RSVP · Floating UI
   ========================================================================== */
(function () {
  'use strict';

  var heroTimeline;

  /* ------------------------------------------------------------------ */
  /* 1. Invitation Cover Overlay                                        */
  /* ------------------------------------------------------------------ */
  var btnOpenInvitation = document.getElementById('btnOpenInvitation');
  var invitationCover = document.getElementById('invitationCover');

  if (invitationCover) {
    document.body.style.overflow = 'hidden';
  }

  function openInvitation() {
    if (!invitationCover) return;

    invitationCover.style.opacity = '0';
    invitationCover.style.pointerEvents = 'none';
    document.body.style.overflow = '';

    if (heroTimeline) { heroTimeline.play(); }

    if (window.InvitationMusic && !window.InvitationMusic.isPlaying()) {
      window.InvitationMusic.play();
    }

    setTimeout(function () {
      invitationCover.remove();
    }, 800);
  }

  if (btnOpenInvitation) {
    btnOpenInvitation.addEventListener('click', openInvitation);
  }

  /* ------------------------------------------------------------------ */
  /* 2. GSAP ScrollTrigger Reveal Sequences                             */
  /* ------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    heroTimeline = gsap.timeline({ paused: true, defaults: { ease: 'power2.out', duration: 0.9 } })
      .to('.hero [data-reveal]', { y: 0, opacity: 1, stagger: 0.15 });

    if (!document.getElementById('invitationCover')) {
      heroTimeline.play();
    }

    gsap.utils.toArray('main [data-reveal], .ashirwad [data-reveal]').forEach(function (el) {
      gsap.to(el, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });

    var staggerGroups = {};
    gsap.utils.toArray('[data-reveal-stagger]').forEach(function (el) {
      var parent = el.closest('section');
      var key = parent ? parent.id || parent.className : 'default';
      if (!staggerGroups[key]) staggerGroups[key] = [];
      staggerGroups[key].push(el);
    });

    Object.keys(staggerGroups).forEach(function (key) {
      var items = staggerGroups[key];
      gsap.to(items, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: items[0], start: 'top 85%', toggleActions: 'play none none reverse' }
      });
    });
  } else {
    document.querySelectorAll('[data-reveal], [data-reveal-stagger]').forEach(function (el) {
      el.style.opacity = 1;
      el.style.transform = 'none';
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. RSVP Form                                                       */
  /* ------------------------------------------------------------------ */
  var rsvpForm = document.getElementById('rsvpForm');
  var rsvpStatus = document.getElementById('rsvpStatus');

  // Connect the RSVP form to a backend:
  // 1. Create a Google Apps Script Web App (access: "Anyone") whose doPost(e)
  //    appends JSON.parse(e.postData.contents) to a Sheet and returns
  //    ContentService.createTextOutput(JSON.stringify({ ok: true }))
  //      .setMimeType(ContentService.MimeType.JSON).
  // 2. Paste the deployed Web App URL below.
  // Until then, no submission is stored and no success message is shown.
  var RSVP_ENDPOINT = '';

  function setStatus(msg, isError) {
    if (!rsvpStatus) return;
    rsvpStatus.textContent = msg;
    rsvpStatus.classList.toggle('is-error', !!isError);
  }

  if (rsvpForm) {
    var submitBtn = rsvpForm.querySelector('button[type="submit"]');

    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!rsvpForm.checkValidity()) {
        rsvpForm.reportValidity();
        return;
      }

      var data = {
        name: document.getElementById('rsvpName').value.trim(),
        attendance: document.getElementById('rsvpAttend').value,
        guests: document.getElementById('rsvpGuests').value.trim(),
        message: document.getElementById('rsvpMessage').value.trim(),
        timestamp: new Date().toISOString()
      };

      if (!RSVP_ENDPOINT) {
        setStatus('Online RSVP is not available yet. Please confirm your attendance with the family directly.', true);
        return;
      }

      submitBtn.disabled = true;
      setStatus('Sending your RSVP\u2026', false);

      // text/plain keeps this a "simple" request, so the response can be read
      // and success is only reported when the backend confirms it stored the RSVP.
      fetch(RSVP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (json) {
          if (!json || json.ok !== true) throw new Error('Not stored');
          setStatus('Thank you, ' + (data.name || 'friend') + '! Your RSVP has been received.', false);
          rsvpForm.reset();
        })
        .catch(function () {
          setStatus('We could not save your RSVP. Please try again in a moment.', true);
        })
        .then(function () { submitBtn.disabled = false; });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. Back to Top                                                     */
  /* ------------------------------------------------------------------ */
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
