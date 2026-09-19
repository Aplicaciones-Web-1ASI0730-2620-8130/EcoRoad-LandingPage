// ===============================
// EcoRoad Landing Page
// ===============================


// Feature accordions

const featureButtons = document.querySelectorAll(".feature-title");

featureButtons.forEach(button => {

    button.addEventListener("click", () => {

        const content = button.nextElementSibling;

        if (content.style.display === "none") {

            content.style.display = "block";

        } else {

            content.style.display = "none";

        }

    });

});


// ===============================
// Pricing buttons
// ===============================

const billingButtons = document.querySelectorAll(".billing");

billingButtons.forEach(button => {

    button.addEventListener("click", () => {

        billingButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ===============================
// Demo button
// ===============================

const playButton = document.querySelector(".play-button");

if (playButton) {

    playButton.addEventListener("click", () => {

        alert("EcoRoad Live Monitoring Demo");

    });

}