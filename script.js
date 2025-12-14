document.addEventListener("DOMContentLoaded", () => {
  const dateDisplay = document.getElementById("dateDisplay");
  if (dateDisplay) {
    const today = new Date();
    dateDisplay.textContent = today.toDateString();
  }

  const greetingMessage = document.getElementById("greetingMessage");
  if (greetingMessage) {
    const hour = new Date().getHours();
    greetingMessage.textContent =
      hour < 12 ? "Good morning, User !" :
      hour < 18 ? "Good afternoon, User !" :
                  "Good evening, User !";
  }

  const themeBtn = document.getElementById("themeBtn");
  themeBtn.onclick = () => {
    document.body.classList.toggle("dark-mode");
    themeBtn.textContent = document.body.classList.contains("dark-mode")
      ? "Light Mode" : "Dark Mode";
  };

  document.getElementById("editJobBtn").onclick = () => {
    const newTitle = prompt("Enter your new job title:");
    if (newTitle) document.getElementById("jobTitle").textContent = newTitle;
  };

  const toggleBtn = document.getElementById("toggleSkillsBtn");
  const skillsSection = document.getElementById("skillsSection");
  toggleBtn.onclick = () => {
    const hidden = skillsSection.style.display === "none";
    skillsSection.style.display = hidden ? "block" : "none";
    toggleBtn.textContent = hidden ? "Hide Skills" : "Show Skills";
  };

  const msgBox = document.getElementById("msgBox");
  const counter = document.getElementById("counter");
  msgBox.onkeyup = () => counter.textContent = 200 - msgBox.value.length;
});

function validateForm() {
  const name = document.getElementById("nameField").value.trim();
  const email = document.getElementById("emailField").value.trim();
  if (!name || !email) {
    alert("Please fill in both Name and Email fields.");
    return false;
  }
  return true;
}
