//Theme Toggle
const toggleButton = document.getElementById('themeToggle');
function updateButtonText() {
    if (document.body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️ Light Mode';
    } else {
        toggleButton.textContent = '🌙 Dark Mode';
    }
}
//load theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}
updateButtonText();

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
    updateButtonText();
});

//skills filter
const hardBox = document.querySelector(".hardskills");
const softBox = document.querySelector(".softskills");
const skills = [
    { name: "HTML", category: "Hard Skills" },
    { name: "CSS", category: "Hard Skills" },
    { name: "JavaScript", category: "Hard Skills" },
    { name: "GitHub", category: "Hard Skills" },
    { name: "Bootstrap", category: "Hard Skills" },
    { name: "Leadership", category: "Soft Skills" },
    { name: "Communication", category: "Soft Skills" },
    { name: "Teamwork", category: "Soft Skills" },
    { name: "Problem Solving", category: "Soft Skills" },
    { name: "Time Management", category: "Soft Skills" },
    { name: "Adaptability", category: "Soft Skills" }
];

function renderSkills(filter = "all") {
    const hardSkills = skills.filter(s => s.category === "Hard Skills");
    const softSkills = skills.filter(s => s.category === "Soft Skills");
    hardBox.querySelector("ul").innerHTML = hardSkills.map(s => `<li>${s.name}</li>`).join("");
    softBox.querySelector("ul").innerHTML = softSkills.map(s => `<li>${s.name}</li>`).join("");
    if (filter === "Hard Skills") {
        softBox.style.display = "none";
        hardBox.style.display = "block";
    } else if (filter === "Soft Skills") {
        hardBox.style.display = "none";
        softBox.style.display = "block";
    } else {
        hardBox.style.display = "block";
        softBox.style.display = "block";
    }
}
renderSkills();

//See Details
function toggleProjectDetails(projectID, button) {
    const details = document.getElementById(projectID);
    if (details.classList.contains("hidden")) {
        details.classList.remove("hidden");
        button.textContent = "Hide Details";
    } else {
        details.classList.add("hidden");
        button.textContent = "See Details";
    }
}

//form submission
const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    if (name && email && msg) {
        message.textContent = `Thank you ${name}, your message has been sent!`;
        form.reset();
    } else {
        message.textContent = 'Please fill in all fields.';
    }
});