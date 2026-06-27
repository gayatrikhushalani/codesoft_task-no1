// ================================
// Navbar Shadow on Scroll
// ================================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.35)";
    } else {
        header.style.boxShadow = "none";
    }

});

// ================================
// Active Navigation Link
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

// ================================
// Scroll Reveal Animation
// ================================

const revealElements = document.querySelectorAll(
    ".skill-card, .achievement-card, .project-card, .contact-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ================================
// Typing Effect
// ================================

const roles = [
    "Frontend Developer",
    "UI Designer",
    "Web Developer",
    "Problem Solver"
];

const roleElement = document.querySelector(".hero-content h2");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        roleElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        roleElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        isDeleting ? 50 : 100
    );

}

typeEffect();

// ================================
// Button Hover Animation
// ================================

const buttons = document.querySelectorAll(
    ".btn, .btn-outline"
);

buttons.forEach(button => {

    button.addEventListener(
        "mouseenter",
        () => {
            button.style.transform =
                "translateY(-5px)";
        }
    );

    button.addEventListener(
        "mouseleave",
        () => {
            button.style.transform =
                "translateY(0px)";
        }
    );

});