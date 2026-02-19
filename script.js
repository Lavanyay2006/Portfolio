const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    message.textContent = "Your message has been sent successfully!";
    form.reset();
});
