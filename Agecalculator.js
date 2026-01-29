// Input
let dob = "2000-05-15";

// Convert DOB string to Date object
let birthDate = new Date(dob);
let today = new Date();

// Calculate initial age
let age = today.getFullYear() - birthDate.getFullYear();

// Check if birthday has occurred this year or not
let monthDifference = today.getMonth() - birthDate.getMonth();
let dayDifference = today.getDate() - birthDate.getDate();

if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
  age--;
}


console.log("Exact Age:", age, "years");
