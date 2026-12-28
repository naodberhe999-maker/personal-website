// 1. TYPING ANIMATION


const typingText = document.querySelector(".typing-text");

const roles = [
    "Software Engineering Student",
    "Junior Web Developer",
    "Junior Full Stack Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        speed = 1500;
        deleting = true;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}



// 2. MOBILE MENU


const menuToggle = document.getElementById("menu-toggle");
const menuIcon = document.querySelector(".menu-icon i");
const navLinks = document.querySelectorAll(".navbar a");
const bottomNavLinks = document.querySelectorAll(".bottom-nav-link");

if (menuToggle && menuIcon) {

    menuToggle.addEventListener("change", function () {

        if (menuToggle.checked) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }

    });

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            menuToggle.checked = false;

            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");

        });

    });
}

bottomNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        bottomNavLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});



// 3. SCROLL REVEAL ANIMATION


const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .timeline-item, .contact-card"
);

const revealObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal");
                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// 4. ACTIVE NAVIGATION


const pageSections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {
                        link.classList.add("active");
                    }

                });

                bottomNavLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);

pageSections.forEach(function (section) {
    sectionObserver.observe(section);
});



// 5. BACK TO TOP BUTTON


const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            topBtn.classList.add("show");
        } else {
            topBtn.classList.remove("show");
        }

    });

    topBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// 6. DARK / LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateThemeButton() {

        const isDark = document.body.classList.contains("dark-mode");

        themeBtn.innerHTML = isDark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

        themeBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    updateThemeButton();

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        const currentTheme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeButton();

    });
}


// 7. PROJECT FILTERING


const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all filter buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        projectCards.forEach(function (card) {

            const status = card.querySelector(".status");

            if (filterValue === "all") {

                card.classList.remove("hide");

            } else if (status && status.classList.contains(filterValue)) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});



// 8. DYNAMIC COPYRIGHT YEAR


const footerText = document.querySelector(".footer p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.textContent =
        "© " + currentYear + " Naod Berhe. All Rights Reserved.";

}