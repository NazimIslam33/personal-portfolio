/*=========================================
            DOM LOADED
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    startClock();
    activeNavbar();
    downloadCV();
    imageFallback();

});

/*=========================================
            LIVE DATE & TIME
=========================================*/

function startClock() {

    updateDateTime();

    setInterval(updateDateTime, 1000);

}

function updateDateTime() {

    const dateElement = document.getElementById("currentDate");
    const timeElement = document.getElementById("currentTime");

    if (!dateElement || !timeElement) return;

    const today = new Date();

    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dateElement.textContent = today.toLocaleDateString("en-US", dateOptions);

    timeElement.textContent = today.toLocaleTimeString();

}

/*=========================================
            ACTIVE NAVBAR
=========================================*/

function activeNavbar() {

    const currentPage = window.location.pathname.split("/").pop();

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === currentPage || (currentPage === "" && href === "index.html")) {

            link.classList.add("active");

        }

    });

}

/*=========================================
        DOWNLOAD CV MESSAGE
=========================================*/

function downloadCV() {

    const downloadButton = document.getElementById("downloadCvBtn");

    if (!downloadButton) return;

    downloadButton.addEventListener("click", function () {

        alert("Your CV download has started.");

    });

}

/*=========================================
        IMAGE FALLBACK
=========================================*/

function imageFallback() {

    const profileImage = document.getElementById("heroImage");

    if (!profileImage) return;

    profileImage.onerror = function () {

        this.src = "https://placehold.co/500x500?text=Profile+Image";

    };

}

/*=========================================
        FUTURE FUNCTIONS
=========================================*/

// showPopup()

// contactValidation()

// accordion()

// themeToggle()

// projectFilter()

// scrollTopButton()

// typingAnimation()


/*=========================================
            PROJECT BUTTONS
=========================================*/

const liveButtons = document.querySelectorAll("[id^='liveDemo']");

liveButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        alert("Live demo will be available after deployment.");

    });

});

/*=========================================
        CONTACT FORM
=========================================*/

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("emailAddress").value.trim();
        const message = document.getElementById("message").value.trim();

        if (fullName === "" || email === "" || message === "") {

            alert("Please fill in all required fields.");

            return;

        }

        const successModal = new bootstrap.Modal(
            document.getElementById("successModal")
        );

        successModal.show();

        contactForm.reset();

    });

}