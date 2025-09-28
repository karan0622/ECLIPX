const tabSignIn = document.getElementById("tabSignIn");
const tabSignUp = document.getElementById("tabSignUp");
const authForm = document.getElementById("authForm");
const nameAvatarForm = document.getElementById("nameAvatarForm");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

let isSignUp = false;
let tempUserData = {};

// Switch tabs
tabSignIn.addEventListener("click", () => {
  isSignUp = false;
  tabSignIn.classList.add("active");
  tabSignUp.classList.remove("active");
  nameAvatarForm.classList.add("hidden");
  authForm.classList.remove("hidden");
  submitBtn.textContent = "LOG IN";
  message.textContent = "";
});

tabSignUp.addEventListener("click", () => {
  isSignUp = true;
  tabSignUp.classList.add("active");
  tabSignIn.classList.remove("active");
  nameAvatarForm.classList.remove("hidden");
  authForm.classList.add("hidden");
  message.textContent = "";
});

// Step 1 of signup
nextBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const avatar = document.getElementById("avatar").value;

  if (!name || !avatar) {
    message.textContent = "Please fill all fields!";
    return;
  }

  tempUserData.name = name;
  tempUserData.avatar = avatar;

  nameAvatarForm.classList.add("hidden");
  authForm.classList.remove("hidden");
  submitBtn.textContent = "SIGN UP";
  message.textContent = "";
});

// Handle form submit
authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    message.textContent = "Please fill all fields!";
    return;
  }

  if (isSignUp) {
    // Save user data
    localStorage.setItem("user", JSON.stringify({
      name: tempUserData.name,
      avatar: tempUserData.avatar,
      email,
      password
    }));
    message.textContent = "Account created! Please SIGN IN now.";
    // Reset to sign in tab instead of going to home.html
    isSignUp = false;
    tabSignIn.classList.add("active");
    tabSignUp.classList.remove("active");
    authForm.reset();
    submitBtn.textContent = "LOG IN";
  } else {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      message.textContent = "Login successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "home.html";
      }, 1200);
    } else {
      message.textContent = "Invalid credentials!";
    }
  }
});
