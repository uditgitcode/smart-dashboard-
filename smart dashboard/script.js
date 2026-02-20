const eventForm = document.getElementById("eventForm");
const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventCategory = document.getElementById("eventCategory");
const eventDescription = document.getElementById("eventDescription");

const eventContainer = document.getElementById("eventContainer");

const clearAllBtn = document.getElementById("clearAllBtn");
const addSampleBtn = document.getElementById("addSampleBtn");

const demoContent = document.getElementById("demoContent");

// Remove empty state
function removeEmptyState() {
    const empty = document.querySelector(".empty-state");
    if (empty) {
        empty.remove();
    }
}

// Create event card
function createEvent(title, date, category, description) {
    removeEmptyState();

    const eventDiv = document.createElement("div");
    eventDiv.style.border = "1px solid black";
    eventDiv.style.padding = "10px";
    eventDiv.style.margin = "10px 0";

    eventDiv.innerHTML = `
        <h3>${title}</h3>
        <p><b>Date:</b> ${date}</p>
        <p><b>Category:</b> ${category}</p>
        <p>${description}</p>
        <button class="deleteBtn">Delete</button>
    `;

    // Delete button
    const deleteBtn = eventDiv.querySelector(".deleteBtn");
    deleteBtn.addEventListener("click", function () {
        eventDiv.remove();

        if (eventContainer.children.length === 0) {
            showEmptyState();
        }
    });

    eventContainer.appendChild(eventDiv);
}

// Show empty message
function showEmptyState() {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "empty-state";
    emptyDiv.innerText = "No events yet. Add your first event!";
    eventContainer.appendChild(emptyDiv);
}

// Form submit
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = eventTitle.value;
    const date = eventDate.value;
    const category = eventCategory.value;
    const description = eventDescription.value;

    createEvent(title, date, category, description);

    // Reset form
    eventForm.reset();
});

// Clear all events
clearAllBtn.addEventListener("click", function () {
    eventContainer.innerHTML = "";
    showEmptyState();
});

// Add sample events
addSampleBtn.addEventListener("click", function () {
    createEvent(
        "Tech Conference",
        "2026-03-10",
        "Conference",
        "A conference about new technology."
    );

    createEvent(
        "Web Workshop",
        "2026-03-15",
        "Workshop",
        "Learn web development."
    );

    createEvent(
        "Startup Meetup",
        "2026-03-20",
        "Meetup",
        "Meet entrepreneurs."
    );
});

// DOM demo (Key press)
document.addEventListener("keydown", function (event) {
    demoContent.innerHTML = `
        You pressed: <b>${event.key}</b><br>
        Key Code: ${event.keyCode}
    `;
});