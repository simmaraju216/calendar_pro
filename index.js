// Elements
const monthNameEl = document.getElementById("month-name");
const dayNameEl = document.getElementById("day-name");
const dayNumEl = document.getElementById("day-number");
const yearEl = document.getElementById("year");
const calendarGrid = document.getElementById("calendar-grid");
const prevBtn = document.getElementById("prev-month");
const nextBtn = document.getElementById("next-month");

// Date variables
let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// Arrays for weekdays
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Initialize calendar
function renderCalendar(month, year) {
    // Clear grid
    calendarGrid.innerHTML = "";

    // Display month name
    monthNameEl.innerText = months[month];
    yearEl.innerText = year;

    // Display today's info if current month/year
    if (month === today.getMonth() && year === today.getFullYear()) {
        dayNumEl.innerText = today.getDate();
        dayNameEl.innerText = today.toLocaleString("en", { weekday: "long" });
    } else {
        dayNumEl.innerText = "";
        dayNameEl.innerText = "";
    }

    // First day of the month
    const firstDay = new Date(year, month, 1).getDay();

    // Number of days in the month
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Fill in empty cells for first day offset
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement("div");
        calendarGrid.appendChild(emptyCell);
    }

    // Fill in day numbers
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement("div");
        dayCell.innerText = day;

        // Highlight today
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayCell.classList.add("today");
        }

        calendarGrid.appendChild(dayCell);
    }
}

// Event listeners for navigation
prevBtn.addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar(currentMonth, currentYear);
});

nextBtn.addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar(currentMonth, currentYear);
});

// Initial render
renderCalendar(currentMonth, currentYear);
