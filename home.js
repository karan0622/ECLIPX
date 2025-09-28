// Wait until page loads
window.addEventListener("DOMContentLoaded", () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (storedUser) {
    // Set emoji in profile picture
    const profilePic = document.getElementById("profile-pic");
    profilePic.textContent = storedUser.avatar;

    // Set username in top bar
    const homeTitle = document.getElementById("home-title");
    homeTitle.textContent = storedUser.name;
  }

  // Profile dropdown toggle
  const profilePic = document.getElementById("profile-pic");
  const profileDropdown = document.getElementById("profile-dropdown");

  profilePic.addEventListener("click", () => {
    if (profileDropdown.style.display === "block") {
      profileDropdown.style.display = "none";
    } else {
      profileDropdown.style.display = "block";
    }
  });

  // Close dropdown if click outside
  window.addEventListener("click", (e) => {
    if (!profilePic.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileDropdown.style.display = "none";
    }
  });
});
