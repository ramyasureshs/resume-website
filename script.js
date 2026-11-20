$(document).ready(function() {

    // Display welcome message
    console.log("Welcome to Ramya's Website!");

    // Contact form validation and message
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let subject = $("#subject").val();
        let message = $("#message").val();

        if (name && email && subject && message) {

            $("#result").text(
                "Thank you " + name +
                "! Your message has been entered successfully."
            );

            $("#contactForm")[0].reset();

        } else {

            $("#result").text("Please fill all the fields.");

        }

    });

});