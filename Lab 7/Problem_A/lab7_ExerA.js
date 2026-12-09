// Automatic slideshow: display one image at a time.
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
    // Hide every slide before showing the next one.
    slides.forEach(function (slide) {
        slide.style.display = "none";
    });

    // Move to the next slide and return to the first after the last.
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display = "block";
}

// Start the slideshow and repeat it every three seconds.
if (slides.length > 0) {
    showSlides();
    setInterval(showSlides, 3000);
}

// Volunteer registration progress bar.
let progress = 0;
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const progressContainer = document.getElementById("progress-container");
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const registrationMessage = document.getElementById("registration-message");

function updateProgress() {
    // Update the bar, percentage text and accessible progress value.
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "% registered";
    progressContainer.setAttribute("aria-valuenow", String(progress));

    // Registration is full at 100%; prevent further joining.
    if (progress >= 100) {
        registrationMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        registrationMessage.textContent = "";
        joinButton.disabled = false;
    }
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress = Math.min(progress + 10, 100);
        updateProgress();
    }
});

resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

// FAQ accordion: each answer opens/closes independently.
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const answerPanel = button.nextElementSibling;
        const isOpen = answerPanel.classList.toggle("open");

        button.setAttribute("aria-expanded", String(isOpen));
    });
});
