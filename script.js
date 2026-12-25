
// SKILLS DATA

const skills = [
    { name: "Communication", icon: "💬" },
    { name: "Leadership", icon: "👑" },
    { name: "Teamwork", icon: "🤝" },
    { name: "Creativity", icon: "🎨" },
    { name: "Problem Solving", icon: "🧠" },
    { name: "Time Management", icon: "⏰" },
    { name: "Critical Thinking", icon: "💡" },
    { name: "Technical Skills", icon: "💻" },
    { name: "Public Speaking", icon: "🎤" }
];

// DISPLAY SKILLS

const skillsGrid = document.getElementById("skillsGrid");

skills.forEach(skill => {
    const card = document.createElement("div");
    card.className = "skill-card";

    card.innerHTML = `
        <div class="skill-icon">${skill.icon}</div>
        <h3>${skill.name}</h3>
    `;

    skillsGrid.appendChild(card);
});

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// STAR RATING

let selectedRating = 0;

const ratingButtons = document.querySelectorAll(
    "#overallRating button"
);

const ratingText = document.getElementById("ratingText");

ratingButtons.forEach(button => {
    button.addEventListener("click", () => {

        selectedRating = Number(button.dataset.rating);

        ratingButtons.forEach(star => {
            const value = Number(star.dataset.rating);

            star.classList.toggle(
                "active",
                value <= selectedRating
            );
        });

        ratingText.textContent =
            `${selectedRating} out of 5 stars selected`;
    });
});

// ANONYMOUS OPTION

const anonymousCheckbox = document.getElementById("anonymous");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

anonymousCheckbox.addEventListener("change", () => {

    if (anonymousCheckbox.checked) {
        nameInput.value = "";
        emailInput.value = "";

        nameInput.disabled = true;
        emailInput.disabled = true;
    } else {
        nameInput.disabled = false;
        emailInput.disabled = false;
    }
});

// SUBMIT FEEDBACK

const feedbackForm = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (selectedRating === 0) {
        alert("Please select an overall performance rating.");
        return;
    }

    const strengths = document.getElementById("strengths").value;
    const improvements = document.getElementById("improvements").value;
    const suggestions = document.getElementById("suggestions").value;
    const comments = document.getElementById("comments").value;

    if (!strengths.trim() &&
        !improvements.trim() &&
        !suggestions.trim() &&
        !comments.trim()) {

        alert("Please write at least one feedback comment.");
        return;
    }

    const feedback = {

        id: Date.now(),

        name: anonymousCheckbox.checked
            ? "Anonymous"
            : nameInput.value.trim() || "Not provided",

        email: anonymousCheckbox.checked
            ? ""
            : emailInput.value.trim(),

        anonymous: anonymousCheckbox.checked,

        relationship:
            document.getElementById("relationship").value,

        category:
            document.getElementById("category").value,

        rating: selectedRating,

        strengths: strengths,
        improvements: improvements,
        suggestions: suggestions,
        comments: comments,

        date: new Date().toLocaleString()
    };

    // SAVE FEEDBACK IN LOCAL STORAGE

    try {
        const previousFeedback =
            JSON.parse(localStorage.getItem("personalFeedback")) || [];

        previousFeedback.push(feedback);

        localStorage.setItem(
            "personalFeedback",
            JSON.stringify(previousFeedback)
        );

        successMessage.textContent =
            "Thank you! Your feedback has been submitted successfully.";

        feedbackForm.reset();

        selectedRating = 0;

        ratingButtons.forEach(star => {
            star.classList.remove("active");
        });

        ratingText.textContent = "Select a rating";

        nameInput.disabled = false;
        emailInput.disabled = false;

        window.scrollTo({
            top: feedbackForm.offsetTop - 100,
            behavior: "smooth"
        });

    } catch (error) {
        alert("Unable to save feedback. Please try again.");
    }

});
