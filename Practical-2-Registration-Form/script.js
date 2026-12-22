const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value;

  message.textContent = `Thank you, ${studentName}! Your ${course} registration form is ready.`;
  form.reset();
});
