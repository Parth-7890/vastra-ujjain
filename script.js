document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("open");
            if (navbar.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Collection Category Filter on collections.html
    const filterButtons = document.querySelectorAll(".filter-btn");
    const collectionItems = document.querySelectorAll(".collection-item");

    if (filterButtons.length > 0 && collectionItems.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                // Update active button state
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Show or hide matching collection cards
                for (let k = 0; k < collectionItems.length; k++) {
                    const itemCategory = collectionItems[k].getAttribute("data-category");
                    if (selectedCategory === "all" || itemCategory === selectedCategory) {
                        collectionItems[k].classList.remove("hidden-item");
                    } else {
                        collectionItems[k].classList.add("hidden-item");
                    }
                }
            });
        }
    }

    // 3. Contact Form Validation & Feedback on contact.html
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const nameInput = document.getElementById("customer-name");
            const emailInput = document.getElementById("customer-email");
            const phoneInput = document.getElementById("customer-phone");
            const messageInput = document.getElementById("customer-message");

            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const phoneValue = phoneInput.value.trim();
            const messageValue = messageInput.value.trim();

            if (nameValue.length < 2 || emailValue.indexOf("@") === -1 || phoneValue.length < 10 || messageValue.length < 5) {
                formFeedback.textContent = "Please fill in all required fields with a valid email and 10-digit phone number.";
                formFeedback.classList.add("error");
            } else {
                formFeedback.classList.remove("error");
                formFeedback.textContent = "Opening your email app to send your inquiry to vastraweddingstudio@gmail.com. You can also call or WhatsApp our branch heads above.";
            }
        });
    }
});