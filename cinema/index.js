document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("login-button");
  if (!button) return;

  button.addEventListener("click", (e) => {
    // prevent form submission so we can log values
    e.preventDefault();

    const name = document.getElementById("name-input")?.value;
    const email = document.getElementById("email-input")?.value;
    const pass = document.getElementById("password-input")?.value;

    console.log("Input values:", { name, email, pass });
    
  });
});

