// Get the membership form fields and progress bar elements.
const membershipForm = document.getElementById("membership-form");
const formFields = [
    document.getElementById("member-name"),
    document.getElementById("member-email"),
    document.getElementById("member-phone"),
    document.getElementById("member-activity")
];

const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const progressTrack = document.getElementById("progress-track");
const progressMessage = document.getElementById("progress-message");
const formMessage = document.getElementById("form-message");

// Count how many of the four required fields contain a value.
// Each completed field contributes 25 percent to the progress.
function updateProgress() {
    let completedFields = 0;

    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    const percentage = completedFields * 25;

    // Update the visual bar, percentage label and accessible value.
    progressFill.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", String(percentage));

    // Show the required message only when all four fields are completed.
    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "Complete the form to reach 100%.";
    }
}

// Recalculate progress whenever a user types, changes or clears a field.
formFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Check the required fields and show a confirmation when the form is submitted.
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!membershipForm.checkValidity()) {
        membershipForm.reportValidity();
        return;
    }

    formMessage.textContent = "Thank you! Your membership form is ready.";
    membershipForm.reset();
    updateProgress();
});

// Set the correct initial progress when the page first loads.
updateProgress();
