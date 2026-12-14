// =========================
// DOM Elements
// =========================

const header = document.querySelector("header");

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("#nav-menu a");

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");

const topButton = document.getElementById("top-button");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// =========================
// Mobile Navigation
// =========================

function closeMenu() {

    navMenu.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

}

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.innerHTML = isOpen

        ? '<i class="fa-solid fa-xmark"></i>'

        : '<i class="fa-solid fa-bars"></i>';

});

navLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("click", event => {

    if (!header.contains(event.target)) {

        closeMenu();

    }

});

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        navMenu.classList.contains("open")
    ) {

        closeMenu();

        menuToggle.focus();

    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        closeMenu();

    }

});

// =========================
// Sticky Header
// =========================

function updateHeader() {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );

}

// =========================
// Active Navigation
// =========================

function updateNavigation() {

    let current = "home";

    const offset = header.offsetHeight + 100;

    sections.forEach(section => {

        const sectionTop = section.offsetTop - offset;

        if (window.scrollY >= sectionTop) {

            current = section.id;

        }

    });

    // Both technology sections use the Skills link.

    if (current === "skills") {

        current = "technical";

    }

    // Highlight Contact when reaching the bottom.

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {

        current = "contact";

    }

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + current;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

// =========================
// Reveal Animation
// =========================

const revealElements = document.querySelectorAll(

    ".reveal, " +
    ".edu-card, " +
    ".tech-card, " +
    ".card, " +
    ".project, " +
    ".experience-card, " +
    ".cert-card, " +
    ".contact-card"

);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "reveal-pending"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.05
        }

    );

    revealElements.forEach(element => {

        element.classList.add("reveal-pending");

        revealObserver.observe(element);

    });

}

// =========================
// Typing Animation
// =========================

const typingText = document.querySelector("#home h3");

const words = [

    "Python Developer",

    "Backend Developer",

    "Full Stack Developer",

    "Problem Solver"

];

let wordIndex = 0;

let charIndex = 0;

let isDeleting = false;

function typeEffect() {

    if (!typingText) {

        return;

    }

    if (reducedMotion.matches) {

        typingText.textContent = "Python Developer";

        return;

    }

    const currentWord = words[wordIndex];

    if (isDeleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = isDeleting ? 55 : 110;

    // Pause after typing a complete word.

    if (
        !isDeleting &&
        charIndex === currentWord.length
    ) {

        speed = 1800;

        isDeleting = true;

    }

    // Continue with the next word.

    else if (
        isDeleting &&
        charIndex === 0
    ) {

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 350;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();

// =========================
// Project Image Viewer
// =========================

const imageModal = document.getElementById("image-modal");

const modalImage = document.getElementById("modal-image");

const modalTitle = document.getElementById("modal-title");

const closeModalButton = document.getElementById("close-modal");

const projectImages = document.querySelectorAll(".project-image");

const viewImageButtons = document.querySelectorAll(".view-image");

let previousFocus = null;

// Open the selected project preview.

function openImageModal(imageSource, title) {

    if (!imageSource) {

        return;

    }

    previousFocus = document.activeElement;

    modalImage.src = imageSource;

    modalImage.alt = title + " - Illustrative project preview";

    modalTitle.textContent = title;

    // Fallback for browsers without dialog support.

    if (typeof imageModal.showModal !== "function") {

        window.open(
            imageSource,
            "_blank",
            "noopener,noreferrer"
        );

        return;

    }

    if (!imageModal.open) {

        imageModal.showModal();

        document.body.classList.add("modal-open");

        closeModalButton.focus();

    }

}

// Close the image viewer.

function closeImageModal() {

    if (imageModal.open) {

        imageModal.close();

    }

}

// Open preview by clicking the project image.

projectImages.forEach(button => {

    button.addEventListener("click", () => {

        const image = button.querySelector("img");

        if (image) {

            openImageModal(

                image.currentSrc || image.src,

                button.dataset.title

            );

        }

    });

});

// Open preview by clicking View Preview.

viewImageButtons.forEach(button => {

    button.addEventListener("click", () => {

        openImageModal(

            button.dataset.image,

            button.dataset.title

        );

    });

});

// Close using the X button.

closeModalButton.addEventListener(
    "click",
    closeImageModal
);

// Close by clicking outside the dialog.

imageModal.addEventListener("click", event => {

    if (event.target === imageModal) {

        closeImageModal();

    }

});

// Restore scrolling and keyboard focus.
// Also runs when the Escape key closes the dialog.

imageModal.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

    modalImage.removeAttribute("src");

    if (previousFocus) {

        previousFocus.focus();

    }

});

// =========================
// Scroll To Top
// =========================

function updateTopButton() {

    topButton.classList.toggle(

        "show",

        window.scrollY > 400

    );

}

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: reducedMotion.matches

            ? "auto"

            : "smooth"

    });

});

// =========================
// Scroll Event
// =========================

let scrollScheduled = false;

function handleScroll() {

    updateHeader();

    updateNavigation();

    updateTopButton();

}

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        window.requestAnimationFrame(() => {

            handleScroll();

            scrollScheduled = false;

        });

        scrollScheduled = true;

    }

}, {

    passive: true

});

window.addEventListener("load", handleScroll);

window.addEventListener("resize", handleScroll);

handleScroll();

// =========================
// Contact Form
// =========================

const form = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

form.addEventListener("submit", event => {

    event.preventDefault();

    const name = document
        .getElementById("name")
        .value.trim();

    const email = document
        .getElementById("email")
        .value.trim();

    const subject = document
        .getElementById("subject")
        .value.trim();

    const message = document
        .getElementById("message")
        .value.trim();

    // Validate the form.

    if (!name || !email || !subject || !message) {

        formStatus.textContent =
            "Please complete all the required fields.";

        return;

    }

    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }

    const recipient = "dhanushkumar33m@gmail.com";

    const emailBody =

        "Hello Dhanushkumar,\n\n" +

        message +

        "\n\nRegards,\n" +

        name +

        "\nEmail: " + email;

    const mailtoLink =

        "mailto:" + recipient +

        "?subject=" + encodeURIComponent(subject) +

        "&body=" + encodeURIComponent(emailBody);

    formStatus.textContent =

        "Opening your email application. " +

        "Please send the email from there.";

    window.location.href = mailtoLink;

});

// =========================
// Automatic Footer Year
// =========================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

// =========================
// Required Local Files
// =========================

// images/profile.jpeg
// images/Dhanushkumar Resume.pdf
// images/MM project.png
// images/project.png
// images/Adaptive Intrusion Detection Dashboard project.png

// =========================
// Design Notes
// =========================

// Theme: Elegant Cream & Black.
// Profile photo: Curved arch border with double frame.
// Original section order and content retained.
// Project previews support enlarged image viewing.
// Generated project images are labelled illustrative.
// Contact form opens the visitor's email application.
// Local browser testing and GitHub deployment are pending.