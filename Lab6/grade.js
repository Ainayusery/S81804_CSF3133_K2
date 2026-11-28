
/*
ERROR IDENTIFICATION

Error 1 (grade.html, Line 9):
Missing return before checkMark().
Fixed: onsubmit="return checkMark()"

Error 2 (grade.html, Line 17):
Function name showtable() does not match showTable().
Fixed: onclick="showTable()"

Error 3 (grade.html, Line 19):
Incorrect JavaScript file name.
Fixed: grades.js changed to grade.js

Error 4 (grade.js, Line 5):
Used assignment operator (=) instead of comparison operator (===).

Error 5 (grade.js, Line 9):
isNan() has incorrect capitalization.
Fixed: isNaN()

Error 6 (grade.js, Line 14):
Used && instead of || for mark validation.

Error 7 (grade.js, Line 28):
getElementByID() has incorrect capitalization.
Fixed: getElementById()

Error 8 (grade.js, Line 30):
colour is incorrect.
Fixed: style.color

Error 9 (grade.js, Line 38):
Loop starts at 1 instead of 0.
Fixed: let i = 0

Error 10 (grade.js, Line 42):
innerHtml has incorrect capitalization.
Fixed: innerHTML
*/


// Function to check student mark
function checkMark() {

    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Check empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Part 2: Check empty mark
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check whether mark is a number
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = Number(mark);

    // Check mark range
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade
    let grade;

    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }

    // Display student result
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;

    // Part 2: Change result colour based on grade
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    } else if (grade === "C") {
        document.getElementById("result").style.color = "orange";
    } else {
        document.getElementById("result").style.color = "red";
    }

    // Part 2: Display current date and time
    document.getElementById("checkTime").innerHTML =
        "Checked on: " + new Date();

    return false;
}


// Part 2: Function to generate random mark
function randomMark() {

    let random = Math.floor(Math.random() * 101);

    document.getElementById("mark").value = random;
}


// Function to display grade table
function showTable() {

    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";

    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    // Loop through grade array
    for (let i = 0; i < grades.length; i++) {

        tableHTML +=
            "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] +
            "</td></tr>";
    }

    tableHTML += "</table>";

    document.getElementById("tableContainer").innerHTML = tableHTML;
}
