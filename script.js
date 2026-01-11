const dateElement = document.getElementById("today-date");

const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

const formattedDate = new Date().toLocaleDateString("en-IN", options);
dateElement.textContent = `Today: ${formattedDate}`;

const tasks = document.querySelectorAll(".task");
const progress = document.getElementById("progress");

const today = new Date().toISOString().split("T")[0];

function updateProgress() {
    let completed = 0;

    tasks.forEach(task => {
        if (task.checked) {
            completed++;
            localStorage.setItem(`${today}-${task.id}`, "true");
        } else {
            localStorage.setItem(`${today}-${task.id}`, "false");
        }
    });

    progress.textContent = `Progress: ${completed} / ${tasks.length} completed`;
    const progressBar = document.getElementById("progress-bar");
const percentage = (completed / tasks.length) * 100;
progressBar.style.width = `${percentage}%`;

}

// Restore today's data
tasks.forEach(task => {
    if (localStorage.getItem(`${today}-${task.id}`) === "true") {
        task.checked = true;
    }
});

// Initial progress
updateProgress();

// Listen for changes
tasks.forEach(task => {
    task.addEventListener("change", updateProgress);
});
[]