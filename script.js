// 1. Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// 2. Highlight the link of the page we are currently on
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#menu a").forEach(function (link) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// 3. Auto-update the year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 4. Contact form validation (runs only on contact.html)
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const msg = document.getElementById("form-msg");
    const name = form.elements["fullname"].value.trim();
    const email = form.elements["email"].value.trim();
    const text = form.elements["message"].value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      msg.className = "err";
      msg.textContent = "Please enter your full name.";
    } else if (!emailOk) {
      msg.className = "err";
      msg.textContent = "Please enter a valid email address.";
    } else if (text.length < 10) {
      msg.className = "err";
      msg.textContent = "Your message should be at least 10 characters.";
    } else {
      msg.className = "ok";
      msg.textContent = "Thank you, " + name + "! Your message has been sent.";
      form.reset();
    }
  });
}
