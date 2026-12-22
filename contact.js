(function () {
    emailjs.init({
        publicKey: "XPVtORrG98-WSHf2h"
    });
})();

document
    .getElementById("contact-form")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const button = this.querySelector(
            'button[type="submit"]'
        );

        button.disabled = true;
        button.textContent = "Sending...";

        emailjs.sendForm(
            "YOUR_SERVICE_ID", ///TODO
            "template_lcs9jl6",
            this
        )
        .then(() => {
            alert("Your message has been sent!");

            this.reset();
        })
        .catch((error) => {
            console.error("Email error:", error);

            alert("Sorry, something went wrong. Please try again.");
        })
        .finally(() => {
            button.disabled = false;
            button.textContent = "Send Message";
        });

    });