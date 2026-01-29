// GIVEN
let enrollmentDeadline = new Date("2026-01-20");

// 1️⃣ Check if today is before or after deadline
let today = new Date();

if (today < enrollmentDeadline) {
  console.log("Enrollment Open");
} else {
  console.log("Enrollment Closed");
}

// --------------------------------------------------

// 2️⃣ Validate user input date
let inputDateStr = "2026-02-30";

// Convert string to Date object
let inputDate = new Date(inputDateStr);

// Check if date is valid
if (isNaN(inputDate.getTime())) {
  console.log("Invalid Date");
} else {
  console.log("Valid Date");
}
