// 1. Update Footer Year
document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// 2. Close Mobile Navigation Menu
const navbarMenu = document.getElementById("navbarMenu");

document.querySelectorAll(".nav-link").forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = bootstrap.Collapse.getInstance(navbarMenu);

        if (menu) {
            menu.hide();
        }

    });

});


// 3. Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 4. Highlight Active Navigation Link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// 5. Booking Form Validation
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    event.stopPropagation();

    if (bookingForm.checkValidity()) {

        // Show success message
        document.getElementById("successAlert").classList.remove("d-none");

        // Reset form
        bookingForm.reset();

        // Remove validation styles
        bookingForm.classList.remove("was-validated");

    } else {

        // Show validation messages
        document.getElementById("successAlert").classList.add("d-none");

        bookingForm.classList.add("was-validated");

    }

});


// 6. Set Minimum Check-in Date
const checkInDate = document.getElementById("checkIn");

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

checkInDate.setAttribute("min", localDate);