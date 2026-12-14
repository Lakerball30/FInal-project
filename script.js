const fields = ["name", "email", "topic", "message"];
const form = document.getElementById("contact-form");
const result = document.getElementById("form-result");

function checkForm(event) {
  event.preventDefault();
  let empty = 0;

  for (let i = 0; i < fields.length; i++) {
    if (document.getElementById(fields[i]).value === "") {
      empty = empty + 1;
    }
  }

  if (empty > 0) {
    result.textContent = "Please fill in all fields.";
  } else {
    result.textContent = "Thanks for your message!";
  }
}

if (form) {
  form.addEventListener("submit", checkForm);
}