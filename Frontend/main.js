document.addEventListener("DOMContentLoaded", () => {

  // === LOGIN PAGE ===
  const loginForm = document.getElementById("loginForm");
  const googleLogin = document.getElementById("googleLogin");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Login successful!");
      window.location.href = "index.html";
    });
  }

  if (googleLogin) {
    googleLogin.addEventListener("click", () => {
      alert("✅ Logged in with Gmail!");
      window.location.href = "index.html";
    });
  }

  // === SIGNUP PAGE ===
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Signup successful! You can now log in.");
      window.location.href = "login.html";
    });
  }

  // === SERVICE PAGE ===
  const bookTrainingBtn = document.getElementById("bookTrainingBtn");
  const bookServiceBtn = document.getElementById("bookServiceBtn");

  if (bookTrainingBtn) {
    bookTrainingBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("✅ Training booked successfully!");
    });
  }

  if (bookServiceBtn) {
    bookServiceBtn.addEventListener("click", (e) => {
      e.preventDefault();
      alert("✅ Service booked successfully!");
    });
  }

  // === CONTACT PAGE ===
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("📩 Query sent successfully!");
      contactForm.reset();
    });
  }

});
