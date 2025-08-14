// Assignment No 9

// Answer No. 1

var city = prompt("Enter your city name");

if (city.toLocaleLowerCase() === "karachi") {
    alert("Welcome to city of No Lights!!");
}
else {
    alert("Welcome to " + city);
}


// Answer No. 2

var gender = prompt("Enter your gender");

if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am");
} else {
    alert("Invalid input. Please enter 'Male' or 'Female'");
}


// Answer No. 3

var color = prompt("Enter the color of road traffic signal");

color.trim().toLowerCase();

if (color === "red") {
    alert("Must Stop");
} else if (color === "yellow") {
    alert("Ready to move");
} else if (color === "green") {
    alert("Move now");
} else {
    alert("Invalid color. Please enter Red, Yellow or Green.");
}


// Answer No. 4

var fuel = +prompt("Enter your vehicle remaining fuel in liter");

if (fuel <= 0.25) {
    alert("Please refill the fuel in your car");
} else if (fuel <= 0.50) {
    alert("Your fuel is going to end");
} else if (fuel => 1) {
    alert("You have enough fuel");
}


// Answer No. 5

var a = 4;
if (++a === 5) {
    alert(a);
}

var b = 82;
if (b++ === 83) {
    alert(b);
}


var c = 12;
if (c++ === 13) {
    alert(c);
}

if (c === 13) {
    alert(c);
}

if (++c < 14) {
    alert(c);
}

if (c === 14) {
    alert(c);
}


if ("car" < "cat") {
    alert("car is smaller than cat");
}



// Answer No. 6

var subject1 = +prompt("Enter marks for subject 1");
var subject2 = +prompt("Enter marks for subject 2");
var subject3 = +prompt("Enter marks for subject 3");

var totalMark = +prompt("Total Marks");

var markObtained = (subject1 + subject2 + subject3);

var percentage = (markObtained / totalMark) * 100;


if (percentage >= 80) {
    grade = "A-One";
    remark = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remark = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remark = "You need to improve";
} else if (percentage >= 60) {
    grade = "C";
    remark = "Good";
} else {
    grade = "Fail";
    remark = "You are Fail, Sorry!";
}


document.write("<h2>" + "Marks Sheet" + "</h2>");

document.write("<br>");
document.write("<br>");

document.write("Total Mark : " + totalMark + "<br>");
document.write("Mark Obtained : " + markObtained + "<br>");
document.write("Percentage : " + percentage + "<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remark + "<br>");

document.write("<br>");
document.write("<br>");

// Answer No. 7

var secretNumber = 6;

var guessNum = +prompt("Enter your guess number");

if (guessNum === secretNumber){
    alert("'Bingo! Correct Answer");
} else if (guessNum === secretNumber + 1){
    alert("“Close enough to the correct answer");
} else if (guessNum === secretNumber - 1){
    alert("“Close enough to the correct answer");
} else {
    alert("Sorry you are guessed the wrong number");
}


// Answer No. 10

var temperature = +prompt("Enter the Temperature");

if (temperature >= 40) {
    alert("“It is too hot outside.”");
} else if (temperature >= 30) {
    alert("“The Weather today is Normal.”");
} else if (temperature >= 20) {
    alert("“Today’s Weather is cool.”");
} else if (temperature >= 10) {
    alert("“OMG! Today’s weather is so Cool.”");
}



// Answer No. 11

var firstNum = +prompt("Enter the first number")
var secondNum = +prompt("Enter the second number")
var operation = prompt("Enter operation (+, -, *, /, %):")

var result;

if (operation === "+") {
    result = firstNum + secondNum;
}
if (operation === "-") {
    result = firstNum - secondNum;
}
if (operation === "*") {
    result = firstNum * secondNum;
}
if (operation === "/") {
    result = firstNum / secondNum;
}
if (operation === "%") {
    result = firstNum % secondNum;
}

document.write("<h2>" + "Calculator Result" + "</h2>");
document.write(firstNum + " " + operation + " " + secondNum + " = " + result);