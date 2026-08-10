const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function () {

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        submitButton.textContent = "Sending...";
        submitButton.disabled = true;

    });

}