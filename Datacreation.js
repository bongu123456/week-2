// 1. Create Date object for current date & time
const now = new Date();

// Month & Day names (human readable)
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const days = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

// 2. Extract details
const year = now.getFullYear();
const month = months[now.getMonth()];      // human readable
const date = now.getDate();
const day = days[now.getDay()];
const hours = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();

// Display extracted values
console.log("Year       :", year);
console.log("Month      :", month);
console.log("Date       :", date);
console.log("Day        :", day);
console.log("Time       :", hours + ":" + minutes + ":" + seconds);

// Helper function to add leading zero
function padZero(num) {
  return num < 10 ? "0" + num : num;
}

// 3. Display in DD-MM-YYYY HH:mm:ss format
const formattedDate =
  padZero(date) + "-" +
  padZero(now.getMonth() + 1) + "-" +
  year + " " +
  padZero(hours) + ":" +
  padZero(minutes) + ":" +
  padZero(seconds);

console.log("\nFormatted Date & Time:");
console.log(formattedDate);
