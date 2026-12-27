
// Select the button
const activityBtn = document.getElementById("activityBtn");

// Select the activity section
const activity = document.getElementById("activity");

// Button click event
activityBtn.addEventListener("click", function() {

    // Show or hide activity
    activity.classList.toggle("show");

    // Change button text
    if (activity.classList.contains("show")) {
        activityBtn.textContent = "Hide Activity";
    } else {
        activityBtn.textContent = "View Activity";
    }

});
