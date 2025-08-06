document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const messageBox = document.getElementById("formMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values (optional use)
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (name && email && subject && message) {
      // Display success message
      messageBox.textContent = "Thanks for your message, I'll get back to you soon!";
      messageBox.style.color = "green";

      // Optionally reset the form
      form.reset();
    } else {
      messageBox.textContent = "Please fill out all fields.";
      messageBox.style.color = "red";
    }
  });
});


