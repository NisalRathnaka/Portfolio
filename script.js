document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const messageBox = document.getElementById("formMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (name && email && subject && message) {
      messageBox.textContent = "Thanks for your message, I'll get back to you soon!";
      messageBox.style.color = "green";
      messageBox.classList.add("show");


      form.reset();
    } else {
      messageBox.textContent = "Please fill out all fields.";
      messageBox.style.color = "red";
    }
  });
});


