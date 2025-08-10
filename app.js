// Assignment No 9

// Answer No. 1

var city = prompt("Enter your city name");

if(city.toLowerCase() === "karachi"){
    alert("Welcome to city of No Lights!!");
}
else {
    alert("Welcome to " + city);
}


// Answer No. 2

var gender = prompt("Enter your gender");

if (gender.toLowerCase() === "male"){
    alert("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am");
} else {
    alert("Invalid input. Please enter 'Male' or 'Female'");
}


// Answer No. 3

var color = prompt("Enter the color of road traffic signal")

color.trim().toLowerCase();

if (color === "red") {
    alert("Must Stop")
} else if (color === "yellow") {
    alert("Ready to move")
} else if (color === "green") {
    alert("Move now")
} else {
    alert("Invalid color. Please enter Red, Yellow or Green.")
}