(function () {
  var btn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");

  if (btn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
    };
    btn.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  var filters = document.querySelectorAll("[data-filter]");
  var jobs = document.querySelectorAll("[data-cat]");
  var count = document.querySelector("[data-count]");

  var apply = function (cat) {
    var shown = 0;
    jobs.forEach(function (job) {
      var visible = cat === "All" || job.getAttribute("data-cat") === cat;
      job.hidden = !visible;
      if (visible) shown += 1;
    });
    if (count) count.textContent = shown + (shown === 1 ? " project" : " projects");
  };

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      filters.forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      apply(button.getAttribute("data-filter"));
    });
  });

  var form = document.querySelector("[data-enquiry]");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var place = form.place.value.trim();
    var need = form.need.value.trim();
    var digits = phone.replace(/\D/g, "");
    var errors = {
      name: name.length < 2 ? "Enter your name." : "",
      phone: digits.length < 10 ? "Enter a phone number with at least 10 digits." : "",
      need: need.length < 4 ? "Tell us what the project needs." : ""
    };

    Object.keys(errors).forEach(function (key) {
      var message = form.querySelector('[data-error="' + key + '"]');
      if (message) message.textContent = errors[key];
      form[key].setAttribute("aria-invalid", errors[key] ? "true" : "false");
    });

    if (errors.name || errors.phone || errors.need) {
      (errors.name ? form.name : errors.phone ? form.phone : form.need).focus();
      return;
    }

    var text = "Hello LUXLAY, I would like guidance on a project.\nName: " + name + "\nPhone: " + phone;
    if (place) text += "\nPlace: " + place;
    text += "\nNeed: " + need;
    var url = "https://wa.me/918921581057?text=" + encodeURIComponent(text);
    var pop = window.open(url, "_blank");
    var fallback = form.querySelector("[data-fallback]");
    var link = form.querySelector("[data-fallback-link]");
    if (link) link.href = url;
    if (fallback) fallback.hidden = Boolean(pop);
  });
})();
