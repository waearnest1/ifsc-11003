const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  const darkModeOn = document.body.classList.toggle("dark-mode");
  themeButton.setAttribute("aria-pressed", String(darkModeOn));
});

themeButton.hidden = false;