document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const inputs = document.querySelectorAll(
    ".input-box input, .input-box textarea",
  );

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    inputs.forEach((input) => {
      if (input.value.trim() === "") {
        isValid = false;
        input.style.borderColor = "red";
      } else {
        input.style.borderColor = "rgba(211, 209, 206, 0.2)";
      }
    });

    if (!isValid) {
      alert("Please fill in all fields!");
      return;
    }

    // success message
    alert("Message sent successfully to Zentrix Motors!");

    // reset form
    form.reset();

    // remove border styles
    inputs.forEach((input) => {
      input.style.borderColor = "rgba(211, 209, 206, 0.2)";
    });
  });
});
