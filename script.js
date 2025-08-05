
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user && pass) {
    document.querySelector(".login").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  } else {
    alert("Please enter both username and password.");
  }
}
