window.addEventListener("load", function () {
  document.getElementById("my-form").addEventListener("submit", function (e) {
    e.preventDefault(); 
    if (checkForm()) {
      displayData();
      console.log('Form Submitted');
    }
  });
});

console.log("Hello INFSCI 1570!");

function checkForm() {
  const firstName = document.getElementById("fname").value.trim();
  const lastName = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();

  if (firstName === "") {
    alert("Please enter your first name");
    return false;
  }
  if (lastName === "") {
    alert("Please enter your last name");
    return false;
  }
  if (!email.includes("@")) {
    alert("Make sure email is formatted correctly!");
    return false;
  }

  localStorage.setItem("firstName", firstName);
  localStorage.setItem("lastName", lastName);
  localStorage.setItem("email", email);

  return true;
}

function displayData() {
  const firstName = localStorage.getItem("firstName");
  const lastName = localStorage.getItem("lastName");
  const email = localStorage.getItem("email");

  document.getElementById("name-output").innerHTML = `Name: ${firstName} ${lastName}`;
  document.getElementById("email-output").innerHTML = `Email: ${email}`;
}
