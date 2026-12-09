// 2. Login Form
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("username").value;

    document.getElementById("message").textContent =
        "Welcome, " + name + "! Login successful.";

    this.reset();
});


// 4. Automatic Slideshow
let images = [
    "image2.jpeg",
    "image3.jpeg",
    "image4.jpeg",
];

let index = 0;

function changeImage() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    document.getElementById("slideImage").src = images[index];
}

setInterval(changeImage, 3000);


// 7. Collapsible Section
let buttons = document.querySelectorAll(".faq-button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let answer = this.nextElementSibling;

        answer.classList.toggle("show");

    });

});