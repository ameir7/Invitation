
const darkButton = document.getElementById("dark-toggle");

darkButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

const form = document.getElementById("rsvp-form");

if (form) {
    const message = document.getElementById("message");

    form.addEventListener("submit", function (event) {
        event.preventDefault();  // stop the page from reloading

        const name = document.getElementById("fname").value.trim();

        if (name === "") {
            message.textContent = "Please enter your first name before sending your RSVP.";
            message.className = "warning";
        } else {
            message.textContent = "Thanks, " + name + "! See you at the Majestic 7.";
            message.className = "success";
        }
    });
}
