// Switch between login and signup
function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
  document.getElementById("formTitle").innerText = "Signup";
}

function showLogin() {
  document.getElementById("signupForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("formTitle").innerText = "Login";
}

// Signup
function signupUser() {
  let username = document.getElementById("signupUsername").value;
  let password = document.getElementById("signupPassword").value;

  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }

  localStorage.setItem("user_" + username, password);
  alert("Signup successful! Now login.");
  showLogin();
}

// Login
function loginUser() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;
  let storedPass = localStorage.getItem("user_" + username);

  if (storedPass && storedPass === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "../index.html";

  } else {
    alert("Invalid username or password!");
  }
}

// Google & Facebook login (demo only)
document.querySelector(".google-btn").onclick = () => {
  alert("Google login would happen here (demo).");
  localStorage.setItem("loggedInUser", "GoogleUser");
  window.location.href = "index.html";
};

document.querySelector(".facebook-btn").onclick = () => {
  alert("Facebook login would happen here (demo).");
  localStorage.setItem("loggedInUser", "FacebookUser");
  window.location.href = "../index.html";
};
