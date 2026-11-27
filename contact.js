// Contact form: validation + product prefill (replace the submit step with your backend or email service)
(function () {
  var f = document.getElementById("contact-form"), msg = document.getElementById("form-msg");
  var p = new URLSearchParams(location.search).get("product");
  if (p) f.message.value = "I would like to enquire about: " + p + ".\n";
  function fail(id, text) { document.getElementById(id + "-err").textContent = text; return false; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    ["name", "email", "message"].forEach(function (i) { document.getElementById(i + "-err").textContent = ""; });
    var ok = true;
    if (f.name.value.trim().length < 2) ok = fail("name", "Enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)) ok = fail("email", "Enter a valid email address.");
    if (f.message.value.trim().length < 10) ok = fail("message", "Write at least 10 characters.");
    if (!ok) return;
    msg.innerHTML = '<div class="ok" role="status">Thanks, ' + f.name.value.trim().replace(/[<>&]/g, "") + ". We will reply within one working day.</div>";
    f.reset();
  });
})();
