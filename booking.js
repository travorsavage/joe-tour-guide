/* JOE Tour Guide & Travel — simple booking request form */
(function(){
  "use strict";



  const showStatus = message => { document.getElementById("status").textContent = message; };
  const state = { guests: 2 };

  const $ = (sel, ctx) => (ctx||document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx||document).querySelectorAll(sel));

  document.addEventListener("DOMContentLoaded", () => {
    const form = $("#booking-form");
    if (!form) return; // booking.js only runs on booking page

    /* preselect a package via ?package=xxx */
    const params = new URLSearchParams(location.search);
    const preselect = params.get("package");
    const pkgSelect = $("#pkg-select");
    if (preselect && pkgSelect && Array.from(pkgSelect.options).some(o => o.value === preselect)) pkgSelect.value = preselect;

    /* ---- Guest stepper ---- */
    const guestCount = $("#guest-count");
    $("#guest-minus")?.addEventListener("click", () => {
      state.guests = Math.max(1, state.guests - 1);
      guestCount.textContent = state.guests;
    });
    $("#guest-plus")?.addEventListener("click", () => {
      state.guests = Math.min(12, state.guests + 1);
      guestCount.textContent = state.guests;
    });

    function showStep(n){
      $$(".form-step").forEach(s => s.classList.toggle("active", parseInt(s.dataset.step,10) === n));
      $(".booking-card")?.scrollIntoView({ behavior:"smooth", block:"start" });
      const confirmWrap = $(".confirm-wrap");
      if (n === 2) confirmWrap?.classList.add("active");
    }

    function validate(){
      let ok = true;
      [["#full-name",""],["#email",""],["#phone",""],["#pkg-select",""]].forEach(([sel]) => {
        const el = $(sel);
        if (!el) return;
        const field = el.closest(".field");
        const valid = el.checkValidity() && el.value.trim() !== "";
        field.classList.toggle("error", !valid);
        if (!valid) ok = false;
      });
      if (!ok) showStatus("Please check the highlighted fields");
      return ok;
    }

    $("#send-request")?.addEventListener("click", () => {
      if (!validate()) return;
      showStep(2);
      showStatus("Preview complete. No data sent.");
    });

    $("#new-booking")?.addEventListener("click", () => {
      location.href = "index.html";
    });
  });
})();
